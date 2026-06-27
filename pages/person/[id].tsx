import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getWixClient } from '../../lib/wix-client';
import { WixMember, EnrichedMember } from '../../lib/member-types';
import Layout from '../../components/Layout';
import Link from 'next/link';

export const getServerSideProps = async () => {
  return { props: {} };
};

export default function PersonDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [member, setMember] = useState<EnrichedMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!router.isReady || !id || typeof id !== 'string') {
      if (!router.isReady) return;
      setError('No person ID provided');
      setLoading(false);
      return;
    }

    const fetchPersonDetails = async () => {
      try {
        setError(null);
        setLoading(true);

        const wixClient = getWixClient();

        // Try Wix first
        try {
          const memberData = await wixClient.members.getMember(id);
          if (memberData) {
            const initials = `${(memberData.profile as any)?.firstName?.[0] || ''}${(memberData.profile as any)?.lastName?.[0] || ''}`.toUpperCase() || 'M';
            const imgUrl = (memberData.profile as any)?.picture?.url || `https://placehold.co/200x200/722f37/f8f6f1?text=${initials}`;
            const bioText = (memberData as any).customFields?.bio || '';
            const years = (memberData as any).customFields?.yearsWithRapa || 0;
            const firstName = (memberData.profile as any)?.firstName || '';
            const lastName = (memberData.profile as any)?.lastName || '';

            setMember({
              _id: memberData._id || id,
              displayName: `${firstName} ${lastName}`.trim() || memberData.profile?.nickname || 'Member',
              profilePicture: imgUrl,
              bio: bioText,
              yearsWithRapa: years,
              currentRoles: []
            });
            setLoading(false);
            return;
          }
        } catch (wixError) {
          console.warn('Wix member fetch failed, using fallback data:', wixError);
        }

        // Fallback mock database
        const mockMembers: Record<string, Partial<EnrichedMember>> = {
          member1: {
            _id: 'member1',
            displayName: 'Sarah Johnson',
            profilePicture: 'https://placehold.co/200x200/722f37/f8f6f1?text=SJ',
            bio: 'Sarah has been performing with RAPA for over 8 years and brings passion and dedication to every role. She has played leading roles in Shakespeare classics and modern dramas alike.',
            yearsWithRapa: 8,
            currentRoles: [
              { memberId: 'member1', role: 'actor', specificRole: 'Lead Actress (Hamlet)', isActive: true }
            ]
          },
          member2: {
            _id: 'member2',
            displayName: 'Michael Chen',
            profilePicture: 'https://placehold.co/200x200/722f37/f8f6f1?text=MC',
            bio: 'Michael is a local favorite known for his comedic timing and versatile performances. He loves musical theater and improvisational shows.',
            yearsWithRapa: 5,
            currentRoles: [
              { memberId: 'member2', role: 'actor', specificRole: 'Supporting Actor (Hamlet)', isActive: true }
            ]
          },
          member3: {
            _id: 'member3',
            displayName: 'Emma Rodriguez',
            profilePicture: 'https://placehold.co/200x200/722f37/f8f6f1?text=ER',
            bio: 'Emma has directed over 20 productions and brings a unique creative vision to every show. She is committed to mentoring new talent in the Russell area.',
            yearsWithRapa: 12,
            currentRoles: [
              { memberId: 'member3', role: 'director', specificRole: 'Director (Hamlet)', isActive: true }
            ]
          },
          member4: {
            _id: 'member4',
            displayName: 'David Thompson',
            profilePicture: 'https://placehold.co/200x200/722f37/f8f6f1?text=DT',
            bio: 'David manages the business side of productions and ensures everything runs smoothly. From logistics to finance, he helps bring the theater board\'s vision to life.',
            yearsWithRapa: 6,
            currentRoles: [
              { memberId: 'member4', role: 'producer', specificRole: 'Producer (Hamlet)', isActive: true }
            ]
          }
        };

        const foundMock = mockMembers[id];
        if (foundMock) {
          setMember(foundMock as EnrichedMember);
        } else {
          setError('Person not found.');
        }
      } catch (err) {
        console.error('Error fetching member details:', err);
        setError('Failed to load details.');
      } finally {
        setLoading(false);
      }
    };

    fetchPersonDetails();
  }, [id, router.isReady]);

  if (loading) {
    return (
      <Layout title="Loading Profile - RAPA">
        <div className="loading-page" style={{ height: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="loading-spinner"></div>
          <p style={{ marginTop: '1rem', color: '#bfaab0' }}>Retrieving profiles...</p>
        </div>
      </Layout>
    );
  }

  if (error || !member) {
    return (
      <Layout title="Profile Not Found - RAPA">
        <div className="error-page" style={{ height: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '2.5rem' }}>Profile Not Found</h1>
          <p style={{ color: '#bfaab0', margin: '1rem 0 2rem' }}>{error || 'The requested member profile could not be located.'}</p>
          <Link href="/" className="cta-button" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Return to Home
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={`${member.displayName} - RAPA Profile`}>
      <div className="person-detail-page" style={{ padding: '8rem 2rem 4rem', minHeight: '85vh', background: 'var(--deep-purple)' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link href="/" style={{ color: 'var(--secondary-gold)', textDecoration: 'none', display: 'inline-block', marginBottom: '2rem', fontSize: '0.9rem' }}>
            ← Return to Home
          </Link>

          <div className="now-playing-container" style={{ padding: '0px' }}>
            <div className="now-playing-content" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3rem', flexWrap: 'wrap' }}>
              <div className="crew-member-card" style={{ padding: '0px', background: 'transparent', border: 'none', backdropFilter: 'none' }}>
                <div className="member-photo" style={{ width: '135px', height: '200px', margin: '0px' }}>
                  <img src={member.profilePicture} alt={member.displayName} className="thumbnail-img" />
                </div>
              </div>

              <div style={{ flex: '1', minWidth: '280px' }}>
                <span className="badge-now-playing" style={{ marginBottom: '1rem' }}>RAPA Contributor</span>
                <h1 className="now-playing-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{member.displayName}</h1>
                
                {member.yearsWithRapa && (
                  <p style={{ color: 'var(--secondary-gold)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    🏆 {member.yearsWithRapa} years with RAPA
                  </p>
                )}

                <p style={{ color: '#ebdbe0', lineHeight: '1.7', fontSize: '1.05rem', marginBottom: '2rem' }}>
                  {member.bio || 'No biography available.'}
                </p>

                {member.currentRoles && member.currentRoles.length > 0 && (
                  <div>
                    <h3 style={{ color: '#fff', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem', borderBottom: '1px solid rgba(212, 175, 55, 0.25)', paddingBottom: '0.5rem' }}>
                      Roles & Credits
                    </h3>
                    <ul style={{ listStyle: 'none', padding: '0' }}>
                      {member.currentRoles.map((role, idx) => (
                        <li key={idx} style={{ color: '#bfaab0', margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          🎭 <span style={{ fontWeight: 600, color: '#fff' }}>{role.specificRole}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
