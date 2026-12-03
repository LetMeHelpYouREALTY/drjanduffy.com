/** Canonical identity for drjanduffy.com, aligned to the primary Google Business Profile. */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://www.drjanduffy.com'

export const JUST_CALL_DR_JAN_URL = 'https://www.justcalldrjan.com'

/**
 * This domain serves its own expired-listing pages.
 * The set remains for any caller that still wants the short brand-path list.
 */
export const BRAND_SITE_PATHS = new Set([
  '/',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/listings/9528-rainfall-avenue',
])

/**
 * Client line. The Sunset Google Business Profile has no separate tracking number,
 * so this is also the phone on the canonical NAP.
 */
export const SITE_PHONE_TEL = '7022221964'
export const SITE_PHONE_DISPLAY = '(702) 222-1964'

export const SITE_EMAIL = 'drduffy@bhhsnv.com'
export const SITE_EMAIL_ALT = 'info@drjanduffy.com'

/** Berkshire Hathaway HomeServices Nevada Properties, joined September 2008. */
export const CAREER_START_YEAR = 2008

/**
 * Dollar sales volume is not published. Public pages have disagreed ($127M, 7-home samples, none).
 * Leave this null until one figure is tied to a closed-sale record.
 */
export const SALES_VOLUME_USD: number | null = null

export const BUSINESS_NAME = 'Dr. Jan Duffy'
export const BUSINESS_LEGAL_NAME = 'Dr. Jan Duffy'
export const BROKERAGE_NAME = 'Berkshire Hathaway HomeServices Nevada Properties'
export const BROKERAGE_URL = 'https://www.bhhsnv.com'
export const LICENSE_NUMBER = 'S.0197614.LLC'

/** Southwest office on the Berkshire Hathaway profile and the Sunset Google Business Profile. */
export const OFFICE_ADDRESS = {
  street: '8850 W. Sunset, Suite 200',
  city: 'Las Vegas',
  state: 'NV',
  zip: '89148',
  full: '8850 W. Sunset, Suite 200, Las Vegas, NV 89148',
}

/** OpenStreetMap house node for 8850 West Sunset Road, Las Vegas, NV 89148. */
export const OFFICE_GEO = {
  latitude: 36.0704151,
  longitude: -115.2848931,
}

export const OFFICE_HOURS = {
  summary: 'By appointment',
  schema: [] as { dayOfWeek: string[]; opens: string; closes: string }[],
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const PERSON_ID = `${SITE_URL}/#person`
export const AGENT_ID = `${SITE_URL}/#realestateagent`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const BHHS_AGENT_URL = 'https://www.bhhsnv.com/real-estate-agent/4986/a1-dr-jan-duffy'
export const BHHS_NETWORK_URL =
  'https://www.bhhs.com/arizona-properties-california-properties-and-nevada-properties-nv301/las-vegas/dr-jan-duffy/cid-3042332'
export const REALTOR_PROFILE_URL =
  'https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1'
export const ZILLOW_PROFILE_URL = 'https://www.zillow.com/profile/DrJanDuffy'

/**
 * Public profiles of the same person.
 * Google entries are Maps CID links for verified profiles only.
 */
export const SAME_AS = [
  BHHS_AGENT_URL,
  BHHS_NETWORK_URL,
  REALTOR_PROFILE_URL,
  ZILLOW_PROFILE_URL,
  process.env.NEXT_PUBLIC_ZILLOW_PROFILE_URL,
  process.env.NEXT_PUBLIC_LINKEDIN_URL,
].filter((url): url is string => Boolean(url))

export function siteCanonical(path: string = '/'): string {
  if (path === '/' || path === '') {
    return `${SITE_URL}/`
  }
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

/** Sunset profile, the brokerage office of record. */
export const GBP_URL = 'https://www.google.com/maps?cid=6078110180632901261'

export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE_ADDRESS.full)}`
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE_ADDRESS.full)}&output=embed`
export const REVIEWS_URL = GBP_URL
