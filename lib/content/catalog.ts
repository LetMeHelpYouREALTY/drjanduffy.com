import type { Metadata } from 'next'
import type { ImageKey } from '@/lib/content/media'
import {
  BUSINESS_NAME,
  CAREER_START_YEAR,
  OFFICE_HOURS,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  siteCanonical,
} from '@/lib/site'

export type Faq = { question: string; answer: string }

export type Section = {
  h2: string
  h3?: string
  paragraphs: string[]
  image: ImageKey
  imageAlt: string
}

export type PageKind = 'service' | 'legal' | 'blog-index' | 'tool'

export type ToolId = 'cost' | 'blame' | 'value'

export type PageDef = {
  path: string
  kind: PageKind
  title: string
  description: string
  h1: string
  lede: string
  hero: ImageKey
  heroAlt: string
  sections: Section[]
  faqs: Faq[]
  tool?: ToolId
  showForm?: boolean
  showPortrait?: boolean
  /** False for building, community, and keyword clones. Hubs and core pages stay indexable. */
  indexable?: boolean
  directoryTitle?: string
  directory?: DirectoryItem[]
}

export type DirectoryItem = {
  href: string
  name: string
  text: string
}

const phone = SITE_PHONE_DISPLAY

/** Date the current page copy was written. Blog posts keep their own dates. */
export const CONTENT_UPDATED = '2026-12-04'

const INDEXABLE_EDITORIAL = new Set([
  '/',
  '/about',
  '/contact',
  '/faq',
  '/services',
  '/process',
  '/why-expire',
  '/relist-home-las-vegas',
  '/blog',
  '/tools/cost-calculator',
  '/tools/blame-analyzer',
  '/tools/value-check',
  '/privacy-policy',
  '/terms',
])

const seasonFaqs = (subject: string): Faq[] => [
  {
    question: 'Why is January the main month to relist?',
    answer: `If your ${subject} listing expired in December, January is a sensible time to review it before you try again. January is a planning point. It is not proof that the market will be easier.`,
  },
  {
    question: 'What if the listing expired in June instead?',
    answer: `If it expired in June, July is the second review window on this site. Look at recent sales, competing homes, and the last round of feedback. Then decide whether July fits. January remains the primary month for December expirations.`,
  },
  {
    question: 'Will you promise a sale date or a price?',
    answer: `No. A review can explain the work, the choices, and the costs. It cannot promise a sale date or a price. The market still has to agree.`,
  },
  {
    question: 'How do I start?',
    answer: `Call ${phone}. We look at the old listing, the photos, and the price. You leave with a clear picture of what would change. Hours: ${OFFICE_HOURS.summary}.`,
  },
]

function seasons(subject: string, image: ImageKey): Section[] {
  return [
    {
      h2: 'January is the primary month to relist',
      h3: 'Listings that expired in December',
      image: 'january',
      imageAlt: `Las Vegas estate at dusk, prepared for a January relist after a ${subject} listing expired in December`,
      paragraphs: [
        `If your ${subject} listing expired in December, January is the month to review it. That is a planning point, not a deadline and not a promise of more buyers.`,
        `Look at the old price, the photos, the showings, and what you were told. An expiration by itself does not prove the cause.`,
        `A relaunch should change something you can name. The same photos and the same price are the same listing.`,
      ],
    },
    {
      h2: 'July is the second window',
      h3: 'Listings that expired in June',
      image: 'july',
      imageAlt: `Summer terrace of a Las Vegas home, the July relist window for a ${subject} listing that expired in June`,
      paragraphs: [
        `If the ${subject} listing expired in June, July is the second review on this site. It is not automatically a better month.`,
        `Read recent sales, the homes you would compete with, and the feedback from the last attempt. Then decide whether a July relaunch fits.`,
        `Your timing matters more than a slogan. Waiting is also a decision.`,
      ],
    },
    {
      h2: 'What changes on the new listing',
      h3: 'Photos, price, and a weekly report',
      image,
      imageAlt: `Interior prepared for listing photography, the reset used when a ${subject} home is relisted`,
      paragraphs: [
        `Before anyone recommends a change, we look at pricing, presentation, exposure, and communication. One of those may be the issue. All of them might be fine.`,
        `You get a written note after the review: what I would change, and what I would leave alone.`,
        `Call ${phone} to request that review.`,
      ],
    },
  ]
}

type Place = {
  path: string
  name: string
  subject: string
  image: ImageKey
  fact: string
  stall: string
  buyer: string
}

