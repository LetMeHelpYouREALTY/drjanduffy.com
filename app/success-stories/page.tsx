import RenderPage from '@/app/components/render-page'
import { pageMetadata } from '@/lib/content/catalog'

const PATH = '/success-stories'

export const metadata = pageMetadata(PATH)

export default function Page() {
  return <RenderPage path={PATH} />
}
