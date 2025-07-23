import { useState, useEffect } from 'react';
import { getWixClient } from '../lib/wix-client';
import { getMembersByRoleWix, WixMember, MemberRole, EnrichedMember, getBoardMembers } from '../lib/member-types';
import Head from 'next/head';
import Link from 'next/link';

// Disable static generation for this dynamic page
export const getServerSideProps = async () => {
  return { props: {} };
};

interface Member {
  _id: string;
  profile?: {
    nickname?: string;
    firstName?: string;
    lastName?: string;
    picture?: {
      url: string;
    };
  };
  customFields?: {
    [key: string]: any;
  };
}

interface BoardMember {
  id: string;
  name: string;
  position: string;
  bio?: string;
  picture?: string;
  email?: string;
  yearsServed?: number;
}

interface BoardComposition {
  executives: EnrichedMember[];
  directors: EnrichedMember[];
}

export default function BoardPage() {
  const [boardComposition, setBoardComposition] = useState<BoardComposition>({
    executives: [],
    directors: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBoardMembers = async () => {
      try {
        setError(null);

        // Try to fetch from Wix first
        try {
          const wixBoardMembers = await getMembersByRoleWix('board_member');

          if (wixBoardMembers.length > 0) {
            // Successfully got data from Wix
            const executives = wixBoardMembers.filter(member =>
              member.currentRoles.some(role =>
                role.role === 'board_member' &&
                role.specificRole &&
                ['President', 'Vice President', 'Secretary', 'Treasurer'].includes(role.specificRole)
              )
            );

            const directors = wixBoardMembers.filter(member =>
              member.currentRoles.some(role =>
                role.role === 'board_member' &&
                role.specificRole &&
                !['President', 'Vice President', 'Secretary', 'Treasurer'].includes(role.specificRole)
              )
            );

            setBoardComposition({ executives, directors });
            setLoading(false);
            return;
          }
        } catch (wixError) {
          console.warn('Wix board member fetch failed, using demo data:', wixError);
        }

        // Fallback to demo data
        const wixClient = getWixClient();

        // In production, you would fetch from Wix:
        // const membersData = await (wixClient as any).members.queryMembers().find();
        // const rolesData = await (wixClient as any).data.query('MemberRoles').find();

        // Mock Wix members data for demonstration
        const mockMembers: WixMember[] = [
          {
            _id: 'board1',
            profile: {
              firstName: 'Margaret',
              lastName: 'Wilson',
              picture: { url: 'https://via.placeholder.com/200x200/722f37/f8f6f1?text=MW' }
            },
            contactDetails: {
              emails: ['president@rapa-russell.ca']
            },
            customFields: {
              bio: 'Margaret has been leading RAPA for over 6 years, bringing her extensive background in community theater and arts administration to guide our organization\'s growth and artistic vision.',
              yearsWithRapa: 6
            }
          },
          {
            _id: 'board2',
            profile: {
              firstName: 'James',
              lastName: 'Patterson'
            },
            contactDetails: {
              emails: ['vicepresident@rapa-russell.ca']
            },
            customFields: {
              bio: 'James supports our programming initiatives and has been instrumental in developing our murder mystery dinner series. His business acumen helps ensure RAPA\'s financial stability.',
              yearsWithRapa: 4
            }
          },
          {
            _id: 'board3',
            profile: {
              firstName: 'Linda',
              lastName: 'Chen'
            },
            contactDetails: {
              emails: ['secretary@rapa-russell.ca']
            },
            customFields: {
              bio: 'Linda maintains our organizational records and coordinates communications. Her attention to detail and organizational skills keep RAPA running smoothly.',
              yearsWithRapa: 3
            }
          },
          {
            _id: 'board4',
            profile: {
              firstName: 'Robert',
              lastName: 'Thompson'
            },
            contactDetails: {
              emails: ['treasurer@rapa-russell.ca']
            },
            customFields: {
              bio: 'Robert oversees our financial operations and budgeting. His expertise in accounting ensures transparent and responsible financial management for all our productions.',
              yearsWithRapa: 5
            }
          },
          {
            _id: 'board5',
            profile: {
              firstName: 'Sarah',
              lastName: 'Rodriguez'
            },
            contactDetails: {
              emails: ['artistic@rapa-russell.ca']
            },
            customFields: {
              bio: 'Sarah guides our creative vision and oversees all artistic aspects of our productions. Her passion for community theater shines through in every performance we produce.',
              yearsWithRapa: 4
            }
          },
          {
            _id: 'board6',
            profile: {
              firstName: 'Michael',
              lastName: 'Johnson'
            },
            contactDetails: {
              emails: ['marketing@rapa-russell.ca']
            },
            customFields: {
              bio: 'Michael leads our marketing efforts and community outreach. His creative campaigns help bring new audiences to our performances and events.',
              yearsWithRapa: 2
            }
          }
        ];

        const mockRoles: MemberRole[] = [
          { memberId: 'board1', role: 'board_member', specificRole: 'President', isActive: true },
          { memberId: 'board2', role: 'board_member', specificRole: 'Vice President', isActive: true },
          { memberId: 'board3', role: 'board_member', specificRole: 'Secretary', isActive: true },
          { memberId: 'board4', role: 'board_member', specificRole: 'Treasurer', isActive: true },
          { memberId: 'board5', role: 'board_member', specificRole: 'Artistic Director', isActive: true },
          { memberId: 'board6', role: 'board_member', specificRole: 'Marketing Director', isActive: true }
        ];

        // Get organized board composition
        const composition = getBoardMembers(mockMembers, mockRoles);
        setBoardComposition(composition);
      } catch (error) {
        console.error('Error fetching board members:', error);
        setError('Failed to load board members.');
      } finally {
        setLoading(false);
      }
    };

    fetchBoardMembers();
  }, []);

  if (loading) {
    return (
      <div className="loading-page">
        <div className="loading-spinner"></div>
        <p>Loading board members...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-page">
        <h1>Error</h1>
        <p>{error}</p>
        <Link href="/" className="back-button">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Board of Directors - RAPA</title>
        <meta name="description" content="Meet the dedicated board members who guide the Russell Association for the Performing Arts." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="board-page">
        {/* Navigation */}
        <nav className="board-nav">
          <div className="container">
            <Link href="/" className="back-link">
              ← Back to Home
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="board-hero">
          <div className="container">
            <div className="board-hero-content">
              <h1 className="board-title">Board of Directors</h1>
              <p className="board-subtitle">
                Meet the dedicated volunteers who guide RAPA's mission to bring
                exceptional performing arts to our community.
              </p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="board-content">
          {/* Executive Team */}
          <section className="executive-section">
            <div className="container">
              <h2 className="section-title">Executive Team</h2>
              <div className="executive-grid">
                {boardComposition.executives.map((member) => (
                  <div key={member._id} className="board-member-card executive">
                    <div className="member-photo">
                      <img
                        src={member.profilePicture}
                        alt={`${member.displayName} - ${member.currentRoles.find(r => r.role === 'board_member')?.specificRole}`}
                      />
                    </div>
                    <div className="member-info">
                      <h3 className="member-name">{member.displayName}</h3>
                      <p className="member-position">
                        {member.currentRoles.find(r => r.role === 'board_member')?.specificRole}
                      </p>
                      {member.yearsWithRapa && (
                        <p className="member-tenure">{member.yearsWithRapa} years of service</p>
                      )}
                      {member.bio && <p className="member-bio">{member.bio}</p>}
                      {member.contactDetails?.emails?.[0] && (
                        <a href={`mailto:${member.contactDetails.emails[0]}`} className="member-email">
                          {member.contactDetails.emails[0]}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Other Board Members */}
          {boardComposition.directors.length > 0 && (
            <section className="directors-section">
              <div className="container">
                <h2 className="section-title">Directors</h2>
                <div className="directors-grid">
                  {boardComposition.directors.map((member) => (
                    <div key={member._id} className="board-member-card">
                      <div className="member-photo">
                        <img
                          src={member.profilePicture}
                          alt={`${member.displayName} - ${member.currentRoles.find(r => r.role === 'board_member')?.specificRole}`}
                        />
                      </div>
                      <div className="member-info">
                        <h3 className="member-name">{member.displayName}</h3>
                        <p className="member-position">
                          {member.currentRoles.find(r => r.role === 'board_member')?.specificRole}
                        </p>
                        {member.yearsWithRapa && (
                          <p className="member-tenure">{member.yearsWithRapa} years of service</p>
                        )}
                        {member.bio && <p className="member-bio">{member.bio}</p>}
                        {member.contactDetails?.emails?.[0] && (
                          <a href={`mailto:${member.contactDetails.emails[0]}`} className="member-email">
                            {member.contactDetails.emails[0]}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Board Information */}
          <section className="board-info-section">
            <div className="container">
              <div className="board-info-grid">
                <div className="info-card">
                  <div className="info-icon">📋</div>
                  <h3>Board Meetings</h3>
                  <p>Our board meets monthly on the first Tuesday of each month at 7:00 PM. Community members are welcome to attend.</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">🤝</div>
                  <h3>Join Our Team</h3>
                  <p>Interested in serving on the board? We welcome dedicated volunteers who share our passion for the performing arts.</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">📧</div>
                  <h3>Contact the Board</h3>
                  <p>Have questions or suggestions? Reach out to our board at <a href="mailto:board@rapa-russell.ca">board@rapa-russell.ca</a></p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="board-footer">
          <div className="container">
            <div className="footer-content">
              <Link href="/" className="footer-link">Return to Home</Link>
              <Link href="/contact" className="footer-link">Contact Us</Link>
              <Link href="/about" className="footer-link">About RAPA</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
