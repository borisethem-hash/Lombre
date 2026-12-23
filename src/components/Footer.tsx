import Link from 'next/link'
import { Logo } from './Logo'

const ROWS = [
  [['/about', 'L’ombreについて'], ['/interview-request', '取材依頼'], ['/shooting-request', '撮影依頼'], ['/sponsorship', '協賛について']],
  [['/contact', 'お問い合わせ'], ['/privacy', '個人情報保護方針'], ['/company', '運営者情報']],
] as const

export function Footer() {
  return (
    <footer className="footer">
      <nav aria-label="フッターメニュー">
        {ROWS.map((row) => <ul key={row[0][0]}>{row.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>)}
      </nav>
      <Link href="/" className="footer__logo" aria-label="L’ombre トップページ"><Logo /></Link>
      <p><small>©2027 L’ombre</small></p>
    </footer>
  )
}
