# システム仕様・公開手順

開発・運用担当の方向けの資料です。

## 公開までの手順

公開前に、サンプルの記事・写真・運営者情報・個人情報保護方針を正式なものへ差し替えてください。

### VPS（1台構成）

1. Node.js 24.22.3 以上を用意し、ソースコードを配置して `npm ci` を実行します。
2. `.env.example` を `.env` に複製し、次を設定します。
   - `PAYLOAD_SECRET`：ランダムな長い文字列
   - `NEXT_PUBLIC_SITE_URL`：`https://` から始まる公開URL
   - `COOKIE_SECURE=true`
   - `SMTP_*`、`MAIL_FROM`、`CONTACT_TO`
3. `npm run migrate` → `npm run build` → `npm start`（pm2 や systemd で常駐）
4. Nginx や Caddy で HTTPS 化し、ポート3000へ転送します。`X-Forwarded-For` は、クライアントが送ってきた値を引き継がず、接続元IPで上書きしてください（送信回数の制限に使用します）。
5. すぐに `/admin` を開き、管理者アカウントを作成します。
6. `npm run backup` を1日1回、定期実行します。`backups/` は別の場所にも保管してください。

### Vercel 等のサーバーレス

サーバー内にファイルを保存できないため、次の2つが必要です。

- データベース：Turso（`DATABASE_URL=libsql://…` と `DATABASE_AUTH_TOKEN`）
- 画像：S3 または Cloudflare R2（`S3_*`）

この構成は設定を用意していますが、実際のTurso・S3環境での動作確認は行っていません。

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
