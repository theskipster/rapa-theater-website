import Head from 'next/head';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - RAPA</title>
        <meta name="description" content="Learn about the Russell Association for the Performing Arts - Founded in 1989, a local not-for-profit amateur theatre company" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="about-page">
        {/* Navigation */}
        <nav className="about-nav">
          <div className="container">
            <Link href="/" className="back-link">
              ← Back to Home
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="about-hero">
          <div className="container">
            <div className="about-hero-content">
              <div className="about-category">
                <span className="category-icon">🎭</span>
                <span className="category-text">About RAPA</span>
              </div>
              <h1 className="about-title">Russell Association for the Performing Arts</h1>
              <p className="about-subtitle">Bringing exceptional theater to our community since 1989</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="about-content">
          <div className="container">
            {/* Our Story Section */}
            <section className="about-story">
              <div className="story-content">
                <div className="story-text">
                  <h2 className="section-title">Our Story</h2>
                  <div className="story-description">
                    <p>
                      Founded in 1989, the Russell Association for the Performing Arts (RAPA) is a local,
                      not-for-profit amateur theatre company. While we are best known for the two major
                      productions we present each year, we also provide bursaries for local students
                      pursuing post-secondary education in the arts, provide sound and lighting equipment
                      for other local charities, and otherwise give back to this wonderful community we call home.
                    </p>
                  </div>
                </div>
                <div className="story-visual">
                  <div className="visual-element">
                    <div className="spotlight"></div>
                    <div className="stage-curtain"></div>
                    <div className="theater-icon">🎭</div>
                  </div>
                </div>
              </div>
            </section>

            {/* What We Do Section */}
            <section className="about-activities">
              <h2 className="section-title">What We Do</h2>
              <div className="activities-grid">
                <div className="activity-card">
                  <div className="activity-icon">🎪</div>
                  <h3>Major Productions</h3>
                  <p>Two exceptional theatrical productions each year, featuring talented local performers and creative teams.</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">🎓</div>
                  <h3>Arts Education Support</h3>
                  <p>Providing bursaries for local students pursuing post-secondary education in the performing arts.</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">🎤</div>
                  <h3>Community Support</h3>
                  <p>Lending sound and lighting equipment to other local charities and community organizations.</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">❤️</div>
                  <h3>Community Giving</h3>
                  <p>Actively giving back to our wonderful community through various initiatives and partnerships.</p>
                </div>
              </div>
            </section>

            {/* Mission & Values */}
            <section className="about-mission">
              <div className="mission-content">
                <div className="mission-text">
                  <h2 className="section-title">Our Mission</h2>
                  <p className="mission-statement">
                    To enrich our community through exceptional theatrical experiences while fostering
                    artistic growth, supporting emerging talent, and building lasting connections through
                    the transformative power of live performance.
                  </p>
                </div>
                <div className="values-list">
                  <h3>Our Values</h3>
                  <ul>
                    <li><strong>Community:</strong> We are rooted in and committed to our local community</li>
                    <li><strong>Excellence:</strong> We strive for the highest quality in all our productions</li>
                    <li><strong>Inclusivity:</strong> We welcome performers and audiences from all backgrounds</li>
                    <li><strong>Growth:</strong> We support the development of artistic talent at all levels</li>
                    <li><strong>Collaboration:</strong> We believe in the power of working together</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Get Involved Section */}
            <section className="about-involvement">
              <div className="involvement-content">
                <h2 className="section-title">Get Involved</h2>
                <p className="involvement-description">
                  Whether you're an experienced performer, a behind-the-scenes enthusiast, or simply
                  someone who loves great theater, there's a place for you at RAPA.
                </p>
                <div className="involvement-options">
                  <div className="involvement-card">
                    <h3>Performers</h3>
                    <p>Join our cast for upcoming productions through our audition process.</p>
                  </div>
                  <div className="involvement-card">
                    <h3>Crew & Technical</h3>
                    <p>Help bring productions to life with lighting, sound, set design, and more.</p>
                  </div>
                  <div className="involvement-card">
                    <h3>Volunteers</h3>
                    <p>Support our events, help with fundraising, or assist with administrative tasks.</p>
                  </div>
                  <div className="involvement-card">
                    <h3>Supporters</h3>
                    <p>Attend our shows, spread the word, and help us continue our community mission.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="about-footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-nav">
                <Link href="/" className="footer-link">
                  Home
                </Link>
                <Link href="/blog" className="footer-link">
                  Blog
                </Link>
                <Link href="/board" className="footer-link">
                  Board Members
                </Link>
              </div>
              <p>&copy; 2025 Russell Association for the Performing Arts</p>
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