const places: Place[] = [
  { path: '/condos/allure', name: 'Allure', subject: 'Allure condo', image: 'condo', fact: 'Allure is a high-rise residence, and high-rise buyers compare towers, not just floor plans.', stall: 'A failed Allure listing is usually a view, a floor, or a price that the photos never explained.', buyer: 'The next buyer has already walked a competing tower. Your photos have to answer the comparison.' },
  { path: '/condos/altair', name: 'Altair', subject: 'Altair condo', image: 'condo', fact: 'Altair buyers shop finishes and light, then the association rules.', stall: 'Expired Altair listings often used the same wide shot of the living room and never showed storage, parking, or the actual outlook.', buyer: 'A relist should answer the questions the first showings raised and then ignored.' },
  { path: '/condos/angel-court', name: 'Angel Court', subject: 'Angel Court home', image: 'townhome', fact: 'Angel Court is a smaller community, so a stale listing is easy for neighbors to remember.', stall: 'When a court listing expires, the next buyer already heard the old price from someone on the street.', buyer: 'The reset has to be visible from the first photo, not buried in a remark.' },
  { path: '/condos/apache-hills', name: 'Apache Hills', subject: 'Apache Hills condo', image: 'townhome', fact: 'Apache Hills condos are judged against nearby resale options, not against the Strip.', stall: 'These listings expire when the price ignores what sold down the block and the photos look like a rental.', buyer: 'Show the rooms a second buyer will actually use, and price to the last closed sales.' },
  { path: '/condos/cosmopolitan', name: 'The Cosmopolitan', subject: 'Cosmopolitan residence', image: 'tower', fact: 'A Cosmopolitan residence is a hotel-condo. Buyers ask about rental rules before they ask about the sofa.', stall: 'Expired listings here often buried the rental rules and led with resort language.', buyer: 'Say what an owner can do with the residence, then show the rooms.' },
  { path: '/condos/eleventh-street-lofts', name: 'Eleventh Street Lofts', subject: 'Eleventh Street loft', image: 'loft', fact: 'Eleventh Street lofts sell on volume, light, and the downtown block, not on a suburban checklist.', stall: 'Dark phone photos and a suburban price story are how these lofts expire.', buyer: 'Shoot the height of the room and the street outside. That is the product.' },
  { path: '/condos/fremont-street-lofts', name: 'Fremont Street Lofts', subject: 'Fremont Street loft', image: 'loft', fact: 'Fremont Street loft buyers want the block and the bones of the unit.', stall: 'A listing expires here when it hides the street or pretends the loft is a quiet suburban condo.', buyer: 'Be plain about noise, parking, and the ceiling. The right buyer is fine with the truth.' },
  { path: '/condos/juhl-lofts', name: 'Juhl', subject: 'Juhl loft', image: 'loft', fact: 'Juhl is a downtown loft building. Buyers compare it with other downtown buildings, not with Summerlin houses.', stall: 'Expired Juhl listings usually reused a builder-era photo set and a price from a different year.', buyer: 'New photos of this unit, and a price next to recent downtown sales, are the reset.' },
  { path: '/condos/loft-5', name: 'Loft 5', subject: 'Loft 5 home', image: 'loft', fact: 'Loft 5 buyers are shopping a specific building, often after they have already seen it once.', stall: 'The second trip does not happen if the first listing looked unfinished.', buyer: 'Stage the main room, shoot it in daylight, and answer the parking question in the first paragraph.' },
  { path: '/condos/mgm-city-center', name: 'CityCenter', subject: 'CityCenter residence', image: 'tower', fact: 'CityCenter residences are compared with other Strip towers in the same afternoon.', stall: 'A listing expires when the photos could belong to any tower and the dues are a surprise at the showing.', buyer: 'Lead with the unit, the outlook, and the monthly cost. Do not make the buyer discover it.' },
  { path: '/condos/mgm-signature', name: 'MGM Signature', subject: 'MGM Signature condo', image: 'tower', fact: 'Signature buyers ask how the residence relates to the resort, then they ask about the unit.', stall: 'Expired Signature listings often led with the resort name and never showed the kitchen.', buyer: 'Show the residence as a home. Mention the resort rules in plain sentences.' },
  { path: '/condos/newport-lofts', name: 'Newport Lofts', subject: 'Newport Loft', image: 'loft', fact: 'Newport Lofts is a known downtown building. Buyers arrive with a picture already in their head.', stall: 'If your photos are worse than the picture they arrived with, the listing expires.', buyer: 'Replace that picture. Daylight, a clear floor plan, and a current price.' },
  { path: '/condos/ogden', name: 'Ogden', subject: 'Ogden condo', image: 'condo', fact: 'Ogden is a downtown high-rise. The outlook and the floor do more work than the adjectives.', stall: 'Listings expire here when every photo is the same corner of the living room.', buyer: 'Shoot the outlook, the kitchen, and the primary room. Three honest photos beat twelve dark ones.' },
  { path: '/condos/one-las-vegas', name: 'One Las Vegas', subject: 'One Las Vegas condo', image: 'condo', fact: 'One Las Vegas sits on the south end of the resort corridor. Buyers compare it with other large towers.', stall: 'A failed listing usually priced the view it wished it had.', buyer: 'Price the outlook this unit actually has, and show it.' },
  { path: '/condos/one-queensridge', name: 'One Queensridge Place', subject: 'One Queensridge Place condo', image: 'tower', fact: 'One Queensridge Place is a luxury tower in Summerlin. Buyers are cross-shopping houses in the same price band.', stall: 'These listings expire when the condo is marketed like a hotel room, or priced like a house it is not.', buyer: 'Show the rooms and the tower amenities you can actually use. Then price against recent tower sales.' },
  { path: '/condos/palms-place', name: 'Palms Place', subject: 'Palms Place condo', image: 'condo', fact: 'Palms Place is a condo-hotel near the Palms. Rental rules and furniture packages confuse the first listing.', stall: 'Buyers walk when the listing will not say what conveys and what the association allows.', buyer: 'Write that in the first screen. Then show the unit as it will be delivered.' },
  { path: '/condos/panorama-towers', name: 'Panorama Towers', subject: 'Panorama Towers condo', image: 'tower', fact: 'Panorama Towers is three towers off the Strip. Buyers ask which tower and which direction.', stall: 'A listing that never names the tower or the outlook is easy to skip.', buyer: 'Say the tower, the outlook, and the floor. Shoot that outlook.' },
  { path: '/condos/soho-lofts', name: 'Soho Lofts', subject: 'Soho Loft', image: 'loft', fact: 'Soho Lofts sell on the room itself. Downtown buyers are not collecting carpet colors.', stall: 'Expired listings here often looked like vacant rentals.', buyer: 'A staged main room and a daylight kitchen photo change the second showing.' },
  { path: '/condos/summerlin-lofts', name: 'C2 Lofts', subject: 'C2 Lofts home', image: 'loft', fact: 'C2 Lofts in Summerlin are urban lofts inside a master-planned area. Buyers need to understand both.', stall: 'The listing expires when it is written like a Strip condo or like a tract house.', buyer: 'Show the loft, then say where it sits in Summerlin and what the dues cover.' },
  { path: '/condos/terra-bella', name: 'Terra Bella', subject: 'Terra Bella condo', image: 'townhome', fact: 'Terra Bella at Anthem is a Henderson condo community. Buyers compare it with other Anthem resales.', stall: 'Listings expire when the price ignores Anthem sales and the photos are from the first week of the old listing.', buyer: 'Use this month’s photos and the last closed sales, not last spring’s hope.' },
  { path: '/condos/the-district', name: 'The District', subject: 'District condo', image: 'townhome', fact: 'Condos at The District at Green Valley live next to a retail street. That is the point, and the issue.', stall: 'A listing expires when it never mentions parking, noise, or which building you are actually in.', buyer: 'Be specific. The right buyer wants the street. The wrong listing hides it.' },
  { path: '/condos/the-martin', name: 'The Martin', subject: 'Martin condo', image: 'condo', fact: 'The Martin is a downtown high-rise. Buyers compare stacks of downtown buildings in one afternoon.', stall: 'Thin photos and a resort-style headline are how Martin listings stall.', buyer: 'Show the unit. Name the outlook. Price it against downtown sales.' },
  { path: '/condos/tramonto', name: 'Tramonto', subject: 'Tramonto condo', image: 'townhome', fact: 'Tramonto is a condo community, and buyers will drive the street before they book a showing.', stall: 'If the curb and the photos disagree, the listing expires after two weekends.', buyer: 'Photograph the approach and the main rooms in the same light.' },
  { path: '/condos/trump-international', name: 'Trump International', subject: 'Trump International condo', image: 'tower', fact: 'Trump International is a hotel-condo tower. Service, rules, and the unit all have to be in the listing.', stall: 'Expired listings here often sold the name and skipped the floor plan.', buyer: 'The buyer who already knows the name needs the unit, the dues, and the rental rules.' },
  { path: '/condos/turnberry-place', name: 'Turnberry Place', subject: 'Turnberry Place condo', image: 'tower', fact: 'Turnberry Place is an established luxury tower near the Strip. Buyers know the building and judge the unit.', stall: 'A listing expires when the photos look dated next to the building’s reputation.', buyer: 'New photography is the whole reset. The building does not need a new slogan.' },
  { path: '/condos/turnberry-towers', name: 'Turnberry Towers', subject: 'Turnberry Towers condo', image: 'tower', fact: 'Turnberry Towers buyers compare stacks, parking, and outlook more than they compare adjectives.', stall: 'Listings stall when the tower, the line, and the view are vague.', buyer: 'Name them. Show them. Price the line you have.' },
  { path: '/condos/vdara', name: 'Vdara', subject: 'Vdara condo', image: 'tower', fact: 'Vdara is a non-gaming high-rise on the CityCenter campus. Buyers choose it for that quiet.', stall: 'Expired Vdara listings often sounded like a casino hotel, which is the opposite of why people buy there.', buyer: 'Show a calm residence and say how the building is different from the gaming hotels next door.' },
  { path: '/condos/veer-towers', name: 'Veer Towers', subject: 'Veer Towers condo', image: 'tower', fact: 'Veer is a leaning glass tower. The architecture is the first question, not a footnote.', stall: 'A listing expires when the photos fight the building or ignore which tower you own.', buyer: 'Shoot the lean, the outlook, and the room. Say which tower.' },
  { path: '/condos/viera', name: 'Viera', subject: 'Viera condo', image: 'townhome', fact: 'Viera condos are shopped against other Henderson resales in the same payment.', stall: 'The listing expires when the price is a memory of a hotter month.', buyer: 'Price to current closings and photograph the rooms that justify the number.' },
  { path: '/condos/waldorf-astoria', name: 'Waldorf Astoria', subject: 'Waldorf Astoria residence', image: 'tower', fact: 'A Waldorf Astoria residence is judged as a serviced home, not as a weekend hotel stay.', stall: 'Listings expire when they read like a booking page.', buyer: 'Write for an owner. Show the residence, the service, and the monthly cost.' },
  { path: '/condos/wimbledon', name: 'Wimbledon', subject: 'Wimbledon condo', image: 'townhome', fact: 'Wimbledon condos need a straight price and clean photos. Buyers are comparing several communities in one day.', stall: 'Cluttered photos and a proud price are the usual failure.', buyer: 'Empty the counters, open the blinds, and price to the last three sales.' },
  { path: '/neighborhoods/del-webb-north-ranch', name: 'Del Webb North Ranch', subject: 'Del Webb North Ranch home', image: 'fairway', fact: 'Del Webb North Ranch is an age-qualified community in North Las Vegas. Say that plainly, then sell the house.', stall: 'Listings expire when the copy talks around the community rules or uses photos from a different season.', buyer: 'Show the house, the lot, and the rooms. The community rules belong in one clear sentence.' },
  { path: '/neighborhoods/macdonald-ranch', name: 'MacDonald Ranch', subject: 'MacDonald Ranch home', image: 'fairway', fact: 'MacDonald Ranch in Henderson has older custom homes. Buyers want the lot and the updates, not a village slogan.', stall: 'A listing expires when updates are claimed and not photographed.', buyer: 'Photograph the kitchen, the roof line, and the lot. Price the updates you can see.' },
  { path: '/neighborhoods/mountains-edge', name: 'Mountains Edge', subject: 'Mountains Edge home', image: 'entry', fact: 'Mountains Edge is a large southwest valley community. Buyers compare model, lot, and condition.', stall: 'These listings expire when every photo could be any house on the block.', buyer: 'Show this elevation, this yard, and this kitchen.' },
  { path: '/neighborhoods/red-rock-country-club', name: 'Red Rock Country Club', subject: 'Red Rock Country Club home', image: 'fairway', fact: 'Red Rock Country Club homes are priced on the lot, the outlook, and the condition of a large house.', stall: 'A luxury listing expires when the photos are dark and the price has no closed-sale company.', buyer: 'Shoot the outlook and the main rooms in morning light. Put the price next to recent sales.' },
  { path: '/neighborhoods/skye-canyon', name: 'Skye Canyon', subject: 'Skye Canyon home', image: 'entry', fact: 'Skye Canyon is in the northwest valley. Buyers are often comparing newer houses with similar floor plans.', stall: 'The listing expires when it does not say what is different about this lot or this finish level.', buyer: 'Name the lot, the elevation, and the upgrades you can photograph.' },
  { path: '/neighborhoods/southern-highlands', name: 'Southern Highlands', subject: 'Southern Highlands home', image: 'entry', fact: 'Southern Highlands buyers shop guard-gated streets and larger houses. They have seen a lot of stone.', stall: 'Listings stall when the photos look like every other listing photo from the same year.', buyer: 'A new photo set is the difference. So is a price that matches the street, not the listing two streets over.' },
  { path: '/neighborhoods/summerlin-west', name: 'Summerlin West', subject: 'Summerlin West home', image: 'january', fact: 'Summerlin West is a wide area. The village, the lot, and the house have to be named.', stall: '“Summerlin luxury” as a headline is how a specific house gets lost and expires.', buyer: 'Name the village. Show the lot. Price that house.' },
  { path: '/neighborhoods/the-ridges', name: 'The Ridges', subject: 'Ridges home', image: 'fairway', fact: 'The Ridges is a guard-gated Summerlin community of larger homes and view lots.', stall: 'These listings expire when the view is promised and the photo is a hallway.', buyer: 'If the lot has a view, the first photo is the view. If it does not, do not write one in.' },
  { path: '/neighborhoods/the-summit', name: 'The Summit', subject: 'Summit home', image: 'entry', fact: 'The Summit is a high-end Summerlin community. Buyers compare condition as much as address.', stall: 'A tired photo set on a strong street still expires.', buyer: 'Stage the main rooms, shoot them, and price the condition you have today.' },
]

