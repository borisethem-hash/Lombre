import assert from 'node:assert/strict'

const PAGES = ['/', '/interview', '/category/business', '/category/art', '/category/creative', '/category/sports', '/interview/toko-minase', '/photographers-eye', '/photographers-eye/minase-hakumei',
  '/feature', '/feature?page=2', '/feature/kohi-kagerou', '/about', '/interview-request', '/shooting-request', '/sponsorship', '/contact', '/contact/thanks', '/privacy', '/company', '/search?q=%E5%BB%BA%E7%AF%89']

export async function httpTests({ base }, t) {
  const html = {}
  const get = (p) => fetch(base + p).then(async (r) => ({ status: r.status, text: await r.text(), headers: r.headers }))
  await Promise.all(PAGES.map((p) => t(`${p} が表示される（H1・title・canonical・OGP）`, async () => {
    const r = await get(p)
    assert.equal(r.status, 200)
    html[p] = r.text
    assert.equal((r.text.match(/<h1[ >]/g) ?? []).length, 1, 'H1は1つ')
    assert.match(r.text, /<title>[^<]*L’ombre/)
    assert.match(r.text, /rel="canonical"/)
    assert.match(r.text, /property="og:image"/)
    assert.match(r.text, /name="description"/)
  })))
  await t('サイト内リンクがすべて有効', async () => {
    const links = new Set(Object.values(html).flatMap((h) => [...h.matchAll(/<a[^>]+href="(\/[^"#]*)"/g)].map((m) => m[1].replaceAll('&amp;', '&'))))
    assert.ok(links.size > 35, `リンク数 ${links.size}`)
    const queue = [...links], bad = []
    await Promise.all(Array.from({ length: 6 }, async () => { let l; while ((l = queue.pop())) { const s = (await fetch(base + l)).status; if (s !== 200) bad.push(`${l} ${s}`) } }))
    assert.deepEqual(bad, [])
  })
  await t('カテゴリーで絞り込まれる', () => {
    assert.match(html['/category/sports'], /早瀬 航/)
    const grid = html['/category/sports'].split('class="grid3"')[1].split('class="shead"')[0]
    assert.doesNotMatch(grid, /真壁 拓海/)
  })
  await t('インタビューとPhotographer’s Eyeが相互リンクする', () => {
    assert.match(html['/interview/toko-minase'], /href="\/photographers-eye\/minase-hakumei"/)
    assert.match(html['/photographers-eye/minase-hakumei'], /href="\/interview\/toko-minase"/)
  })
  await t('記事に構造化データと記事別OGP画像がある', async () => {
    const h = html['/interview/toko-minase']
    const blocks = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
    const a = blocks.find((b) => b['@type'] === 'Article')
    assert.ok(a?.headline && a.datePublished && a.image?.length)
    const og = h.match(/property="og:image" content="([^"]+)"/)[1].replaceAll('&amp;', '&')
    const r = await fetch(base + new URL(og).pathname)
    assert.equal(r.status, 200); assert.match(r.headers.get('content-type'), /image\/jpeg/)
  })
  await t('存在しないURLは404', async () => {
    for (const p of ['/nai', '/interview/nai', '/category/nai', '/feature/nai', '/photographers-eye/nai', '/interview?page=99']) assert.equal((await get(p)).status, 404, p)
    assert.match((await get('/nai')).text, /ページが見つかりません/)
  })
  await t('sitemap.xml と robots.txt', async () => {
    const s = await get('/sitemap.xml'); assert.equal(s.status, 200)
    assert.ok((s.text.match(/<loc>/g) ?? []).length >= 40)
    assert.match((await get('/robots.txt')).text, /Disallow: \/admin/)
  })
  await t('画像がAVIF/WebPで配信される', async () => {
    const src = html['/'].match(/\/_next\/image\?url=[^"& ]+&amp;w=\d+&amp;q=\d+/)[0].replaceAll('&amp;', '&').replace(/w=\d+/, 'w=640')
    for (const type of ['image/avif', 'image/webp']) {
      const r = await fetch(base + src, { headers: { accept: type } })
      assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), type)
    }
  })
  await t('セキュリティヘッダー', async () => {
    const { headers: h } = await get('/')
    assert.equal(h.get('x-content-type-options'), 'nosniff'); assert.match(h.get('content-security-policy'), /frame-ancestors 'self'/); assert.equal(h.get('x-powered-by'), null)
  })
  await t('検索：人物名・企業名・カテゴリー・該当なし', async () => {
    for (const [q, name] of [['水瀬', '水瀬 透子'], ['ノネ', '真壁 拓海'], ['Sports', '早瀬 航'], ['かげろう', '珈琲 かげろう']]) assert.match((await get(`/search?q=${encodeURIComponent(q)}`)).text, new RegExp(name), q)
    assert.match((await get('/search?q=zzzz')).text, /一致する記事が見つかりませんでした/)
    assert.doesNotMatch((await get(`/search?q=${encodeURIComponent('<script>alert(1)</script>')}`)).text, /<script>alert\(1\)/)
  })
}
