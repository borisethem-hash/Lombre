/**
 * E2Eテスト: npm run build のあとに npm run test:e2e
 * DBと画像を一時フォルダーへ複製し、専用ポートとテスト用SMTPで実行するため、本番データには影響しない。
 */
import { spawn } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import net from 'node:net'
import os from 'node:os'
import path from 'node:path'
import { backup, DatabaseSync } from 'node:sqlite'
import { browserTests } from './browser.mjs'
import { cmsTests } from './cms.mjs'
import { httpTests } from './http.mjs'

process.loadEnvFile()
const PORT = 4310
const SMTP = 4325
const base = `http://localhost:${PORT}`
const tmp = mkdtempSync(path.join(os.tmpdir(), 'lombre-e2e-'))
const shots = path.resolve('tests/screenshots')
mkdirSync(shots, { recursive: true })

const src = new DatabaseSync(path.resolve(process.env.DATABASE_URL.slice(5)), { readOnly: true })
await backup(src, path.join(tmp, 'test.db'))
src.close()
const testDb = new DatabaseSync(path.join(tmp, 'test.db'))
testDb.exec('DELETE FROM users')
testDb.exec('UPDATE site_settings SET show_search = 1') // 初期設定ではオフの検索機能も確認する
testDb.close()
cpSync(process.env.MEDIA_DIR || 'media', path.join(tmp, 'media'), { recursive: true })

// 受信したメールを溜めるだけの最小SMTPサーバー
const mails = []
const smtp = net.createServer((s) => {
  let data = null, buf = ''
  s.write('220 test\r\n')
  s.on('error', () => {})
  s.on('data', (d) => {
    buf += d.toString('utf8')
    if (data !== null) {
      const end = buf.indexOf('\r\n.\r\n')
      if (end < 0) return
      mails.push(buf.slice(0, end)); buf = buf.slice(end + 5); data = null
      return void s.write('250 ok\r\n')
    }
    let i
    while ((i = buf.indexOf('\r\n')) >= 0) {
      const line = buf.slice(0, i); buf = buf.slice(i + 2)
      if (/^DATA/i.test(line)) { data = ''; s.write('354 go\r\n'); break }
      if (/^QUIT/i.test(line)) { s.end('221 bye\r\n'); break }
      s.write('250 ok\r\n')
    }
  })
}).listen(SMTP)

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: {
    ...process.env, E2E: 'true', NODE_ENV: 'production', DATABASE_URL: `file:${path.join(tmp, 'test.db').replaceAll('\\', '/')}`, MEDIA_DIR: path.join(tmp, 'media'),
    SMTP_HOST: '127.0.0.1', SMTP_PORT: String(SMTP), SMTP_USER: '', CONTACT_TO: 'editor@example.com', COOKIE_SECURE: 'false', S3_BUCKET: '',
  },
})
let log = ''
server.stdout.on('data', (d) => (log += d)); server.stderr.on('data', (d) => (log += d))

const results = []
const group = (name) => async (label, fn) => {
  try { await fn(); results.push([true, name, label]) } catch (e) { results.push([false, name, label, String(e?.message ?? e).slice(0, 400)]) }
}
let code = 1
try {
  for (let i = 0; ; i++) {
    if (await fetch(`${base}/robots.txt`).then((r) => r.ok, () => false)) break
    if (i > 80) throw new Error(`サーバーが起動しません\n${log.slice(-2000)}`)
    await new Promise((r) => setTimeout(r, 500))
  }
  const only = process.argv[2]
  const ctx = { base, mails, shots }
  const run = (name, fn) => (!only || only === name ? fn(ctx, group(name)) : null)
  const settled = await Promise.allSettled([run('http', httpTests), run('cms', cmsTests), run('browser', browserTests)])
  for (const s of settled) if (s.status === 'rejected') results.push([false, 'group', '中断', String(s.reason?.stack ?? s.reason).slice(0, 600)])
  for (const [ok, g, label, err] of results) console.log(`${ok ? 'PASS' : 'FAIL'} [${g}] ${label}${err ? `\n     ${err}` : ''}`)
  const failed = results.filter((r) => !r[0]).length
  console.log(`\n${results.length - failed} / ${results.length} 件合格`)
  if (failed) console.log('--- server log ---\n' + log.slice(-2500))
  code = failed ? 1 : 0
} catch (e) { console.error(e) } finally {
  server.kill(); smtp.close()
  await new Promise((r) => setTimeout(r, 600))
  try { rmSync(tmp, { recursive: true, force: true }) } catch { console.log(`一時フォルダーを削除できませんでした: ${tmp}`) }
  process.exit(code)
}
