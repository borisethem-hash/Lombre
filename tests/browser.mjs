import assert from 'node:assert/strict'
import path from 'node:path'
import { chromium } from 'playwright-core'

const PAGES = ['/', '/interview', '/interview/toko-minase', '/photographers-eye', '/photographers-eye/minase-hakumei', '/feature', '/feature/kohi-kagerou', '/about', '/interview-request', '/contact', '/privacy', '/company', '/search?q=a', '/nai']
const WIDTHS = [320, 390, 768, 1024, 1440]
const decode = (raw) => {
  const [head, ...body] = raw.split('\r\n\r\n')
  const b = body.join('\r\n\r\n')
  return { head, body: /base64/i.test(head) ? Buffer.from(b, 'base64').toString('utf8') : b.replace(/=\r\n/g, '').replace(/((?:=[0-9A-F]{2})+)/g, (m) => Buffer.from(m.replaceAll('=', ''), 'hex').toString('utf8')) }
}

export async function browserTests({ base, mails, shots }, t) {
  const browser = await chromium.launch({ channel: process.env.E2E_BROWSER || 'chrome' })
  try {
    const errors = []
    const watch = (p) => p.on('pageerror', (e) => errors.push(`${p.url()} ${e.message}`)) && p.on('console', (m) => m.type() === 'error' && !/404|Failed to load resource/.test(m.text()) && errors.push(`${p.url()} ${m.text()}`))

    // 幅ごとに独立しているため、2タブずつ並行して確認する
    const widths = [...WIDTHS]
    await Promise.all([0, 1].map(async () => {
      let w
      while ((w = widths.shift())) {
        const width = w
        const p = await browser.newPage({ viewport: { width, height: 900 } }); watch(p)
        await t(`${width}px：全ページで横はみ出しがない`, async () => {
          const bad = []
          for (const url of PAGES) {
            await p.goto(base + url, { waitUntil: 'domcontentloaded' })
            const o = await p.evaluate(() => ({ d: document.documentElement.scrollWidth - innerWidth, e: [...document.querySelectorAll('main *, header *, footer *')].filter((x) => !x.closest('.tabs,.trap,.sr,dialog') && x.getBoundingClientRect().right > innerWidth + 1).slice(0, 3).map((x) => x.className || x.tagName) }))
            if (o.d > 0) bad.push(`${url} +${o.d}px ${o.e}`)
          }
          assert.deepEqual(bad, [])
        })
        await p.close()
      }
    }))

    const sp = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 })
    const m = await sp.newPage(); watch(m)
    await t('スマートフォン：メニューの開閉・遷移・Esc・項目', async () => {
      await m.goto(base, { waitUntil: 'load' })
      const menu = m.locator('dialog.menu')
      const open = m.getByRole('button', { name: 'メニューを開く' })
      await open.click(); assert.ok(await menu.isVisible())
      const labels = (await menu.locator('nav a').allInnerTexts()).map((s) => s.trim())
      for (const l of ['TOP', '最新記事', 'Business', 'Art', 'Creative', 'Sports', '特集記事', 'Photographer’s Eye', 'L’ombreについて', '取材依頼', '撮影依頼', '協賛について', 'お問い合わせ', '運営者情報']) assert.ok(labels.includes(l), l)
      await m.getByRole('button', { name: 'メニューを閉じる' }).click(); assert.ok(!(await menu.isVisible()))
      await open.click(); await m.keyboard.press('Escape'); assert.ok(!(await menu.isVisible()))
      await open.click(); await menu.getByRole('link', { name: '特集記事' }).click()
      await m.waitForURL('**/feature'); assert.ok(!(await menu.isVisible()))
    })
    await t('スマートフォン：主要な操作部品が44px以上', async () => {
      await m.goto(base, { waitUntil: 'load' })
      const small = await m.locator('.burger:visible, .header__search, .sns a, .cta a, .btn:visible, .entries a, .footer li a').evaluateAll((els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44 }).map((e) => e.className))
      assert.deepEqual(small, [])
      await m.goto(`${base}/interview/toko-minase`, { waitUntil: 'load' })
      assert.deepEqual(await m.locator('.share a, .share button').evaluateAll((els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44 }).length), 0)
    })
    await t('スマートフォン（390px）：TOPの並び順と写真の寸法がデザインどおり', async () => {
      await m.goto(base, { waitUntil: 'load' })
      const r = await m.evaluate(() => {
        const y = (s) => document.querySelector(s).getBoundingClientRect().top
        const pic = document.querySelector('.top__pic').getBoundingClientRect()
        return { order: [y('.top__pic'), y('.top__main'), y('.top__popular'), y('.entries'), y('.top ~ .sec'), y('.split'), y('.cta'), y('.sns'), y('.footer')], pic: [pic.width, pic.height], hidden: ['.genres', '.top__qa'].map((s) => getComputedStyle(document.querySelector(s)).display) }
      })
      assert.deepEqual(r.order, [...r.order].sort((a, b) => a - b))
      assert.deepEqual(r.hidden, ['none', 'none'])
      assert.ok(Math.abs(r.pic[0] / r.pic[1] - 303 / 145) < 0.03)
    })

    const pc = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    await pc.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: base })
    const p = await pc.newPage(); watch(p)
    await t('PC：ヘッダーの全メニューが1行に収まる', async () => {
      for (const width of [1120, 1440]) {
        await p.setViewportSize({ width, height: 900 }); await p.goto(base, { waitUntil: 'load' })
        const ys = await p.locator('.gnav a').evaluateAll((a) => a.map((x) => Math.round(x.getBoundingClientRect().top)))
        assert.equal(ys.length, 7); assert.equal(new Set(ys).size, 1); assert.ok(await p.locator('.header__contact').isVisible())
      }
    })
    await t('PC（1440px）：主要な寸法がデザインどおり', async () => {
      await p.setViewportSize({ width: 1440, height: 900 })
      const spec = {
        '/': { '.header': [1440, 96], '.top__pic': [762, 321], '.genres': [422, 321], '.entries a': [422, 90], '.grid3 .photo': [364, 211], '.split .photo': [762, 321], '.btn--wide': [700, 54], '.cta a': [364, 213], '.sns a': [65, 65] },
        '/interview': { '.catsel summary': [357] },
        '/interview/toko-minase': { '.article__pic': [1176, 378], '.prose > .rich': [690], '.prose > h2': [690], '.prose > .fig--normal .photo': [592, 378], '.article__links .btn': [268, 48] },
        '/feature': { '.rows__pic .photo': [616, 154] },
        '/feature/kohi-kagerou': { '.article__pic': [1177, 378], '.fig--normal .photo': [884, 319], '.panel--link': [884, 319] },
        '/photographers-eye/minase-hakumei': { '.eye__pic': [593], '.eye__text': [420], '.btn--person': [303, 54], '.btn--eye': [391, 72] },
        '/interview-request': { '.terms': [920], '.btn--guide': [356, 84] },
      }
      const bad = []
      for (const [url, items] of Object.entries(spec)) {
        await p.goto(base + url, { waitUntil: 'load' })
        const got = await p.evaluate((sel) => sel.map((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && [r.width, r.height] }), Object.keys(items))
        Object.entries(items).forEach(([s, want], i) => { if (!got[i] || want.some((v, k) => Math.abs(v - got[i][k]) > 6)) bad.push(`${url} ${s} 期待${want} 実際${got[i]?.map(Math.round)}`) })
      }
      assert.deepEqual(bad, [])
    })
    await t('最新記事：カテゴリーのドロップダウンで絞り込める', async () => {
      await p.goto(`${base}/interview`, { waitUntil: 'load' })
      await p.locator('.catsel summary').click(); await p.locator('.catsel').getByRole('link', { name: 'Sports' }).click()
      await p.waitForURL('**/category/sports'); await p.locator('.catsel summary', { hasText: 'Sports' }).waitFor()
      assert.equal(await p.locator('.catsel').getAttribute('open'), null)
    })
    await t('案内ページからフォームへ：種別が選択済みになる', async () => {
      for (const [url, v] of [['/interview-request', 'interview'], ['/shooting-request', 'shooting'], ['/sponsorship', 'sponsorship'], ['/feature/kohi-kagerou', 'feature']]) {
        await p.goto(base + url); await p.locator('main a[href*="/contact?type="]').click(); await p.waitForURL('**/contact?type=*')
        assert.equal(await p.locator('select[name=type]').inputValue(), v)
      }
    })
    await t('フォーム：未入力・形式エラーを表示し、入力内容を保持する', async () => {
      await p.goto(`${base}/contact`, { waitUntil: 'load' })
      await p.getByRole('button', { name: '送信する' }).click()
      await p.locator('#type-error').waitFor()
      assert.equal(await p.locator('.err').count(), 5)
      await p.fill('#name', '試験 花子'); await p.fill('#email', 'abc'); await p.selectOption('#type', 'other')
      await p.getByRole('button', { name: '送信する' }).click()
      await p.getByText('メールアドレスの形式をご確認ください').waitFor()
      assert.equal(await p.inputValue('#name'), '試験 花子'); assert.equal(await p.inputValue('#type'), 'other')
      assert.equal(mails.length, 0)
    })
    await t('フォーム：送信→完了画面→管理者通知と自動返信メール', async () => {
      await p.goto(`${base}/contact?type=interview`, { waitUntil: 'load' })
      await p.fill('#name', '試験 花子'); await p.fill('#email', 'hanako@example.com'); await p.fill('#message', '取材をお願いしたいです。\n二行目'); await p.check('#consent')
      await p.waitForTimeout(2100)
      await p.getByRole('button', { name: '送信する' }).dblclick()
      await p.waitForURL('**/contact/thanks'); await p.getByRole('heading', { name: 'お問い合わせを受け付けました' }).waitFor()
      await p.waitForTimeout(500)
      assert.equal(mails.length, 2, `二重送信されず2通のみ（実際 ${mails.length}）`)
      const [a, b] = mails.map(decode)
      assert.match(a.head, /To: editor@example\.com/); assert.match(a.head, /Reply-To: hanako@example\.com/); assert.match(a.body, /お問い合わせ内容：取材依頼[\s\S]*試験 花子[\s\S]*二行目/)
      assert.match(b.head, /To: hanako@example\.com/); assert.match(b.body, /試験 花子 様/)
    })
    await t('フォーム：迷惑送信は破棄される', async () => {
      const n = mails.length
      await p.goto(`${base}/contact?type=other`, { waitUntil: 'load' })
      await p.fill('#name', 'bot'); await p.fill('#email', 'bot@example.com'); await p.fill('#message', 'spam'); await p.check('#consent')
      await p.locator('input[name=website]').evaluate((e) => { e.value = 'http://spam' })
      await p.waitForTimeout(2100); await p.getByRole('button', { name: '送信する' }).click(); await p.waitForURL('**/contact/thanks'); await p.waitForTimeout(300)
      assert.equal(mails.length, n)
    })
    await t('SNS共有：リンク先とURLコピー', async () => {
      await p.goto(`${base}/interview/toko-minase`, { waitUntil: 'load' })
      const hrefs = await p.locator('.article__bar .share a').evaluateAll((a) => a.map((x) => x.href))
      assert.equal(hrefs.length, 3); for (const h of hrefs) assert.match(decodeURIComponent(h), /\/interview\/toko-minase/)
      await p.getByRole('button', { name: 'URLをコピー' }).first().click(); await p.getByText('URLをコピーしました').waitFor()
      assert.match(await p.evaluate(() => navigator.clipboard.readText()), /\/interview\/toko-minase$/)
    })
    await t('写真ギャラリー：拡大・送り・閉じる', async () => {
      await p.goto(`${base}/photographers-eye/minase-hakumei`, { waitUntil: 'load' })
      await p.locator('.gallery button').first().click(); const lb = p.locator('.lightbox'); assert.ok(await lb.isVisible())
      assert.match(await lb.innerText(), /1 \/ 3/); await p.keyboard.press('ArrowRight'); await lb.getByText('2 / 3').waitFor(); await p.keyboard.press('Escape'); assert.ok(!(await lb.isVisible()))
    })
    await t('コンソールエラーがない', () => assert.deepEqual([...new Set(errors)], []))
    await t('管理画面：日本語表示・ログイン・記事一覧・編集画面', async () => {
      const a = await pc.newPage()
      const user = { email: 'admin@example.com', password: 'e2e-Password-1', name: '管理者' }
      await fetch(`${base}/api/users/first-register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(user) })
      await a.goto(`${base}/admin/login`, { waitUntil: 'load' })
      await a.locator('input[name=email]').waitFor({ timeout: 25000 })
      assert.equal(await a.locator('html').getAttribute('lang'), 'ja')
      await a.screenshot({ path: path.join(shots, 'admin-login.png') })
      await a.fill('input[name=email]', user.email); await a.fill('input[name=password]', user.password); await a.locator('button[type=submit]').click()
      await a.getByText('TOPページ').first().waitFor({ timeout: 25000 })
      await a.screenshot({ path: path.join(shots, 'admin-dashboard.png') })
      await a.goto(`${base}/admin/collections/interviews`, { waitUntil: 'load' }); await a.getByText('水瀬 透子').first().waitFor({ timeout: 25000 })
      await a.screenshot({ path: path.join(shots, 'admin-list.png') })
      const { docs } = await (await fetch(`${base}/api/interviews?where[slug][equals]=toko-minase`)).json()
      await a.goto(`${base}/admin/collections/interviews/${docs[0].id}`, { waitUntil: 'load' })
      await a.getByRole('button', { name: '本文', exact: true }).click(); await a.getByText('質問・回答').first().waitFor({ timeout: 25000 })
      await a.waitForTimeout(1500); await a.screenshot({ path: path.join(shots, 'admin-edit.png') })
    })
  } finally { await browser.close() }
}
