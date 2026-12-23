# L’ombre

人物インタビューと写真のWebメディア。公開サイトとCMS（管理画面）が1つの Next.js アプリケーションに入っています。

- フロントエンド：Next.js 16（App Router）／React 19／TypeScript
- CMS：Payload CMS 3（`/admin`、日本語表示）
- データベース：SQLite（libSQL）。Vercel では Turso を使用します

## はじめかた

必要なもの：Node.js 24

```bash
npm install
cp .env.example .env     # PAYLOAD_SECRET にランダムな長い文字列を設定
npm run setup            # データベース作成とサンプル記事の登録
npm run build
npm start                # http://localhost:3000
```

`http://localhost:3000/admin` を最初に開いたときに作成したアカウントが、管理者になります。公開サーバーでは、起動後すぐに管理者を作成してください。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー（http://localhost:3000） |
| `npm run build` / `npm start` | 本番ビルド／起動 |
| `npm run build:vercel` | Vercel 用ビルド（Vercel が自動で実行。[手順](docs/system.md)） |
| `npm run setup` | マイグレーション適用＋サンプル登録（記事が1件でもあれば登録しない） |
| `npm run migrate:create 名前` → `npm run migrate` | CMSの項目を変更したときのDB更新 |
| `npm run generate:types` | CMSの型定義を再生成 |
| `npm run backup` | DBと画像を `backups/日時/` に複製 |
| `npm run typecheck` / `npm run test:e2e` | 型検査／E2Eテスト（要ビルド・Chrome。データは複製して使用） |

## フォルダー

| 場所 | 内容 |
| --- | --- |
| `src/app/(frontend)` | 公開サイトの各ページと `globals.css`（デザインシステム） |
| `src/app/(payload)` | 管理画面 |
| `src/components` | 共通部品（ヘッダー、カード、ギャラリー、共有ボタン等） |
| `src/collections` `src/globals` `src/fields` `src/blocks` | CMSの入力項目 |
| `src/lib` | データ取得、SEO、計測 |
| `src/seed` | サンプル記事と写真 |

## 関連ドキュメント

- [CMS操作マニュアル](docs/cms-manual.md)（編集担当の方向け）
- [システム仕様・公開手順](docs/system.md)（開発・運用担当の方向け）
