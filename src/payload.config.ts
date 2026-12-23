import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { ja } from '@payloadcms/translations/languages/ja'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { Features, Interviews, PhotographersEye } from './collections/articles'
import { Categories, Inquiries, Media, Members, Tags, Users, ViewCounts } from './collections/base'
import { globals } from './globals'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const env = process.env

if (!env.PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET が設定されていません。.env.example を参考に .env を作成してください。')

export default buildConfig({
  secret: env.PAYLOAD_SECRET,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: '｜L’ombre 管理画面', icons: [{ rel: 'icon', url: '/icon.svg', type: 'image/svg+xml' }] },
    components: { graphics: { Logo: '/admin/Graphics#Logo', Icon: '/admin/Graphics#Icon' } },
    dateFormat: 'yyyy/MM/dd HH:mm',
    theme: 'light',
  },
  i18n: { supportedLanguages: { ja }, fallbackLanguage: 'ja' },
  collections: [Interviews, PhotographersEye, Features, Media, Categories, Tags, Members, Inquiries, ViewCounts, Users],
  globals,
  editor: lexicalEditor({
    // 見出しは「見出し」ブロックで管理するため、本文内の見出し機能は外す
    features: ({ defaultFeatures }) => [
      ...defaultFeatures.filter((f) => !['heading', 'upload', 'relationship', 'checklist'].includes(f.key)),
      FixedToolbarFeature(),
    ] as ReturnType<typeof HeadingFeature>[],
  }),
  db: sqliteAdapter({
    // ローカル/VPS は file:、Vercel 等では Turso（libsql://）を指定する
    client: { url: env.DATABASE_URL || 'file:./data/lombre.db', authToken: env.DATABASE_AUTH_TOKEN },
    migrationDir: path.resolve(dirname, 'migrations'),
    push: false, // スキーマ変更は npm run migrate:create → npm run migrate で管理する
  }),
  email: env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: env.MAIL_FROM || 'no-reply@example.com',
        defaultFromName: 'L’ombre',
        skipVerify: true,
        transportOptions: {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT || 587),
          secure: env.SMTP_PORT === '465',
          auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
        },
      })
    : undefined,
  plugins: [
    s3Storage({
      enabled: Boolean(env.S3_BUCKET),
      collections: { media: true },
      bucket: env.S3_BUCKET || '',
      config: {
        region: env.S3_REGION || 'auto',
        endpoint: env.S3_ENDPOINT || undefined,
        credentials: { accessKeyId: env.S3_ACCESS_KEY_ID || '', secretAccessKey: env.S3_SECRET_ACCESS_KEY || '' },
      },
    }),
  ],
  graphQL: { disable: true },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
