import { articleCollection, bodyField } from '../fields/article'

export const Interviews = articleCollection({
  slug: 'interviews',
  label: 'インタビュー記事',
  path: '/interview',
  nameField: 'personName',
  categoryRequired: true,
  infoFields: [
    {
      type: 'row',
      fields: [
        { name: 'personName', label: '取材対象者名', type: 'text', required: true },
        { name: 'company', label: '所属企業名', type: 'text' },
        { name: 'jobTitle', label: '肩書き', type: 'text' },
      ],
    },
    { name: 'shortProfile', label: 'Short Profile', type: 'textarea' },
    { name: 'portrait', label: 'ポートレート写真', type: 'upload', relationTo: 'media', admin: { description: 'Short Profile の横に表示する縦位置の写真です（任意）。' } },
  ],
  contentFields: [
    bodyField(),
    {
      name: 'photographersEye', label: '対応するPhotographer’s Eye記事', type: 'join', collection: 'photographers-eye', on: 'interview',
      admin: { description: 'Photographer’s Eye 側で「対応するインタビュー記事」を設定すると、ここに自動で表示され、両方の記事が相互にリンクされます。' },
    },
  ],
})

export const PhotographersEye = articleCollection({
  slug: 'photographers-eye',
  label: 'Photographer’s Eye',
  path: '/photographers-eye',
  nameField: 'personName',
  infoFields: [
    {
      type: 'row',
      fields: [
        { name: 'personName', label: '人物名', type: 'text', required: true },
        { name: 'company', label: '企業名', type: 'text' },
      ],
    },
    { name: 'credit', label: '撮影クレジット', type: 'text', admin: { description: '例：撮影地、使用機材など。カメラマン名は右側の「撮影者」で選択します。' } },
  ],
  contentFields: [
    bodyField('コラム本文'),
    {
      name: 'photos', label: 'その他の掲載写真', type: 'array', labels: { singular: '写真', plural: '写真' },
      fields: [
        { name: 'image', label: '写真', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', label: 'キャプション', type: 'text' },
      ],
    },
    {
      name: 'interview', label: '対応するインタビュー記事', type: 'relationship', relationTo: 'interviews', index: true,
      admin: { description: '設定すると両方の記事に相互リンクが表示されます。相手の記事が未公開の間は、リンクは自動的に非表示になります。' },
    },
  ],
})

export const Features = articleCollection({
  slug: 'features',
  label: '特集記事',
  path: '/feature',
  nameField: 'companyName',
  infoFields: [{ name: 'companyName', label: '企業名・店舗名', type: 'text', required: true }],
  contentFields: [
    bodyField('特集記事本文'),
    { name: 'gallery', label: '写真ギャラリー', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'companyInfo', label: '会社情報', type: 'group',
      fields: [
        { name: 'summary', label: '企業・店舗の概要', type: 'textarea' },
        { name: 'address', label: '所在地', type: 'text' },
        {
          name: 'website', label: '公式サイトURL', type: 'text',
          validate: (v: unknown) => !v || /^https?:\/\//.test(String(v)) || 'https:// から始まるURLを入力してください',
        },
        { name: 'business', label: '事業内容', type: 'textarea' },
        {
          name: 'rows', label: 'その他の項目', type: 'array', labels: { singular: '項目', plural: '項目' },
          fields: [{ type: 'row', fields: [
            { name: 'label', label: '項目名', type: 'text', required: true },
            { name: 'value', label: '内容', type: 'text', required: true },
          ] }],
        },
      ],
    },
  ],
})
