import Link from 'next/link'
import Header from './components/header'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site'

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="min-h-[70vh] bg-[#f6f3ee] flex items-center justify-center px-4">
        <div className="text-center max-w-xl">
          <h1 className="font-display text-6xl text-stone-900">This page is not here.</h1>
          <p className="mt-4 text-lg text-stone-700">
            The relist pages are still on the site. Start at the January page, or call.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/relist-home-las-vegas" className="rounded-full bg-stone-900 px-6 py-3 text-white">
              January relist
            </Link>
            <a href={`tel:${SITE_PHONE_TEL}`} className="rounded-full border border-stone-400 px-6 py-3">
              Call {SITE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
