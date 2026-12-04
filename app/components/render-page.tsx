import Image from 'next/image'
import Link from 'next/link'
import Header from '@/app/components/header'
import BreadcrumbSchema from '@/app/components/breadcrumb-schema'
import FAQSchema from '@/app/components/faq-schema'
import GoogleMapEmbed from '@/app/components/google-map-embed'
import LeadForm from '@/app/components/lead-form'
import CostCalculator from '@/app/components/cost-calculator'
import BlameAnalyzer from '@/app/components/blame-analyzer'
import { IMAGES } from '@/lib/content/media'
import { BLOG_POSTS, getPage, type PageDef } from '@/lib/content/catalog'
import {
  AGENT_ID,
  BUSINESS_NAME,
  MAPS_DIRECTIONS_URL,
  OFFICE_HOURS,
  REVIEWS_URL,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  siteCanonical,
} from '@/lib/site'

function crumbs(path: string) {
  const items = [{ name: 'Home', url: '/' }]
  if (path === '/') return items
  const parts = path.split('/').filter(Boolean)
  let current = ''
  for (const part of parts) {
    current += `/${part}`
    const label = part
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    items.push({ name: label, url: current })
  }
  return items
}

function serviceSchema(page: PageDef) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    description: page.description,
    url: siteCanonical(page.path),
    provider: { '@id': AGENT_ID },
    areaServed: {
      '@type': 'City',
      name: 'Las Vegas',
    },
    serviceType: 'Expired listing relist',
  }
}

function Picture({
  image,
  alt,
  priority = false,
  className = '',
}: {
  image: PageDef['hero']
  alt: string
  priority?: boolean
  className?: string
}) {
  const media = IMAGES[image]
  return (
    <Image
      src={media.src}
      alt={alt}
      width={media.width}
      height={media.height}
      priority={priority}
      className={className}
      sizes="(min-width: 1024px) 720px, 100vw"
    />
  )
}

