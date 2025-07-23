import Link from 'next/link';
import Head from 'next/head';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>Page Not Found - RAPA</title>
        <meta name="description" content="The page you're looking for could not be found." />
      </Head>

      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#8B0000' }}>404</h1>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px' }}>
          Sorry, the page you're looking for doesn't exist. It may have been moved, deleted,
          or you may have mistyped the URL.
        </p>
        <Link href="/" style={{
          display: 'inline-block',
          padding: '12px 24px',
          backgroundColor: '#8B0000',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px',
          fontSize: '1.1rem'
        }}>
          Return to Home
        </Link>
      </div>
    </>
  );
}
