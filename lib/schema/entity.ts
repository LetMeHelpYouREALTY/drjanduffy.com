import { verifiedProfileUrls } from '@/lib/identity/profiles'
import {
  AGENT_ID,
  BHHS_AGENT_URL,
  BROKERAGE_NAME,
  BROKERAGE_URL,
  BUSINESS_NAME,
  CAREER_START_YEAR,
  LICENSE_NUMBER,
  OFFICE_ADDRESS,
  OFFICE_GEO,
  ORGANIZATION_ID,
  PERSON_ID,
  SAME_AS,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_URL,
  WEBSITE_ID,
} from '@/lib/site'

const address = {
  '@type': 'PostalAddress',
  streetAddress: OFFICE_ADDRESS.street,
  addressLocality: OFFICE_ADDRESS.city,
  addressRegion: OFFICE_ADDRESS.state,
  postalCode: OFFICE_ADDRESS.zip,
  addressCountry: 'US',
}

const brokerage = {
  '@type': 'RealEstateAgent',
  '@id': `${BROKERAGE_URL}/#organization`,
  name: BROKERAGE_NAME,
  url: BROKERAGE_URL,
}

const profileLinks = [...new Set([BHHS_AGENT_URL, ...SAME_AS, ...verifiedProfileUrls()])]

const shared = {
  name: BUSINESS_NAME,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/team/las-vegas-real-estate-agent-dr-janet-duffy-headshot.jpg`,
  telephone: SITE_PHONE_DISPLAY,
  email: SITE_EMAIL,
  address,
  identifier: LICENSE_NUMBER,
  sameAs: profileLinks,
}

/**
 * Canonical graph for this domain and for any other site that embeds it.
 * @id values stay on drjanduffy.com so the person is one entity.
 */
export function entityGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: BUSINESS_NAME,
        url: `${SITE_URL}/`,
        telephone: SITE_PHONE_DISPLAY,
        email: SITE_EMAIL,
        address,
        image: shared.image,
        sameAs: profileLinks,
        parentOrganization: brokerage,
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        ...shared,
        jobTitle: 'REALTOR®',
        description: `Las Vegas REALTOR® with ${BROKERAGE_NAME}. Licensed since ${CAREER_START_YEAR}. 35 years in Las Vegas. Nevada license ${LICENSE_NUMBER}.`,
        worksFor: { '@id': ORGANIZATION_ID },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Professional License',
          identifier: LICENSE_NUMBER,
          recognizedBy: {
            '@type': 'Organization',
            name: 'Nevada Real Estate Division',
          },
        },
      },
      {
        '@type': 'RealEstateAgent',
        '@id': AGENT_ID,
        ...shared,
        description:
          'Expired-listing practice for Las Vegas sellers. January covers December expirations. July covers June expirations.',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: OFFICE_GEO.latitude,
          longitude: OFFICE_GEO.longitude,
        },
        priceRange: '$$$',
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Las Vegas Valley',
        },
        knowsAbout: ['Expired listings', 'Luxury home relists', 'Las Vegas seller representation'],
        parentOrganization: { '@id': ORGANIZATION_ID },
        employee: { '@id': PERSON_ID },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: BUSINESS_NAME,
        url: `${SITE_URL}/`,
        description: 'Canonical site for Dr. Jan Duffy’s expired-listing practice in Las Vegas.',
        publisher: { '@id': PERSON_ID },
      },
    ],
  }
}
