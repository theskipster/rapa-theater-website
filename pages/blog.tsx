import { useState, useEffect } from 'react';
import { getWixClient } from '../lib/wix-client';
import Head from 'next/head';
import Link from 'next/link';
import { posts } from '@wix/blog';
import { members } from '@wix/members';
import { media } from '@wix/sdk';

type Post = posts.Post;
type Member = members.Member;

interface BlogPost extends Omit<Post, 'firstPublishedDate'> {
  author?: {
    name: string;
    picture?: string;
  };
  coverImageUrl?: string;
  firstPublishedDate?: string | Date | null;
}

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setError(null);
        setLoading(true);

        const wixClient = getWixClient();

        // Fetch blog posts using Wix Blog API
        try {
          const result = await wixClient.posts.listPosts({
            paging: { limit: 20, offset: 0 },
            sort: 'PUBLISHED_DATE_DESC'
          });

          const postsWithAuthors: BlogPost[] = await Promise.all(
            (result.posts || []).map(async (post) => {
              let author = { name: 'Unknown Author' };
              let coverImageUrl = undefined;

              // Resolve author information
              if (post.memberId) {
                try {
                  const memberResponse = await wixClient.members.getMember(post.memberId);
                  if (memberResponse) {
                    author = {
                      name: memberResponse.profile?.nickname ||
                             `${memberResponse.contact?.firstName || ''} ${memberResponse.contact?.lastName || ''}`.trim() ||
                             'Unknown Author',
                      picture: memberResponse.profile?.photo?.url
                    };
                  }
                } catch (memberError) {
                  console.warn('Failed to fetch author for post:', post._id, memberError);
                }
              }

              // Handle cover images with fallback
              if (post?.media?.wixMedia?.image) {
                try {
                  coverImageUrl = media.getImageUrl(post.media.wixMedia.image).url;
                } catch (imageError) {
                  console.warn('Failed to get image URL for post:', post._id, imageError);
                }
              } else if (post?.media?.embedMedia?.thumbnail?.url) {
                coverImageUrl = post.media.embedMedia.thumbnail.url;
              }

              return {
                ...post,
                author,
                coverImageUrl
              };
            })
          );

          setBlogPosts(postsWithAuthors);
          console.log('Successfully fetched blog posts from Wix:', postsWithAuthors);
        } catch (wixError) {
          console.warn('Failed to fetch blog posts from Wix, using fallback data:', wixError);

          // Fallback blog posts for demo/development
          const fallbackPosts: BlogPost[] = [
            {
              _id: 'blog-1',
              title: 'Welcome to RAPA Blog',
              excerpt: 'Stay updated with the latest news, behind-the-scenes stories, and upcoming performances from the Russell Association for the Performing Arts.',
              slug: 'welcome-to-rapa-blog',
              firstPublishedDate: '2025-07-15T10:00:00.000Z',
              author: {
                name: 'RAPA Team'
              },
              coverImageUrl: 'https://via.placeholder.com/800x400/722f37/f8f6f1?text=Welcome+to+RAPA+Blog',
              minutesToRead: 3
            },
            {
              _id: 'blog-2',
              title: 'Behind the Scenes: Preparing for Our Summer Season',
              excerpt: 'Get an exclusive look at how our talented cast and crew prepare for our exciting summer performance lineup.',
              slug: 'behind-the-scenes-summer-season',
              firstPublishedDate: '2025-07-10T14:30:00.000Z',
              author: {
                name: 'Sarah Johnson'
              },
              coverImageUrl: 'https://via.placeholder.com/800x400/722f37/f8f6f1?text=Behind+the+Scenes',
              minutesToRead: 5
            },
            {
              _id: 'blog-3',
              title: 'Meet Our Directors: Spotlight on Creative Vision',
              excerpt: 'Learn about the creative minds behind our productions and their vision for bringing stories to life on stage.',
              slug: 'meet-our-directors',
              firstPublishedDate: '2025-07-05T16:45:00.000Z',
              author: {
                name: 'Michael Chen'
              },
              coverImageUrl: 'https://via.placeholder.com/800x400/722f37/f8f6f1?text=Meet+Our+Directors',
              minutesToRead: 4
            }
          ];

          setBlogPosts(fallbackPosts);
        }
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setError('Failed to load blog posts.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  if (loading) {
    return (
      <div className="loading-page">
        <div className="loading-spinner"></div>
        <p>Loading blog posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-page">
        <h1>Error Loading Blog</h1>
        <p>{error}</p>
        <Link href="/" className="back-button">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Blog - RAPA</title>
        <meta name="description" content="Stay updated with the latest news and stories from the Russell Association for the Performing Arts" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="blog-page">
        {/* Navigation */}
        <nav className="blog-nav">
          <div className="container">
            <Link href="/" className="back-link">
              ← Back to Home
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="blog-hero">
          <div className="container">
            <div className="blog-hero-content">
              <div className="blog-category">
                <span className="category-icon">📝</span>
                <span className="category-text">Blog</span>
              </div>
              <h1 className="blog-title">RAPA Stories</h1>
              <p className="blog-description">
                Stay updated with the latest news, behind-the-scenes stories, and insights from the Russell Association for the Performing Arts
              </p>
            </div>
          </div>
        </header>

        {/* Blog Posts */}
        <main className="blog-content">
          <div className="container">
            {blogPosts.length > 0 ? (
              <div className="blog-posts-grid">
                {blogPosts.map((post) => (
                  <article key={post._id} className="blog-post-card">
                    {post.coverImageUrl && (
                      <div className="blog-post-image">
                        <img src={post.coverImageUrl} alt={post.title} />
                      </div>
                    )}
                    <div className="blog-post-content">
                      <div className="blog-post-meta">
                        <span className="blog-post-author">{post.author?.name}</span>
                        {post.firstPublishedDate && (
                          <>
                            <span className="meta-separator">•</span>
                            <span className="blog-post-date">
                              {new Date(post.firstPublishedDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </span>
                          </>
                        )}
                        {post.minutesToRead && (
                          <>
                            <span className="meta-separator">•</span>
                            <span className="blog-post-read-time">{post.minutesToRead} min read</span>
                          </>
                        )}
                      </div>
                      <h2 className="blog-post-title">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>
                      {post.excerpt && (
                        <p className="blog-post-excerpt">{post.excerpt}</p>
                      )}
                      <Link href={`/blog/${post.slug}`} className="blog-post-read-more">
                        Read More →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="no-posts">
                <h2>No Blog Posts Yet</h2>
                <p>Check back soon for updates and stories from RAPA!</p>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="blog-footer">
          <div className="container">
            <div className="footer-content">
              <p>&copy; 2025 Russell Association for the Performing Arts</p>
              <Link href="/" className="footer-link">
                Back to Home
              </Link>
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
