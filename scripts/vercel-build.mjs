/**
 * Vercel 用のビルド（vercel.json から実行）
 * - 外部データベース未設定：サンプルデータを作成して同梱し、サンプル表示でビルドする
 * - 設定済み：本番デプロイ時にDBを更新してからビルドする
 */
import { spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { missingSettings, publicUrl, SAMPLE_DIR, SAMPLE_MODE } from '../src/lib/deploy.ts'

const run = (args, extra = {}) => {
  const { status, error } = spawnSync(process.execPath, args, { stdio: 'inherit', env: { ...process.env, ...extra } })
  if (error) throw error
  if (status !== 0) process.exit(status ?? 1)
}
// NODE_ENV=production：CMSのコマンドが型定義を自動で作り直すのを防ぐ
const payload = (args, extra) => run(['node_modules/payload/bin.js', ...args], { NODE_ENV: 'production', ...extra })
const seed = ['run', 'src/seed/index.ts']
const missing = missingSettings()

if (SAMPLE_MODE) {
  console.warn(`\n[L’ombre] サンプル表示でビルドします（管理画面は使用できません）。\n管理画面を使うには、Vercel の環境変数に次を設定してください。\n${missing.map((m) => `  - ${m}`).join('\n')}\n`)
  rmSync(SAMPLE_DIR, { recursive: true, force: true })
  mkdirSync(SAMPLE_DIR)
  const local = {
    VERCEL: '', DATABASE_URL: `file:./${SAMPLE_DIR}/lombre.db`, TURSO_DATABASE_URL: '', MEDIA_DIR: path.join(SAMPLE_DIR, 'media'),
    PAYLOAD_SECRET: randomBytes(32).toString('hex'), BLOB_READ_WRITE_TOKEN: '', S3_BUCKET: '', SEED_LOCK_ADMIN: 'true',
  }
  payload(['migrate'], local)
  payload(seed, local)
} else if (missing.length) {
  console.error(`\n[L’ombre] データベースは設定されていますが、次の環境変数が足りません。\n${missing.map((m) => `  - ${m}`).join('\n')}\n`)
  process.exit(1)
} else if (process.env.VERCEL_ENV === 'production') {
  payload(['migrate'])
  payload(seed, { SEED_ONLY_IF_UNUSED: 'true' })
} else {
  console.warn('[L’ombre] 本番以外のデプロイのため、データベースの更新は行いません。')
}

run(['node_modules/next/dist/bin/next', 'build'], { NEXT_PUBLIC_SITE_URL: publicUrl() })
