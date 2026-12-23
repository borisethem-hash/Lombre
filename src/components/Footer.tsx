import Link from 'next/link'
import { Logo } from './Logo'

const LINKS = [
  ['/about', 'L’ombreについて'], ['/interview-request', '取材依頼'], ['/shooting-request', '撮影依頼'], ['/sponsorship', '協賛について'],
  ['/contact', 'お問い合わせ'], ['/privacy', '個人情報保護方針'], ['/company', '運営者情報'],
] as const

export function Footer() {
  return (
    <footer className="footer">
      <nav aria-label="フッターメニュー"><ul>{LINKS.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
      <Link href="/" className="footer__logo" aria-label="L’ombre トップページ"><Logo seal /></Link>
      <p><small>© {new Date().getFullYear()} L’ombre</small></p>
    </footer>
  )
}
