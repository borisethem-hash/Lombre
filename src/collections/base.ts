import type { CollectionConfig } from 'payload'
import path from 'path'
import { isAdmin, isAdminField, isEditorUp, isLoggedIn, roleOf } from '../access'
import { refreshAfterChange, refreshAfterDelete } from '../hooks'
import { ON_VERCEL, SAMPLE_DIR, SAMPLE_MODE } from '../lib/deploy'

const refreshHooks = { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] }
const slugField = {
  name: 'slug', label: 'URLスラッグ', type: 'text' as const, required: true, unique: true,
  validate: (v: unknown) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(v ?? '')) || '半角英小文字・数字・ハイフンで入力してください',
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'アカウント', plural: 'アカウント' },
  auth: { maxLoginAttempts: 5, lockTime: 10 * 60 * 1000, tokenExpiration: 60 * 60 * 8, cookies: { sameSite: 'Lax', secure: ON_VERCEL || process.env.COOKIE_SECURE === 'true' } },
  admin: { group: '設定', useAsTitle: 'name', defaultColumns: ['name', 'email', 'role'] },
  access: {
    read: ({ req }) => (['admin', 'editor'].includes(roleOf(req) ?? '') ? true : req.user ? { id: { equals: req.user.id } } : false),
    create: isAdmin,
    update: ({ req }) => (roleOf(req) === 'admin' ? true : req.user ? { id: { equals: req.user.id } } : false),
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      // 最初に作成されるアカウントは必ず管理者にする
      async ({ data, operation, req }) => {
        if (operation === 'create' && !req.user) {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', label: '表示名', type: 'text', required: true },
    {
      name: 'role', label: '権限', type: 'select', required: true, defaultValue: 'writer', saveToJWT: true,
      access: { create: isAdminField, update: isAdminField },
      // 最初のアカウント作成画面では表示しない（自動的に管理者になるため）
      admin: { condition: (_data, _sibling, { user }) => Boolean(user) },
      options: [
        { label: '管理者（すべての操作）', value: 'admin' },
        { label: '編集者（記事の公開・サイト設定）', value: 'editor' },
        { label: '執筆者（自分の下書きのみ）', value: 'writer' },
      ],
    },
  ],
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: '画像', plural: '画像' },
  admin: { group: '素材・分類', defaultColumns: ['filename', 'alt', 'credit', 'updatedAt'] },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isEditorUp },
  hooks: refreshHooks,
  upload: {
    staticDir: path.resolve(/*turbopackIgnore: true*/ process.cwd(), SAMPLE_MODE ? `${SAMPLE_DIR}/media` : process.env.MEDIA_DIR || 'media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    // 原本は長辺2800pxまで。実際の配信サイズと WebP/AVIF への変換は next/image が画面幅ごとに行う
    resizeOptions: { width: 2800, height: 2800, fit: 'inside', withoutEnlargement: true },
    adminThumbnail: 'thumbnail',
    imageSizes: [
      { name: 'thumbnail', width: 480, withoutEnlargement: true, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'og', width: 1200, height: 630, withoutEnlargement: false, formatOptions: { format: 'jpeg', options: { quality: 82 } } },
    ],
  },
  fields: [
    { name: 'alt', label: 'alt属性（写真の説明）', type: 'text', required: true, admin: { description: '目の見えない方や検索エンジンに向けて、写っている内容を短く説明します。' } },
    { name: 'caption', label: 'キャプション', type: 'text' },
    { name: 'credit', label: '撮影者クレジット', type: 'text' },
  ],
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'カテゴリー', plural: 'カテゴリー' },
  admin: { group: '素材・分類', useAsTitle: 'name', defaultColumns: ['name', 'nameJa', 'slug', 'order'] },
  defaultSort: 'order',
  access: { read: () => true, create: isEditorUp, update: isEditorUp, delete: isEditorUp },
  hooks: refreshHooks,
  fields: [
    { name: 'name', label: 'カテゴリー名', type: 'text', required: true },
    { name: 'nameJa', label: '日本語の補足', type: 'text' },
    slugField,
    { name: 'order', label: '表示順（小さい順）', type: 'number', defaultValue: 10 },
  ],
}

export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: { singular: 'タグ', plural: 'タグ' },
  admin: { group: '素材・分類', useAsTitle: 'name' },
  access: { read: () => true, create: isLoggedIn, update: isEditorUp, delete: isEditorUp },
  hooks: refreshHooks,
  fields: [{ name: 'name', label: 'タグ名', type: 'text', required: true, unique: true }],
}

export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: 'メンバー', plural: 'メンバー（執筆者・カメラマン）' },
  admin: { group: '素材・分類', useAsTitle: 'name', defaultColumns: ['name', 'role', 'updatedAt'] },
  access: { read: () => true, create: isEditorUp, update: isEditorUp, delete: isEditorUp },
  hooks: refreshHooks,
  fields: [
    { name: 'name', label: '名前', type: 'text', required: true },
    { name: 'nameEn', label: '英字表記', type: 'text' },
    { name: 'role', label: '役割', type: 'text', required: true },
    { name: 'photo', label: '写真', type: 'upload', relationTo: 'media' },
    { name: 'bio', label: 'プロフィール', type: 'textarea' },
  ],
}

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'お問い合わせ', plural: 'お問い合わせ' },
  admin: {
    group: '運営', useAsTitle: 'name', defaultColumns: ['createdAt', 'type', 'name', 'handled'],
    description: '「お問い合わせ設定」で保管を有効にした場合のみ記録されます。個人情報を含むため、対応後は削除してください。',
  },
  access: { read: isEditorUp, create: () => false, update: isEditorUp, delete: isEditorUp },
  fields: [
    { name: 'handled', label: '対応済み', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    ...(['type', 'name', 'organization', 'email', 'phone'] as const).map((name) => ({
      name, type: 'text' as const, admin: { readOnly: true },
      label: { type: 'お問い合わせ種別', name: 'お名前', organization: '企業名・団体名', email: 'メールアドレス', phone: '電話番号' }[name],
    })),
    { name: 'message', label: 'ご相談内容', type: 'textarea', admin: { readOnly: true } },
  ],
}

/** 人気記事の集計用。1記事×1日につき1行 */
export const ViewCounts: CollectionConfig = {
  slug: 'view-counts',
  labels: { singular: '閲覧数', plural: '閲覧数（日別）' },
  admin: { group: '運営', useAsTitle: 'key', defaultColumns: ['day', 'articleTitle', 'collectionSlug', 'count'] },
  defaultSort: '-day',
  access: { read: isLoggedIn, create: () => false, update: () => false, delete: isAdmin },
  timestamps: false,
  fields: [
    { name: 'key', type: 'text', required: true, unique: true, admin: { hidden: true } },
    { name: 'day', label: '日付', type: 'text', required: true, index: true },
    { name: 'collectionSlug', label: '記事タイプ', type: 'text', required: true, index: true },
    { name: 'docId', label: '記事ID', type: 'number', required: true },
    { name: 'articleTitle', label: '記事タイトル', type: 'text' },
    { name: 'count', label: '閲覧数', type: 'number', required: true, defaultValue: 0 },
  ],
}
