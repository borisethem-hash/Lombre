'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Logo } from './Logo'

/** スマートフォン・タブレットのメニュー。<dialog> によりフォーカス管理と Esc での終了はブラウザが行う */
export function Menu({ categories }: { categories: { name: string; slug: string }[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const path = usePathname()
  const close = () => ref.current?.close()

  useEffect(() => { ref.current?.close() }, [path])
  useEffect(() => {
    // メニューを開いたままPC幅に広げた場合は閉じる
    const mq = window.matchMedia('(min-width: 1120px)')
    const onChange = () => mq.matches && ref.current?.close()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const item = (href: string, label: string) => (
    <li key={href}><Link href={href} onClick={close} aria-current={path === href ? 'page' : undefined}>{label}</Link></li>
  )
  return (
    <>
      <button type="button" className="burger" aria-label="メニューを開く" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        <span /><span />
      </button>
      <dialog ref={ref} className="menu" aria-label="メニュー">
        <div className="menu__head">
          <Link href="/" onClick={close} className="header__logo" aria-label="L’ombre トップページ"><Logo /></Link>
          <button type="button" className="burger burger--close" aria-label="メニューを閉じる" onClick={close}><span /><span /></button>
        </div>
        <nav aria-label="サイトメニュー" className="menu__nav">
          <ul className="menu__main">
            {item('/', 'TOP')}
            {item('/interview', '最新記事')}
            <li className="menu__cats"><ul>{categories.map((c) => item(`/category/${c.slug}`, c.name))}</ul></li>
            {item('/feature', '特集記事')}
            {item('/photographers-eye', 'Photographer’s Eye')}
            {item('/about', 'L’ombreについて')}
          </ul>
          <ul className="menu__sub">
            {item('/interview-request', '取材依頼')}
            {item('/shooting-request', '撮影依頼')}
            {item('/sponsorship', '協賛について')}
            {item('/contact', 'お問い合わせ')}
            {item('/company', '運営者情報')}
          </ul>
        </nav>
      </dialog>
    </>
  )
}
