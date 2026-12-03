export const IMAGES = {
  january: {
    src: '/images/luxury/january-estate-twilight.jpg',
    width: 1376,
    height: 768,
  },
  july: {
    src: '/images/luxury/july-terrace-light.jpg',
    width: 1376,
    height: 768,
  },
  living: {
    src: '/images/luxury/listing-reset-living-room.jpg',
    width: 1376,
    height: 768,
  },
  consult: {
    src: '/images/luxury/consultation-table.jpg',
    width: 1024,
    height: 768,
  },
  tower: {
    src: '/images/luxury/highrise-glass-dusk.jpg',
    width: 1376,
    height: 768,
  },
  condo: {
    src: '/images/luxury/condo-view-interior.jpg',
    width: 1376,
    height: 768,
  },
  fairway: {
    src: '/images/luxury/fairway-home-morning.jpg',
    width: 1376,
    height: 768,
  },
  entry: {
    src: '/images/luxury/desert-modern-entry.jpg',
    width: 1376,
    height: 768,
  },
  kitchen: {
    src: '/images/luxury/staged-kitchen.jpg',
    width: 1024,
    height: 768,
  },
  suite: {
    src: '/images/luxury/primary-suite-linen.jpg',
    width: 1024,
    height: 768,
  },
  loft: {
    src: '/images/luxury/loft-afternoon.jpg',
    width: 1376,
    height: 768,
  },
  townhome: {
    src: '/images/luxury/townhome-courtyard.jpg',
    width: 1376,
    height: 768,
  },
  portrait: {
    src: '/images/team/las-vegas-real-estate-agent-dr-janet-duffy-headshot.jpg',
    width: 800,
    height: 800,
  },
} as const

export type ImageKey = keyof typeof IMAGES
