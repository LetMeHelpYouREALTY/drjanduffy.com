import RenderPage from '@/app/components/render-page'
import { pageMetadata } from '@/lib/content/catalog'

const PATH = '/condos/apache-hills'

export const metadata = pageMetadata(PATH)

export default function Page() {
  return <RenderPage path={PATH} />
}