const collectionPlaces: Place[] = [
  { path: '/condos/condo-hotels', name: 'Condo-hotels', subject: 'Las Vegas condo-hotel', image: 'tower', fact: 'A condo-hotel is a residence with hotel rules. Buyers get angry when that shows up late.', stall: 'Listings expire when the rental program is a footnote.', buyer: 'Put the rules in the first paragraph. Show the unit as it will convey.' },
  { path: '/condos/henderson', name: 'Henderson condos', subject: 'Henderson condo', image: 'townhome', fact: 'Henderson condo buyers compare payments, dues, and drive time, not slogans.', stall: 'A listing expires when it is priced like last spring and photographed like a rental.', buyer: 'Use current sales and current photos.' },
  { path: '/condos/high-rise', name: 'High-rise condos', subject: 'Las Vegas high-rise condo', image: 'tower', fact: 'High-rise buyers choose a tower, a line, and an outlook. The listing has to name all three.', stall: 'Vague tower listings expire because the buyer cannot tell them apart.', buyer: 'Name the building, the line, and the outlook in the first three sentences.' },
  { path: '/condos/luxury', name: 'Luxury condos', subject: 'luxury Las Vegas condo', image: 'condo', fact: 'A luxury condo listing is a set of photographs and a number. The adjectives do not sell it.', stall: 'Expired luxury listings usually had a loud headline and a dark living room.', buyer: 'Spend the reset on photography and a price tied to closed sales.' },
  { path: '/condos/mid-rise', name: 'Mid-rise condos', subject: 'mid-rise Las Vegas condo', image: 'townhome', fact: 'Mid-rise buyers want parking, light, and a building they can understand in one visit.', stall: 'These listings expire when the photos hide the building and the copy oversells the view.', buyer: 'Show the approach, the parking, and the main room.' },
  { path: '/condos/most-expensive', name: 'Higher-priced condos', subject: 'higher-priced Las Vegas condo', image: 'suite', fact: 'At a higher price, buyers have more choices and less patience for a sloppy listing.', stall: 'The listing expires when the photos would embarrass the price.', buyer: 'The photography has to be able to stand next to the number.' },
  { path: '/condos/new-listings', name: 'A first condo listing', subject: 'new Las Vegas condo listing', image: 'living', fact: 'A first listing can expire for the same reasons as a second one. New does not mean ready.', stall: 'Going live with phone photos and a hopeful price is the usual mistake.', buyer: 'Prepare the rooms, shoot them, and price to sales before the sign goes up.' },
  { path: '/condos/sold', name: 'Condos after a failed listing', subject: 'Las Vegas condo that had expired', image: 'kitchen', fact: 'A condo that expired can be reviewed the same way as a house: price, photos, dues, and what buyers were told.', stall: 'The first listing is evidence. It is not automatically a pricing error or a photo error.', buyer: 'The review says what should change for this unit before anyone recommends a relaunch.' },
  { path: '/condos/strip', name: 'Strip condos', subject: 'Strip condo', image: 'tower', fact: 'Strip condo buyers are comparing towers, rules, and outlooks in a single day.', stall: 'A listing expires when it could be any tower on the corridor.', buyer: 'Name the building and show this unit’s outlook.' },
  { path: '/condos/summerlin', name: 'Summerlin condos', subject: 'Summerlin condo', image: 'living', fact: 'Summerlin condo buyers often cross-shop houses. The listing has to say why the condo wins.', stall: 'It expires when it is written like a resort and priced like a house.', buyer: 'Show the rooms, the dues, and the parking. Price it as a condo.' },
  { path: '/condos/townhomes', name: 'Townhomes', subject: 'Las Vegas townhome', image: 'townhome', fact: 'Townhome buyers want the court, the garage, and the stairs explained.', stall: 'Listings expire when the photos hide the shared court or the small yard.', buyer: 'Show both. The buyer will see them anyway.' },
]

