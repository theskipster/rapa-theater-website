// Shared interfaces for RAPA member management
// Wix Member interface that matches the actual Wix API
export interface WixMember {
  _id: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    nickname?: string;
    picture?: {
      url: string;
    };
  };
  contactDetails?: {
    emails?: string[];
  };
  customFields?: {
    bio?: string;
    yearsWithRapa?: number;
    [key: string]: any;
  };
  status?: string;
  loginEmail?: string;
  createdDate?: Date;
  updatedDate?: Date;
}

export interface MemberRole {
  memberId: string;
  role: 'actor' | 'director' | 'producer' | 'board_member';
  specificRole?: string; // e.g., "Lead Actor", "Assistant Director", "President"
  performanceId?: string; // null for board members
  isActive: boolean;
  startDate?: string;
  endDate?: string;
}

export interface EnrichedMember extends WixMember {
  currentRoles: MemberRole[];
  displayName: string;
  profilePicture: string;
  bio?: string;
  yearsWithRapa?: number;
}

export interface PerformanceCast {
  performanceId: string;
  actors: EnrichedMember[];
  directors: EnrichedMember[];
  producers: EnrichedMember[];
}

export interface BoardComposition {
  executives: EnrichedMember[];
  directors: EnrichedMember[];
}

// Helper functions for member management
export function getDisplayName(member: WixMember): string {
  if (member.profile?.nickname) return member.profile.nickname;
  if (member.profile?.firstName && member.profile?.lastName) {
    return `${member.profile.firstName} ${member.profile.lastName}`;
  }
  if (member.profile?.firstName) return member.profile.firstName;
  return 'Member';
}

export function getProfilePicture(member: WixMember): string {
  if (member.profile?.picture?.url) return member.profile.picture.url;
  // Generate placeholder with initials
  const name = getDisplayName(member);
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  return `https://via.placeholder.com/200x200/722f37/f8f6f1?text=${initials}`;
}

export function getMembersByRole(
  members: WixMember[],
  roles: MemberRole[],
  roleType: string,
  performanceId?: string
): EnrichedMember[] {
  const relevantRoles = roles.filter(role =>
    role.role === roleType &&
    role.isActive &&
    (performanceId ? role.performanceId === performanceId : !role.performanceId)
  );

  return relevantRoles.map(role => {
    const member = members.find(m => m._id === role.memberId);
    if (!member) return null;

    return {
      ...member,
      currentRoles: roles.filter(r => r.memberId === member._id && r.isActive),
      displayName: getDisplayName(member),
      profilePicture: getProfilePicture(member),
      bio: member.customFields?.bio,
      yearsWithRapa: member.customFields?.yearsWithRapa
    };
  }).filter(Boolean) as EnrichedMember[];
}

export function getBoardMembers(members: WixMember[], roles: MemberRole[]): BoardComposition {
  const boardMembers = getMembersByRole(members, roles, 'board_member');

  const executivePositions = ['President', 'Vice President', 'Secretary', 'Treasurer'];

  return {
    executives: boardMembers.filter(member =>
      member.currentRoles.some(role =>
        role.role === 'board_member' &&
        role.specificRole &&
        executivePositions.includes(role.specificRole)
      )
    ),
    directors: boardMembers.filter(member =>
      member.currentRoles.some(role =>
        role.role === 'board_member' &&
        role.specificRole &&
        !executivePositions.includes(role.specificRole)
      )
    )
  };
}

// Production role management functions for Wix integration
export async function assignMemberRole(
  memberId: string,
  role: MemberRole['role'],
  specificRole: string,
  performanceId?: string
): Promise<any> {
  const { getWixClient } = await import('./wix-client');
  const wixClient = getWixClient();

  try {
    return await wixClient.items.save('MemberRoles', {
      memberId,
      role,
      specificRole,
      performanceId,
      isActive: true,
      startDate: new Date()
    });
  } catch (error) {
    console.error('Failed to assign member role:', error);
    throw error;
  }
}

export async function removeMemberRole(roleId: string): Promise<any> {
  const { getWixClient } = await import('./wix-client');
  const wixClient = getWixClient();

  try {
    // Update the role to mark it as inactive
    const updateData = {
      data: {
        isActive: false,
        endDate: new Date()
      }
    };
    return await wixClient.items.update('MemberRoles', { _id: roleId, ...updateData });
  } catch (error) {
    console.error('Failed to remove member role:', error);
    throw error;
  }
}

export async function getMembersByRoleWix(role: MemberRole['role']): Promise<EnrichedMember[]> {
  const { getWixClient } = await import('./wix-client');
  const wixClient = getWixClient();

  try {
    // Get active roles of the specified type
    const rolesResponse = await wixClient.items.query('MemberRoles')
      .eq('role', role)
      .eq('isActive', true)
      .find();

    const roles = rolesResponse.items || [];
    const memberIdSet = new Set(roles.map(r => r.data?.memberId).filter(Boolean));
    const memberIds = Array.from(memberIdSet);

    // Get member details for each unique member ID
    const members: EnrichedMember[] = [];

    for (const memberId of memberIds) {
      try {
        const memberData = await wixClient.members.getMember(memberId);
        if (memberData) {
          const memberRoles = roles
            .filter(r => r.data?.memberId === memberId)
            .map(r => ({
              memberId: r.data?.memberId || '',
              role: r.data?.role || role,
              specificRole: r.data?.specificRole || '',
              performanceId: r.data?.performanceId,
              isActive: r.data?.isActive || true
            }));

          const wixMember: WixMember = {
            _id: memberData._id || '',
            profile: {
              firstName: (memberData.profile as any)?.firstName || '',
              lastName: (memberData.profile as any)?.lastName || '',
              nickname: memberData.profile?.nickname || undefined,
              picture: (memberData.profile as any)?.picture || undefined
            },
            contactDetails: {
              emails: [memberData.loginEmail || '']
            },
            customFields: {
              bio: (memberData as any).customFields?.bio || '',
              yearsWithRapa: (memberData as any).customFields?.yearsWithRapa || 0
            }
          };

          const enrichedMember: EnrichedMember = {
            ...wixMember,
            currentRoles: memberRoles,
            displayName: getDisplayName(wixMember),
            profilePicture: getProfilePicture(wixMember),
            bio: wixMember.customFields?.bio,
            yearsWithRapa: wixMember.customFields?.yearsWithRapa
          };

          members.push(enrichedMember);
        }
      } catch (memberError) {
        console.warn(`Failed to fetch member ${memberId}:`, memberError);
      }
    }

    return members;

  } catch (error) {
    console.error(`Failed to get members by role ${role}:`, error);
    return [];
  }
}
