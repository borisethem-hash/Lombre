import assert from 'node:assert/strict'

export async function cmsTests({ base }, t) {
  const api = async (method, path, body, token) => {
    const r = await fetch(`${base}/api${path}`, { method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `JWT ${token}` }) }, body: body && JSON.stringify(body) })
    return { status: r.status, json: await r.json().catch(() => null) }
  }
  const page = (p) => fetch(base + p).then(async (r) => ({ status: r.status, text: await r.text() }))
  const pw = 'e2e-Password-1'
  let admin, writer
  const login = async (email) => (await api('POST', '/users/login', { email, password: pw })).json.token

  await t('最初のアカウントは管理者になる', async () => {
    const r = await api('POST', '/users/first-register', { email: 'admin@example.com', password: pw, name: '管理者' })
    assert.equal(r.status, 200, JSON.stringify(r.json)); admin = await login('admin@example.com')
    assert.equal((await api('GET', '/users/me', null, admin)).json.user.role, 'admin')
  })
  await t('未ログインではアカウント作成・記事作成・設定変更ができない', async () => {
    assert.equal((await api('POST', '/users', { email: 'x@example.com', password: pw, name: 'x', role: 'admin' })).status, 403)
    assert.equal((await api('POST', '/interviews', { title: 'x' })).status, 403)
    assert.equal((await api('POST', '/globals/home', { showEye: false })).status, 403)
    assert.equal((await api('GET', '/globals/contact-settings')).status, 403)
    assert.equal((await api('GET', '/inquiries')).status, 403)
    assert.notEqual((await api('GET', '/users')).json?.docs?.length, 1)
  })
  await api('POST', '/users', { email: 'writer@example.com', password: pw, name: '執筆者', role: 'writer' }, admin)
  writer = await login('writer@example.com')

  const cat = (await api('GET', '/categories?where[slug][equals]=business')).json.docs[0].id
  const img = (await api('GET', '/media?limit=1')).json.docs[0].id
  const rich = (t) => ({ root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: [{ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [{ type: 'text', text: t, format: 0, mode: 'normal', style: '', detail: 0, version: 1 }] }] } })
  const interview = (slug, extra = {}) => ({
    title: `テスト記事 ${slug}`, slug, personName: '試験 太郎', excerpt: '概要', mainImage: img, category: cat, _status: 'published',
    body: [{ blockType: 'heading', text: '見出しテスト', level: 'h2' }, { blockType: 'qa', question: '質問テスト', answer: rich('回答テスト') }, { blockType: 'quote', text: '引用テスト' }], ...extra,
  })

  await t('執筆者は下書きを作れるが公開できない', async () => {
    const ng = await api('POST', '/interviews', interview('w-pub'), writer)
    assert.equal(ng.status, 403); assert.match(JSON.stringify(ng.json), /公開できません/)
    const d = await api('POST', '/interviews?draft=true', interview('w-draft', { _status: 'draft' }), writer)
    assert.equal(d.status, 201, JSON.stringify(d.json))
    assert.equal((await api('PATCH', `/interviews/${d.json.doc.id}`, { _status: 'published' }, writer)).status, 403)
    assert.equal((await page('/interview/w-draft')).status, 404, '下書きは公開サイトに出ない')
    assert.equal((await api('GET', '/interviews?where[slug][equals]=w-draft')).json.docs.length, 0, '下書きはAPIでも読めない')
  })
  await t('執筆者は公開済みの記事と権限を変更できない', async () => {
    const pub = (await api('GET', '/interviews?limit=1')).json.docs[0]
    assert.ok([403, 404].includes((await api('PATCH', `/interviews/${pub.id}`, { title: '改変' }, writer)).status))
    assert.ok([403, 404].includes((await api('DELETE', `/interviews/${pub.id}`, null, writer)).status))
    const me = (await api('GET', '/users/me', null, writer)).json.user
    await api('PATCH', `/users/${me.id}`, { role: 'admin' }, writer)
    assert.equal((await api('GET', `/users/${me.id}`, null, admin)).json.role, 'writer')
  })

  let doc
  await t('記事を公開すると詳細・一覧・カテゴリーに即時反映される', async () => {
    const r = await api('POST', '/interviews', interview('e2e-pub'), admin)
    assert.equal(r.status, 201, JSON.stringify(r.json)); doc = r.json.doc
    const p = await page('/interview/e2e-pub')
    assert.equal(p.status, 200)
    for (const s of ['見出しテスト', '質問テスト', '回答テスト', '引用テスト']) assert.ok(p.text.includes(s), s)
    assert.ok((await page('/interview')).text.includes('テスト記事 e2e-pub')); assert.ok((await page('/category/business')).text.includes('テスト記事 e2e-pub'))
  })
  await t('13件目でページ送りが表示される', async () => {
    assert.match((await page('/interview')).text, /class="pager"/); assert.equal((await page('/interview?page=2')).status, 200)
  })
  await t('予約投稿：公開日時までは表示されず、過ぎると表示される', async () => {
    const r = await api('POST', '/interviews', interview('e2e-later', { publishedAt: new Date(Date.now() + 864e5).toISOString() }), admin)
    assert.equal(r.status, 201)
    assert.equal((await page('/interview/e2e-later')).status, 404)
    assert.ok(!(await page('/interview')).text.includes('e2e-later'))
    await api('PATCH', `/interviews/${r.json.doc.id}`, { publishedAt: new Date(Date.now() - 1000).toISOString(), _status: 'published' }, admin)
    assert.equal((await page('/interview/e2e-later')).status, 200)
  })
  await t('Photographer’s Eyeの相互リンク：未公開の間は表示されない', async () => {
    const eye = { title: 'テスト視点', slug: 'e2e-eye', personName: '試験 太郎', excerpt: '概要', mainImage: img, interview: doc.id, _status: 'draft' }
    const r = await api('POST', '/photographers-eye?draft=true', eye, admin)
    assert.equal(r.status, 201, JSON.stringify(r.json))
    assert.ok(!(await page('/interview/e2e-pub')).text.includes('/photographers-eye/e2e-eye'))
    assert.equal((await api('PATCH', `/photographers-eye/${r.json.doc.id}`, { _status: 'published' }, admin)).status, 200)
    assert.ok((await page('/interview/e2e-pub')).text.includes('/photographers-eye/e2e-eye'))
    assert.ok((await page('/photographers-eye/e2e-eye')).text.includes('/interview/e2e-pub'))
  })
  await t('TOPのメイン記事・おすすめ・表示切替を変更できる', async () => {
    const before = (await api('GET', '/globals/home?depth=0')).json
    assert.equal((await api('POST', '/globals/home', { main: doc.id, recommended: [doc.id], showEye: false }, admin)).status, 200)
    const mainOf = (html) => html.match(/<a [^>]*class="top__pic"[^>]*>/)[0]
    const eyeHead = 'shead--center">Photographer’s Eye</h2>'
    const h = (await page('/')).text
    assert.match(mainOf(h), /\/interview\/e2e-pub"/); assert.ok(!h.includes(eyeHead), 'Photographer’s Eyeの枠が消える')
    assert.ok(h.split('>今週のおすすめ</h2>')[1].split('</section>')[0].includes('/interview/e2e-pub'))
    await api('POST', '/globals/home', { main: before.main, recommended: before.recommended, showEye: true }, admin)
    const h2 = (await page('/')).text
    assert.match(mainOf(h2), /\/interview\/toko-minase"/); assert.ok(h2.includes(eyeHead))
  })
  await t('人気記事：閲覧数が多い記事が先頭に出る', async () => {
    const target = (await api('GET', '/interviews?where[slug][equals]=clara-voss')).json.docs[0]
    const send = () => fetch(`${base}/api/views`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'user-agent': 'Mozilla/5.0' }, body: JSON.stringify({ type: 'interviews', id: target.id }) })
    await Promise.all(Array.from({ length: 25 }, send))
    const row = (await api('GET', `/view-counts?where[docId][equals]=${target.id}`, null, admin)).json.docs[0]
    assert.equal(row.count, 25, '同時アクセスでも正確に数える')
    assert.equal((await fetch(`${base}/api/views`, { method: 'POST', body: '{"type":"users","id":1}' })).status, 400)
    await api('POST', '/globals/home', { showPopular: true }, admin)
    assert.equal((await page('/')).text.split('>人気記事</h2>')[1].match(/href="(\/interview\/[^"]+)"/)[1], '/interview/clara-voss')
  })
  await t('カテゴリーを追加すると一覧ページとメニューに反映される', async () => {
    assert.equal((await api('POST', '/categories', { name: 'Science', nameJa: '科学', slug: 'science', order: 50 }, admin)).status, 201)
    assert.equal((await page('/category/science')).status, 200); assert.ok((await page('/interview')).text.includes('/category/science'))
  })
  await t('プレビューはログイン中のみ', async () => {
    const d = (await api('GET', '/interviews?draft=true&where[slug][equals]=w-draft', null, admin)).json.docs[0]
    const url = `${base}/preview?collection=interviews&id=${d.id}`
    assert.equal((await fetch(url, { redirect: 'manual' })).status, 401)
    const r = await fetch(url, { redirect: 'manual', headers: { Authorization: `JWT ${admin}` } })
    assert.equal(r.status, 307)
    const p = await fetch(base + '/interview/w-draft', { headers: { cookie: r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ') } })
    assert.equal(p.status, 200); assert.match(await p.text(), /プレビュー表示中/)
  })
  await t('記事を削除・非公開にすると公開サイトから消える', async () => {
    assert.equal((await api('PATCH', `/interviews/${doc.id}`, { _status: 'draft' }, admin)).status, 200)
    assert.equal((await page('/interview/e2e-pub')).status, 404)
    assert.equal((await api('DELETE', `/interviews/${doc.id}`, null, admin)).status, 200)
  })
}
