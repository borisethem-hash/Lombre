/**
 * サンプルデータの投入: npm run seed
 * 記事が1件でもある場合は何もしません（既存データは上書き・削除しません）。
 * SEED_ONLY_IF_UNUSED=true のとき（Vercel の本番デプロイ）は、アカウントが作成済みの場合も何もしません。
 */
import config from '@payload-config'
import { randomBytes } from 'crypto'
import path from 'path'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'
import { eyes, features, interviews } from './content'

const dir = path.dirname(fileURLToPath(import.meta.url))
const payload = await getPayload({ config })

const rich = (text: string) => ({
  root: {
    type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const,
    children: text.split('\n\n').map((t) => ({
      type: 'paragraph', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const, textFormat: 0, textStyle: '',
      children: [{ type: 'text', text: t, format: 0, mode: 'normal', style: '', detail: 0, version: 1 }],
    })),
  },
})
const daysAgo = (d: number) => new Date(Date.now() - d * 864e5 - 36e5).toISOString()

const { totalDocs } = await payload.count({ collection: 'interviews' })
const inUse = process.env.SEED_ONLY_IF_UNUSED === 'true' && (await payload.count({ collection: 'users' })).totalDocs > 0
if (totalDocs > 0 || inUse) {
  payload.logger.info('既に使用されているデータベースのため、サンプルデータは投入しませんでした。')
  process.exit(0)
}

const ALT: Record<string, string> = {
  minase: '黒い襟に顔を半分沈め、眼鏡越しに視線を伏せる女性', kiryu: '灰色の壁を背に、まっすぐこちらを見る青年', makabe: '木立の前で腕を組み、遠くを見て笑う男性',
  morel: '暗がりに立つ、スーツ姿の男性', osei: '曇り空の屋上に立つ、黒いセーターの男性', ferrante: '豊かなひげをたくわえた男性の横顔', aizawa: '煉瓦の壁の前にカップを持って立つ女性',
  asakura: '髪をまとめ、正面を見つめる舞踊家', voss: '黒い衣装をまとい、振り返るように立つ女性', takano: '懸垂をするトレーナーの背中', hayase: 'バタフライで水しぶきを上げる競泳選手',
  katagiri: 'バーベルを頭上に掲げる選手の後ろ姿', track: 'スタートの構えをとる走者の足元', stairs: '石の階段を駆け上がる足', brushes: '絵の具が染みた刷毛の束', vases: '暗い部屋に並ぶ花器と乾いた花',
  camera: '黒い机に置かれたカメラとレンズ', lens: '逆光の中に掲げられたカメラ', polaroid: '古い地図の上のカメラとインスタント写真', towers: '見上げた高層ビル群', dusk: '夕暮れの町並みと塔の影',
  editor: '眼鏡をかけた編集長の肖像', writer: '壁の前で笑うライターの肖像', photog: '石壁の前で微笑むカメラマンの肖像', guitar: '窓辺に楽器が並ぶ部屋',
  cafe: '植物とテーブルが並ぶ喫茶店の店内', pottery: 'ろくろで土を挽く職人の手', loft: '大きな窓から光が入る部屋', kyoto: '石畳の坂道と木造の町並み', roaster: '湯を注ぎ、珈琲を淹れる手元', latte: 'カップを持ち寄る三人の手',
  hall: '奥へ続く廊下のある広い空間', 'vases-c': '花器に挿した一輪の花', 'guitar-c': '窓辺に並ぶ弦楽器', lantern: '夜の路地に灯る提灯',
}
const media: Record<string, number> = {}
const focalOf: Record<string, [number, number]> = Object.fromEntries(interviews.map((i) => [i.photo, i.focal]))
for (const [name, alt] of Object.entries(ALT)) {
  const f = focalOf[name] ?? [50, name === 'editor' ? 36 : name === 'writer' ? 46 : 50]
  const doc = await payload.create({
    collection: 'media', filePath: path.join(dir, 'photos', `${name}.jpg`),
    data: { alt, credit: 'Unsplash（サンプル）', focalX: f[0], focalY: f[1] },
  })
  media[name] = doc.id
}
payload.logger.info(`画像 ${Object.keys(media).length} 件`)

