import type { Field, GlobalConfig } from 'payload'
import { isEditorUp } from '../access'
import { refreshGlobal } from '../hooks'

const base = (g: Omit<GlobalConfig, 'access' | 'hooks'>, group: string): GlobalConfig => ({
  ...g,
  admin: { group, ...g.admin },
  access: { read: () => true, update: isEditorUp },
  hooks: { afterChange: [refreshGlobal] },
})
const urlField = (name: string, label: string): Field => ({
  name, label, type: 'text', required: true,
  validate: (v: unknown) => /^https?:\/\//.test(String(v ?? '')) || 'https:// から始まるURLを入力してください',
})
const sections: Field = {
  name: 'sections', label: '項目', type: 'array', labels: { singular: '項目', plural: '項目' },
  fields: [
    { name: 'heading', label: '見出し', type: 'text', required: true },
    { name: 'body', label: '本文', type: 'textarea', required: true, admin: { rows: 6 } },
  ],
}

export const Home = base({
  slug: 'home',
  label: 'TOPページ',
  fields: [
    { name: 'main', label: 'メイン掲載記事', type: 'relationship', relationTo: 'interviews', admin: { description: '空欄、または未公開の場合は最新のインタビュー記事を表示します。' } },
    { name: 'showPopular', label: '「人気記事」を表示する', type: 'checkbox', defaultValue: true },
    { name: 'showRecommended', label: '「今週のおすすめ」を表示する', type: 'checkbox', defaultValue: true },
    {
      name: 'recommended', label: '今週のおすすめ記事', type: 'relationship', relationTo: 'interviews', hasMany: true, maxRows: 6,
      admin: { description: 'ドラッグで並べ替えできます。TOPページとインタビュー記事の下部に、この順番で表示されます。' },
    },
    { name: 'showFeature', label: '「特集記事」を表示する', type: 'checkbox', defaultValue: true },
    { name: 'features', label: '特集記事の掲載枠', type: 'relationship', relationTo: 'features', hasMany: true, maxRows: 3, admin: { description: '空欄の場合は最新の1件を表示します。' } },
    { name: 'showEye', label: '「Photographer’s Eye」を表示する', type: 'checkbox', defaultValue: true },
    { name: 'eyes', label: 'Photographer’s Eyeの掲載枠', type: 'relationship', relationTo: 'photographers-eye', hasMany: true, maxRows: 3, admin: { description: '空欄の場合は最新の1件を表示します。' } },
  ],
}, 'ページ')

export const About = base({
  slug: 'about',
  label: 'L’ombreについて',
  fields: [
    { name: 'image', label: 'メインビジュアル', type: 'upload', relationTo: 'media' },
    // 現在のデザインでは表示しない（入力済みの内容を残すため列は維持）
    { name: 'statement', label: 'コンセプト文', type: 'textarea', admin: { hidden: true } },
    { name: 'lead', label: 'L’ombreについての説明', type: 'textarea', admin: { rows: 8 } },
    { ...sections, name: 'sections', label: 'メディアの目的・コンセプト' } as Field,
    { name: 'members', label: '運営メンバー（表示順）', type: 'relationship', relationTo: 'members', hasMany: true },
  ],
}, 'ページ')

const guide = (slug: string, label: string): GlobalConfig => base({
  slug, label,
  fields: [
    { name: 'title', label: 'ページタイトル', type: 'text', required: true },
    { name: 'lead', label: '説明文', type: 'textarea' },
    { name: 'image', label: 'SNS共有用の画像（OGP）', type: 'upload', relationTo: 'media', admin: { description: 'ページには表示されません。SNSで共有されたときに使われます。' } },
    sections,
    { name: 'buttonLabel', label: 'ボタンの文字', type: 'text', required: true },
  ],
}, 'ページ')
export const InterviewRequest = guide('interview-request', '取材依頼')
export const ShootingRequest = guide('shooting-request', '撮影依頼')
export const Sponsorship = guide('sponsorship', '協賛について')

export const Privacy = base({
  slug: 'privacy',
  label: '個人情報保護方針',
  fields: [
    { name: 'lead', label: '前文', type: 'textarea' },
    sections,
    { name: 'enactedAt', label: '制定日・改定日', type: 'text' },
  ],
}, 'ページ')

