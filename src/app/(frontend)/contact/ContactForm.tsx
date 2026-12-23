'use client'
import { INQUIRY_TYPES } from '@/lib/site'
import Link from 'next/link'
import { useActionState, useEffect, useRef, useState } from 'react'
import { sendInquiry, type ContactField, type ContactState } from './actions'

export function ContactForm({ initialType }: { initialType: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendInquiry, {})
  const [openedAt, setOpenedAt] = useState('')
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => setOpenedAt(String(Date.now())), [])
  useEffect(() => {
    if (state.errors) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  const e = state.errors ?? {}
  const v = state.values ?? {}
  const props = (name: ContactField) => ({
    id: name, name, 'aria-invalid': e[name] ? true : undefined, 'aria-describedby': e[name] ? `${name}-error` : undefined,
  })
  const label = (name: ContactField, text: string, required = false) => (
    <label htmlFor={name}>{text}<span className={required ? 'req' : 'opt'}>{required ? '必須' : '任意'}</span></label>
  )
  const error = (name: ContactField) => e[name] && <p className="err" id={`${name}-error`}>{e[name]}</p>

  return (
    <form
      ref={form} action={action} className="form" noValidate
      onSubmit={(ev) => {
        if (pending) return ev.preventDefault()
        try { sessionStorage.setItem('lead', String(new FormData(ev.currentTarget).get('type') ?? '')) } catch { /* 計測できないだけなので続行 */ }
      }}
    >
      {state.message && <p className="form__msg" role="alert">{state.message}</p>}
      <div className="field">
        {label('type', 'お問い合わせ種別', true)}
        <select {...props('type')} key={v.type ?? initialType} defaultValue={v.type ?? initialType} required>
          <option value="" disabled>選択してください</option>
          {INQUIRY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        {error('type')}
      </div>
      <div className="field">{label('name', 'お名前', true)}<input {...props('name')} defaultValue={v.name} autoComplete="name" maxLength={80} required />{error('name')}</div>
      <div className="field">{label('organization', '企業名・団体名')}<input {...props('organization')} defaultValue={v.organization} autoComplete="organization" maxLength={120} />{error('organization')}</div>
      <div className="field">{label('email', 'メールアドレス', true)}<input {...props('email')} type="email" inputMode="email" defaultValue={v.email} autoComplete="email" maxLength={254} required />{error('email')}</div>
      <div className="field">{label('phone', '電話番号')}<input {...props('phone')} type="tel" defaultValue={v.phone} autoComplete="tel" maxLength={30} />{error('phone')}</div>
      <div className="field">{label('message', 'ご相談内容', true)}<textarea {...props('message')} rows={8} defaultValue={v.message} maxLength={5000} required />{error('message')}</div>
      <div className="trap" aria-hidden="true"><label>この欄は空のままにしてください<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <input type="hidden" name="openedAt" value={openedAt} readOnly />
      <div className="field consent">
        <label><input {...props('consent')} type="checkbox" defaultChecked={v.consent === 'on'} required /><span><Link href="/privacy" target="_blank">個人情報保護方針</Link>に同意する</span></label>
        {error('consent')}
      </div>
      <button type="submit" className="btn btn--solid form__submit" disabled={pending} aria-busy={pending}>{pending ? '送信しています…' : '送信する'}</button>
    </form>
  )
}