const cats: Record<string, number> = {}
for (const [i, [slug, name, nameJa]] of ([['business', 'Business', 'ビジネス'], ['art', 'Art', '芸術'], ['creative', 'Creative', 'クリエイティブ'], ['sports', 'Sports', 'スポーツ']] as const).entries()) {
  cats[slug] = (await payload.create({ collection: 'categories', data: { slug, name, nameJa, order: (i + 1) * 10 } })).id
}
const tags: Record<string, number> = {}
for (const name of new Set(interviews.flatMap((i) => i.tags))) tags[name] = (await payload.create({ collection: 'tags', data: { name } })).id

const member = async (name: string, nameEn: string, role: string, photo: string, bio: string) =>
  (await payload.create({ collection: 'members', data: { name, nameEn, role, photo: media[photo], bio } })).id
const editor = await member('神谷 修', 'Osamu Kamiya', '編集長', 'editor', '出版社で雑誌編集に携わったのち、L’ombreを立ち上げる。「話の途中の沈黙」を記事に残すことを信条とする。（サンプル）')
const photographer = await member('三森 灯', 'Akari Mimori', 'カメラマン', 'photog', '自然光での人物撮影を中心に活動。取材のあいだ、ほとんど話さず、よく笑う。Photographer’s Eyeを担当。（サンプル）')
const writer = await member('藤代 直', 'Nao Fujishiro', 'ライター', 'writer', '聞き書きを専門とするライター。録音は二度聞き、三度目はメモだけを見て書く。（サンプル）')

const img = (name: string, size: 'normal' | 'wide' | 'full' = 'normal') => ({ blockType: 'image' as const, image: media[name], size })
const text = (t: string) => ({ blockType: 'text' as const, content: rich(t) })
const h = (t: string) => ({ blockType: 'heading' as const, text: t, level: 'h2' as const })
const quote = (t: string, source?: string) => ({ blockType: 'quote' as const, text: t, source })

const ids: Record<string, number> = {}
const eyeIds: Record<string, number> = {}
for (const i of interviews) {
  const doc = await payload.create({
    collection: 'interviews',
    data: {
      _status: 'published', title: i.title, slug: i.slug, publishedAt: daysAgo(i.days), category: cats[i.cat], tags: i.tags.map((t) => tags[t]),
      personName: i.name, company: i.company, jobTitle: i.job, shortProfile: i.profile, excerpt: i.excerpt, mainImage: media[i.photo],
      writer: i.days % 2 ? writer : editor, photographer,
      body: [
        text(i.intro),
        ...i.sections.flatMap((s, n) => [
          h(s.h),
          ...s.qa.slice(0, 1).map(([question, a]) => ({ blockType: 'qa' as const, question, answer: rich(a) })),
          ...(s.img ? [img(s.img, n === 0 ? 'wide' : 'normal')] : []),
          ...s.qa.slice(1).map(([question, a]) => ({ blockType: 'qa' as const, question, answer: rich(a) })),
          ...(s.quote ? [quote(s.quote, i.name)] : []),
        ]),
      ],
    },
  })
  ids[i.slug] = doc.id
}
payload.logger.info(`インタビュー記事 ${interviews.length} 件`)

