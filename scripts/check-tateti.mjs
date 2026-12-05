import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import sharp from 'sharp'

const root = resolve(import.meta.dirname, '..')
const read = path => readFileSync(resolve(root, path), 'utf8')
async function load(path) {
  const { outputText } = ts.transpileModule(read(path), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  })
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}
const { ASSETS } = await load('src/projects/el-tateti-irrealizable/assets.ts')
const { COPY } = await load('src/projects/el-tateti-irrealizable/content.ts')
const htmlEscape = text => text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' })[c])

test('Tateti has distinct covers, all 17 originals, seven carousel photographs and both animations', async () => {
  assert.equal(ASSETS.images.length, 17)
  assert.equal(ASSETS.carousel.length, 7)
  const hero = await sharp(resolve(root, `public${ASSETS.hero}`)).metadata()
  const mobile = await sharp(resolve(root, `public${ASSETS.mobileHero}`)).metadata()
  assert.deepEqual([hero.width, hero.height], [2880, 1310])
  assert.deepEqual([mobile.width, mobile.height], [1170, 2010])
  for (const image of ASSETS.images) {
    const m = await sharp(resolve(root, `public${image.src}`)).metadata()
    assert.deepEqual([m.width, m.height], [image.width, image.height], image.src)
  }
  for (const image of ASSETS.carousel) {
    const m = await sharp(resolve(root, `public${image.src}`)).metadata()
    assert.deepEqual([m.width, m.height], [442, 662])
  }
  for (const animation of ASSETS.animations) {
    const m = await sharp(resolve(root, `public${animation.src}`), { animated: true }).metadata()
    assert.equal(m.pages, 3)
    assert.deepEqual(m.delay, [500, 500, 500])
    const poster = await sharp(resolve(root, `public${animation.poster}`)).metadata()
    assert.deepEqual([poster.width, poster.height], [animation.width, animation.height])
  }
})

test('Tateti exports each approved language, both covers and all media without an extra gallery', () => {
  for (const locale of ['es', 'en']) {
    const route = `${locale === 'en' ? '/en' : ''}/project/el-tateti-irrealizable`
    const html = read(`out${route}.html`)
    assert.match(html, new RegExp(`<article[^>]*lang="${locale}"`))
    for (const key of ['intro', 'rotation', 'experiment', 'light', 'fragmented', 'social']) {
      assert(html.includes(htmlEscape(COPY[locale][key])), `${locale}: ${key}`)
    }
    for (const image of [...ASSETS.images, ...ASSETS.animations]) assert(html.includes(image.src), image.src)
    assert(html.includes(ASSETS.mobileHero))
    assert(html.includes('prefers-reduced-motion: reduce'))
    assert(html.includes('og-project-el-tateti-irrealizable.jpg'))
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)
    assert(canonical)
    assert.equal(new URL(canonical[1]).pathname, route)
    if (locale === 'en') {
      assert(html.includes('<title>The Unattainable Tic-Tac-Toe | Constanza Schwartz</title>'))
      assert(!html.includes(htmlEscape(COPY.es.intro)))
    }
  }
})
