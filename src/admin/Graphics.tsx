import { Logo as Mark, LOGO_ENSO } from '../components/Logo'

export const Logo = () => <div style={{ width: 240 }}><Mark seal /></div>
export const Icon = () => (
  <svg viewBox="0 0 100 100" width="22" height="22" fill="currentColor" aria-hidden><path d={LOGO_ENSO} /></svg>
)
