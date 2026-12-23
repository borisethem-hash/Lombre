import { getCategories, getSettings } from '@/lib/queries'
import { NAV } from '@/lib/site'
import Link from 'next/link'
import { Logo } from './Logo'
import { Menu } from './Menu'
import { NavLink } from './NavLink'

export async function Header() {
  const [categories, settings] = await Promise.all([getCategories(), getSettings()])
  return (
    <header className="header">
      <div className="header__in">
        <Link href="/" className="header__logo" aria-label="L’ombre トップページ"><Logo /></Link>
        <nav className="gnav" aria-label="メインメニュー">
          <ul>{NAV.map((n) => <li key={n.href}><NavLink href={n.href}>{n.label}</NavLink></li>)}</ul>
        </nav>
        {settings.showSearch && (
          <Link href="/search" className="header__search" aria-label="記事を検索">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          </Link>
        )}
        <Link href="/contact" className="btn btn--solid header__contact">お問い合わせ</Link>
        <Menu categories={categories.map((c) => ({ name: c.name, slug: c.slug }))} />
      </div>
    </header>
  )
}
