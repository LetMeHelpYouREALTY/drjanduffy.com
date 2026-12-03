import { MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, OFFICE_ADDRESS, REVIEWS_URL } from '@/lib/site'

type GoogleMapEmbedProps = {
  className?: string
}

export default function GoogleMapEmbed({ className = '' }: GoogleMapEmbedProps) {
  return (
    <div className={className}>
      <iframe
        src={MAPS_EMBED_URL}
        title={`Map to ${OFFICE_ADDRESS.full}`}
        width="100%"
        height="320"
        style={{ border: 0, borderRadius: '16px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="underline">
          Directions
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS.full)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Open in Google Maps
        </a>
        <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="underline">
          View Google reviews
        </a>
      </div>
    </div>
  )
}