for (const e of eyes) {
  const i = interviews.find((x) => x.slug === e.interview)!
  const doc = await payload.create({
    collection: 'photographers-eye',
    data: {
      _status: 'published', title: e.title, slug: e.slug, publishedAt: daysAgo(e.days), personName: i.name, company: i.company, excerpt: e.excerpt,
      mainImage: media[e.photo], credit: e.credit, photographer, interview: ids[e.interview],
      body: [text(e.body.join('\n\n'))], photos: e.photos.map(([p, caption]) => ({ image: media[p], caption })),
    },
  })
  eyeIds[e.slug] = doc.id
}
for (const f of features) {
  await payload.create({
    collection: 'features',
    data: {
      _status: 'published', title: f.title, slug: f.slug, publishedAt: daysAgo(f.days), companyName: f.name, excerpt: f.excerpt, mainImage: media[f.photo], writer, photographer,
      body: f.body.map(([k, v]) => (k === 'h' ? h(v) : k === 'i' ? img(v, 'wide') : k === 'q' ? quote(v, f.name) : text(v))),
      gallery: f.gallery.map((g) => media[g]),
      companyInfo: { summary: f.summary, address: f.address, business: f.business, rows: f.rows.map(([label, value]) => ({ label, value })) },
    },
  })
}
payload.logger.info(`Photographer’s Eye ${eyes.length} 件、特集記事 ${features.length} 件`)

