import { GuidePage, guideMeta } from '@/components/GuidePage'

export const generateMetadata = () => guideMeta('interview-request')
export default function Page() {
  return <GuidePage slug="interview-request" type="interview" />
}
