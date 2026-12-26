import { NextResponse } from 'next/server'
import { entityGraph } from '@/lib/schema/entity'

export function GET() {
  return NextResponse.json(entityGraph(), {
    headers: {
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
