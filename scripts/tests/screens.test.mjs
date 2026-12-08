// The gallery's screens are all there, in the site's format; `npm run screens` converts any picture into it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import sharp from 'sharp'
import { H, W, convert, galleryScreens, parseName } from '../screens.mjs'

test('every gallery screen has a dark and a light WebP, 480×1041, light in weight', async () => {
  for (const screen of await galleryScreens()) for (const theme of ['dark', 'light']) {
    const f = `public/screens/${screen}-${theme}.webp`
    const m = await sharp(f).metadata()
    assert.deepEqual([m.format, m.width, m.height], ['webp', W, H], f)
    assert.ok(statSync(f).size < 80 * 1024, `${f} is under 80 KB`)
  }
})

test('names: screen and theme from any spelling', () => {
  const known = ['home', 'reports', 'goals']
  assert.deepEqual(parseName('x/Reports_light.jpg', known), { screen: 'reports', theme: 'light' })
  assert.deepEqual(parseName('screen goals dark.png', known), { screen: 'goals', theme: 'dark' })
  assert.deepEqual(parseName('home.png', known), { screen: 'home', theme: null })
  assert.deepEqual(parseName('new-thing-dark.png', known), { screen: 'new-thing', theme: 'dark' })
})

test('convert: a phone screenshot is cut to 480×1041 below its status bar; a short one is filled; theme by brightness', async () => {
  const phone = await sharp({ create: { width: 1080, height: 2400, channels: 3, background: '#f4f4f0' } })
    .composite([{ input: { create: { width: 1080, height: 80, channels: 3, background: '#000' } }, top: 0, left: 0 }]).png().toBuffer()
  const a = await convert(phone, { top: 80 })
  assert.deepEqual([(await sharp(a.webp).metadata()).width, (await sharp(a.webp).metadata()).height], [W, H])
  assert.equal(a.light, true)
  const top = (await sharp(a.webp).extract({ left: 0, top: 0, width: W, height: 4 }).stats()).channels[0].mean
  assert.ok(top > 200, 'the status bar is cut off')
  const short = await sharp({ create: { width: 960, height: 1600, channels: 3, background: '#101707' } }).png().toBuffer()
  const b = await convert(short)
  assert.equal((await sharp(b.webp).metadata()).height, H)
  assert.equal(b.light, false)
})
