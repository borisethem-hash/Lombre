import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { ja } from '@payloadcms/translations/languages/ja'
import { randomBytes } from 'crypto'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { Features, Interviews, PhotographersEye } from './collections/articles'
import { Categories, Inquiries, Media, Members, Tags, Users, ViewCounts } from './collections/base'
import { globals } from './globals'
import { DATABASE_AUTH_TOKEN, DATABASE_URL, ON_VERCEL, SAMPLE_MODE } from './lib/deploy'
import { sampleDatabaseUrl } from './lib/sample-db'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const env = process.env

// サンプル表示中はログインできないため、起動ごとの使い捨ての値でよい
const secret = env.PAYLOAD_SECRET || (SAMPLE_MODE ? randomBytes(32).toString('hex') : '')
if (!secret) throw new Error('PAYLOAD_SECRET が設定されていません。ローカルでは .env.example を参考に .env を作成し、Vercel では Settings → Environment Variables に設定してください。')

const useS3 = Boolean(env.S3_BUCKET) && !SAMPLE_MODE

export default buildConfig({
  secret,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: '｜L’ombre 管理画面', icons: [{ rel: 'icon', url: '/icon.svg', type: 'image/svg+xml' }] },
    components: { graphics: { Logo: '/admin/Graphics#Logo', Icon: '/admin/Graphics#Icon' }, beforeLogin: ['/admin/SampleNotice#SampleNotice'] },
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
    client: SAMPLE_MODE ? { url: sampleDatabaseUrl() } : { url: DATABASE_URL, authToken: DATABASE_AUTH_TOKEN },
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
  // 画像の保存先：S3_BUCKET があれば S3/R2、BLOB_READ_WRITE_TOKEN があれば Vercel Blob、どちらもなければサーバー内。
  // alwaysInsertFields により、保存先に関係なくDBの列構成を同じにする。
  // clientUploads：Vercel は 4.5MB を超える送信を受け付けないため、写真はブラウザーから保存先へ直接送る
  plugins: [
    s3Storage({
      enabled: useS3,
      alwaysInsertFields: useS3,
      clientUploads: ON_VERCEL,
      collections: { media: true },
      bucket: env.S3_BUCKET || '',
      config: {
        region: env.S3_REGION || 'auto',
        endpoint: env.S3_ENDPOINT || undefined,
        credentials: { accessKeyId: env.S3_ACCESS_KEY_ID || '', secretAccessKey: env.S3_SECRET_ACCESS_KEY || '' },
      },
    }),
    vercelBlobStorage({
      enabled: !useS3 && !SAMPLE_MODE,
      alwaysInsertFields: !useS3,
      clientUploads: true,
      collections: { media: true },
      token: env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  graphQL: { disable: true },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
