import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  loginSchema,
  profileSchema,
  linkSchema,
  projectSchema,
} from '../lib/validation.ts'
import { rateLimit } from '../lib/rateLimit.ts'

// ---------- loginSchema ----------

test('loginSchema accepts valid credentials', () => {
  const r = loginSchema.safeParse({ username: 'admin', password: 'secret123' })
  assert.equal(r.success, true)
})

test('loginSchema rejects empty username', () => {
  const r = loginSchema.safeParse({ username: '', password: 'x' })
  assert.equal(r.success, false)
})

test('loginSchema rejects missing password', () => {
  const r = loginSchema.safeParse({ username: 'admin' })
  assert.equal(r.success, false)
})

// ---------- linkSchema ----------

test('linkSchema accepts valid link', () => {
  const r = linkSchema.safeParse({
    title: 'GitHub',
    url: 'https://github.com/me',
    icon: 'GITHUB',
  })
  assert.equal(r.success, true)
})

test('linkSchema rejects empty title', () => {
  const r = linkSchema.safeParse({ title: '', url: 'https://x.com', icon: 'X' })
  assert.equal(r.success, false)
})

test('linkSchema rejects missing url', () => {
  const r = linkSchema.safeParse({ title: 'X', icon: 'X' })
  assert.equal(r.success, false)
})

test('linkSchema rejects unknown icon', () => {
  const r = linkSchema.safeParse({
    title: 'Bad',
    url: 'https://example.com',
    icon: 'NOT_A_REAL_ICON',
  })
  assert.equal(r.success, false)
})

test('linkSchema accepts every supported icon', () => {
  const icons = [
    'GITHUB', 'INSTAGRAM', 'FACEBOOK', 'TIKTOK', 'YOUTUBE', 'X',
    'DISCORD', 'TELEGRAM', 'LINE', 'WEBSITE', 'EMAIL', 'CUSTOM',
  ]
  for (const icon of icons) {
    const r = linkSchema.safeParse({
      title: 'Test',
      url: 'https://example.com',
      icon,
    })
    assert.equal(r.success, true, `icon ${icon} should be valid`)
  }
})

// ---------- projectSchema ----------

test('projectSchema accepts minimal project', () => {
  const r = projectSchema.safeParse({ name: 'My App' })
  assert.equal(r.success, true)
})

test('projectSchema rejects empty name', () => {
  const r = projectSchema.safeParse({ name: '' })
  assert.equal(r.success, false)
})

test('projectSchema rejects invalid project URL', () => {
  const r = projectSchema.safeParse({ name: 'App', projectUrl: 'not-a-url' })
  assert.equal(r.success, false)
})

test('projectSchema accepts empty string for optional URL', () => {
  const r = projectSchema.safeParse({ name: 'App', projectUrl: '' })
  assert.equal(r.success, true)
})

// ---------- profileSchema ----------

test('profileSchema accepts required fields only', () => {
  const r = profileSchema.safeParse({ name: 'memake', username: 'memake' })
  assert.equal(r.success, true)
})

test('profileSchema rejects empty name', () => {
  const r = profileSchema.safeParse({ name: '', username: 'x' })
  assert.equal(r.success, false)
})

test('profileSchema rejects invalid ogImage URL', () => {
  const r = profileSchema.safeParse({
    name: 'x',
    username: 'x',
    ogImage: 'not-a-url',
  })
  assert.equal(r.success, false)
})

// ---------- rateLimit ----------

test('rateLimit allows requests under the cap', () => {
  let last
  for (let i = 0; i < 30; i++) {
    last = rateLimit('1.2.3.4')
  }
  assert.equal(last.allowed, true)
})

test('rateLimit blocks request over the cap', () => {
  const ip = '5.6.7.8'
  for (let i = 0; i < 30; i++) rateLimit(ip)
  const blocked = rateLimit(ip)
  assert.equal(blocked.allowed, false)
  assert.equal(blocked.remaining, 0)
})

test('rateLimit tracks IPs independently', () => {
  const a = '9.9.9.9'
  const b = '10.10.10.10'
  for (let i = 0; i < 30; i++) rateLimit(a)
  const bResult = rateLimit(b)
  assert.equal(bResult.allowed, true)
  assert.equal(rateLimit(a).allowed, false)
})
