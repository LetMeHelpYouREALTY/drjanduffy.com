/**
 * Verified Google Business Profile locations supplied from the Business Profile manager.
 * `fid` is the public Maps feature id. Manager URLs on business.google.com are not public sameAs targets.
 * Mesquite is listed but omitted from sameAs until verification is complete.
 */

export type GoogleProfile = {
  storeCode: string
  name: string
  street: string
  city: string
  state: string
  zip: string
  locationId: string
  fid: string
  verified: boolean
}

export const GOOGLE_PROFILES: GoogleProfile[] = [
  { storeCode: 'Sunset', name: 'Affordable Homes Las Vegas', street: '8850 W. Sunset, Suite 200', city: 'Las Vegas', state: 'NV', zip: '89148', locationId: '11439756362133052229', fid: '6078110180632901261', verified: true },
  { storeCode: 'Arroyo', name: 'Arroyo at Skyeview', street: '8912 Vanhoy Creek St', city: 'Las Vegas', state: 'NV', zip: '89166', locationId: '1076830882010983522', fid: '15638781988167291631', verified: true },
  { storeCode: 'Centennial Hills', name: 'Centennial Hills Real Estate | Homes by Dr. Jan Duffy', street: '1490 Center Crossing Rd', city: 'Las Vegas', state: 'NV', zip: '89144', locationId: '6083910225692755965', fid: '50453172501295519', verified: true },
  { storeCode: 'Craig Ranch Homes', name: 'Craig Ranch Homes', street: '851 W Lone Mountain Rd suite 103', city: 'North Las Vegas', state: 'NV', zip: '89032', locationId: '929765871276774004', fid: '11251379621036720', verified: true },
  { storeCode: 'Del Webb North Ranch', name: 'Del Webb North Ranch 55+ Real Estate | Homes by Dr. Jan Duffy', street: '2290 Beauty Vista Avenue', city: 'North Las Vegas', state: 'NV', zip: '89086', locationId: '1533302095347533098', fid: '3089814409092988725', verified: true },
  { storeCode: 'Henderson', name: 'Henderson MacDonald Highlands Real Estate | Homes by Dr. Jan Duffy', street: '3185 St Rose Pkwy, Suite 101', city: 'Henderson', state: 'NV', zip: '89052', locationId: '5062406875265069306', fid: '4729747556945323340', verified: true },
  { storeCode: 'Heritage Stonebridge', name: 'Heritage Stonebridge | Homes By Dr. Jan Duffy', street: '930 Silverfir Ct suite b', city: 'Las Vegas', state: 'NV', zip: '89138', locationId: '12019967458497048247', fid: '2757819091577376149', verified: true },
  { storeCode: 'Homestead West', name: 'Homestead West | Homes by Dr Jan Duffy', street: '5592 Dapple Gray Rd', city: 'Las Vegas', state: 'NV', zip: '89149', locationId: '9341663423435518845', fid: '8625128442109670736', verified: true },
  { storeCode: 'Downtown Las Vegas Condos and Homes', name: 'Las Vegas Arts District Condos', street: '921 South Main Street', city: 'Las Vegas', state: 'NV', zip: '89101', locationId: '9450623171278607714', fid: '18119447659217139859', verified: true },
  { storeCode: 'Sahara', name: 'Las Vegas Strip Highrises', street: '7475 West Sahara Avenue Suite 100', city: 'Las Vegas', state: 'NV', zip: '89117', locationId: '17614154311846421915', fid: '5821058980172618184', verified: true },
  { storeCode: 'Maravilla', name: 'Maravilla Homes | Homes by Dr. Jan Duffy', street: '5135 W Washburn Rd, Suite 201', city: 'North Las Vegas', state: 'NV', zip: '89031', locationId: '14712061283495510720', fid: '6791993100914000023', verified: true },
  { storeCode: '11628667956476730857', name: 'Mesquite Estates Homes by Dr. Jan Duffy', street: '1155 W Pioneer Blvd suite 104 d', city: 'Mesquite', state: 'NV', zip: '89027', locationId: '8651061978584329761', fid: '', verified: false },
  { storeCode: 'Open House Market Place', name: 'Open House Marketplace', street: '760 Windover Ct', city: 'Las Vegas', state: 'NV', zip: '89138', locationId: '12413878524835160064', fid: '10510033543364017077', verified: true },
  { storeCode: 'Palms Place', name: 'Palms Place Condos', street: '3651 S Lindell Rd, Suite D', city: 'Las Vegas', state: 'NV', zip: '89103', locationId: '2280644779725392872', fid: '10012133440669720107', verified: true },
  { storeCode: 'Probate Real Estate Sales', name: 'Probate Real Estate Sales - Dr. Jan Duffy', street: '400 S 4th St suite 250 b', city: 'Las Vegas', state: 'NV', zip: '89101', locationId: '1131461542070261173', fid: '14583596581037641901', verified: true },
  { storeCode: 'Providence', name: 'Providence Real Estate', street: '7181 N Hualapai Way #135', city: 'Las Vegas', state: 'NV', zip: '89166', locationId: '4250754476516210991', fid: '15889515902907998383', verified: true },
  { storeCode: 'Rhodes Ranch Las Vegas', name: 'Rhodes Ranch Las Vegas | Homes by Dr. Jan Duffy', street: '7272 S El Capitan Way', city: 'Las Vegas', state: 'NV', zip: '89148', locationId: '8091546627184905735', fid: '12879047321223658624', verified: true },
  { storeCode: 'Silverstone Ranch', name: 'Silverstone Ranch Real Estate | Homes by Dr. Jan Duffy', street: '8721 Deering Bay Dr', city: 'Las Vegas', state: 'NV', zip: '89131', locationId: '3907978759637797932', fid: '9869817095654897148', verified: true },
  { storeCode: 'SkyeCanyon', name: 'Skye Canyon Real Estate | Homes by Dr. Jan Duffy', street: '10111 W Skye Canyon Park Dr', city: 'Las Vegas', state: 'NV', zip: '89166', locationId: '11627303060626594209', fid: '7552908939217639766', verified: true },
  { storeCode: 'Skye Summit', name: 'Skye Summit | Homes by Dr. Jan Duffy', street: '11411 Southern Highlands Pkwy #300', city: 'Las Vegas', state: 'NV', zip: '89141', locationId: '8837199930840327728', fid: '8533106977276599782', verified: true },
  { storeCode: 'Spanish Trail', name: 'Spanish Trail | Homes By Dr. Jan Duffy', street: '5050 Spanish Trail Ln', city: 'Las Vegas', state: 'NV', zip: '89113', locationId: '13434922735981708191', fid: '18411944545015209359', verified: true },
  { storeCode: 'Summerlin', name: 'Summerlin Real Estate', street: '10777 West Twain Avenue # 333', city: 'Las Vegas', state: 'NV', zip: '89135', locationId: '4783092148613674859', fid: '14664415685960018187', verified: true },
  { storeCode: 'Summerlin 55+', name: 'Sun City Summerlin 55+ Real Estate', street: '9406 Del Webb Boulevard', city: 'Las Vegas', state: 'NV', zip: '89134', locationId: '1631426758181403425', fid: '8590508489507020882', verified: true },
  { storeCode: 'The Vistas', name: 'The Vistas Summerlin | Homes by Dr Jan Duffy', street: '11312 Parkside Way', city: 'Las Vegas', state: 'NV', zip: '89138', locationId: '14291403797756598460', fid: '16882990517579948370', verified: true },
]

export function mapsProfileUrl(fid: string): string {
  return `https://www.google.com/maps?cid=${fid}`
}

export function verifiedProfileUrls(): string[] {
  return GOOGLE_PROFILES.filter((profile) => profile.verified && profile.fid).map((profile) =>
    mapsProfileUrl(profile.fid),
  )
}
