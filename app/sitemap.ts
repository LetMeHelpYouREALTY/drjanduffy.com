import { MetadataRoute } from 'next'
import { sitemapEntries } from '@/lib/content/catalog'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries().map((entry) => ({
    url: entry.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${entry.path}`,
    lastModified: entry.updated,
    changeFrequency: entry.path === '/' ? 'weekly' : 'monthly',
    priority: entry.path === '/' ? 1 : entry.path === '/contact' ? 0.9 : 0.7,
  }))
}
