import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getWixClient, extractEventData } from '../../lib/wix-client';
import { WixMember, MemberRole, EnrichedMember, getMembersByRole, getMembersByRoleWix } from '../../lib/member-types';
import Head from 'next/head';
import Link from 'next/link';

// Disable static generation for this dynamic page
export const getServerSideProps = async () => {
  return { props: {} };
};

interface Event {
  _id?: string;
  title?: string;
  description?: string;
  scheduling?: {
    config?: {
      startDate?: string;
      endDate?: string;
    };
  };
  location?: {
    name?: string;
    address?: string;
  };
  registration?: {
    pricing?: {
      price?: {
        value?: number;
        currency?: string;
      };
    };
  };
}

interface PerformanceCrew {
  actors: EnrichedMember[];
  directors: EnrichedMember[];
  producers: EnrichedMember[];
}

export default function PerformanceDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [event, setEvent] = useState<Event | null>(null);
  const [crew, setCrew] = useState<PerformanceCrew>({
    actors: [],
    directors: [],
    producers: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);  useEffect(() => {
    // Wait for router to be ready and ensure we have an id
    if (!router.isReady || !id || typeof id !== 'string') {
      if (!router.isReady) return; // Still loading router
      if (!id) {
        setError('No performance ID provided');
        setLoading(false);
        return;
      }
    }

    const fetchEventDetails = async () => {
      try {
        setError(null);
        setLoading(true);

        const wixClient = getWixClient();

        // Fetch actual event from Wix Events
        try {
          const eventData = await wixClient.events.getEvent(id as string);

          // Log the actual structure to help with debugging
          console.log('Wix Event Data Structure:', JSON.stringify(eventData, null, 2));

          // Use helper function to extract event data safely
          const extractedData = extractEventData(eventData);

          // Convert to our interface structure
          const convertedEvent: Event = {
            _id: extractedData._id,
            title: extractedData.title,
            description: extractedData.description,
            scheduling: {
              config: {
                startDate: extractedData.startDate,
                endDate: extractedData.endDate
              }
            },
            location: {
              name: extractedData.location.name,
              address: extractedData.location.address
            },
            registration: {
              pricing: {
                price: {
                  value: 25, // Default price - would be configured per event in Wix
                  currency: 'CAD'
                }
              }
            }
          };
          setEvent(convertedEvent);
          console.log('Successfully fetched and converted event from Wix:', convertedEvent);
        } catch (wixError) {
          console.warn('Failed to fetch event from Wix, using fallback data:', wixError);

          // Fallback event data for demo/development
          const fallbackEvent: Event = {
            _id: id as string,
            title: `Performance ${id}`,
            description: 'A spectacular performance showcasing the talents of our local artists. Join us for an unforgettable evening of entertainment.',
            scheduling: {
              config: {
                startDate: '2025-08-15T19:30:00.000Z',
                endDate: '2025-08-15T22:00:00.000Z'
              }
            },
            location: {
              name: 'Russell Theatre',
              address: '123 Main Street, Russell, ON'
            },
            registration: {
              pricing: {
                price: {
                  value: 25,
                  currency: 'CAD'
                }
              }
            }
          };
          setEvent(fallbackEvent);
        }

        // Fetch members and their roles for this performance
        try {
          // Try to get cast and crew from Wix first
          const [wixActors, wixDirectors, wixProducers] = await Promise.all([
            getMembersByRoleWix('actor'),
            getMembersByRoleWix('director'),
            getMembersByRoleWix('producer')
          ]);

          // Filter for this specific performance if performance ID matches
          const performanceId = id as string;

          const filteredActors = wixActors.filter(member =>
            member.currentRoles.some(role =>
              role.performanceId === performanceId || !role.performanceId
            )
          );

          const filteredDirectors = wixDirectors.filter(member =>
            member.currentRoles.some(role =>
              role.performanceId === performanceId || !role.performanceId
            )
          );

          const filteredProducers = wixProducers.filter(member =>
            member.currentRoles.some(role =>
              role.performanceId === performanceId || !role.performanceId
            )
          );

          if (filteredActors.length > 0 || filteredDirectors.length > 0 || filteredProducers.length > 0) {
            setCrew({
              actors: filteredActors,
              directors: filteredDirectors,
              producers: filteredProducers
            });
            setLoading(false);
            return;
          }
        } catch (wixError) {
          console.warn('Wix crew fetch failed, using demo data:', wixError);
        }

        // Fallback to demo data

        // Mock member roles data for demonstration
        const mockMembers: WixMember[] = [
          {
            _id: 'member1',
            profile: {
              firstName: 'Sarah',
              lastName: 'Johnson',
              picture: { url: 'https://via.placeholder.com/200x200/722f37/f8f6f1?text=SJ' }
            },
            customFields: {
              bio: 'Sarah has been performing with RAPA for over 8 years and brings passion and dedication to every role.',
              yearsWithRapa: 8
            }
          },
          {
            _id: 'member2',
            profile: {
              firstName: 'Michael',
              lastName: 'Chen'
            },
            customFields: {
              bio: 'Michael is a local favorite known for his comedic timing and versatile performances.',
              yearsWithRapa: 5
            }
          },
          {
            _id: 'member3',
            profile: {
              firstName: 'Emma',
              lastName: 'Rodriguez'
            },
            customFields: {
              bio: 'Emma has directed over 20 productions and brings a unique vision to every show.',
              yearsWithRapa: 12
            }
          },
          {
            _id: 'member4',
            profile: {
              firstName: 'David',
              lastName: 'Thompson'
            },
            customFields: {
              bio: 'David manages the business side of productions and ensures everything runs smoothly.',
              yearsWithRapa: 6
            }
          }
        ];

        const mockRoles: MemberRole[] = [
          {
            memberId: 'member1',
            role: 'actor',
            specificRole: 'Lead Actress',
            performanceId: id as string,
            isActive: true
          },
          {
            memberId: 'member2',
            role: 'actor',
            specificRole: 'Supporting Actor',
            performanceId: id as string,
            isActive: true
          },
          {
            memberId: 'member3',
            role: 'director',
            specificRole: 'Director',
            performanceId: id as string,
            isActive: true
          },
          {
            memberId: 'member4',
            role: 'producer',
            specificRole: 'Producer',
            performanceId: id as string,
            isActive: true
          }
        ];

        // Get cast and crew for this performance
        const actors = getMembersByRole(mockMembers, mockRoles, 'actor', id as string);
        const directors = getMembersByRole(mockMembers, mockRoles, 'director', id as string);
        const producers = getMembersByRole(mockMembers, mockRoles, 'producer', id as string);

        setCrew({
          actors,
          directors,
          producers
        });
      } catch (error) {
        console.error('Error fetching event details:', error);
        setError('Failed to load performance details.');
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [id, router.isReady]);

  if (loading) {
    return (
      <div className="loading-page">
        <div className="loading-spinner"></div>
        <p>Loading performance details...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="error-page">
        <h1>Performance Not Found</h1>
        <p>{error || 'The requested performance could not be found.'}</p>
        <Link href="/" className="back-button">
          Return to Home
        </Link>
      </div>
    );
  }

  // Determine event type
  let eventType = "Live Performance";
  let eventIcon = "🎭";

  if (event.title?.toLowerCase().includes("murder") || event.title?.toLowerCase().includes("mystery")) {
    eventType = "Murder Mystery";
    eventIcon = "🔍";
  } else if (event.title?.toLowerCase().includes("trivia")) {
    eventType = "Trivia Night";
    eventIcon = "🧠";
  }

  return (
    <>
      <Head>
        <title>{event.title} - RAPA</title>
        <meta name="description" content={event.description || `${event.title} - Russell Association for the Performing Arts`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="performance-detail-page">
        {/* Navigation */}
        <nav className="performance-nav">
          <div className="container">
            <Link href="/" className="back-link">
              ← Back to All Performances
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="performance-hero">
          <div className="container">
            <div className="performance-hero-content">
              <div className="performance-category">
                <span className="category-icon">{eventIcon}</span>
                <span className="category-text">{eventType}</span>
              </div>
              <h1 className="performance-title">{event.title}</h1>
              {event.description && (
                <p className="performance-description">{event.description}</p>
              )}

              <div className="performance-details-grid">
                {event.scheduling?.config?.startDate && (
                  <div className="detail-item">
                    <h3>Date & Time</h3>
                    <p className="detail-date">
                      {new Date(event.scheduling.config.startDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="detail-time">
                      {new Date(event.scheduling.config.startDate).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                )}

                {event.location && (
                  <div className="detail-item">
                    <h3>Venue</h3>
                    <p className="detail-venue">{event.location.name}</p>
                    {event.location.address && (
                      <p className="detail-address">{event.location.address}</p>
                    )}
                  </div>
                )}

                <div className="detail-item">
                  <h3>Tickets</h3>
                  <button className="ticket-button">
                    Reserve Your Seats
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* About Section */}
        {event.description && (
          <section className="about-performance">
            <div className="container">
              <h2 className="section-title">About This Performance</h2>
              <div className="about-content">
                <p className="performance-description-full">{event.description}</p>
              </div>
            </div>
          </section>
        )}

        {/* Cast & Crew Section */}
        <main className="performance-content">
          <div className="container">
            {/* Directors */}
            {crew.directors.length > 0 && (
              <section className="crew-section">
                <h2 className="section-title">Direction</h2>
                <div className="crew-grid">
                  {crew.directors.map((member) => (
                    <div key={member._id} className="crew-member-card">
                      <div className="member-photo">
                        <img src={member.profilePicture} alt={member.displayName} />
                      </div>
                      <div className="member-info">
                        <h3 className="member-name">{member.displayName}</h3>
                        <p className="member-role">
                          {member.currentRoles.find(r => r.role === 'director')?.specificRole || 'Director'}
                        </p>
                        {member.bio && <p className="member-bio">{member.bio}</p>}
                        {member.yearsWithRapa && (
                          <p className="member-experience">{member.yearsWithRapa} years with RAPA</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Cast */}
            {crew.actors.length > 0 && (
              <section className="crew-section">
                <h2 className="section-title">Cast</h2>
                <div className="crew-grid">
                  {crew.actors.map((member) => (
                    <div key={member._id} className="crew-member-card">
                      <div className="member-photo">
                        <img src={member.profilePicture} alt={member.displayName} />
                      </div>
                      <div className="member-info">
                        <h3 className="member-name">{member.displayName}</h3>
                        <p className="member-role">
                          {member.currentRoles.find(r => r.role === 'actor')?.specificRole || 'Actor'}
                        </p>
                        {member.bio && <p className="member-bio">{member.bio}</p>}
                        {member.yearsWithRapa && (
                          <p className="member-experience">{member.yearsWithRapa} years with RAPA</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Producers */}
            {crew.producers.length > 0 && (
              <section className="crew-section">
                <h2 className="section-title">Production</h2>
                <div className="crew-grid">
                  {crew.producers.map((member) => (
                    <div key={member._id} className="crew-member-card">
                      <div className="member-photo">
                        <img src={member.profilePicture} alt={member.displayName} />
                      </div>
                      <div className="member-info">
                        <h3 className="member-name">{member.displayName}</h3>
                        <p className="member-role">
                          {member.currentRoles.find(r => r.role === 'producer')?.specificRole || 'Producer'}
                        </p>
                        {member.bio && <p className="member-bio">{member.bio}</p>}
                        {member.yearsWithRapa && (
                          <p className="member-experience">{member.yearsWithRapa} years with RAPA</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="performance-footer">
          <div className="container">
            <div className="footer-content">
              <p>&copy; 2025 Russell Association for the Performing Arts</p>
              <Link href="/" className="footer-link">
                View All Performances
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
