import { GuidePage, guideMeta } from '@/components/GuidePage'

export const generateMetadata = () => guideMeta('shooting-request')
export default function Page() {
  return <GuidePage slug="shooting-request" type="shooting" />
}
