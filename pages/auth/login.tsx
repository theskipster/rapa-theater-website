import { useState } from 'react';
import { useRouter } from 'next/router';
import { getWixClient } from '../../lib/wix-client';
import Head from 'next/head';
import Link from 'next/link';

// Disable static generation for this dynamic page
export const getServerSideProps = async () => {
  return { props: {} };
};

export default function LoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Production Wix authentication
      const wixClient = getWixClient();

      // For headless sites, you typically handle authentication through:
      // 1. OAuth flow for member authentication
      // 2. Or custom authentication with member verification

      // Check if member exists with this email
      const memberQuery = await wixClient.members.queryMembers()
        .eq('loginEmail', credentials.email)
        .find();

      if (memberQuery.items && memberQuery.items.length > 0) {
        // Member exists - in production you'd verify password here
        // For now, simulate successful authentication
        const member = memberQuery.items[0];

        // Store member information for session
        localStorage.setItem('authToken', `wix-token-${member._id}`);
        localStorage.setItem('memberId', member._id || '');

        // Redirect to profile
        router.push('/profile');
      } else {
        // Fallback to demo system for development
        if (credentials.email && credentials.password) {
          // Store auth token
          localStorage.setItem('authToken', 'demo-token-123');

          // Store demo user data based on login
          let demoUserData;

          if (credentials.email === 'sarah.johnson@email.com') {
            demoUserData = {
              id: 'demo-user-sarah',
              firstName: 'Sarah',
              lastName: 'Johnson',
              email: 'sarah.johnson@email.com',
              photo: 'https://via.placeholder.com/200x200/722f37/f8f6f1?text=SJ',
              bio: 'Sarah has been performing with RAPA for over 8 years and brings passion and dedication to every role. She enjoys both dramatic and comedic performances.',
              yearsWithRapa: 8,
              roles: [
                { role: 'actor', specificRole: 'Lead Actress', performanceId: 'current-show' },
                { role: 'board_member', specificRole: 'Artistic Director' }
              ]
            };
          } else if (credentials.email === 'michael.torres@email.com') {
            demoUserData = {
              id: 'demo-user-michael',
              firstName: 'Michael',
              lastName: 'Torres',
              email: 'michael.torres@email.com',
              photo: 'https://via.placeholder.com/200x200/722f37/f8f6f1?text=MT',
              bio: 'Michael is a seasoned director with a passion for bringing stories to life on stage. He has directed over 15 productions with RAPA.',
              yearsWithRapa: 12,
              roles: [
                { role: 'director', specificRole: 'Production Director', performanceId: 'current-show' },
                { role: 'board_member', specificRole: 'Executive Director' }
              ]
            };
          } else {
            // Default demo user for any other email
            demoUserData = {
              id: 'demo-user-default',
              firstName: 'Demo',
              lastName: 'User',
              email: credentials.email,
              photo: 'https://via.placeholder.com/200x200/722f37/f8f6f1?text=DU',
              bio: 'Welcome to RAPA! Update your bio to tell us about yourself.',
              yearsWithRapa: 1,
              roles: [
                { role: 'actor', specificRole: 'New Member' }
              ]
            };
          }

          localStorage.setItem('demoUser', JSON.stringify(demoUserData));
          router.push('/profile');
        } else {
          setError('Please enter both email and password.');
        }
      }
    } catch (error) {
      console.error('Login failed:', error);
      setError('Login failed. Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setCredentials({
      email: 'sarah.johnson@email.com',
      password: 'demo123'
    });
  };

  return (
    <>
      <Head>
        <title>Member Login - RAPA</title>
        <meta name="description" content="Login to access your RAPA member profile and update your information." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="login-page">
        {/* Navigation */}
        <nav className="login-nav">
          <div className="container">
            <Link href="/" className="back-link">
              ← Back to Home
            </Link>
          </div>
        </nav>

        {/* Login Content */}
        <main className="login-content">
          <div className="container">
            <div className="login-form-container">
              <div className="login-header">
                <h1>Member Login</h1>
                <p>Access your RAPA member profile to update your bio and photo.</p>
              </div>

              {error && (
                <div className="error-message">
                  <span className="message-icon">⚠️</span>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={credentials.email}
                    onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    type="password"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="login-btn"
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>

              <div className="demo-section">
                <hr className="divider" />
                <p className="demo-text">For demonstration purposes:</p>
                <button
                  onClick={handleDemoLogin}
                  className="demo-btn"
                >
                  🎭 Use Demo Account
                </button>
              </div>

              <div className="login-footer">
                <p>Don't have an account? <Link href="/auth/register" className="register-link">Join RAPA</Link></p>
                <p><Link href="/auth/forgot-password" className="forgot-link">Forgot your password?</Link></p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
