import { useState, useEffect } from 'react';
import { getWixClient, extractEventData, getPerformanceType } from '../lib/wix-client';
import Head from 'next/head';
import Link from 'next/link';

interface Event {
  _id: string;
  title: string;
  description?: string;
  scheduling?: {
    config?: {
      startDate: string;
    };
  };
  location?: {
    name: string;
  };
}

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setError(null);
        const wixClient = getWixClient();

        // Fetch events from Wix Events API
        const eventsResponse = await wixClient.events.queryEvents().find();
        console.log('Wix Events Response:', eventsResponse);

        // Convert Wix events to our expected format using helper function
        const convertedEvents: Event[] = (eventsResponse.items || []).map((wixEvent: any) => {
          const eventData = extractEventData(wixEvent);
          return {
            _id: eventData._id,
            title: eventData.title,
            description: eventData.description,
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

        setEvents(convertedEvents);
        console.log('Successfully fetched and converted events:', convertedEvents);
      } catch (error) {
        console.error('Error fetching events from Wix:', error);

        // Fallback to demo events for development
        const demoEvents: Event[] = [
          {
            _id: 'demo-live-performance',
            title: 'Hamlet - A Shakespeare Classic',
            description: 'Experience the timeless tragedy of Hamlet in our stunning production featuring local talent.',
            scheduling: {
              config: {
                startDate: '2025-08-15T19:30:00.000Z'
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
                startDate: '2025-09-12T18:00:00.000Z'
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
                startDate: '2025-07-30T19:00:00.000Z'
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

  return (
    <>
      <Head>
        <title>RAPA - Russell Association for the Performing Arts</title>
        <meta name="description" content="Russell Association for the Performing Arts - Experience the magic of live theater and performance in Russell, Ontario." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="site-wrapper">
        {/* Hero Header with Logo */}
        <header className="hero-header">
          <div className="hero-content">
            <div className="logo-container">
              <img src="/logo.png" alt="RAPA Logo" className="logo" />
            </div>
            <h1 className="site-title">Russell Association for the Performing Arts</h1>
            <p className="site-tagline">Where Stories Come to Life</p>
            <div className="hero-decoration"></div>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {/* Performance Types Section */}
          <section className="performance-types">
            <div className="container">
              <div className="section-header">
                <h2>Our Performances</h2>
                <p>Three unique entertainment experiences await you</p>
              </div>

              <div className="performance-grid">
                <div className="performance-type-card">
                  <div className="performance-icon">🎭</div>
                  <h3>Live Performances</h3>
                  <p>Experience the magic of live theater with our full-scale dramatic productions, musicals, and classic plays performed by talented local artists.</p>
                  <div className="performance-features">
                    <span>• Full Productions</span>
                    <span>• Professional Sets</span>
                    <span>• Live Orchestra</span>
                  </div>
                </div>

                <div className="performance-type-card">
                  <div className="performance-icon">🔍</div>
                  <h3>Murder Mystery Dinners</h3>
                  <p>Enjoy an evening of intrigue, fine dining, and interactive entertainment where you become part of the story and help solve the mystery.</p>
                  <div className="performance-features">
                    <span>• Interactive Theater</span>
                    <span>• Gourmet Dinner</span>
                    <span>• Audience Participation</span>
                  </div>
                </div>

                <div className="performance-type-card">
                  <div className="performance-icon">🧠</div>
                  <h3>Trivia Nights</h3>
                  <p>Test your knowledge in a fun, social atmosphere with themed trivia questions, prizes, and an evening of friendly competition.</p>
                  <div className="performance-features">
                    <span>• Themed Questions</span>
                    <span>• Team Competition</span>
                    <span>• Great Prizes</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Events Section */}
          <section className="featured-events">
            <div className="container">
              <div className="section-header">
                <h2>Upcoming Events</h2>
                <p>Don't miss our latest shows and special events</p>
              </div>

              {loading ? (
                <div className="loading-state">
                  <div className="loading-spinner"></div>
                  <p>Loading performances...</p>
                </div>
              ) : error ? (
                <div className="error-state">
                  <p>{error}</p>
                </div>
              ) : events.length > 0 ? (
                <div className="events-showcase">
                  {events.map((event, index) => {
                    // Determine event type using helper function
                    const performanceType = getPerformanceType(event);

                    return (
                      <Link key={event._id} href={`/performance/${event._id}`}>
                        <div className={`event-card ${index === 0 ? 'featured' : ''}`}>
                          <div className="event-image-placeholder">
                            <div className="event-overlay">
                              <span className="event-category">{performanceType.type}</span>
                            </div>
                            <div className="event-type-icon">{performanceType.icon}</div>
                          </div>
                          <div className="event-content">
                            <h3 className="event-title">{event.title}</h3>
                            {event.description && <p className="event-description">{event.description}</p>}
                            <div className="event-meta">
                              {event.scheduling?.config?.startDate && (
                                <div className="event-date">
                                  <span className="date-day">{new Date(event.scheduling.config.startDate).getDate()}</span>
                                  <span className="date-month">{new Date(event.scheduling.config.startDate).toLocaleDateString('en-US', { month: 'short' })}</span>
                                </div>
                              )}
                              <div className="event-details">
                                {event.scheduling?.config?.startDate && (
                                  <p className="event-time">
                                    {new Date(event.scheduling.config.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </p>
                                )}
                                {event.location?.name && (
                                  <p className="event-venue">{event.location.name}</p>
                                )}
                              </div>
                            </div>
                            <button className="cta-button">View Details</button>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="no-events">
                  <div className="no-events-icon">🎭</div>
                  <h3>No Current Performances</h3>
                  <p>New shows coming soon! Stay tuned for exciting announcements.</p>
                </div>
              )}
            </div>
          </section>

          {/* About Section - Redesigned */}
          <section className="about-section">
            <div className="container">
              <div className="about-grid">
                <div className="about-content">
                  <h2>Our Story</h2>
                  <p className="about-lead">
                    For over a decade, the Russell Association for the Performing Arts has been
                    bringing diverse entertainment experiences to our community.
                  </p>
                  <p>
                    From full-scale theatrical productions to interactive murder mystery dinners
                    and engaging trivia nights, we create memorable experiences that bring people
                    together through the arts.
                  </p>
                  <div className="about-actions">
                    <Link href="/board" className="about-cta">
                      Meet Our Board
                    </Link>
                  </div>
                  <div className="stats-grid">
                    <div className="stat">
                      <span className="stat-number">3</span>
                      <span className="stat-label">Event Types</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">50+</span>
                      <span className="stat-label">Productions</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">1000+</span>
                      <span className="stat-label">Guests Entertained</span>
                    </div>
                  </div>
                </div>
                <div className="about-visual">
                  <div className="visual-element">
                    <div className="spotlight"></div>
                    <div className="stage-curtain"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Blog Preview Section */}
          <section className="blog-preview-section">
            <div className="container">
              <div className="section-header">
                <h2>Latest from RAPA</h2>
                <p>Stay updated with behind-the-scenes stories, performer spotlights, and community news</p>
              </div>
              <div className="blog-preview-content">
                <div className="blog-preview-card">
                  <div className="blog-card-icon">📝</div>
                  <h3>Behind the Scenes</h3>
                  <p>Get exclusive insights into our production process, from script to stage.</p>
                </div>
                <div className="blog-preview-card">
                  <div className="blog-card-icon">🌟</div>
                  <h3>Performer Spotlights</h3>
                  <p>Meet our talented cast and crew members and learn their inspiring stories.</p>
                </div>
                <div className="blog-preview-card">
                  <div className="blog-card-icon">🎭</div>
                  <h3>Community Updates</h3>
                  <p>Stay informed about RAPA events, news, and ways to get involved.</p>
                </div>
              </div>
              <div className="blog-cta">
                <Link href="/blog" className="blog-cta-button">
                  Read Our Blog
                </Link>
              </div>
            </div>
          </section>

          {/* Newsletter Section */}
          <section className="newsletter-section">
            <div className="container">
              <div className="newsletter-content">
                <h2>Stay in the Spotlight</h2>
                <p>Be the first to know about upcoming shows, auditions, and special events.</p>
                <form className="newsletter-form">
                  <div className="form-group">
                    <input type="email" placeholder="Enter your email address" required />
                    <button type="submit" className="subscribe-btn">Subscribe</button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="site-footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>Contact</h3>
                <p>info@rapa-russell.ca</p>
                <p>(613) 555-RAPA</p>
              </div>
              <div className="footer-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="#" aria-label="Facebook">Facebook</a>
                  <a href="#" aria-label="Instagram">Instagram</a>
                  <a href="#" aria-label="Twitter">Twitter</a>
                </div>
              </div>
              <div className="footer-section">
                <h3>Quick Links</h3>
                <nav className="footer-nav">
                  <Link href="/board">Board Members</Link>
                  <Link href="/blog">Blog</Link>
                  <a href="/shows">All Shows</a>
                  <a href="/auditions">Auditions</a>
                  <a href="/about">About Us</a>
                  <a href="/contact">Contact</a>
                </nav>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2025 Russell Association for the Performing Arts. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

// Add getServerSideProps to disable static generation
export async function getServerSideProps() {
  return {
    props: {}, // will be passed to the page component as props
  }
}
