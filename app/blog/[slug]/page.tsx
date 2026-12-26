import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/app/components/header'
import FAQSchema from '@/app/components/faq-schema'
import BreadcrumbSchema from '@/app/components/breadcrumb-schema'
import { BLOG_POSTS, getBlogPost } from '@/lib/content/catalog'
import { IMAGES } from '@/lib/content/media'
import { PERSON_ID, SITE_PHONE_DISPLAY, SITE_PHONE_TEL, SITE_URL, siteCanonical } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} | Dr. Jan Duffy`,
    description: post.description,
    alternates: { canonical: siteCanonical(`/blog/${slug}`) },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()
  const media = IMAGES[post.image]
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: siteCanonical(`/blog/${post.slug}`),
    image: `${SITE_URL}${media.src}`,
    author: { '@id': PERSON_ID },
  }
  const faqs = [
    {
      question: 'When should I relist?',
      answer:
        'January is the primary month, for a listing that expired in December. July is the second window, for a listing that expired in June.',
    },
    {
      question: 'How do I talk this through?',
      answer: `Call ${SITE_PHONE_DISPLAY}. Bring the expired listing.`,
    },
  ]

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Notes', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />
      <FAQSchema faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
        }}
      />
      <Header />
      <article className="bg-[#f6f3ee]">
        <header className="mx-auto max-w-3xl px-4 py-16">
          <p className="text-sm text-stone-500">{post.date}</p>
          <h1 className="font-display mt-3 text-5xl leading-tight">{post.title}</h1>
          <p className="mt-4 text-xl text-stone-700">{post.description}</p>
        </header>
        <Image
          src={media.src}
          alt={post.title}
          width={media.width}
          height={media.height}
          className="mx-auto aspect-[16/9] max-w-5xl px-4 object-cover"
          priority
        />
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-lg leading-relaxed text-stone-800">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <Link href="/contact" className="underline">
              Send the old listing
            </Link>{' '}
            or{' '}
            <a href={`tel:${SITE_PHONE_TEL}`} className="underline">
              call {SITE_PHONE_DISPLAY}
            </a>
            .
          </p>
        </div>
        <section className="mx-auto max-w-3xl px-4 pb-16">
          <h2 className="font-display text-3xl">Questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold">{faq.question}</dt>
                <dd className="mt-2 text-stone-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </>
  )
}
