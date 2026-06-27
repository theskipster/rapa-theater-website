import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getWixClient, extractEventData, getPerformanceType } from '../lib/wix-client';
import Link from 'next/link';

interface Event {
  _id: string;
  title: string;
  description?: string;
  mainImage?: string;
  scheduling?: {
    config?: {
      startDate: string;
    };
  };
  location?: {
    name: string;
  };
}

// Client-side countdown widget component
function Countdown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!timeLeft) {
    return <div className="countdown-label">Happening Live / Show Concluded</div>;
  }

  return (
    <div className="countdown-widget">
      <div className="countdown-label">Curtain Rises In</div>
      <div className="countdown-digits">
        <div className="countdown-unit">
          <span>{String(timeLeft.days).padStart(2, '0')}</span>
          <span className="countdown-unit-label">Days</span>
        </div>
        <div className="countdown-unit">
          <span>{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="countdown-unit-label">Hrs</span>
        </div>
        <div className="countdown-unit">
          <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="countdown-unit-label">Mins</span>
        </div>
        <div className="countdown-unit">
          <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="countdown-unit-label">Secs</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Scroll reveal setup
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05 }
    );

    const targets = document.querySelectorAll('.reveal-on-scroll');
    targets.forEach((target) => observer.observe(target));

    return () => {
      targets.forEach((target) => observer.unobserve(target));
    };
  }, [loading, events]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setError(null);
        const wixClient = getWixClient();
        const eventsResponse = await wixClient.events.queryEvents().find();
        
        const convertedEvents: Event[] = (eventsResponse.items || []).map((wixEvent: any) => {
          const eventData = extractEventData(wixEvent);
          return {
            _id: eventData._id,
            title: eventData.title,
            description: eventData.description,
            mainImage: eventData.mainImage,
            scheduling: {
              config: {
                startDate: eventData.startDate
              }
            },
            location: {
              name: eventData.location.name
            }
          };
        });

        // Sort events by starting date ascending
        convertedEvents.sort((a, b) => {
          const dateA = a.scheduling?.config?.startDate ? new Date(a.scheduling.config.startDate).getTime() : 0;
          const dateB = b.scheduling?.config?.startDate ? new Date(b.scheduling.config.startDate).getTime() : 0;
          return dateA - dateB;
        });

        setEvents(convertedEvents);
      } catch (error) {
        console.error('Error fetching events from Wix:', error);
        
        // Fallback to future dated demo events
        const demoEvents: Event[] = [
          {
            _id: 'demo-live-performance',
            title: 'Hamlet - A Shakespeare Classic',
            description: 'Experience the timeless tragedy of Hamlet in our stunning production featuring local talent.',
            scheduling: {
              config: {
                startDate: '2026-08-15T19:30:00.000Z'
              }
            },
            location: {
              name: 'Russell Theatre'
            }
          },
          {
            _id: 'demo-murder-mystery',
            title: 'Murder at the Manor - Interactive Dinner',
            description: 'Join us for an evening of mystery, fine dining, and audience participation.',
            scheduling: {
              config: {
                startDate: '2026-09-12T18:00:00.000Z'
              }
            },
            location: {
              name: 'Russell Community Center'
            }
          },
          {
            _id: 'demo-trivia-night',
            title: 'RAPA Trivia Night - Test Your Knowledge',
            description: 'A fun evening of trivia covering theater, music, and general knowledge.',
            scheduling: {
              config: {
                startDate: '2026-07-30T19:00:00.000Z'
              }
            },
            location: {
              name: 'Russell Library'
            }
          }
        ];

        setEvents(demoEvents);
        setError('Using demo events. Configure Wix Events to see live data.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Split events: First one is active / primary, rest are upcoming
  const primaryShow = events[0];
  const upcomingShows = events.slice(1);
  const primaryShowImage = primaryShow 
    ? (primaryShow.mainImage || getPerformanceType(primaryShow).fallbackImage)
    : '';

  // Past productions list
  const pastShows = [
    {
      _id: 'past-macbeth',
      title: 'Macbeth',
      mainImage: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&q=80&w=400',
      type: 'Play'
    },
    {
      _id: 'past-chicago',
      title: 'Chicago',
      mainImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=400',
      type: 'Musical'
    }
  ];

  return (
    <Layout title="RAPA - Show Marquee" showFooter={false}>
      <div className="home-unscrollable-wrapper">
        
        {/* Stage Marquee Component with dynamic performance background image */}
        <header className="stage-marquee" style={{ backgroundImage: `url(${primaryShowImage})` }}>
          <div className="stage-spotlight-beam beam-left" />
          <div className="stage-spotlight-beam beam-right" />

          {loading ? (
            <div className="loading-state" style={{ color: '#fff', padding: '3rem' }}>
              <div className="loading-spinner"></div>
              <p>Preparing the Stage...</p>
            </div>
          ) : primaryShow ? (
            <>
              {/* Past Shows Thumbnails Overlaid at Bottom Left */}
              {pastShows.length > 0 && (
                <div className="hero-past-thumbnails">
                  <span className="thumbnails-label left-label">Past Productions</span>
                  <div className="thumbnails-row">
                    {pastShows.map((show) => {
                      return (
                        <Link href={`/performance/${show._id}`} key={show._id} className="thumbnail-card" title={show.title}>
                          <img src={show.mainImage} alt={show.title} className="thumbnail-img" />
                          <div className="thumbnail-hover-overlay">
                            <span className="thumbnail-title">{show.title}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="now-playing-wrapper">
                <div className="now-playing-container">
                  <div className="now-playing-content">
                    <span className="badge-now-playing">Next Performance</span>
                    <h1 className="now-playing-title">{primaryShow.title}</h1>
                    <p className="now-playing-desc">{primaryShow.description}</p>
                    
                    {primaryShow.scheduling?.config?.startDate && (
                      <Countdown targetDate={primaryShow.scheduling.config.startDate} />
                    )}

                    {primaryShow.location?.name && (
                      <div className="now-playing-location">
                        <span>📍 {primaryShow.location.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Showtime slots as CTA buttons outside, under, aligned to the right */}
                {primaryShow.scheduling?.config?.startDate && (
                  <div className="showtime-slots-container-outside">
                    {[
                      (() => {
                        const d = new Date(primaryShow.scheduling.config.startDate);
                        return d;
                      })(),
                      (() => {
                        const d = new Date(primaryShow.scheduling.config.startDate);
                        d.setDate(d.getDate() + 1);
                        return d;
                      })(),
                      (() => {
                        const d = new Date(primaryShow.scheduling.config.startDate);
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
                        <Link 
                          key={idx} 
                          href={`/performance/${primaryShow._id}?time=${encodeURIComponent(timeStr)}&date=${encodeURIComponent(monthDay)}`} 
                          className="showtime-slot-card-button"
                        >
                          <span className="slot-single-line">
                            {dayName}, {monthDay}, {year} <span className="slot-time-part">{timeStr}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Upcoming Shows Thumbnails Overlaid at Bottom Right */}
              {upcomingShows.length > 0 && (
                <div className="hero-upcoming-thumbnails">
                  <span className="thumbnails-label">Upcoming Shows</span>
                  <div className="thumbnails-row">
                    {upcomingShows.map((show) => {
                      const details = getPerformanceType(show);
                      const showImg = show.mainImage || details.fallbackImage;
                      return (
                        <Link href={`/performance/${show._id}`} key={show._id} className="thumbnail-card" title={show.title}>
                          <img src={showImg} alt={show.title} className="thumbnail-img" />
                          <div className="thumbnail-hover-overlay">
                            <span className="thumbnail-title">{show.title}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="no-events" style={{ position: 'relative', zIndex: 10 }}>
              <div className="no-events-icon">🎭</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '2.5rem' }}>Stage is Dark</h2>
              <p style={{ color: '#bfaab0' }}>New performances are being rehearsed. Check back soon!</p>
            </div>
          )}
        </header>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  return {
    props: {},
  };
}