await payload.updateGlobal({ slug: 'home', data: { main: ids['toko-minase'], eyes: [eyeIds['osei-doma']], recommended: ['luca-ferrante', 'daniel-osei', 'mao-katagiri'].map((s) => ids[s]) } })
await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    description: '人物へのインタビューと写真を通じて、その人の価値観、人生観、これまでの歩みを掘り下げるWebメディア。',
    tagline: '光を当てるだけでは、\n見えないものがある。\n影の濃さが、\nその人の輪郭になる。',
    sns: ([['x', 'https://x.com/'], ['instagram', 'https://www.instagram.com/'], ['facebook', 'https://www.facebook.com/'], ['youtube', 'https://www.youtube.com/'], ['line', 'https://line.me/'], ['note', 'https://note.com/']] as const).map(([platform, url]) => ({ platform, url })),
  },
})
await payload.updateGlobal({
  slug: 'about',
  data: {
    image: media.dusk, members: [editor, photographer, writer],
    statement: '影は、光のあった証。\nその人が立ってきた場所を、\n静かに写しとる。',
    lead: 'L’ombre（ロンブル）は、フランス語で「影」を意味します。\n\n肩書きや実績は、その人に当たる光のようなもの。私たちが知りたいのは、光の反対側にのびる影のほうです。迷った時間、選ばなかった道、誰にも話してこなかった理由。そこに、その人だけの輪郭があると考えています。',
    sections: [
      { heading: '聞く、写す、残す', body: '一人の人物に時間をかけて話を聞き、写真とともに記事として残します。結論を急がず、言葉になる前の沈黙も大切にします。' },
      { heading: '二つの視点で伝える', body: 'インタビュー記事では言葉から、Photographer’s Eyeではカメラマンの視点から。同じ人物を二つの方向から見つめることで、一つの記事では届かない奥行きを伝えます。' },
      { heading: '人が集う場所へ', body: '特集記事では、企業や店舗を訪ねます。理念や文化、日々の仕事の中にある、その場所ならではの魅力をお伝えします。' },
    ],
  },
})
await payload.updateGlobal({
  slug: 'interview-request',
  data: {
    title: '取材依頼', buttonLabel: '取材を依頼する', image: media.polaroid,
    lead: 'L’ombreでは、様々な分野で活躍する方への取材を行っています。自薦・他薦は問いません。あなたの歩みや、紹介したい方のお話をお聞かせください。',
    sections: [
      { heading: '取材概要', body: '取材時間は撮影を含めて2〜3時間程度です。\nご指定の場所へ伺うほか、オンラインでの取材にも対応します。\n原稿は公開前にご確認いただけます。' },
      { heading: '取材対象', body: 'ビジネス、アート、クリエイティブ、スポーツの各分野で活動されている方。\n活動年数や知名度は問いません。' },
      { heading: 'その他のご案内', body: 'いただいたご依頼は編集部で検討のうえ、ご連絡いたします。\n内容によっては、お受けできない場合がございます。あらかじめご了承ください。' },
    ],
  },
})
await payload.updateGlobal({
  slug: 'shooting-request',
  data: {
    title: '撮影依頼', buttonLabel: '撮影を依頼する', image: media.camera,
    lead: 'L’ombreのカメラマンが、プロフィール写真や企業・店舗の撮影を承ります。その方らしさが伝わる一枚を、対話を重ねながら撮影します。',
    sections: [
      { heading: '撮影概要', body: '事前のお打ち合わせで、用途やご希望の雰囲気を伺います。\n撮影当日の所要時間は、内容により1〜4時間程度です。\n補正後のデータを納品いたします。' },
      { heading: '撮影対象', body: '人物（プロフィール、宣材、記念）\n企業・店舗（空間、商品、働く風景）\n催事・舞台' },
      { heading: 'その他のご案内', body: '料金は内容・時間・場所により異なります。お問い合わせ後にお見積もりをお送りします。' },
    ],
  },
})
await payload.updateGlobal({
  slug: 'sponsorship',
  data: {
    title: '協賛について', buttonLabel: '協賛について問い合わせる', image: media.towers,
    lead: 'L’ombreの活動に共感し、ともにメディアを育ててくださる企業・個人の皆さまを募集しています。',
    sections: [
      { heading: '協賛の目的', body: 'いただいた協賛金は、取材・撮影・記事制作の費用に充て、人の歩みを丁寧に記録し続けるために活用します。' },
      { heading: '協賛内容・メリット', body: 'サイト内でのお名前・ロゴの掲載\n特集記事での企業紹介\n主催イベントでのご案内\n※内容はご相談のうえ決定します。' },
      { heading: 'お申し込みの流れ', body: 'お問い合わせ後、担当者より資料をお送りします。\nご希望を伺い、協賛内容をご提案いたします。' },
    ],
  },
})
await payload.updateGlobal({
  slug: 'privacy',
  data: {
    lead: '【サンプル文章】正式な文章は、発注者様の確定稿に差し替えてください。\n\nL’ombre（以下「当メディア」）は、お預かりする個人情報の重要性を認識し、以下の方針に基づき適切に取り扱います。',
    enactedAt: '制定日：（確定後に記載）',
    sections: [
      { heading: '取得する情報', body: '当メディアは、お問い合わせフォームを通じて、お名前、メールアドレス、企業名・団体名、電話番号、ご相談内容を取得します。' },
      { heading: '利用目的', body: '取得した情報は、お問い合わせへの回答、取材・撮影・協賛等のご連絡、サービス改善のために利用します。' },
      { heading: '第三者への提供', body: '法令に基づく場合を除き、ご本人の同意なく第三者に個人情報を提供することはありません。' },
      { heading: 'アクセス解析について', body: '当サイトでは、利用状況の把握のためにアクセス解析ツールを使用する場合があります。収集される情報に、個人を特定するものは含まれません。' },
      { heading: '開示・訂正・削除', body: 'ご本人から個人情報の開示、訂正、削除のお申し出があった場合は、ご本人確認のうえ、速やかに対応いたします。お問い合わせフォームよりご連絡ください。' },
    ],
  },
})
await payload.updateGlobal({
  slug: 'company',
  data: { rows: [['メディア名', 'L’ombre（ロンブル）'], ['運営者名', '（正式名称を記載）'], ['代表者', '（氏名を記載）'], ['所在地', '（住所を記載）'], ['事業内容', 'Webメディアの企画・運営\n取材・撮影・記事制作'], ['お問い合わせ先', 'お問い合わせフォームよりご連絡ください']].map(([label, value]) => ({ label, value })) },
})
// サンプル表示用：誰も知らないパスワードのアカウントを1件置き、「最初のアカウント」を第三者が登録できないようにする
if (process.env.SEED_LOCK_ADMIN === 'true') {
  await payload.create({ collection: 'users', data: { name: 'locked', email: 'locked@example.invalid', password: randomBytes(32).toString('hex'), role: 'admin' } })
}
payload.logger.info('サンプルデータの投入が完了しました。')
process.exit(0)