function placePage(place: Place, indexable = true): PageDef {
  return {
    path: place.path,
    kind: 'service',
    indexable,
    title: `Relist a ${place.name} home that expired | Dr. Jan Duffy`,
    description: `${place.fact} January is the primary month to relist a December expiration. July is the second window. Call ${phone}.`,
    h1: `Relist your ${place.name} home after the listing expires`,
    lede: place.fact,
    hero: place.image,
    heroAlt: `${place.name} style Las Vegas architecture for an expired-listing relist by Dr. Jan Duffy`,
    sections: [
      {
        h2: `Why a ${place.name} listing expires`,
        h3: 'The first listing is still public',
        image: place.image,
        imageAlt: `Photograph chosen for a ${place.name} expired listing reset in Las Vegas`,
        paragraphs: [place.stall, place.buyer, 'I do not recycle the old remarks and call it a new plan.'],
      },
      ...seasons(place.subject, place.image === 'january' ? 'living' : place.image),
    ],
    faqs: [
      {
        question: `What is different about relisting in ${place.name}?`,
        answer: `${place.fact} ${place.stall}`,
      },
      {
        question: `Who is the buyer for a ${place.name} relist?`,
        answer: place.buyer,
      },
      ...seasonFaqs(place.subject),
    ],
  }
}

function editorial(page: Omit<PageDef, 'kind'> & { kind?: PageKind }): PageDef {
  const { kind, ...rest } = page
  return { kind: kind ?? 'service', ...rest }
}

