/**
 * バックアップ: npm run backup
 * 稼働中のままDBの整合性を保ったコピーと、画像フォルダーのコピーを backups/日時/ に作成する。
 */
import { cpSync, existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { backup, DatabaseSync } from 'node:sqlite'

try { process.loadEnvFile() } catch { /* .env が無ければ環境変数をそのまま使う */ }
const url = process.env.DATABASE_URL || 'file:./data/lombre.db'
if (!url.startsWith('file:')) {
  console.error('DATABASE_URL がローカルファイルではありません。Turso をご利用の場合は、Turso 側のバックアップ機能を使用してください。')
  process.exit(1)
}
const file = path.resolve(url.slice('file:'.length))
if (!existsSync(file)) { console.error(`データベースが見つかりません: ${file}`); process.exit(1) }
const stamp = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-')
const out = path.resolve('backups', stamp)
mkdirSync(out, { recursive: true })

const db = new DatabaseSync(file, { readOnly: true })
await backup(db, path.join(out, 'lombre.db'))
db.close()
const media = path.resolve(process.env.MEDIA_DIR || 'media')
if (existsSync(media)) cpSync(media, path.join(out, 'media'), { recursive: true })
console.log(`バックアップを作成しました: ${out}`)
