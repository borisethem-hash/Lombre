import { GuidePage, guideMeta } from '@/components/GuidePage'

export const generateMetadata = () => guideMeta('sponsorship')
export default function Page() {
  return <GuidePage slug="sponsorship" type="sponsorship" />
}
