import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getWixClient, extractEventData, getPerformanceType } from '../../lib/wix-client';
import { WixMember, MemberRole, EnrichedMember, getMembersByRole, getMembersByRoleWix } from '../../lib/member-types';
import Layout from '../../components/Layout';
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
  mainImage?: string;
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
  photos?: string[];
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
  const [error, setError] = useState<string | null>(null);

  const mockGallery = [
    'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1516307364728-22f127e72b4f?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1503095391755-14144b6969FC?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400'
  ];

  useEffect(() => {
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
            mainImage: extractedData.mainImage,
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
            },
            photos: id.startsWith('past-') ? mockGallery : undefined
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
            mainImage: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=1200',
            scheduling: {
              config: {
                startDate: '2026-08-15T19:30:00.000Z',
                endDate: '2026-08-15T22:00:00.000Z'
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
            },
            photos: id.startsWith('past-') ? mockGallery : undefined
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
              picture: { url: 'https://placehold.co/200x200/722f37/f8f6f1?text=SJ' }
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

  const details = getPerformanceType(event);
  const eventImage = event.mainImage || details.fallbackImage;
  const combinedCrew = [...crew.directors, ...crew.producers];

  const duplicateSet = (arr: any[]) => {
    if (!arr || arr.length === 0) return [];
    let result = [...arr];
    while (result.length < 24) {
      result = [...result, ...arr];
    }
    return result;
  };

  return (
    <Layout title={`${event.title} - RAPA`} showFooter={false}>
      <div className="home-unscrollable-wrapper">
        
        {/* Stage Marquee Component with dynamic performance background image */}
        <header className={`stage-marquee ${event?.photos && event.photos.length > 0 ? 'has-photos-layout' : ''}`} style={{ backgroundImage: `url(${eventImage})` }}>
          <div className="stage-spotlight-beam beam-left" />
          <div className="stage-spotlight-beam beam-right" />

          {/* Center Details Card */}
          <div className="now-playing-wrapper">
            <div className="now-playing-container">
              <div className="now-playing-content">
                <span className="badge-now-playing">{eventType}</span>
                <h1 className="now-playing-title">{event.title}</h1>
                <p className="now-playing-desc">{event.description}</p>
                
                {event.location?.name && (
                  <div className="now-playing-location">
                    <span>📍 {event.location.name}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Showtime slots as CTA buttons outside, under, aligned to the right */}
            {event.scheduling?.config?.startDate && (
              <div className="showtime-slots-container-outside">
                {[
                  (() => {
                    const d = new Date(event.scheduling.config.startDate);
                    return d;
                  })(),
                  (() => {
                    const d = new Date(event.scheduling.config.startDate);
                    d.setDate(d.getDate() + 1);
                    return d;
                  })(),
                  (() => {
                    const d = new Date(event.scheduling.config.startDate);
                    d.setDate(d.getDate() + 2);
                    d.setHours(14, 0, 0, 0); // Sunday Matinee at 2:00 PM
                    return d;
                  })()
                ].map((date, idx) => {
                  const dayName = date.toLocaleDateString([], { weekday: 'short' });
                  const monthDay = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
                  const year = date.getFullYear();
                  const timeStr = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
                  return (
                    <div key={idx} className="showtime-slot-card-button" style={{ border: '1px solid rgba(212, 175, 55, 0.25)' }}>
                      <span className="slot-single-line">
                        {dayName}, {monthDay}, {year} <span className="slot-time-part">{timeStr}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Rotating horizontal gallery stream for past productions / shows with photos */}
          {event?.photos && event.photos.length > 0 && (
            <div className="rotating-gallery-wrapper">
              <div className="rotating-gallery-track">
                {[...event.photos, ...event.photos, ...event.photos].map((imgUrl, idx) => (
                  <div key={idx} className="gallery-slide">
                    <img src={imgUrl} alt="Performance Snapshot" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Double Cast & Crew Sliding Panels at the Bottom */}
          <div className="cast-crew-sliders-container">
            {crew.actors.length > 0 && (
              <div className="slider-wrapper track-left-to-right">
                <span className="slider-track-label">Cast</span>
                <div className="slider-track-track">
                  {duplicateSet(crew.actors).map((member, idx) => (
                    <Link 
                      key={`${member._id}-cast-${idx}`} 
                      href={`/person/${member._id}`}
                      className="thumbnail-card" 
                      title={`${member.displayName} - ${member.currentRoles.find(r => r.role === 'actor')?.specificRole || 'Actor'}`}
                    >
                      <img src={member.profilePicture} alt={member.displayName} className="thumbnail-img" />
                      <div className="thumbnail-hover-overlay">
                        <span className="thumbnail-title">{member.displayName}</span>
                        <span style={{ fontSize: '0.65rem', color: '#d4af37', display: 'block', marginTop: '0.2rem' }}>
                          {member.currentRoles.find(r => r.role === 'actor')?.specificRole || 'Actor'}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {combinedCrew.length > 0 && (
              <div className="slider-wrapper track-right-to-left">
                <span className="slider-track-label">Production</span>
                <div className="slider-track-track">
                  {duplicateSet(combinedCrew).map((member, idx) => {
                    const roleStr = member.currentRoles.find(r => r.role === 'director' || r.role === 'producer')?.specificRole || 'Crew';
                    return (
                      <Link 
                        key={`${member._id}-crew-${idx}`} 
                        href={`/person/${member._id}`}
                        className="thumbnail-card" 
                        title={`${member.displayName} - ${roleStr}`}
                      >
                        <img src={member.profilePicture} alt={member.displayName} className="thumbnail-img" />
                        <div className="thumbnail-hover-overlay">
                          <span className="thumbnail-title">{member.displayName}</span>
                          <span style={{ fontSize: '0.65rem', color: '#d4af37', display: 'block', marginTop: '0.2rem' }}>
                            {roleStr}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </header>
      </div>
    </Layout>
  );
}
