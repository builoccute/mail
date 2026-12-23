import { webcrypto } from 'node:crypto';
if (!globalThis.crypto) globalThis.crypto = webcrypto;
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { BRAND, DEFAULT_DEPARTMENTS, DEFAULT_POSITIONS, getBrandConfig } from '../src/config.js';
import { computeTotpCode, generateRecoveryCodes, generateTotpSecret, hashPassword, verifyPassword, verifyTotpCode } from '../src/lib/security.js';
import { SYSTEM_EMAIL_TEMPLATES } from '../src/lib/templates.js';
import { buildVerifiedRedirectUrl, redirectToVerifiedHub } from '../src/lib/verified-bridge.js';
import { buildResendPayload } from '../src/lib/transport.js';
import { csvCell } from '../src/lib/http.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('Cấu hình wrangler.jsonc & wrangler.toml khớp đúng D1 mail và R2 mailnhn', () => {
  const jsonc = JSON.parse(fs.readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8'));
  const toml = fs.readFileSync(path.join(ROOT, 'wrangler.toml'), 'utf8');

  assert.equal(jsonc.d1_databases[0].binding, 'DB');
  assert.equal(jsonc.d1_databases[0].database_name, 'mail');
  assert.equal(jsonc.d1_databases[0].database_id, 'df49ff7c-8148-4152-8c9c-ff525ad334fd');

  assert.equal(jsonc.r2_buckets[0].binding, 'MAIL_STORAGE');
  assert.equal(jsonc.r2_buckets[0].bucket_name, 'mailnhn');

  assert.equal(jsonc.vars.SYSTEM_FROM_EMAIL, 'mail@nhahanngu.io.vn');
  assert.equal(jsonc.vars.VERIFIED_HUB_URL, 'https://mail.skyfirst.io.vn/verified');

  assert.match(toml, /database_id\s*=\s*"df49ff7c-8148-4152-8c9c-ff525ad334fd"/);
  assert.match(toml, /bucket_name\s*=\s*"mailnhn"/);
});

test('Nhận diện thương hiệu Nhà Hán Ngữ và quy tắc không dùng từ bảo trợ', () => {
  const cfg = getBrandConfig();
  assert.equal(cfg.name, 'Nhà Hán Ngữ');
  assert.equal(cfg.affiliation, 'Đơn vị thuộc Hệ sinh thái Sky First');
  assert.equal(cfg.systemFromEmail, 'mail@nhahanngu.io.vn');
  assert.equal(DEFAULT_DEPARTMENTS.length, 4);
  assert.equal(DEFAULT_POSITIONS.length, 4);

  const publicFiles = ['public/index.html', 'public/app.js', 'public/styles.css', 'src/lib/templates.js'];
  for (const rel of publicFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8').toLowerCase();
    assert.equal(content.includes('bảo trợ'), false, `Không được chứa từ "bảo trợ" trong ${rel}`);
  }
});

test('Chuyển hướng HTTP 302 từ /verified về bản chính Sky First', () => {
  const req = new Request('https://mail.nhahanngu.io.vn/verified?q=admin@nhahanngu.io.vn');
  const res = redirectToVerifiedHub(req, {});
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('Location'), 'https://mail.skyfirst.io.vn/verified?q=admin%40nhahanngu.io.vn');

  const subReq = new Request('https://mail.nhahanngu.io.vn/verified/NHN-2026');
  assert.equal(buildVerifiedRedirectUrl(subReq, {}), 'https://mail.skyfirst.io.vn/verified/NHN-2026');
});

test('5 mẫu thư HTML chuẩn Nhà Hán Ngữ', () => {
  assert.equal(SYSTEM_EMAIL_TEMPLATES.length, 5);
  for (const tpl of SYSTEM_EMAIL_TEMPLATES) {
    assert.ok(tpl.body_html.includes('NHÀ HÁN NGỮ'));
    assert.ok(tpl.body_html.includes('Đơn vị thuộc Hệ sinh thái Sky First'));
    assert.ok(tpl.body_html.includes('mail@nhahanngu.io.vn'));
  }
});

test('PBKDF2 mật khẩu, TOTP MFA (RFC 6238) và chống CSV injection', async () => {
  const { salt, hash, iterations } = await hashPassword('MatKhauManh@2026');
  assert.equal(await verifyPassword('MatKhauManh@2026', salt, hash, iterations), true);
  assert.equal(await verifyPassword('SaiMatKhau', salt, hash, iterations), false);

  const secret = generateTotpSecret();
  const now = Date.now();
  const step = Math.floor(now / 30000);
  const code = await computeTotpCode(secret, step);
  assert.match(code, /^\d{6}$/);
  assert.equal(await verifyTotpCode(secret, code, 1, now), true);
  assert.equal(generateRecoveryCodes(8).length, 8);

  assert.equal(csvCell('=SUM(A1:A2)'), `"'=SUM(A1:A2)"`);
});

test('Payload Resend và tổng số tệp gói mã nguồn nhỏ hơn 70', () => {
  const payload = buildResendPayload({
    from: `${BRAND.name} <${BRAND.systemFromEmail}>`,
    to: ['test@example.com'],
    subject: 'Kiểm thử',
    html: '<p>Xin chào</p>',
  });
  assert.equal(payload.from, 'Nhà Hán Ngữ <mail@nhahanngu.io.vn>');

  let count = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else count++;
    }
  }
  walk(ROOT);
  assert.ok(count < 70, `Tổng số tệp (${count}) phải nhỏ hơn 70`);
});
