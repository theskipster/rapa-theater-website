import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'RAPA - Russell Association for the Performing Arts' }) => {
  const router = useRouter();
  
  const isActivePage = (path: string) => {
    return router.pathname === path;
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Russell Association for the Performing Arts - Celebrating theater, music, and the arts in our community" />
        <link rel="icon" href="/favicon.png" />
      </Head>

      <nav className="navigation">
        <div className="nav-container">
          <Link href="/">
            <img src="/logo.png" alt="RAPA Logo" className="nav-logo" />
          </Link>
          
          <ul className="nav-links">
            <li>
              <Link href="/" className={`nav-link ${isActivePage('/') ? 'active' : ''}`}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={`nav-link ${isActivePage('/about') ? 'active' : ''}`}>
                About
              </Link>
            </li>
            <li>
              <Link href="/board" className={`nav-link ${isActivePage('/board') ? 'active' : ''}`}>
                Board
              </Link>
            </li>
            <li>
              <Link href="/blog" className={`nav-link ${isActivePage('/blog') ? 'active' : ''}`}>
                Blog
              </Link>
            </li>
            <li>
              <Link href="/profile" className={`nav-link ${isActivePage('/profile') ? 'active' : ''}`}>
                Profile
              </Link>
            </li>
          </ul>

          <div className="nav-actions">
            <Link href="/auth/login" className="nav-cta">
              Join RAPA
            </Link>
          </div>
        </div>
      </nav>

      <main className="main">
        {children}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/logo.png" alt="RAPA Logo" className="footer-logo-img" />
          </div>
          <div className="footer-info">
            <h3>Russell Association for the Performing Arts</h3>
            <p>Celebrating theater, music, and the arts in our community</p>
          </div>
          <div className="footer-links">
            <Link href="/about">About</Link>
            <Link href="/board">Board</Link>
            <Link href="/blog">News & Events</Link>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Russell Association for the Performing Arts. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Layout;