export default function RenderPage({ path }: { path: string }) {
  const page = getPage(path)
  const showMap = page.kind !== 'legal'

  return (
    <>
      <BreadcrumbSchema items={crumbs(path)} />
      <FAQSchema faqs={page.faqs} />
      {page.kind === 'service' || page.kind === 'tool' ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema(page)).replace(/</g, '\\u003c'),
          }}
        />
      ) : null}
      <Header />
      <article className="bg-[#f3efe6] text-stone-950">
        <section className="relative min-h-[88vh] overflow-hidden bg-stone-950 text-white">
          <Image
            src={IMAGES[page.hero].src}
            alt={page.heroAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-stone-950/10" />
          <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28">
            <p className="mb-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-[#e6d3b3]">
              <span className="h-px w-10 bg-[#c4a574]" />
              Las Vegas · January relist · July second
            </p>
            <h1 className="font-display max-w-4xl text-5xl font-normal leading-[1.05] text-white md:text-7xl">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-100">
              {page.lede}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-[#c4a574] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-stone-950"
              >
                Request a listing review
              </Link>
              <a
                href={`tel:${SITE_PHONE_TEL}`}
                className="border border-white/50 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white"
              >
                Call {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        {page.showPortrait ? (
          <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[280px_1fr]">
            <Image
              src={IMAGES.portrait.src}
              alt="Dr. Jan Duffy, Las Vegas REALTOR® who relists homes after the listing expires"
              width={560}
              height={700}
              className="aspect-[4/5] w-full object-cover"
            />
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500">The practice</p>
              <h2 className="font-display mt-4 text-5xl font-normal">Dr. Jan Duffy</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-700">
                Las Vegas REALTOR®. Licensed since 2008. 35 years in Las Vegas.
                The work on this site is the second listing: January after a December
                expiration, July after June.
              </p>
            </div>
          </section>
        ) : null}

        {page.kind === 'blog-index' ? (
          <section className="mx-auto max-w-6xl px-4 py-8">
            <h2 className="font-display text-4xl">From the desk</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                  <Picture
                    image={post.image}
                    alt={post.title}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <h3 className="font-display mt-4 text-2xl font-normal group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-stone-700">{post.description}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {page.tool === 'cost' ? (
          <section className="mx-auto max-w-3xl px-4 py-8">
            <h2 className="font-display mb-6 text-4xl">Your carrying costs</h2>
            <CostCalculator />
          </section>
        ) : null}
        {page.tool === 'blame' ? (
          <section className="mx-auto max-w-3xl px-4 py-8">
            <h2 className="font-display mb-6 text-4xl">Walk the old listing</h2>
            <BlameAnalyzer />
          </section>
        ) : null}
        {page.tool === 'value' ? (
          <section className="mx-auto max-w-3xl px-4 py-8">
            <h2 className="font-display mb-6 text-4xl">Start with your numbers</h2>
            <ValueCheck />
          </section>
        ) : null}

        {page.directory?.length ? (
          <section className="border-t border-stone-200 bg-white">
            <div className="mx-auto max-w-3xl px-6 py-20">
              <h2 className="font-display text-4xl font-normal md:text-5xl">
                {page.directoryTitle ?? 'Places'}
              </h2>
              <ul className="mt-10">
                {page.directory.map((item) => (
                  <li key={item.href} className="border-t border-stone-300 py-6">
                    <Link href={item.href} className="font-display text-3xl font-normal">
                      {item.name}
                    </Link>
                    <p className="mt-2 text-lg leading-relaxed text-stone-700">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {page.sections.map((section, index) => (
          <section
            key={section.h2}
            className={index % 2 === 1 ? 'border-t border-stone-200 bg-white' : 'border-t border-stone-200'}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
              <Picture
                image={section.image}
                alt={section.imageAlt}
                className={`aspect-[4/5] w-full object-cover ${index % 2 === 1 ? 'md:order-2' : ''}`}
              />
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <h2 className="font-display text-4xl font-normal leading-tight md:text-5xl">{section.h2}</h2>
                {section.h3 ? (
                  <h3 className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-stone-500">
                    {section.h3}
                  </h3>
                ) : null}
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone-700">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="border-t border-stone-200 bg-white py-24">
          <div className="mx-auto max-w-3xl px-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500">Questions</p>
            <h2 className="font-display mt-4 text-5xl font-normal">What sellers ask</h2>
            <dl className="mt-12">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="border-t border-stone-300 py-8">
                  <dt className="font-display text-3xl font-normal">{faq.question}</dt>
                  <dd className="mt-3 text-lg leading-relaxed text-stone-700">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {page.showForm ? (
          <section className="mx-auto max-w-xl px-4 py-16">
            <h2 className="font-display text-4xl">Send a note</h2>
            <p className="mt-3 text-stone-700">
              Or call {SITE_PHONE_DISPLAY}. Email {SITE_EMAIL}.
            </p>
            <div className="mt-6">
              <LeadForm source="contact" buttonText="Request a listing review" />
            </div>
          </section>
        ) : null}

        <section className="bg-stone-950 py-24 text-stone-200">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#c4a574]">Southwest office</p>
              <h2 className="font-display mt-4 text-5xl font-normal text-white">Office</h2>
              <h3 className="mt-4 text-lg font-semibold text-stone-300">
                {BUSINESS_NAME}
              </h3>
              <p className="mt-4">
                <a className="text-2xl font-semibold text-white" href={`tel:${SITE_PHONE_TEL}`}>
                  {SITE_PHONE_DISPLAY}
                </a>
              </p>
              <p className="mt-2">
                <a className="underline" href={`mailto:${SITE_EMAIL}`}>
                  {SITE_EMAIL}
                </a>
              </p>
              <p className="mt-4 text-stone-300">{OFFICE_HOURS.summary}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <a className="underline" href={`tel:${SITE_PHONE_TEL}`}>
                  Call
                </a>
                <a className="underline" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  Directions
                </a>
                <a className="underline" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                  View Google reviews
                </a>
              </div>
            </div>
            {showMap ? <GoogleMapEmbed /> : null}
          </div>
        </section>
      </article>
    </>
  )
}

function ValueCheck() {
  return (
    <form action="/contact" className="space-y-4 border border-stone-300 bg-white p-8">
      <label className="block text-sm font-semibold" htmlFor="address">
        Property address
      </label>
      <input
        id="address"
        name="address"
        required
        className="w-full rounded-xl border border-stone-300 px-4 py-3"
        placeholder="Street, Las Vegas"
      />
      <p className="text-sm text-stone-600">
        This does not produce a price. It opens a conversation. The number comes from closed sales, not from this box.
      </p>
      <button
        type="submit"
        className="bg-stone-950 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white"
      >
        Continue to contact
      </button>
    </form>
  )
}
