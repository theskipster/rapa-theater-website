/**
 * RAPA Production Data Migration Script
 *
 * This script helps migrate the demo data to your production Wix site.
 * Run this after setting up your Wix data collections.
 */

import { getWixClient } from './wix-client';
import { MemberRole } from './member-types';

// Sample member roles data for production
const PRODUCTION_MEMBER_ROLES: Omit<MemberRole, '_id'>[] = [
  // Board Members
  {
    memberId: 'wix-member-id-1', // Replace with actual Wix member IDs
    role: 'board_member',
    specificRole: 'Executive Director',
    isActive: true,
    startDate: '2023-01-01',
  },
  {
    memberId: 'wix-member-id-2',
    role: 'board_member',
    specificRole: 'Artistic Director',
    isActive: true,
    startDate: '2023-01-01',
  },
  {
    memberId: 'wix-member-id-3',
    role: 'board_member',
    specificRole: 'Treasurer',
    isActive: true,
    startDate: '2023-01-01',
  },
  {
    memberId: 'wix-member-id-4',
    role: 'board_member',
    specificRole: 'Secretary',
    isActive: true,
    startDate: '2023-01-01',
  },
  {
    memberId: 'wix-member-id-5',
    role: 'board_member',
    specificRole: 'Director at Large',
    isActive: true,
    startDate: '2023-01-01',
  },

  // Performance Roles - Example for "Hamlet" production
  {
    memberId: 'wix-member-id-6',
    role: 'actor',
    specificRole: 'Hamlet',
    performanceId: 'performance-hamlet-2024',
    isActive: true,
    startDate: '2024-01-15',
  },
  {
    memberId: 'wix-member-id-7',
    role: 'actor',
    specificRole: 'Ophelia',
    performanceId: 'performance-hamlet-2024',
    isActive: true,
    startDate: '2024-01-15',
  },
  {
    memberId: 'wix-member-id-8',
    role: 'director',
    specificRole: 'Director',
    performanceId: 'performance-hamlet-2024',
    isActive: true,
    startDate: '2024-01-01',
  },
  {
    memberId: 'wix-member-id-9',
    role: 'producer',
    specificRole: 'Producer',
    performanceId: 'performance-hamlet-2024',
    isActive: true,
    startDate: '2024-01-01',
  },

  // Murder Mystery Dinner roles
  {
    memberId: 'wix-member-id-10',
    role: 'actor',
    specificRole: 'Detective Harrison',
    performanceId: 'performance-mystery-dinner-2024',
    isActive: true,
    startDate: '2024-02-01',
  },
  {
    memberId: 'wix-member-id-11',
    role: 'actor',
    specificRole: 'Lady Margaret',
    performanceId: 'performance-mystery-dinner-2024',
    isActive: true,
    startDate: '2024-02-01',
  },

  // Trivia Night roles
  {
    memberId: 'wix-member-id-12',
    role: 'actor',
    specificRole: 'Host',
    performanceId: 'performance-trivia-2024',
    isActive: true,
    startDate: '2024-03-01',
  },
];

/**
 * Migration function to upload member roles to Wix
 */
export async function migrateMemberRoles(): Promise<void> {
  try {
    const wixClient = getWixClient();

    console.log('Starting member roles migration...');

    for (const role of PRODUCTION_MEMBER_ROLES) {
      try {
        const result = await wixClient.items.insert('MemberRoles', {
          data: {
            memberId: role.memberId,
            role: role.role,
            specificRole: role.specificRole,
            performanceId: role.performanceId,
            isActive: role.isActive,
            startDate: role.startDate,
          }
        });

        console.log(`✓ Created role: ${role.specificRole} for member ${role.memberId}`);
      } catch (error) {
        console.error(`✗ Failed to create role: ${role.specificRole}`, error);
      }
    }

    console.log('Migration completed!');
  } catch (error) {
    console.error('Migration failed:', error);
  }
}

/**
 * Function to verify existing member data
 */
export async function verifyMembers(): Promise<void> {
  try {
    const wixClient = getWixClient();

    console.log('Verifying Wix members...');

    const membersResponse = await wixClient.members.queryMembers().find();

    console.log(`Found ${membersResponse.items?.length || 0} members in Wix site:`);

    membersResponse.items?.forEach((member: any, index: number) => {
      console.log(`${index + 1}. ${member.profile?.nickname || member.profile?.firstName} (ID: ${member._id})`);
    });

  } catch (error) {
    console.error('Member verification failed:', error);
  }
}

/**
 * Function to check data collection setup
 */
export async function verifyDataCollections(): Promise<void> {
  try {
    const wixClient = getWixClient();

    console.log('Verifying MemberRoles collection...');

    const rolesResponse = await wixClient.items.query('MemberRoles').limit(10).find();

    console.log(`Found ${rolesResponse.items?.length || 0} roles in MemberRoles collection`);

  } catch (error) {
    console.error('Data collection verification failed:', error);
    console.log('Make sure you have created the MemberRoles collection in Wix Content Manager');
  }
}

/**
 * Complete setup verification
 */
export async function setupVerification(): Promise<void> {
  console.log('🚀 RAPA Production Setup Verification\n');

  await verifyMembers();
  console.log('\n---\n');

  await verifyDataCollections();
  console.log('\n---\n');

  console.log('Setup verification complete!');
  console.log('\nNext steps:');
  console.log('1. Update member IDs in PRODUCTION_MEMBER_ROLES');
  console.log('2. Run migrateMemberRoles() to populate data');
  console.log('3. Test authentication and role assignment');
}

// Export for use in development console
if (typeof window !== 'undefined') {
  (window as any).rapaSetup = {
    migrateMemberRoles,
    verifyMembers,
    verifyDataCollections,
    setupVerification
  };

  console.log('RAPA setup functions available on window.rapaSetup');
}
