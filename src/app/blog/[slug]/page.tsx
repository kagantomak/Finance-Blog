import { getPost } from '../../../sanity/queries'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  return (
    <div style={{
      maxWidth: 680,
      margin: '0 auto',
      padding: '80px 24px',
    }}>
      <h1 style={{
        fontFamily: 'var(--font-bebas)',
        fontSize: 'clamp(32px, 5vw, 64px)',
        fontWeight: 400,
        letterSpacing: '0.03em',
        color: '#111',
        margin: '0 0 16px',
      }}>
        {post.title}
      </h1>
      <p style={{
        fontFamily: 'var(--font-geist-mono)',
        fontSize: 12,
        color: '#9ca3af',
        margin: '0 0 40px',
      }}>
        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric'
        }) : ''}
      </p>
      <div style={{
        fontFamily: 'var(--font-geist-sans)',
        fontSize: 16,
        lineHeight: 1.8,
        color: '#374151',
      }}>
        {post.body && <PortableText value={post.body} />}
      </div>
    </div>
  )
}