import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showFooter?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = 'RAPA - Russell Association for the Performing Arts',
  showFooter = true
}) => {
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
              <Link href="/auditions" className={`nav-link ${isActivePage('/auditions') ? 'active' : ''}`}>
                Auditions
              </Link>
            </li>
            <li>
              <Link href="/blog" className={`nav-link ${isActivePage('/blog') ? 'active' : ''}`}>
                Blog
              </Link>
            </li>
            <li>
              <Link href="/board" className={`nav-link ${isActivePage('/board') ? 'active' : ''}`}>
                Board
              </Link>
            </li>
            <li>
              <Link href="/about" className={`nav-link ${isActivePage('/about') ? 'active' : ''}`}>
                About
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main">
        {children}
      </main>

      {showFooter ? (
        <footer className="footer" style={{ padding: '2rem 0', background: 'rgba(10, 8, 12, 0.45)', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div className="footer-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#ebdbe0', fontFamily: 'Outfit, sans-serif', letterSpacing: '0.5px' }}>
              &copy; 2026 Russell Association for the Performing Arts. All rights reserved.
            </p>
          </div>
        </footer>
      ) : (
        <div className="global-copyright-simple">
          <p>&copy; 2026 Russell Association for the Performing Arts. All rights reserved.</p>
        </div>
      )}
    </>
  );
};

export default Layout;
