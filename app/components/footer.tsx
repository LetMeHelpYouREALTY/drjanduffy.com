import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import {
  BUSINESS_NAME,
  LICENSE_NUMBER,
  MAPS_DIRECTIONS_URL,
  OFFICE_ADDRESS,
  OFFICE_HOURS,
  REVIEWS_URL,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '@/lib/site'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-stone-950 text-stone-300">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <h2 className="font-display text-3xl font-normal text-white mb-4">{BUSINESS_NAME}</h2>
            <p className="text-sm mb-4">
              Las Vegas REALTOR®
              <br />
              Expired luxury listings. January first. July second.
            </p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${SITE_PHONE_TEL}`} className="flex items-center gap-2 hover:text-white">
                <Phone className="w-4 h-4" />
                {SITE_PHONE_DISPLAY}
              </a>
              <a href={`mailto:${SITE_EMAIL}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="w-4 h-4" />
                {SITE_EMAIL}
              </a>
              <a href={MAPS_DIRECTIONS_URL} className="flex items-start gap-2 hover:text-white">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>
                  {OFFICE_ADDRESS.street}
                  <br />
                  {OFFICE_ADDRESS.city}, {OFFICE_ADDRESS.state} {OFFICE_ADDRESS.zip}
                </span>
              </a>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>{OFFICE_HOURS.summary}</span>
              </div>
              <a href={REVIEWS_URL} className="inline-block underline hover:text-white">
                View Google reviews
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-4">Relist</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/relist-home-las-vegas" className="hover:text-white">January relist</Link></li>
              <li><Link href="/why-expire" className="hover:text-white">Why a listing expires</Link></li>
              <li><Link href="/process" className="hover:text-white">How the relist works</Link></li>
              <li><Link href="/services" className="hover:text-white">The service</Link></li>
              <li><Link href="/faq" className="hover:text-white">Questions</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-4">Property types</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/condos" className="hover:text-white">Condos that expired</Link></li>
              <li><Link href="/condos/high-rise" className="hover:text-white">High-rise relists</Link></li>
              <li><Link href="/neighborhoods/the-ridges" className="hover:text-white">The Ridges relist</Link></li>
              <li><Link href="/neighborhoods/summerlin-west" className="hover:text-white">Summerlin West relist</Link></li>
              <li><Link href="/blog" className="hover:text-white">Notes</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-4">Legal</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between gap-6 items-center">
          <p className="text-sm text-stone-500 text-center md:text-left">
            © {currentYear} {BUSINESS_NAME}. Berkshire Hathaway HomeServices Nevada Properties.
            License {LICENSE_NUMBER}.
          </p>
          <Image
            src="/berkshire-hathaway-logo.svg"
            alt="Berkshire Hathaway HomeServices Nevada Properties"
            width={200}
            height={40}
            className="h-10 w-auto"
          />
          <p className="text-sm text-stone-500 max-w-xs text-center md:text-right">
            A listing review comes before any recommendation. Results vary.
          </p>
        </div>
      </div>
    </footer>
  )
}
