'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getWixClient } from '../../lib/wix-client';
import Head from 'next/head';
import Link from 'next/link';
import { posts } from '@wix/blog';
import { members } from '@wix/members';
import { media } from '@wix/sdk';

type Post = posts.Post;
type Member = members.Member;

// Disable static generation for this dynamic page
export const getServerSideProps = async () => {
  return { props: {} };
};

interface BlogPostData extends Omit<Post, 'firstPublishedDate'> {
  author?: {
    name: string;
    picture?: string;
  };
  coverImageUrl?: string;
  firstPublishedDate?: string | Date | null;
}

// Rich Content Viewer Component - Temporarily simplified to avoid build issues
const RichContentViewer = ({ content }: { content: any }) => {
  // For now, just render the content as text or a simple fallback
  // TODO: Re-enable RicosViewer once SSR issues are resolved
  if (content && content.nodes) {
    // Try to extract text content from Wix rich content structure
    const extractText = (nodes: any[]): string => {
      return nodes.map(node => {
        if (node.type === 'PARAGRAPH' && node.paragraphData?.textStyle?.textData) {
          return node.paragraphData.textStyle.textData;
        }
        if (node.type === 'TEXT' && node.textData) {
          return node.textData;
        }
        if (node.nodes) {
          return extractText(node.nodes);
        }
        return '';
      }).join(' ');
    };

    const textContent = extractText(content.nodes);
    return (
      <div className="rich-content-fallback">
        <p>{textContent || 'Rich content preview not available'}</p>
        <p><em>Note: Full rich content rendering will be available soon.</em></p>
      </div>
    );
  }

  return <div>Content not available</div>;
};

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  const [post, setPost] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Wait for router to be ready and ensure we have a slug
    if (!router.isReady || !slug || typeof slug !== 'string') {
      if (!router.isReady) return; // Still loading router
      if (!slug) {
        setError('No blog post slug provided');
        setLoading(false);
        return;
      }
    }

    const fetchBlogPost = async () => {
      try {
        setError(null);
        setLoading(true);

        const wixClient = getWixClient();

        // Fetch blog post using Wix Blog API
        try {
          const response = await wixClient.posts.getPostBySlug(slug as string, {
            fieldsets: ['RICH_CONTENT']
          });

          if (response.post) {
            let author: { name: string; picture?: string } = { name: 'Unknown Author' };
            let coverImageUrl = undefined;

            // Resolve author information
            if (response.post.memberId) {
              try {
                const memberResponse = await wixClient.members.getMember(response.post.memberId);
                if (memberResponse) {
                  author = {
                    name: memberResponse.profile?.nickname ||
                           `${memberResponse.contact?.firstName || ''} ${memberResponse.contact?.lastName || ''}`.trim() ||
                           'Unknown Author',
                    picture: memberResponse.profile?.photo?.url
                  };
                }
              } catch (memberError) {
                console.warn('Failed to fetch author for post:', response.post._id, memberError);
              }
            }

            // Handle cover images with fallback
            if (response.post?.media?.wixMedia?.image) {
              try {
                coverImageUrl = media.getImageUrl(response.post.media.wixMedia.image).url;
              } catch (imageError) {
                console.warn('Failed to get image URL for post:', response.post._id, imageError);
              }
            } else if (response.post?.media?.embedMedia?.thumbnail?.url) {
              coverImageUrl = response.post.media.embedMedia.thumbnail.url;
            }

            const blogPostData: BlogPostData = {
              ...response.post,
              author,
              coverImageUrl
            };

            setPost(blogPostData);
            console.log('Successfully fetched blog post from Wix:', blogPostData);
          } else {
            throw new Error('Post not found');
          }
        } catch (wixError) {
          console.warn('Failed to fetch blog post from Wix, using fallback data:', wixError);

          // Fallback blog post for demo/development
          const fallbackPost: BlogPostData = {
            _id: slug as string,
            title: `Blog Post: ${slug}`,
            excerpt: 'This is a sample blog post for demonstration purposes.',
            slug: slug as string,
            firstPublishedDate: '2025-07-20T10:00:00.000Z',
            author: {
              name: 'RAPA Team'
            },
            coverImageUrl: 'https://via.placeholder.com/1200x600/722f37/f8f6f1?text=RAPA+Blog+Post',
            minutesToRead: 5,
            richContent: {
              nodes: [
                {
                  type: 'PARAGRAPH',
                  nodes: [
                    {
                      type: 'TEXT',
                      textData: {
                        text: 'Welcome to this sample blog post from the Russell Association for the Performing Arts. This content would normally be fetched from the Wix Blog backend system.'
                      }
                    }
                  ]
                },
                {
                  type: 'PARAGRAPH',
                  nodes: [
                    {
                      type: 'TEXT',
                      textData: {
                        text: 'Here at RAPA, we are passionate about bringing exceptional performing arts experiences to our community. Our talented performers, directors, and crew work tirelessly to create memorable productions that entertain, inspire, and move our audiences.'
                      }
                    }
                  ]
                },
                {
                  type: 'PARAGRAPH',
                  nodes: [
                    {
                      type: 'TEXT',
                      textData: {
                        text: 'Stay tuned for more stories, behind-the-scenes insights, and updates about our upcoming performances!'
                      }
                    }
                  ]
                }
              ]
            }
          };

          setPost(fallbackPost);
        }
      } catch (error) {
        console.error('Error fetching blog post:', error);
        setError('Failed to load blog post.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPost();
  }, [slug, router.isReady]);

  if (loading) {
    return (
      <div className="loading-page">
        <div className="loading-spinner"></div>
        <p>Loading blog post...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="error-page">
        <h1>Blog Post Not Found</h1>
        <p>{error || 'The requested blog post could not be found.'}</p>
        <Link href="/blog" className="back-button">
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{post.title} - RAPA Blog</title>
        <meta name="description" content={post.excerpt || `${post.title} - Russell Association for the Performing Arts Blog`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="blog-post-page">
        {/* Navigation */}
        <nav className="blog-post-nav">
          <div className="container">
            <Link href="/blog" className="back-link">
              ← Back to Blog
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="blog-post-hero">
          <div className="container">
            <div className="blog-post-hero-content">
              <div className="blog-post-category">
                <span className="category-icon">📝</span>
                <span className="category-text">Blog Post</span>
              </div>
              <h1 className="blog-post-title">{post.title}</h1>

              <div className="blog-post-meta">
                {post.author && (
                  <div className="author-info">
                    {post.author.picture && (
                      <img src={post.author.picture} alt={post.author.name} className="author-avatar" />
                    )}
                    <span className="author-name">{post.author.name}</span>
                  </div>
                )}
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
                    <span className="read-time">{post.minutesToRead} min read</span>
                  </>
                )}
              </div>

              {post.coverImageUrl && (
                <div className="blog-post-cover">
                  <img src={post.coverImageUrl} alt={post.title} />
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="blog-post-content">
          <div className="container">
            <article className="blog-post-article">
              {post.excerpt && (
                <div className="blog-post-excerpt">
                  <p>{post.excerpt}</p>
                </div>
              )}

              {post.richContent && (
                <div className="blog-post-rich-content">
                  <RichContentViewer content={post.richContent} />
                </div>
              )}
            </article>
          </div>
        </main>

        {/* Footer */}
        <footer className="blog-post-footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-nav">
                <Link href="/blog" className="footer-link">
                  ← Back to Blog
                </Link>
                <Link href="/" className="footer-link">
                  Home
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
