import type { Block } from 'payload'

export const HeadingBlock: Block = {
  slug: 'heading',
  interfaceName: 'HeadingBlock',
  labels: { singular: '見出し', plural: '見出し' },
  fields: [
    { name: 'text', label: '見出しテキスト', type: 'text', required: true },
    {
      name: 'level', label: '見出しレベル', type: 'select', defaultValue: 'h2', required: true,
      options: [{ label: '大見出し（H2）', value: 'h2' }, { label: '小見出し（H3）', value: 'h3' }],
    },
  ],
}
export const TextBlock: Block = {
  slug: 'text',
  interfaceName: 'TextBlock',
  labels: { singular: '本文', plural: '本文' },
  fields: [{ name: 'content', label: '本文', type: 'richText', required: true }],
}
export const QABlock: Block = {
  slug: 'qa',
  interfaceName: 'QABlock',
  labels: { singular: '質問・回答', plural: '質問・回答' },
  fields: [
    { name: 'question', label: '質問', type: 'textarea', required: true },
    { name: 'answer', label: '回答', type: 'richText', required: true },
  ],
}
export const ImageBlock: Block = {
  slug: 'image',
  interfaceName: 'ImageBlock',
  labels: { singular: '写真', plural: '写真' },
  fields: [
    { name: 'image', label: '写真', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', label: 'キャプション', type: 'text', admin: { description: '空欄の場合は、画像に登録したキャプションを表示します。' } },
    {
      name: 'size', label: '表示サイズ', type: 'select', defaultValue: 'normal', required: true,
      options: [
        { label: '本文幅', value: 'normal' },
        { label: '本文より広い', value: 'wide' },
        { label: '画面いっぱい', value: 'full' },
      ],
    },
  ],
}
export const GalleryBlock: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: '写真ギャラリー', plural: '写真ギャラリー' },
  fields: [
    { name: 'images', label: '写真（複数選択・並べ替え可）', type: 'upload', relationTo: 'media', hasMany: true, required: true },
  ],
}
export const QuoteBlock: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: { singular: '引用文', plural: '引用文' },
  fields: [
    { name: 'text', label: '引用文', type: 'textarea', required: true },
    { name: 'source', label: '出典・発言者', type: 'text' },
  ],
}
export const LinkBlock: Block = {
  slug: 'link',
  interfaceName: 'LinkBlock',
  labels: { singular: 'リンクボタン', plural: 'リンクボタン' },
  fields: [
    { name: 'label', label: 'ボタンの文字', type: 'text', required: true },
    {
      name: 'url', label: 'URL', type: 'text', required: true,
      validate: (v: unknown) => /^(https?:\/\/|\/(?!\/))/.test(String(v ?? '')) || 'https:// または / から始まるURLを入力してください',
    },
  ],
}
export const articleBlocks: Block[] = [HeadingBlock, TextBlock, QABlock, ImageBlock, GalleryBlock, QuoteBlock, LinkBlock]
  .map((block) => ({ ...block, admin: { ...block.admin, disableBlockName: true } }))
