# システム仕様・公開手順

開発・運用担当の方向けの資料です。

## 公開までの手順

公開前に、サンプルの記事・写真・運営者情報・個人情報保護方針を正式なものへ差し替えてください。

### VPS（1台構成）

1. Node.js 24 を用意し、ソースコードを配置して `npm ci` を実行します。
2. `.env.example` を `.env` に複製し、次を設定します。
   - `PAYLOAD_SECRET`：ランダムな長い文字列
   - `NEXT_PUBLIC_SITE_URL`：`https://` から始まる公開URL
   - `COOKIE_SECURE=true`
   - `SMTP_*`、`MAIL_FROM`、`CONTACT_TO`
3. `npm run migrate` → `npm run build` → `npm start`（pm2 や systemd で常駐）
4. Nginx や Caddy で HTTPS 化し、ポート3000へ転送します。`X-Forwarded-For` は、クライアントが送ってきた値を引き継がず、接続元IPで上書きしてください（送信回数の制限に使用します）。
5. すぐに `/admin` を開き、管理者アカウントを作成します。
6. `npm run backup` を1日1回、定期実行します。`backups/` は別の場所にも保管してください。

### Vercel

GitHub のリポジトリを Vercel に接続すると、`vercel.json` の設定で自動的にビルドされます。表示は設定の状況で変わります。

| 状態 | 公開サイト | 管理画面 |
| --- | --- | --- |
| 環境変数なし（サンプル表示） | サンプル記事を表示。検索結果には載らない（noindex） | ログイン不可 |
| 環境変数あり（本番） | データベースの記事を表示 | 使用できる |

本番として使う手順：

1. **データベース**：Vercel の Storage から Turso を作成し、プロジェクトに接続します。リージョンは、選択できれば東京を選びます。`TURSO_DATABASE_URL` と `TURSO_AUTH_TOKEN` が追加されます。
2. **画像の保存先**：Storage から Blob を作成します。公開範囲は **Public** を選び（作成後は変更できません）、接続時に read-write token を環境変数へ追加する項目にチェックを入れます。`BLOB_READ_WRITE_TOKEN` が追加されます。
3. **環境変数**：Settings → Environment Variables に次を設定します。
   - `PAYLOAD_SECRET`：ランダムな長い文字列（必須。後から変更しない）
   - `NEXT_PUBLIC_SITE_URL`：独自ドメインのURL（省略時は Vercel の本番ドメイン）
   - `SMTP_*`、`MAIL_FROM`、`CONTACT_TO`：お問い合わせフォームに必要（ポート25は使用不可。587か465を指定）
4. もう一度デプロイします。初回はテーブルとサンプル記事が登録されます。
5. **すぐに `/admin` を開き、管理者アカウントを作成します**（最初に登録した人が管理者になります）。

補足：

- 本番デプロイのたびに、未適用のマイグレーションを自動で適用します。サンプル記事は、記事もアカウントもないデータベースにだけ登録します。
- プレビューデプロイではデータベースを更新しません。環境変数をプレビューにも設定した場合、本番と同じデータを読み書きします。避けたい場合は、環境変数の対象を Production だけにしてください（プレビューはサンプル表示になります）。
- データベースを設定したのに `PAYLOAD_SECRET` や画像の保存先がない場合は、不足している項目を表示してビルドを止めます。公開中のサイトはそのまま残ります。
- `.env` の `DATABASE_URL=file:…` は Vercel では使用しません。`COOKIE_SECURE` の設定も不要です。
- Blob の代わりに S3 / Cloudflare R2（`S3_*`）も使えます。写真はブラウザーから直接送るため、バケットの CORS で、サイトのドメインからの PUT を許可してください。
- 関数の実行場所は東京（`hnd1`）です。データベースを別の地域に作成した場合は、`vercel.json` の `regions` を近い地域に変更してください。
- `npm run backup` はサーバー内のDBと画像が対象です。Vercel では Turso のバックアップ機能を使用し、Blob の画像は別途保管してください。

## 復旧

1. アプリケーションを停止します。
2. 現在の `data/lombre.db`（`-wal`、`-shm` があればそれらも）と `media/` を別の場所へ移します。
3. `backups/日時/lombre.db` を `data/` に、`backups/日時/media/` を `media/` に戻します。
4. 起動して、TOPページと管理画面を確認します。

## コンテンツモデル

| 種類 | 識別子 | 主な項目 |
| --- | --- | --- |
| インタビュー記事 | `interviews` | 取材対象者名、所属、肩書き、Short Profile、ポートレート、本文 |
| Photographer’s Eye | `photographers-eye` | 人物名、撮影クレジット、コラム本文、掲載写真、対応するインタビュー |
| 特集記事 | `features` | 企業名、本文、ギャラリー、会社情報 |
| 共通項目 | － | タイトル、スラッグ、メイン画像、サムネイル、概要、カテゴリー、タグ、執筆者、撮影者、公開日時、公開状態、SEO、関連記事 |
| 分類・素材 | `categories` `tags` `members` `media` | メンバーは執筆者・カメラマン・運営メンバー紹介で共用 |
| 運営 | `inquiries` `view-counts` `users` | お問い合わせ、日別閲覧数、アカウント |
| ページ・設定 | グローバル | `home` `about` `interview-request` `shooting-request` `sponsorship` `privacy` `company` `site-settings` `contact-settings` |

公開条件は「公開済み、かつ公開日時を過ぎている」ことです。`src/access/index.ts` の1か所で定義し、ページ・API・サイトマップ・関連記事のすべてに適用しています。

## 反映の仕組み

記事や設定を保存すると、公開ページのキャッシュを破棄します。予約投稿のために60秒ごとの再生成も行います。

## 計測（GA4）

「サイト設定」に測定IDを入れると有効になります。

| イベント | タイミング | パラメーター |
| --- | --- | --- |
| `article_view` | 記事の表示 | `article_type` `article_title` `article_category` |
| `share` | 共有ボタン | `method` `item_id` |
| `cta_click` | 依頼・協賛ボタン | `cta_name` `page_path` |
| `generate_lead` | お問い合わせ完了 | `inquiry_type` |

GA4の管理画面で、必要なパラメーターをカスタムディメンションに登録してください。人気記事の集計はGA4ではなくCMS側で行うため、APIの認証設定は不要です。

## セキュリティ

- ログイン試行の制限（5回で10分間ロック）、役割ごとの権限、HTTPセキュリティヘッダー
- フォーム：サーバー側の入力検証、送信元の検査、非表示項目と送信間隔によるスパム判定、IPごとの回数制限（10分に5回）
- 回数制限は1台のサーバー内で数えます。複数台で運用する場合は、WAF や Cloudflare Turnstile の追加をご検討ください。

## 主なライブラリ・外部素材

| 名称 | 用途 | ライセンス |
| --- | --- | --- |
| Next.js / React | フロントエンド | MIT |
| Payload CMS | CMS | MIT |
| sharp | 画像変換 | Apache-2.0 |
| Noto Sans JP / Noto Serif JP / Gelasio | 書体 | SIL OFL 1.1 |
| しっぽり明朝 | ロゴの原型（輪郭化して加工） | SIL OFL 1.1 |
| Simple Icons | SNSアイコン | CC0（各社の商標規約に従って使用） |
| Unsplash | サンプル写真 | Unsplash License（公開前に差し替え） |
