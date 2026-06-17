'use client'

import Link from 'next/link'
import { useState } from 'react'

type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  category: 'entrepreneurial' | 'quantitative' | 'fintech'
}

const posts: Post[] = [
  {
    slug: 'tbd',
    title: 'TBD',
    date: 'Jun 16, 2026',
    excerpt: 'Coming soon.',
    category: 'entrepreneurial',
  },
]

const CATEGORY_COLORS = {
  entrepreneurial: '#e11d48',
  quantitative: '#2563eb',
  fintech: '#16a34a',
}

const CATEGORY_LABELS = {
  entrepreneurial: 'Entrepreneurial Experiments',
  quantitative: 'Quantitative Models',
  fintech: 'Fintech Tools',
}

function FolderCard({ post }: { post: Post }) {
  const [hovered, setHovered] = useState(false)
  const color = CATEGORY_COLORS[post.category]
  const label = CATEGORY_LABELS[post.category]

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderTopColor: color,
        borderTopWidth: 4,
        borderRadius: 8,
        overflow: 'hidden',
        cursor: 'pointer',
        height: hovered ? 200 : 72,
        transition: 'height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Strip — always visible */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        height: 68,
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: 'var(--font-bebas)',
          fontSize: 'clamp(16px, 1.5vw, 22px)',
          letterSpacing: '0.03em',
          color: '#111',
        }}>
          {post.title}
        </span>
        <span style={{
          fontFamily: 'var(--font-geist-mono)',
          fontSize: 12,
          color: '#9ca3af',
        }}>
          {post.date}
        </span>
      </div>

      {/* Expanded content */}
      <div style={{
        padding: '0 24px 20px',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.2s ease',
        transitionDelay: hovered ? '0.15s' : '0s',
      }}>
        <div style={{
          display: 'inline-block',
          fontSize: 11,
          fontFamily: 'var(--font-geist-sans)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color,
          fontWeight: 600,
          marginBottom: 8,
        }}>
          {label}
        </div>
        <p style={{
          fontFamily: 'var(--font-geist-sans)',
          fontSize: 14,
          color: '#6b7280',
          lineHeight: 1.6,
          margin: '0 0 16px',
        }}>
          {post.excerpt}
        </p>
        <Link href={`/blog/${post.slug}`} style={{
          fontFamily: 'var(--font-geist-sans)',
          fontSize: 13,
          fontWeight: 600,
          color: '#111',
          textDecoration: 'none',
          borderBottom: `2px solid ${color}`,
          paddingBottom: 2,
        }}>
          Read more →
        </Link>
      </div>
    </div>
  )
}

export default function BlogListPage() {
  return (
    <div style={{
      maxWidth: 720,
      margin: '0 auto',
      padding: '80px 24px 80px',
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        margin: '0 0 40px',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <h1 style={{
          fontFamily: 'var(--font-bebas)',
          fontSize: 'clamp(32px, 4vw, 56px)',
          fontWeight: 400,
          letterSpacing: '0.03em',
          color: '#111',
          margin: 0,
        }}>
          Blog Posts
        </h1>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          paddingBottom: 4,
        }}>
          {[
            { color: '#e11d48', label: 'Entrepreneurial' },
            { color: '#2563eb', label: 'Quantitative' },
            { color: '#16a34a', label: 'Fintech' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: color,
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: 'var(--font-geist-sans)',
                fontSize: 12,
                color: '#6b7280',
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Folder stack */}
      <div style={{
        maxHeight: 400,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        paddingRight: 4,
      }}>
        {posts.map(post => (
          <FolderCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}