export const Company = base({
  slug: 'company',
  label: '運営者情報',
  fields: [{
    name: 'rows', label: '掲載項目', type: 'array', labels: { singular: '項目', plural: '項目' },
    fields: [
      { name: 'label', label: '項目名', type: 'text', required: true },
      { name: 'value', label: '内容', type: 'textarea', required: true },
    ],
  }],
}, 'ページ')

export const SiteSettings = base({
  slug: 'site-settings',
  label: 'サイト設定',
  fields: [
    { name: 'description', label: 'サイトの説明文（検索結果・SNS共有用）', type: 'textarea', required: true, defaultValue: '人物へのインタビューと写真を通じて、価値観、人生観、これまでの歩みを掘り下げるWebメディア。' },
    { name: 'tagline', label: 'キャッチコピー', type: 'textarea', admin: { hidden: true } }, // 現在のデザインでは表示しない
    { name: 'ogImage', label: '共通のOGP画像', type: 'upload', relationTo: 'media' },
    {
      name: 'sns', label: '公式SNS', type: 'array', labels: { singular: 'SNS', plural: 'SNS' }, maxRows: 7,
      fields: [
        {
          name: 'platform', label: '種類', type: 'select', required: true,
          options: [
            { label: 'X', value: 'x' }, { label: 'Instagram', value: 'instagram' }, { label: 'Facebook', value: 'facebook' },
            { label: 'YouTube', value: 'youtube' }, { label: 'LINE', value: 'line' }, { label: 'note', value: 'note' }, { label: 'TikTok', value: 'tiktok' },
          ],
        },
        urlField('url', 'URL'),
      ],
    },
    { name: 'popularDays', label: '人気記事の集計期間（日）', type: 'number', required: true, defaultValue: 30, min: 1, max: 365 },
    { name: 'showSearch', label: '記事検索を表示する', type: 'checkbox', defaultValue: true, admin: { description: 'オンにすると、ヘッダーに検索アイコンが付き、検索ページが公開されます。' } },
    { name: 'gaId', label: 'Google Analytics 4 測定ID', type: 'text', validate: (v: unknown) => !v || /^G-[A-Z0-9]+$/.test(String(v)) || 'G- から始まる測定IDを入力してください' },
    { name: 'searchConsole', label: 'Search Console 確認コード', type: 'text', admin: { description: 'HTMLタグ方式の content の値だけを入力します。' } },
  ],
}, '設定')

/** 通知先メールアドレスを含むため、ログイン済みの編集者以上だけが読める */
export const ContactSettings: GlobalConfig = {
  slug: 'contact-settings',
  label: 'お問い合わせ設定',
  admin: { group: '設定' },
  access: { read: isEditorUp, update: isEditorUp },
  fields: [
    { name: 'notifyTo', label: '通知先メールアドレス', type: 'text', admin: { description: '複数の場合はカンマ区切り。空欄の場合は環境変数 CONTACT_TO を使用します。' } },
    { name: 'store', label: 'お問い合わせ内容をCMSに保管する', type: 'checkbox', defaultValue: false, admin: { description: '個人情報の管理方針が決まるまでは、オフ（メール通知のみ）を推奨します。' } },
    { name: 'replySubject', label: '自動返信メールの件名', type: 'text', required: true, defaultValue: '【L’ombre】お問い合わせありがとうございます' },
    {
      name: 'replyBody', label: '自動返信メールの本文', type: 'textarea', required: true, admin: { rows: 12, description: '{name} はお名前、{content} は送信内容に置き換わります。' },
      defaultValue: '{name} 様\n\nこの度はL’ombreへお問い合わせいただき、誠にありがとうございます。\n以下の内容で受け付けいたしました。担当者より折り返しご連絡いたします。\n\n{content}\n\n※本メールは自動送信です。お心当たりのない場合は、お手数ですが破棄してください。\n\nL’ombre 編集部',
    },
  ],
}

export const globals = [Home, About, InterviewRequest, ShootingRequest, Sponsorship, Privacy, Company, SiteSettings, ContactSettings]
