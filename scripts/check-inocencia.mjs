import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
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
const { ASSETS } = await load('src/projects/inocencia-indomita/assets.ts')
const { COPY } = await load('src/projects/inocencia-indomita/content.ts')

test('all original photographs exist with the declared aspect ratios', async () => {
  assert.equal(ASSETS.images.length, 15)
  assert.equal(ASSETS.carousel.length, 5)
  for (const image of ASSETS.images) {
    const metadata = await sharp(resolve(root, `public${image.src}`)).metadata()
    assert.equal(metadata.format, 'webp')
    assert.equal(metadata.width, image.width, image.src)
    assert.equal(metadata.height, image.height, image.src)
  }
  for (const image of ASSETS.carousel) {
    const metadata = await sharp(resolve(root, `public${image.src}`)).metadata()
    assert.equal(metadata.width, 442)
    assert.equal(metadata.height, 662)
  }
  assert(existsSync(resolve(root, `public${ASSETS.hero}`)))
  const preview = await sharp(resolve(root, 'public/og/og-project-inocencia-indomita.jpg')).metadata()
  assert.equal(preview.width, 1200)
  assert.equal(preview.height, 630)
})

test('both static routes preserve the supplied copy and all body photographs', () => {
  for (const prefix of ['', '/en']) {
    const html = read(`out${prefix}/project/inocencia-indomita.html`)
    assert.match(html, /<article[^>]*lang="es"/)
    for (const key of ['intro', 'landscape', 'nature', 'participation', 'ancestral', 'memory', 'innocence']) {
      assert(html.includes(COPY[key]), `${prefix}: ${key}`)
    }
    for (const image of ASSETS.images) assert(html.includes(image.src), image.src)
    for (const text of COPY.marquees) assert(html.includes(text), text)
    assert(html.includes('og-project-inocencia-indomita.jpg'))
    assert(html.includes('<strong>“INOCENCIA INDÓMITA”</strong>'))
    for (const [label, value] of COPY.facts) {
      assert(html.includes(`<strong>${label}</strong>`), label)
      assert(html.includes(value), value)
    }
  }
})

test('both new projects reserve an extra 40px outside animated content and bold fact labels', () => {
  const view = read('app/(es)/project/[slug]/ProjectView.tsx')
  assert.match(view, /\['inocencia-indomita', 'el-tateti-irrealizable'\]\.includes\(slug\) && \(\s*<div aria-hidden="true" data-project-ending-space style=\{\{ height: 40 \}\}/)
  for (const slug of ['inocencia-indomita', 'el-tateti-irrealizable']) {
    const css = read(`src/projects/${slug}/project.module.css`)
    assert.match(css, /\.facts strong\s*\{\s*font-weight:\s*600;/)
  }
})
