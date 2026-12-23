import type { CollectionConfig, CollectionSlug, Field, Tab } from 'payload'
import { editArticle, isAdminField, isLoggedIn, readPublished } from '../access'
import { articleBlocks } from '../blocks'
import { guardPublish, refreshAfterChange, refreshAfterDelete } from '../hooks'

export const bodyField = (label = '記事本文'): Field => ({
  name: 'body',
  label,
  type: 'blocks',
  blocks: articleBlocks,
  labels: { singular: 'ブロック', plural: 'ブロック' },
  admin: { description: '「ブロックを追加」から見出し・本文・質問回答・写真などを自由に追加し、ドラッグで並べ替えられます。' },
})

type Options = {
  slug: 'interviews' | 'photographers-eye' | 'features'
  label: string
  path: string
  nameField: string
  /** 記事タイプ固有の入力欄 */
  infoFields: Field[]
  contentFields: Field[]
  /** カテゴリーの必須（インタビューは一覧の絞り込みに使う） */
  categoryRequired?: boolean
}

/** 3種類の記事に共通する項目・権限・下書き・プレビューをまとめて定義する */
export const articleCollection = (o: Options): CollectionConfig => {
  const infoTab: Tab = {
    label: '基本情報',
    fields: [
      { name: 'title', label: '記事タイトル', type: 'textarea', required: true, admin: { rows: 2 } },
      ...o.infoFields,
      { name: 'mainImage', label: 'メイン画像', type: 'upload', relationTo: 'media', required: true },
      {
        name: 'thumbnail', label: '一覧用サムネイル', type: 'upload', relationTo: 'media',
        admin: { description: '空欄の場合はメイン画像を使用します。' },
      },
      {
        name: 'excerpt', label: '記事概要・抜粋', type: 'textarea', required: true, maxLength: 200,
        admin: { description: '一覧・検索結果・SNS共有に使われます（120字前後を推奨）。' },
      },
    ],
  }
  return {
    slug: o.slug,
    labels: { singular: o.label, plural: o.label },
    admin: {
      group: '記事',
      useAsTitle: 'title',
      defaultColumns: ['title', o.nameField, '_status', 'publishedAt', 'updatedAt'],
      listSearchableFields: ['title', o.nameField, 'slug'],
      preview: (doc) => (doc?.id ? `/preview?collection=${o.slug}&id=${doc.id}` : null),
    },
    defaultSort: '-publishedAt',
    versions: { drafts: true, maxPerDoc: 20 },
    access: { read: readPublished, create: isLoggedIn, update: editArticle, delete: editArticle, readVersions: isLoggedIn },
    hooks: { beforeChange: [guardPublish], afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
    fields: [
      {
        type: 'tabs',
        tabs: [
          infoTab,
          { label: '本文', fields: o.contentFields },
          {
            label: '関連記事',
            fields: [
              {
                name: 'related', label: '関連記事（手動指定）', type: 'relationship', hasMany: true,
                relationTo: ['interviews', 'photographers-eye', 'features'] as CollectionSlug[],
                admin: { description: '指定した順に表示します。インタビュー記事では、不足分を同じタグ・カテゴリーの記事から自動で補います。' },
              },
            ],
          },
          {
            label: 'SEO・SNS',
            name: 'seo',
            fields: [
              { name: 'title', label: 'SEOタイトル', type: 'text', admin: { description: '空欄の場合は記事タイトルを使用します。' } },
              { name: 'description', label: 'Meta Description', type: 'textarea', admin: { description: '空欄の場合は記事概要を使用します。' } },
              { name: 'image', label: 'OGP画像', type: 'upload', relationTo: 'media', admin: { description: '空欄の場合はメイン画像を1200×630に切り抜いて使用します。' } },
            ],
          },
        ],
      },
      {
        name: 'publishedAt', label: '公開日時', type: 'date', index: true,
        admin: {
          position: 'sidebar',
          date: { pickerAppearance: 'dayAndTime', displayFormat: 'yyyy/MM/dd HH:mm' },
          description: '未来の日時を設定して「公開」すると予約投稿になります。空欄なら公開した時点の日時が入ります。',
        },
      },
      {
        name: 'slug', label: 'URLスラッグ', type: 'text', required: true, unique: true, index: true,
        admin: { position: 'sidebar', description: `半角英小文字・数字・ハイフン。URL は ${o.path}/◯◯ になります。` },
        validate: (v: unknown) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(v ?? '')) || '半角英小文字・数字・ハイフンで入力してください',
      },
      {
        name: 'category', label: 'カテゴリー', type: 'relationship', relationTo: 'categories', index: true,
        required: o.categoryRequired, admin: { position: 'sidebar' },
      },
      { name: 'tags', label: 'タグ', type: 'relationship', relationTo: 'tags', hasMany: true, admin: { position: 'sidebar' } },
      { name: 'writer', label: '執筆者', type: 'relationship', relationTo: 'members', admin: { position: 'sidebar' } },
      { name: 'photographer', label: '撮影者（カメラマン）', type: 'relationship', relationTo: 'members', admin: { position: 'sidebar' } },
      {
        name: 'createdBy', label: '作成アカウント', type: 'relationship', relationTo: 'users',
        access: { read: ({ req }) => Boolean(req.user), create: isAdminField, update: isAdminField },
        admin: { position: 'sidebar', readOnly: true },
      },
    ],
  }
}
