import { MetadataRoute } from 'next'
import { indexablePagePaths, BLOG_POSTS } from '@/lib/content/catalog'
import { FEATURED_LISTING_PATH } from '@/components/sections/FeaturedListing'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...indexablePagePaths(),
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
    FEATURED_LISTING_PATH,
  ]

  return paths.map((path) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/contact' ? 0.9 : 0.7,
  }))
}
