import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getWixClient } from '../lib/wix-client';
import { WixMember, EnrichedMember, getDisplayName, getProfilePicture } from '../lib/member-types';
import Head from 'next/head';
import Link from 'next/link';

// Disable static generation for this dynamic page
export const getServerSideProps = async () => {
  return { props: {} };
};

interface ProfileFormData {
  bio: string;
  profilePicture: string;
  firstName: string;
  lastName: string;
}

export default function MemberProfile() {
  const router = useRouter();
  const [member, setMember] = useState<EnrichedMember | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [formData, setFormData] = useState<ProfileFormData>({
    bio: '',
    profilePicture: '',
    firstName: '',
    lastName: ''
  });

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const wixClient = getWixClient();

      // Check for stored member ID from authentication
      const memberId = typeof window !== 'undefined' ? localStorage.getItem('memberId') : null;
      const authToken = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

      if (memberId && authToken && !authToken.startsWith('demo-')) {
        // Production: Verify member exists and is active
        try {
          const member = await wixClient.members.getMember(memberId);
          if (member) {
            setIsLoggedIn(true);
            await fetchMemberProfile();
            return;
          }
        } catch (error) {
          console.error('Member verification failed:', error);
        }
      }

      // Fallback to demo authentication check
      if (authToken) {
        setIsLoggedIn(true);
        await fetchMemberProfile();
      } else {
        // Redirect to login if not authenticated
        router.push('/auth/login');
      }
    } catch (error) {
      console.error('Login check failed:', error);
      // If authentication fails, redirect to login
      router.push('/auth/login');
      setLoading(false);
    }
  };

  const fetchMemberProfile = async () => {
    try {
      setError(null);
      const wixClient = getWixClient();

      // Get stored member ID
      const memberId = typeof window !== 'undefined' ? localStorage.getItem('memberId') : null;
      const authToken = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

      if (memberId && authToken && !authToken.startsWith('demo-')) {
        // Production: Get member data from Wix
        try {
          const memberData = await wixClient.members.getMember(memberId);

          if (memberData) {
            // Get member roles from data collection using the correct API
            let memberRoles: any[] = [];
            try {
              const rolesQuery = await wixClient.items.query('MemberRoles')
                .eq('memberId', memberId)
                .eq('isActive', true)
                .find();

              memberRoles = (rolesQuery.items || []).map((item: any) => ({
                memberId: item.data?.memberId || '',
                role: item.data?.role || 'actor',
                specificRole: item.data?.specificRole || '',
                performanceId: item.data?.performanceId,
                isActive: item.data?.isActive || true
              }));
            } catch (roleError) {
              console.warn('Could not fetch member roles:', roleError);
              memberRoles = [];
            }

            // Convert to our WixMember interface with safe type conversion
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
              },
              status: memberData.status || undefined,
              loginEmail: memberData.loginEmail || undefined,
              createdDate: memberData._createdDate || undefined,
              updatedDate: memberData._updatedDate || undefined
            };

            const enrichedMember: EnrichedMember = {
              ...wixMember,
              currentRoles: memberRoles,
              displayName: getDisplayName(wixMember),
              profilePicture: getProfilePicture(wixMember),
              bio: wixMember.customFields?.bio,
              yearsWithRapa: wixMember.customFields?.yearsWithRapa
            };

            setMember(enrichedMember);
            setFormData({
              bio: enrichedMember.bio || '',
              profilePicture: enrichedMember.profilePicture,
              firstName: enrichedMember.profile?.firstName || '',
              lastName: enrichedMember.profile?.lastName || ''
            });

            setLoading(false);
            return;
          }
        } catch (error) {
          console.error('Wix member fetch failed, falling back to demo:', error);
        }
      }

      // Fallback to demo system
      const demoUser = typeof window !== 'undefined' ? localStorage.getItem('demoUser') : null;

      if (!authToken || !demoUser) {
        throw new Error('No authentication found');
      }

      const userInfo = JSON.parse(demoUser);

      // Mock member data based on logged in user
      const mockMember: WixMember = {
        _id: userInfo.id,
        profile: {
          firstName: userInfo.firstName,
          lastName: userInfo.lastName,
          picture: { url: userInfo.photo }
        },
        contactDetails: {
          emails: [userInfo.email]
        },
        customFields: {
          bio: userInfo.bio,
          yearsWithRapa: userInfo.yearsWithRapa
        }
      };

      const mockRoles = userInfo.roles.map((role: any) => ({
        memberId: userInfo.id,
        role: role.role,
        specificRole: role.specificRole,
        performanceId: role.performanceId,
        isActive: true
      }));

      const enrichedMember: EnrichedMember = {
        ...mockMember,
        currentRoles: mockRoles,
        displayName: getDisplayName(mockMember),
        profilePicture: getProfilePicture(mockMember),
        bio: mockMember.customFields?.bio,
        yearsWithRapa: mockMember.customFields?.yearsWithRapa
      };

      setMember(enrichedMember);
      setFormData({
        bio: enrichedMember.bio || '',
        profilePicture: enrichedMember.profilePicture,
        firstName: enrichedMember.profile?.firstName || '',
        lastName: enrichedMember.profile?.lastName || ''
      });

    } catch (error) {
      console.error('Error fetching member profile:', error);
      setError('Failed to load profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ProfileFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setSuccess(null); // Clear success message when editing
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const memberId = typeof window !== 'undefined' ? localStorage.getItem('memberId') : null;
      const authToken = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

      if (memberId && authToken && !authToken.startsWith('demo-')) {
        // Production: Upload to Wix Media Manager
        uploadToWixMedia(file);
      } else {
        // Fallback: Use FileReader for demo
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          handleInputChange('profilePicture', result);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const uploadToWixMedia = async (file: File) => {
    try {
      const wixClient = getWixClient();

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);

      // Note: Wix Media Manager upload would be implemented here
      // For now, simulate upload and fall back to FileReader
      console.log('Attempting Wix Media upload...');

      // Fallback for now - in production you'd use:
      // const uploadResult = await wixClient.files.uploadFile({
      //   file: file,
      //   mediaType: 'image',
      //   mimeType: file.type
      // });
      // handleInputChange('profilePicture', uploadResult.fileUrl);

      // Temporary fallback
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        handleInputChange('profilePicture', result);
      };
      reader.readAsDataURL(file);

    } catch (error) {
      console.error('Wix upload failed, using fallback:', error);
      // Fallback to FileReader
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        handleInputChange('profilePicture', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);

      const wixClient = getWixClient();
      const memberId = typeof window !== 'undefined' ? localStorage.getItem('memberId') : null;
      const authToken = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

      if (memberId && authToken && !authToken.startsWith('demo-') && member) {
        // Production: Update member profile in Wix
        try {
          // Use type assertion for flexibility with Wix API
          const profileUpdate: any = {
            firstName: formData.firstName,
            lastName: formData.lastName,
          };

          await wixClient.members.updateMember(memberId, {
            profile: profileUpdate
          });

          // If you have custom fields enabled, update them:
          // This would depend on your specific Wix site setup
          // await wixClient.items.save('Members', {
          //   _id: memberId,
          //   bio: formData.bio,
          //   yearsWithRapa: member.yearsWithRapa
          // });

          setSuccess('Profile updated successfully!');
          setIsEditing(false);

          // Refresh member data
          await fetchMemberProfile();
          return;

        } catch (wixError) {
          console.error('Wix update failed, falling back to demo:', wixError);
          setError('Profile update failed. Please try again.');
          return;
        }
      }

      // Fallback: Update localStorage demo data
      const demoUser = JSON.parse(localStorage.getItem('demoUser') || '{}');
      const updatedUser = {
        ...demoUser,
        firstName: formData.firstName,
        lastName: formData.lastName,
        bio: formData.bio,
        photo: formData.profilePicture
      };
      localStorage.setItem('demoUser', JSON.stringify(updatedUser));

      // Mock successful update
      await new Promise(resolve => setTimeout(resolve, 1000));

      setSuccess('Profile updated successfully!');
      setIsEditing(false);

      // Refresh member data
      await fetchMemberProfile();

    } catch (error) {
      console.error('Error saving profile:', error);
      setError('Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (member) {
      setFormData({
        bio: member.bio || '',
        profilePicture: member.profilePicture,
        firstName: member.profile?.firstName || '',
        lastName: member.profile?.lastName || ''
      });
    }
    setIsEditing(false);
    setError(null);
    setSuccess(null);
  };

  if (loading) {
    return (
      <div className="loading-page">
        <div className="loading-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="error-page">
        <h1>Access Denied</h1>
        <p>Please log in to access your profile.</p>
        <Link href="/auth/login" className="back-button">
          Login
        </Link>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="error-page">
        <h1>Profile Not Found</h1>
        <p>Unable to load your member profile.</p>
        <Link href="/" className="back-button">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>My Profile - RAPA</title>
        <meta name="description" content="Manage your RAPA member profile, bio, and photo." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="member-profile-page">
        {/* Navigation */}
        <nav className="profile-nav">
          <div className="container">
            <Link href="/" className="back-link">
              ← Back to Home
            </Link>
            <div className="nav-actions">
              <button
                onClick={() => router.push('/auth/logout')}
                className="logout-btn"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Profile Header */}
        <header className="profile-header">
          <div className="container">
            <div className="profile-hero-content">
              <div className="profile-photo-section">
                <div className="profile-photo-large">
                  <img
                    src={isEditing ? formData.profilePicture : member.profilePicture}
                    alt={member.displayName}
                  />
                  {isEditing && (
                    <div className="photo-upload-overlay">
                      <label htmlFor="photo-upload" className="upload-btn">
                        📷 Change Photo
                      </label>
                      <input
                        id="photo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="profile-info">
                {isEditing ? (
                  <div className="edit-name-section">
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="First Name"
                      className="name-input"
                    />
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Last Name"
                      className="name-input"
                    />
                  </div>
                ) : (
                  <h1 className="profile-name">{member.displayName}</h1>
                )}

                <div className="member-roles">
                  {member.currentRoles.map((role, index) => (
                    <span key={index} className="role-badge">
                      {role.specificRole || role.role}
                    </span>
                  ))}
                </div>

                {member.yearsWithRapa && (
                  <p className="member-tenure">{member.yearsWithRapa} years with RAPA</p>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Profile Content */}
        <main className="profile-content">
          <div className="container">
            {/* Messages */}
            {error && (
              <div className="message error-message">
                <span className="message-icon">⚠️</span>
                {error}
              </div>
            )}

            {success && (
              <div className="message success-message">
                <span className="message-icon">✅</span>
                {success}
              </div>
            )}

            {/* Bio Section */}
            <section className="bio-section">
              <div className="section-header">
                <h2>About Me</h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="edit-btn"
                  >
                    ✏️ Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="edit-bio-section">
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    placeholder="Tell us about yourself, your experience with RAPA, favorite roles, etc."
                    className="bio-textarea"
                    rows={6}
                  />
                  <div className="edit-actions">
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="save-btn"
                    >
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={saving}
                      className="cancel-btn"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bio-display">
                  <p>{member.bio || 'No bio available. Click "Edit Profile" to add your story!'}</p>
                </div>
              )}
            </section>

            {/* Current Roles Section */}
            <section className="roles-section">
              <h2>My Current Roles</h2>
              <div className="roles-grid">
                {member.currentRoles.map((role, index) => (
                  <div key={index} className="role-card">
                    <div className="role-icon">
                      {role.role === 'actor' && '🎭'}
                      {role.role === 'director' && '🎬'}
                      {role.role === 'producer' && '📋'}
                      {role.role === 'board_member' && '🏛️'}
                    </div>
                    <h3>{role.specificRole || role.role}</h3>
                    <p className="role-type">
                      {role.role === 'actor' && 'Performance'}
                      {role.role === 'director' && 'Production'}
                      {role.role === 'producer' && 'Production'}
                      {role.role === 'board_member' && 'Board Position'}
                    </p>
                    {role.performanceId && (
                      <Link href={`/performance/${role.performanceId}`} className="view-performance">
                        View Performance
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="profile-footer">
          <div className="container">
            <div className="footer-content">
              <Link href="/" className="footer-link">Home</Link>
              <Link href="/board" className="footer-link">Board Members</Link>
              <Link href="/contact" className="footer-link">Contact</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