const editorialPages: PageDef[] = [
  editorial({
    path: '/',
    title: 'January Expired Listing Relist | Dr. Jan Duffy, Las Vegas',
    description: `Luxury relist service for Las Vegas homes that expired. January is the primary month, for December expirations. July is second, for June. Call ${phone}.`,
    h1: 'Your listing expired. January is the month to review the plan.',
    lede: 'If the listing ended in December, January is the time to look at what happened before you put the house back up. This site is that review.',
    hero: 'january',
    heroAlt: 'Las Vegas estate at dusk in January, the primary month Dr. Jan Duffy relists expired luxury listings',
    showPortrait: true,
    sections: [
      {
        h2: 'A failed listing is not a mystery',
        h3: 'Price, photos, or nobody followed up',
        image: 'living',
        imageAlt: 'Staged Las Vegas living room ready for a new listing after the first one expired',
        paragraphs: [
          'You already spent time and money trying to sell. Starting again should not mean repeating the same approach.',
          'An expiration does not, by itself, tell us the cause. We look at price, photos, showings, and what you were told.',
          'Then you can decide whether a January relaunch is worth it.',
        ],
      },
      ...seasons('Las Vegas', 'kitchen'),
      {
        h2: 'A small book of listings',
        h3: 'You should be able to reach me',
        image: 'consult',
        imageAlt: 'Quiet consultation table where Dr. Jan Duffy reviews an expired Las Vegas listing',
        paragraphs: [
          'You should be able to reach the person responsible for the listing. A review that nobody follows is not a plan.',
          'If we list, you get a written update: showings, feedback, and whether anything should change.',
          `Call ${phone}.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'Is this a neighborhood site?',
        answer: 'No. Other sites cover specific Las Vegas communities. This one is the expired-listing service. January is the primary month. July is the second.',
      },
      {
        question: 'Who is Dr. Jan Duffy?',
        answer: `${BUSINESS_NAME} is a Las Vegas REALTOR®. Practicing since ${CAREER_START_YEAR}. The work on this site is relisting homes that already expired.`,
      },
      ...seasonFaqs('Las Vegas home'),
    ],
  }),
  editorial({
    path: '/about',
    title: 'About Dr. Jan Duffy | Expired Listing Relist, Las Vegas',
    description: `Dr. Jan Duffy relists Las Vegas homes that expired, with January as the primary month. Call ${phone}.`,
    h1: 'Dr. Jan Duffy relists homes that already failed.',
    lede: 'I am a Las Vegas REALTOR®. This site is not a tour of the valley. It is the relist.',
    hero: 'entry',
    heroAlt: 'Luxury Las Vegas entry at dusk, the kind of home Dr. Jan Duffy prepares for a January relist',
    showPortrait: true,
    sections: [
      {
        h2: 'What I actually do',
        h3: 'One job on this website',
        image: 'consult',
        imageAlt: 'Consultation table for an expired-listing meeting with Dr. Jan Duffy in Las Vegas',
        paragraphs: [
          'You had an agent. The listing expired. You do not need a second speech about the market.',
          'You need someone to say what was wrong with the first listing and to put a different one up.',
          'January is when I want that conversation, because December expirations are fresh. July is the second pass, for June.',
        ],
      },
      {
        h2: 'The office',
        h3: 'Southwest office',
        image: 'entry',
        imageAlt: 'Las Vegas architectural entry representing the office of Dr. Jan Duffy',
        paragraphs: [
          `${BUSINESS_NAME}.`,
          `Phone ${phone}. Email ${SITE_EMAIL}. ${OFFICE_HOURS.summary}.`,
          `Practicing in Las Vegas since ${CAREER_START_YEAR}.`,
        ],
      },
      ...seasons('Las Vegas', 'living'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/contact',
    title: `Contact Dr. Jan Duffy | ${phone}`,
    description: `Call ${phone} or write ${SITE_EMAIL}. January relist consultations for expired Las Vegas listings.`,
    h1: 'Call before you relist with the same plan.',
    lede: `Phone ${phone}. Bring the old listing. We will talk about January, or about July if the listing died in June.`,
    hero: 'consult',
    heroAlt: 'Consultation table for contacting Dr. Jan Duffy about an expired Las Vegas listing',
    showForm: true,
    showPortrait: true,
    sections: [
      {
        h2: 'What to have ready',
        h3: 'The old listing is the brief',
        image: 'consult',
        imageAlt: 'Folder and key on a stone table before an expired-listing consultation in Las Vegas',
        paragraphs: [
          'The expired listing, the last price, and what feedback you actually heard.',
          'If you have the old photos, send them. They usually explain the problem faster than a story does.',
          `If you would rather talk first, call ${phone}.`,
        ],
      },
      {
        h2: 'Hours',
        h3: 'When to call',
        image: 'entry',
        imageAlt: 'Las Vegas entry photograph used beside the office hours for Dr. Jan Duffy',
        paragraphs: [
          OFFICE_HOURS.summary,
          `Call ${phone} before you come by.`,
        ],
      },
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/faq',
    title: 'Expired Listing Questions | Dr. Jan Duffy',
    description: `Plain answers about relisting a Las Vegas home that expired. January and July windows. Call ${phone}.`,
    h1: 'Questions sellers ask after a listing expires',
    lede: 'Short answers. No slogan. If your question is about your house, call and we will use your listing, not a generic one.',
    hero: 'consult',
    heroAlt: 'Quiet table where expired-listing questions are answered for Las Vegas sellers',
    sections: seasons('Las Vegas home', 'living'),
    faqs: [
      ...seasonFaqs('Las Vegas home'),
      {
        question: 'Should I let the last agent relist it?',
        answer: 'Ask what will be different. If the answer is “the market,” you already heard that. A second listing with the same photos and the same price is the same listing.',
      },
      {
        question: 'Should I sell it myself?',
        answer: 'You can. You will take the calls, the showings, and the contract. If the last agent failed you, the fix is a different plan, not an empty plan.',
      },
      {
        question: 'What does the consultation cost?',
        answer: `Nothing. Call ${phone}. We look at the expired listing. You decide after that whether to hire me.`,
      },
      {
        question: 'Do you charge a fee before the sale?',
        answer: 'The listing agreement covers the commission. I do not sell a separate “no commission” product on this site. The money in the relist goes into photography and the time to work the listing.',
      },
    ],
  }),
  editorial({
    path: '/services',
    title: 'Expired Listing Services | Dr. Jan Duffy, Las Vegas',
    description: `Relist service for luxury Las Vegas homes that expired. Photography, price, and follow-up. January primary, July secondary. Call ${phone}.`,
    h1: 'The service is a relist, not a longer speech.',
    lede: 'Three pieces of work: new photographs, a price tied to sales, and a person who follows up. That is the offer.',
    hero: 'living',
    heroAlt: 'Staged living room prepared as part of Dr. Jan Duffy’s Las Vegas expired-listing service',
    sections: [
      {
        h2: 'Photography first',
        h3: 'The old photos are why buyers scrolled past',
        image: 'kitchen',
        imageAlt: 'Luxury kitchen photographed for a Las Vegas relist after an expired listing',
        paragraphs: [
          'Buyers decide in the photos. If the first listing looked dark, the second listing cannot reuse those files.',
          'We photograph the rooms that carry the price: the kitchen, the main living room, the primary suite, and the outlook.',
        ],
      },
      {
        h2: 'A price you can defend',
        h3: 'Closed sales, not the last asking price',
        image: 'suite',
        imageAlt: 'Primary suite staged for a priced Las Vegas relist',
        paragraphs: [
          'The expired price is not a starting point. It is evidence.',
          'We price from homes that actually closed, then we say that number out loud before the listing goes live.',
        ],
      },
      ...seasons('Las Vegas', 'entry'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/process',
    title: 'How a Las Vegas Relist Works | Dr. Jan Duffy',
    description: `The relist sequence for an expired Las Vegas listing. January is the primary month. Call ${phone}.`,
    h1: 'How the relist actually runs',
    lede: 'A short sequence. No 30-day guarantee. The point is to change the listing before it goes back up.',
    hero: 'kitchen',
    heroAlt: 'Kitchen prepared during the relist process for an expired Las Vegas home',
    sections: [
      {
        h2: 'Week one: read the failure',
        h3: 'The old listing is the file',
        image: 'consult',
        imageAlt: 'Consultation materials for reading why a Las Vegas listing expired',
        paragraphs: [
          'We open the expired listing. Price history, photos, days on market, and what buyers were told.',
          'You will hear a plain version of what I think failed. You can disagree. We should have that talk before a sign goes back up.',
        ],
      },
      {
        h2: 'Then the house gets ready',
        h3: 'Rooms, photos, price',
        image: 'living',
        imageAlt: 'Living room staged before new listing photos in Las Vegas',
        paragraphs: [
          'Clear the rooms that photograph. Schedule the photos. Set the price from closed sales.',
          'The listing goes live when those three things are done, not when the calendar feels urgent.',
        ],
      },
      {
        h2: 'After it is live',
        h3: 'A weekly report',
        image: 'entry',
        imageAlt: 'Las Vegas home entry on the week a relist goes back to market',
        paragraphs: [
          'Showings, feedback, and one decision each week: hold, adjust, or change the photos.',
          `Call ${phone} to start with the old listing, not with a form that asks for your dreams.`,
        ],
      },
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/why-expire',
    title: 'Why Las Vegas Listings Expire | Dr. Jan Duffy',
    description: `Why a Las Vegas home fails to sell, and when to relist. January for December expirations. July for June. Call ${phone}.`,
    h1: 'Listings expire for ordinary reasons.',
    lede: 'Not the moon. Not a curse on the house. Price, presentation, and silence after the showing.',
    hero: 'entry',
    heroAlt: 'Las Vegas home entry, a listing that needs a new plan after it expires',
    sections: [
      {
        h2: 'The price was a wish',
        h3: 'Buyers shop closed sales',
        image: 'fairway',
        imageAlt: 'Las Vegas home along a fairway, priced against closed sales after an expired listing',
        paragraphs: [
          'If the asking price sat above the homes that closed, buyers did not “miss” it. They passed.',
          'A relist that keeps the wish is a second expiration.',
        ],
      },
      {
        h2: 'The photos did not earn the click',
        h3: 'Dark rooms do not get showings',
        image: 'living',
        imageAlt: 'Daylit living room that replaces the dark photos on an expired Las Vegas listing',
        paragraphs: [
          'Most buyers never walk in. They decide from a phone.',
          'If the first photo was a dark foyer, the rest of the house did not matter.',
        ],
      },
      ...seasons('Las Vegas', 'kitchen'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/why-choose-me',
    title: 'Hire Dr. Jan Duffy to Relist | Las Vegas',
    description: `Why sellers hire Dr. Jan Duffy after a listing expires. A small listing book, new photos, a weekly report. Call ${phone}.`,
    h1: 'Hire me if you want the listing changed.',
    lede: 'Hire the last agent again if you want it repeated. Hire me if the photos, the price, and the follow-up are going to be different.',
    hero: 'portrait',
    heroAlt: 'Dr. Jan Duffy, Las Vegas REALTOR®, who relists homes after the first listing expires',
    showPortrait: true,
    sections: [
      {
        h2: 'What you can check',
        h3: 'A record, not a slogan',
        image: 'kitchen',
        imageAlt: 'Kitchen from a Las Vegas relist, the kind of reset Dr. Jan Duffy puts on an expired listing',
        paragraphs: [
          'I will not quote a sale statistic on this page until the file behind it is in front of you.',
          'What you can check in the first meeting is the review itself: price, photos, and what would actually change.',
        ],
      },
      ...seasons('Las Vegas', 'suite'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/comparison',
    title: 'What Changes on the Second Listing | Dr. Jan Duffy',
    description: `Compare the listing that expired with the relist. Photography, price, and follow-up. Call ${phone}.`,
    h1: 'The second listing has to be a different listing.',
    lede: 'Same house. Different photos, a different price conversation, and someone who answers the phone after the showing.',
    hero: 'living',
    heroAlt: 'Reset living room showing the difference on a second Las Vegas listing',
    sections: [
      {
        h2: 'What the first listing usually was',
        h3: 'A sign, a wish, and silence',
        image: 'entry',
        imageAlt: 'Las Vegas entry that stood with a listing that expired',
        paragraphs: [
          'The house went on the market. The photos were quick. The price was the number you hoped for.',
          'Showings, if they happened, did not turn into a written report.',
        ],
      },
      {
        h2: 'What I put in its place',
        h3: 'Photos, a defended price, a weekly note',
        image: 'kitchen',
        imageAlt: 'New kitchen photography for a Las Vegas home being relisted',
        paragraphs: [
          'New photographs of the rooms that matter.',
          'A price set next to closed sales, said out loud before we launch.',
          'A weekly note with showings and feedback, and a decision if nothing is happening.',
        ],
      },
      ...seasons('Las Vegas', 'consult'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/results',
    title: 'Expired Listing Results | Dr. Jan Duffy',
    description: `What a listing review covers after a Las Vegas home expires. No promised sale date. Call ${phone}.`,
    h1: 'Results start with a review, not a trophy wall.',
    lede: 'I am not going to print a sale average here. If we work together, the result that matters is your house, after a plan you have seen.',
    hero: 'kitchen',
    heroAlt: 'Finished kitchen representing Las Vegas homes that sold after an expired listing',
    sections: [
      {
        h2: 'Read the number correctly',
        h3: 'A record is not a quote',
        image: 'suite',
        imageAlt: 'Primary suite in a Las Vegas home, the kind of result that follows a real relist',
        paragraphs: [
          'A past sale is not a quote for the next house. Ask what changed on that listing, and whether the same change applies to yours.',
          'If someone promises a number of days, that is a reason to slow down.',
        ],
      },
      ...seasons('Las Vegas', 'living'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/success-stories',
    title: 'Expired Listings That Sold | Dr. Jan Duffy',
    description: `How a failed Las Vegas listing becomes a second listing that sells. January and July timing. Call ${phone}.`,
    h1: 'The second listing is the one buyers see.',
    lede: 'Buyers do not give you credit for the first try. They see what is live today.',
    hero: 'living',
    heroAlt: 'Living room presented as a successful Las Vegas relist after an expiration',
    sections: seasons('Las Vegas home', 'entry'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/testimonials',
    title: 'Talk to Dr. Jan Duffy | Las Vegas Relist',
    description: `Read reviews on the Google Business Profile, then call ${phone} about an expired listing.`,
    h1: 'Read the reviews where Google keeps them.',
    lede: 'I do not print invented quotes on this site. The Google Business Profile is the review page. The work here is your relist.',
    hero: 'portrait',
    heroAlt: 'Dr. Jan Duffy, Las Vegas REALTOR®, for sellers reading reviews before a relist',
    showPortrait: true,
    sections: [
      {
        h2: 'Then talk about your listing',
        h3: 'Reviews are not a plan',
        image: 'consult',
        imageAlt: 'Consultation table for a Las Vegas seller who has read the reviews and still has an expired listing',
        paragraphs: [
          'A review will not price your house. The expired listing will.',
          `Call ${phone} when you want that conversation.`,
        ],
      },
      ...seasons('Las Vegas', 'living'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/case-studies',
    title: 'Expired Listing Case Notes | Dr. Jan Duffy',
    description: `What changes between an expired Las Vegas listing and the relist. Call ${phone}.`,
    h1: 'Case notes from a relist',
    lede: 'The pattern is dull, which is useful. The photos change. The price changes. Someone follows up.',
    hero: 'kitchen',
    heroAlt: 'Kitchen used as a case note for a Las Vegas expired listing that was reset',
    sections: [
      {
        h2: 'Pattern, not a fairy tale',
        h3: 'Three changes, every time',
        image: 'living',
        imageAlt: 'Reset living room used in a Las Vegas expired-listing case note',
        paragraphs: [
          'I am not going to invent a seller’s name to make this page feel full.',
          'A useful case tells you what changed: the photos, the price, the follow-up. Until that file is verified in the meeting, this page stays on the process.',
        ],
      },
      ...seasons('Las Vegas', 'suite'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/marketing-strategy',
    title: 'Relist Marketing | Dr. Jan Duffy, Las Vegas',
    description: `How an expired Las Vegas listing is marketed the second time. Photos first. Call ${phone}.`,
    h1: 'Marketing is the photos and the follow-up.',
    lede: 'A long checklist does not sell a house. A clear photo set and a returned phone call do.',
    hero: 'living',
    heroAlt: 'Living room styled for the marketing reset on an expired Las Vegas listing',
    sections: [
      {
        h2: 'What buyers actually see',
        h3: 'The first photo, then the price',
        image: 'kitchen',
        imageAlt: 'Kitchen photograph that carries the marketing for a Las Vegas relist',
        paragraphs: [
          'Buyers scroll. The first photo earns the second. The price earns the showing.',
          'Everything else is support. Remarks do not rescue a dark room.',
        ],
      },
      ...seasons('Las Vegas', 'entry'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/market-analysis',
    title: 'Pricing an Expired Listing | Dr. Jan Duffy',
    description: `How to price a Las Vegas home after it expires, using closed sales. No invented market report. Call ${phone}.`,
    h1: 'Price the relist from homes that closed.',
    lede: 'I will not print a fake inventory chart on this page. Your price comes from the closed sales we pull for your house, in the month we list it.',
    hero: 'fairway',
    heroAlt: 'Las Vegas home used to discuss pricing an expired listing from closed sales',
    sections: [
      {
        h2: 'Bring the old price with you',
        h3: 'It is evidence',
        image: 'consult',
        imageAlt: 'Table where an expired Las Vegas listing price is compared with closed sales',
        paragraphs: [
          'The expired asking price tells us what buyers refused. That is useful.',
          'We set the new price next to homes that closed, with similar size and a similar lot. Then we say the number before the listing is live.',
        ],
      },
      ...seasons('Las Vegas', 'living'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/selling-tips',
    title: 'Tips After a Listing Expires | Dr. Jan Duffy',
    description: `Practical tips for a Las Vegas seller whose listing expired. January and July windows. Call ${phone}.`,
    h1: 'Tips that matter after the listing expires',
    lede: 'Skip the generic spring-cleaning list. Do the things that change the next listing.',
    hero: 'kitchen',
    heroAlt: 'Kitchen cleared and lit for a Las Vegas seller preparing a relist',
    sections: [
      {
        h2: 'Do these three things',
        h3: 'Before you interview anyone',
        image: 'living',
        imageAlt: 'Cleared living room, a practical step before relisting an expired Las Vegas home',
        paragraphs: [
          'Save the old listing. You will want the photos and the price history in the meeting.',
          'Walk the house as a buyer who has never heard your explanation.',
          'Decide whether you want the same plan or a different one. Then hire accordingly.',
        ],
      },
      ...seasons('Las Vegas', 'suite'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/resources',
    title: 'Expired Listing Resources | Dr. Jan Duffy',
    description: `Where to start on this site if your Las Vegas listing expired. Call ${phone}.`,
    h1: 'Start with the page that matches your month.',
    lede: 'January if the listing died in December. July if it died in June. The process page if you want the sequence.',
    hero: 'consult',
    heroAlt: 'Resources for a Las Vegas seller whose listing expired',
    sections: [
      {
        h2: 'Read these first',
        h3: 'Then call',
        image: 'entry',
        imageAlt: 'Las Vegas home entry linked from the expired-listing resource page',
        paragraphs: [
          'The process page is the sequence. The pricing page is how the number is set. The FAQ page is the short version.',
          `None of them replace a look at your listing. Call ${phone}.`,
        ],
      },
      ...seasons('Las Vegas', 'living'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/30-day-plan',
    title: 'The First Weeks of a Relist | Dr. Jan Duffy',
    description: `What the first weeks of a Las Vegas relist look like. No guaranteed 30-day sale. Call ${phone}.`,
    h1: 'The first weeks, without a fake countdown.',
    lede: 'I will not promise a sale in 30 days. I will tell you what those weeks are for.',
    hero: 'living',
    heroAlt: 'Living room in the first weeks of a Las Vegas relist',
    sections: [
      {
        h2: 'Before the listing is live',
        h3: 'Prep and photos',
        image: 'kitchen',
        imageAlt: 'Kitchen prep in the weeks before a Las Vegas relist goes live',
        paragraphs: [
          'Clear rooms, book photos, and agree on price. That can take a week. It should not take a month of meetings.',
        ],
      },
      {
        h2: 'After it is live',
        h3: 'Showings and a decision',
        image: 'entry',
        imageAlt: 'Entry of a Las Vegas home in the weeks after a relist goes live',
        paragraphs: [
          'The first showings are information. If buyers are quiet, we change the price or the photos. We do not wait and hope.',
        ],
      },
      ...seasons('Las Vegas', 'suite'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/guides/sellers-guide',
    title: 'Seller Guide for an Expired Listing | Dr. Jan Duffy',
    description: `A short guide for Las Vegas sellers whose listing expired. Call ${phone}.`,
    h1: 'A seller guide for the second listing',
    lede: 'Use this before you sign again. It is short because the decision is simple.',
    hero: 'consult',
    heroAlt: 'Guide materials for a Las Vegas seller preparing a second listing',
    sections: [
      {
        h2: 'Questions to ask any agent',
        h3: 'Including me',
        image: 'consult',
        imageAlt: 'Notes from a seller guide meeting about an expired Las Vegas listing',
        paragraphs: [
          'What will be different in the photos? What price are you defending, and with which closed sales? How many listings are you working right now? What do I get in writing each week?',
          'If the answers are soft, the listing will be soft.',
        ],
      },
      ...seasons('Las Vegas', 'living'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/home-wont-sell-las-vegas',
    title: 'Las Vegas Home Did Not Sell | Dr. Jan Duffy',
    description: `Your Las Vegas home did not sell. Relist it in January or July with a different plan. Call ${phone}.`,
    h1: 'The home did not sell. The plan can change.',
    lede: 'You do not need a louder ad. You need a listing buyers have not already rejected.',
    hero: 'entry',
    heroAlt: 'Las Vegas home that did not sell and is being prepared for a new listing',
    sections: seasons('Las Vegas home', 'living'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/relist-home-las-vegas',
    title: 'Relist a Las Vegas Home in January | Dr. Jan Duffy',
    description: `January relist for a Las Vegas home that expired in December. July if it expired in June. Call ${phone}.`,
    h1: 'Relist the house in January.',
    lede: 'If the listing expired in December, January is the month this site is built for. Do not put the same file back up.',
    hero: 'january',
    heroAlt: 'January twilight on a Las Vegas estate being relisted after a December expiration',
    sections: seasons('Las Vegas home', 'kitchen'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/sell-house-fast-las-vegas',
    title: 'Sell After the Listing Expired | Dr. Jan Duffy',
    description: `A faster path is a cleaner listing, not a panic price. January and July relist windows. Call ${phone}.`,
    h1: 'Faster means a cleaner listing.',
    lede: 'Speed comes from photos and a price buyers can accept. It does not come from the word “fast” in a headline.',
    hero: 'kitchen',
    heroAlt: 'Clean luxury kitchen prepared so a Las Vegas relist can move',
    sections: seasons('Las Vegas home', 'living'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/sell-my-home-no-commission',
    title: 'Commission on a Relist | Dr. Jan Duffy',
    description: `There is no zero-commission trick on this site. The relist is a listing agreement, photography, and follow-up. Call ${phone}.`,
    h1: 'There is no secret zero-commission button.',
    lede: 'The old page on this address chased a slogan. The honest version: you hire me under a listing agreement. The work is the relist.',
    hero: 'consult',
    heroAlt: 'Consultation about commission and a Las Vegas relist with Dr. Jan Duffy',
    sections: [
      {
        h2: 'What you are paying for',
        h3: 'Time and photographs',
        image: 'living',
        imageAlt: 'Living room photography, the work a Las Vegas listing commission is meant to fund',
        paragraphs: [
          'Commission is in the listing agreement, not in a banner on this page.',
          'The point of hiring me is the reset: photos, price, and follow-up. A discount that keeps the old plan is a bad trade.',
        ],
      },
      ...seasons('Las Vegas', 'kitchen'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/sell-my-house-fast-summerlin',
    title: 'Relist a Summerlin Home That Expired | Dr. Jan Duffy',
    description: `Summerlin homes that expired, relisted in January or July. Call ${phone}.`,
    h1: 'A Summerlin listing that expired still needs a new listing.',
    lede: 'Summerlin is not slow. A specific house was overpriced, under-photographed, or ignored after showings.',
    hero: 'january',
    heroAlt: 'Summerlin-style Las Vegas estate prepared for a January relist',
    sections: seasons('Summerlin home', 'entry'),
    faqs: seasonFaqs('Summerlin home'),
  }),
  editorial({
    path: '/summerlin-real-estate-agent',
    title: 'Summerlin Expired Listings | Dr. Jan Duffy',
    description: `Dr. Jan Duffy relists Summerlin homes that expired. This is not a general Summerlin portal. Call ${phone}.`,
    h1: 'I am not a general Summerlin directory.',
    lede: 'If your Summerlin listing expired, I can relist it. If you want a map of every village, that is a different site.',
    hero: 'fairway',
    heroAlt: 'Summerlin-style home along a fairway for an expired-listing conversation with Dr. Jan Duffy',
    sections: seasons('Summerlin home', 'living'),
    faqs: seasonFaqs('Summerlin home'),
  }),
  editorial({
    path: '/find-new-real-estate-agent-las-vegas',
    title: 'Hire a Different Agent After the Listing Expires',
    description: `How to hire the next Las Vegas agent after a listing expires. Questions to ask. Call Dr. Jan Duffy at ${phone}.`,
    h1: 'Hire the next agent for the plan, not the smile.',
    lede: 'Ask what changes. If you like the answer, hire that person. If you like mine, call.',
    hero: 'portrait',
    heroAlt: 'Dr. Jan Duffy, the Las Vegas agent sellers call after a listing expires',
    showPortrait: true,
    sections: [
      {
        h2: 'Four questions',
        h3: 'Use them on every interview',
        image: 'consult',
        imageAlt: 'Interview table for hiring a new Las Vegas agent after an expired listing',
        paragraphs: [
          'What was wrong with the last listing? What will the photos show that they did not show? Which closed sales support the price? What do I receive every week?',
          `My answers are on the process page. Or call ${phone} and ask them live.`,
        ],
      },
      ...seasons('Las Vegas', 'entry'),
    ],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/blog',
    kind: 'blog-index',
    title: 'Notes on Expired Listings | Dr. Jan Duffy',
    description: `Short notes for Las Vegas sellers whose listings expired. January and July. Call ${phone}.`,
    h1: 'Notes for the seller whose listing expired',
    lede: 'Three short pieces. No market fiction. If you want your own listing read, call.',
    hero: 'consult',
    heroAlt: 'Notes and a quiet table for Las Vegas expired-listing articles by Dr. Jan Duffy',
    sections: [],
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/tools/cost-calculator',
    kind: 'tool',
    tool: 'cost',
    title: 'Holding Cost After a Listing Expires | Dr. Jan Duffy',
    description: `Rough carrying costs while a Las Vegas home sits unsold. Then relist with a different plan. Call ${phone}.`,
    h1: 'What the wait is costing, roughly.',
    lede: 'Use your own mortgage, tax, insurance, and dues. The calculator is a mirror, not a bill from me.',
    hero: 'consult',
    heroAlt: 'Calculator conversation about the cost of waiting on an expired Las Vegas listing',
    sections: seasons('Las Vegas home', 'living'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/tools/blame-analyzer',
    kind: 'tool',
    tool: 'blame',
    title: 'Why the Listing Failed | Dr. Jan Duffy',
    description: `A short set of questions about an expired Las Vegas listing. Call ${phone} to do this with your actual file.`,
    h1: 'Which part of the listing failed?',
    lede: 'Answer a few questions. Then call if you want the same review done on your real listing.',
    hero: 'consult',
    heroAlt: 'Questions used to see why a Las Vegas listing expired',
    sections: seasons('Las Vegas home', 'entry'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  editorial({
    path: '/tools/value-check',
    kind: 'tool',
    tool: 'value',
    title: 'Price Check for an Expired Listing | Dr. Jan Duffy',
    description: `A starting look at price after a Las Vegas listing expires. Closed sales still decide it. Call ${phone}.`,
    h1: 'A price check is not a promise.',
    lede: 'The tool gives you a place to start. The real number comes from closed sales we pull together.',
    hero: 'fairway',
    heroAlt: 'Las Vegas home used for an expired-listing price check with Dr. Jan Duffy',
    sections: seasons('Las Vegas home', 'kitchen'),
    faqs: seasonFaqs('Las Vegas home'),
  }),
  {
    path: '/privacy-policy',
    kind: 'legal',
    title: 'Privacy Policy | Dr. Jan Duffy',
    description: `Privacy policy for drjanduffy.com. ${BUSINESS_NAME}. Call ${phone}.`,
    h1: 'Privacy policy',
    lede: 'What this site collects, and what it does not do with it.',
    hero: 'consult',
    heroAlt: 'Quiet table representing the privacy policy for Dr. Jan Duffy’s Las Vegas real estate site',
    sections: [
      {
        h2: 'Information we collect',
        image: 'consult',
        imageAlt: 'Consultation materials illustrating information a Las Vegas seller may send Dr. Jan Duffy',
        paragraphs: [
          'We collect what you send: name, email, phone, property address if you include it, notes about a listing that expired, and anything else you choose to write.',
        ],
      },
      {
        h2: 'How we use it',
        image: 'entry',
        imageAlt: 'Las Vegas office entry for the business that receives seller inquiries',
        paragraphs: [
          'We use it to answer you, to provide real estate services you ask for, to send marketing if you agree, to improve the site, and to meet legal duties.',
          'We do not sell your personal information. We share it with service providers who help us operate, when the law requires it, or when you tell us to.',
        ],
      },
      {
        h2: 'Contact',
        image: 'portrait',
        imageAlt: 'Dr. Jan Duffy, the Las Vegas REALTOR® responsible for this privacy policy',
        paragraphs: [
          `${BUSINESS_NAME}. Phone ${phone}. Email ${SITE_EMAIL}. You can also write ${'drjan@drjanduffy.com'}.`,
          'Last updated December 2026.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you sell my information?',
        answer: 'No. We do not sell personal information.',
      },
      {
        question: 'How do I ask a privacy question?',
        answer: `Email ${SITE_EMAIL} or call ${phone}.`,
      },
    ],
  },
  {
    path: '/terms',
    kind: 'legal',
    title: 'Terms of Service | Dr. Jan Duffy',
    description: `Terms for drjanduffy.com. Real estate services require a separate written agreement. Call ${phone}.`,
    h1: 'Terms of service',
    lede: 'Using this website means you agree to these terms.',
    hero: 'consult',
    heroAlt: 'Terms of service for the Las Vegas expired-listing website of Dr. Jan Duffy',
    sections: [
      {
        h2: 'The website is not the listing agreement',
        image: 'consult',
        imageAlt: 'Documents illustrating that a Las Vegas listing needs a separate written agreement',
        paragraphs: [
          `${BUSINESS_NAME} provides real estate services under Nevada law.`,
          'Real estate services require a separate written agreement and follow Nevada law. Nothing on this site is that agreement.',
        ],
      },
      {
        h2: 'Results on the site',
        image: 'living',
        imageAlt: 'A relisted Las Vegas living room, shown as an example rather than a promised result',
        paragraphs: [
          'Content is information. Nothing on this site promises a sale date or a price. Your result will differ from any other home.',
        ],
      },
      {
        h2: 'Contact',
        image: 'entry',
        imageAlt: 'Office entry for questions about the terms of Dr. Jan Duffy’s website',
        paragraphs: [
          `Phone ${phone}. Email ${SITE_EMAIL}.`,
          'Last updated December 2026.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this page hire you?',
        answer: 'No. A listing starts with a written agreement, not with reading the website.',
      },
      {
        question: 'Are the past numbers a guarantee?',
        answer: 'No. They are a record of past listings. The terms say individual results differ.',
      },
    ],
  },
]

function directoryFrom(list: Place[]): DirectoryItem[] {
  return list.map((place) => ({ href: place.path, name: place.name, text: place.fact }))
}

const condoHub = editorial({
  path: '/condos',
  indexable: true,
  title: 'Las Vegas Condo Relist | Dr. Jan Duffy',
  description: `Condo listings expire over dues, rules, outlook, and photos. January is the primary relist month. Call ${phone}.`,
  h1: 'A condo that expired needs a condo answer.',
  lede: 'Dues, rental rules, parking, and the actual outlook decide a condo. A house checklist does not.',
  hero: 'condo',
  heroAlt: 'Las Vegas high-rise interior prepared for a condo relist by Dr. Jan Duffy',
  directoryTitle: 'Buildings',
  directory: directoryFrom(places.filter((place) => place.path.startsWith('/condos/'))),
  sections: [
    {
      h2: 'What the first condo listing usually skipped',
      h3: 'Rules before adjectives',
      image: 'tower',
      imageAlt: 'Las Vegas tower exterior for a condo listing that expired',
      paragraphs: [
        'Name the building, the line, and the outlook. Say what the association allows. Show the rooms a second buyer will compare with the tower next door.',
        'January is the primary month when the listing expired in December. July is the second window, for June.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you relist one building only?',
      answer: 'No. The list below is where this work has come up. The review is still about your unit: price, photos, dues, and what buyers were told.',
    },
    ...seasonFaqs('Las Vegas condo'),
  ],
})

const neighborhoodHub = editorial({
  path: '/neighborhoods',
  indexable: true,
  title: 'Las Vegas Community Relist | Dr. Jan Duffy',
  description: `A house expires in a community because of price, photos, and follow-up. January is the primary relist month. Call ${phone}.`,
  h1: 'The community did not expire. The listing did.',
  lede: 'This is not a neighborhood guide. It is the relist, including when the house sits in a specific community.',
  hero: 'entry',
  heroAlt: 'Las Vegas entry prepared for a community relist by Dr. Jan Duffy',
  directoryTitle: 'Communities',
  directory: directoryFrom(places.filter((place) => place.path.startsWith('/neighborhoods/'))),
  sections: [
    {
      h2: 'Start with this house',
      h3: 'Then name where it sits',
      image: 'fairway',
      imageAlt: 'Las Vegas home along a fairway, used for an expired-listing review',
      paragraphs: [
        'Price, photos, and whether anyone followed up after showings. The community name does not explain an expiration by itself.',
        'If the lot, the outlook, or the building rules matter, they belong in the first screen. They do not replace the review.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is this a guide to each community?',
      answer: 'No. Each note below is what tends to go wrong when a listing there expires. The appointment is about your house.',
    },
    ...seasonFaqs('Las Vegas home'),
  ],
})

const pages: PageDef[] = [
  ...editorialPages.map((page) => ({
    ...page,
    indexable: INDEXABLE_EDITORIAL.has(page.path),
  })),
  ...places.map((place) => placePage(place, false)),
  ...collectionPlaces.map((place) => placePage(place, false)),
  condoHub,
  neighborhoodHub,
]

const byPath = new Map(pages.map((page) => [page.path, page]))

export function getPage(path: string): PageDef {
  const page = byPath.get(path)
  if (!page) {
    throw new Error(`Missing page content for ${path}`)
  }
  return page
}

export function allPagePaths(): string[] {
  return pages.map((page) => page.path)
}

export function indexablePagePaths(): string[] {
  return pages.filter((page) => page.indexable !== false).map((page) => page.path)
}

export function pageMetadata(path: string): Metadata {
  const page = getPage(path)
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: siteCanonical(path) },
    ...(page.indexable === false ? { robots: { index: false, follow: true } } : {}),
    authors: [{ name: BUSINESS_NAME }],
    creator: BUSINESS_NAME,
    openGraph: {
      title: page.title,
      description: page.description,
      url: siteCanonical(path),
      type: 'website',
      images: ['/images/luxury/january-estate-twilight.jpg'],
    },
  }
}

export const BLOG_POSTS = [
  {
    slug: 'why-house-wont-sell-las-vegas',
    title: 'Why the listing expired',
    description: 'Price, photos, and silence after showings. What to look at before you relist in January.',
    date: '2026-01-15',
    image: 'entry' as ImageKey,
    paragraphs: [
      'A Las Vegas listing expires for ordinary reasons. The price sat above the homes that closed. The photos were an afterthought. Showings happened and the feedback never came back to you.',
      'December makes this worse. Buyers travel. The listing runs out of time and comes off the market. January is when you decide whether the next file is different.',
      'Read the old listing before you interview the next agent. The failure is usually still on the page.',
    ],
  },
  {
    slug: 'how-to-sell-house-fast-las-vegas',
    title: 'A cleaner listing moves sooner',
    description: 'Speed is a photo set and a price, not a louder headline. January and July windows.',
    date: '2026-01-10',
    image: 'kitchen' as ImageKey,
    paragraphs: [
      'Sellers ask for fast. Fast is not a word in the remarks. Fast is a buyer who understands the house in the first three photos and can live with the price.',
      'If the first listing was slow, the second listing has to remove the reason. New photographs. A price next to closed sales. A call after each showing.',
      'January is the primary month for a December expiration. July is the second window, for a listing that died in June.',
    ],
  },
  {
    slug: 'january-relist-after-december',
    title: 'January is the relist month',
    description: 'What to do with a listing that expired in December, and why July is the second window.',
    date: '2026-12-03',
    image: 'january' as ImageKey,
    paragraphs: [
      'Listings that expire in December do not need a holiday postmortem. They need a January decision.',
      'Put the house back up when the photos are new and the price is one you can say without flinching. Buyers returning in January have not forgotten the old pictures.',
      'If your listing expired in June, use July the same way. That is the second window. Do not wait for a vague “better market.”',
    ],
  },
]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function sitemapEntries(): { path: string; updated: string }[] {
  return [
    ...pages
      .filter((page) => page.indexable !== false)
      .map((page) => ({ path: page.path, updated: CONTENT_UPDATED })),
    ...BLOG_POSTS.map((post) => ({ path: `/blog/${post.slug}`, updated: post.date })),
  ]
}
