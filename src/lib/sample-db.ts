import { copyFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { SAMPLE_DIR } from './deploy'

const store = globalThis as { lombreSampleDb?: string }

/** Vercel の関数内は読み取り専用のため、同梱したサンプルDBを一時領域へ複製して使う（1プロセスにつき1回） */
export function sampleDatabaseUrl(): string {
  if (!store.lombreSampleDb) {
    const file = path.join(mkdtempSync(path.join(tmpdir(), 'lombre-')), 'lombre.db')
    copyFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), SAMPLE_DIR, 'lombre.db'), file)
    store.lombreSampleDb = `file:${file.replaceAll('\\', '/')}`
  }
  return store.lombreSampleDb
}
