import { client } from './client'

export type SanityPost = {
  _id: string
  title: string
  slug: string
  excerpt: string
  publishedAt: string
  body?: any
  categories: Array<{
    title: string
    slug: string
  }>
}

export async function getPosts(): Promise<SanityPost[]> {
  return client.fetch(`
    *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      categories[]-> {
        title,
        "slug": slug.current
      }
    }
  `)
}

export async function getPost(slug: string): Promise<SanityPost | null> {
  return client.fetch(`
    *[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      body,
      categories[]-> {
        title,
        "slug": slug.current
      }
    }
  `, { slug })
}