// Catalogue self-check: node tests/check.mjs
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { PRODUCTS, CATEGORIES, RING_SUBS, img } from '../js/products.js';

const codes = new Set();
for (const p of PRODUCTS) {
  assert.match(p.code, /^(AR|ES|GR)\d{6}$/, p.code);
  assert.ok(!codes.has(p.code), `duplicate ${p.code}`); codes.add(p.code);
  assert.ok(p.name && p.desc && p.gold, `${p.code} missing text`);
  assert.ok(CATEGORIES.some((c) => c.cat === p.cat), `${p.code} bad category`);
  if (p.cat === 'yuzuk') assert.ok(RING_SUBS.includes(p.sub), `${p.code} ring without sub-category`);
  assert.ok(!/#VALUE|\bCOLOR\b/i.test(JSON.stringify(p)), `${p.code} has raw sheet text`);
  for (let n = 1; n <= p.imgs; n++) assert.ok(existsSync(new URL(`../${img(p, n)}`, import.meta.url)), `${p.code} missing ${img(p, n)}`);
}
for (const c of CATEGORIES) assert.ok(codes.has(c.cover), `${c.id} cover ${c.cover} missing`);
console.log(`ok: ${PRODUCTS.length} products, ${PRODUCTS.reduce((s, p) => s + p.imgs, 0)} images`);
