/** 実行環境の判定。CMSの設定・next.config・Vercel用ビルドの3か所から参照する */
const env = process.env

export const ON_VERCEL = Boolean(env.VERCEL)

const remoteUrl = [env.DATABASE_URL, env.TURSO_DATABASE_URL].find((u) => /^(libsql|https?|wss?):\/\//.test(u ?? ''))
export const DATABASE_URL = remoteUrl || env.DATABASE_URL || 'file:./data/lombre.db'
export const DATABASE_AUTH_TOKEN = env.DATABASE_AUTH_TOKEN || env.TURSO_AUTH_TOKEN

/**
 * サンプル表示：Vercel には消えないディスクがないため、外部データベースが未設定の間は、
 * ビルド時に作成したサンプル記事を表示する。管理画面にはログインできない。
 */
export const SAMPLE_MODE = ON_VERCEL && !remoteUrl
export const SAMPLE_DIR = '.vercel-sample'

/** Vercel で CMS を使うために足りない設定。空なら準備完了 */
export function missingSettings(): string[] {
  return [
    !remoteUrl && 'TURSO_DATABASE_URL と TURSO_AUTH_TOKEN（Turso データベース）',
    !env.PAYLOAD_SECRET && 'PAYLOAD_SECRET（ランダムな長い文字列）',
    !env.BLOB_READ_WRITE_TOKEN && !env.S3_BUCKET &&
      `BLOB_READ_WRITE_TOKEN（Vercel Blob。公開範囲は Public${env.BLOB_STORE_ID ? '。ストアの接続設定で「read-write token」の追加にチェックを入れてください' : ''}）`,
  ].filter((v): v is string => Boolean(v))
}

/** canonical・OGP・サイトマップに使う公開URL */
export function publicUrl(): string {
  const own = env.NEXT_PUBLIC_SITE_URL?.trim()
  if (own && !(ON_VERCEL && /\/\/(localhost|127\.)/.test(own))) return own
  const host = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL
  return host ? `https://${host}` : 'http://localhost:3000'
}
