import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const src = readFileSync(new URL('../lib/content/catalog.ts', import.meta.url), 'utf8')
const paths = [...new Set([...src.matchAll(/path: '([^']+)'/g)].map((match) => match[1]))]

for (const path of paths) {
  const file = path === '/' ? 'app/page.tsx' : `app${path}/page.tsx`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(
    file,
    `import RenderPage from '@/app/components/render-page'
import { pageMetadata } from '@/lib/content/catalog'

const PATH = '${path}'

export const metadata = pageMetadata(PATH)

export default function Page() {
  return <RenderPage path={PATH} />
}
`,
  )
}

console.log(`wrote ${paths.length} pages`)
