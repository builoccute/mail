// Tiện ích bảo mật: PBKDF2, SHA-256, HMAC-SHA256, TOTP MFA (RFC 6238), ký URL đính kèm

const encoder = new TextEncoder();

export function toHex(buffer) {
  return [...new Uint8Array(buffer)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export function fromHex(hex) {
  const clean = String(hex || '').replace(/[^0-9a-f]/gi, '');
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export function timingSafeEqualStr(a, b) {
  const sa = String(a || '');
  const sb = String(b || '');
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  return diff === 0;
}

export function randomToken(bytes = 32) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return toHex(arr);
}

export async function sha256Hex(input) {
  const data = typeof input === 'string' ? encoder.encode(input) : input;
  const hash = await crypto.subtle.digest('SHA-256', data);
  return toHex(hash);
}

export async function hmacSha256Hex(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(String(secret || '')),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(String(message || '')));
  return toHex(sig);
}

export async function hashPassword(password, salt = randomToken(16), iterations = 100000) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(String(password)),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derived = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromHex(salt), iterations, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return { salt, hash: toHex(derived), iterations };
}

export async function verifyPassword(password, salt, expectedHash, iterations = 100000) {
  if (!password || !salt || !expectedHash) return false;
  const { hash } = await hashPassword(password, salt, Number(iterations) || 100000);
  return timingSafeEqualStr(hash, expectedHash);
}

// Base32 encode/decode cho TOTP MFA (RFC 4648)
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function base32Encode(bytes) {
  let bits = 0;
  let value = 0;
  let output = '';
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return output;
}

export function base32Decode(str) {
  const clean = String(str || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

export function generateTotpSecret(byteLen = 20) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return base32Encode(bytes);
}

export async function computeTotpCode(secretBase32, counter) {
  const keyBytes = base32Decode(secretBase32);
  const counterBuf = new ArrayBuffer(8);
  const view = new DataView(counterBuf);
  view.setUint32(0, Math.floor(counter / 0x100000000));
  view.setUint32(4, counter >>> 0);
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBuf));
  const offset = hmac[hmac.length - 1] & 0x0f;
  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(code % 1000000).padStart(6, '0');
}

export async function verifyTotpCode(secretBase32, token, windowSteps = 1, nowMs = Date.now()) {
  const clean = String(token || '').replace(/\s+/g, '');
  if (!/^\d{6}$/.test(clean) || !secretBase32) return false;
  const step = Math.floor(nowMs / 30000);
  for (let delta = -windowSteps; delta <= windowSteps; delta++) {
    const candidate = await computeTotpCode(secretBase32, step + delta);
    if (timingSafeEqualStr(candidate, clean)) return true;
  }
  return false;
}

export function generateRecoveryCodes(count = 8) {
  const codes = [];
  for (let i = 0; i < count; i++) {
    const raw = randomToken(5).toUpperCase();
    codes.push(`${raw.slice(0, 5)}-${raw.slice(5, 10)}`);
  }
  return codes;
}

export async function signAttachmentToken(secret, attachmentId, expiresUnix) {
  if (!secret) return '';
  const payload = `att:${attachmentId}:${expiresUnix}`;
  return hmacSha256Hex(secret, payload);
}

export async function verifyAttachmentToken(secret, attachmentId, expiresUnix, token) {
  if (!secret || !token || Number(expiresUnix) < Math.floor(Date.now() / 1000)) return false;
  const expected = await signAttachmentToken(secret, attachmentId, expiresUnix);
  return Boolean(expected) && timingSafeEqualStr(expected, token);
}

export async function checkLoginRateLimit(db, key, maxAttempts = 8, windowSec = 600) {
  const now = new Date();
  const nowIso = now.toISOString();
  const row = await db.prepare('SELECT attempts, window_start, blocked_until FROM login_limits WHERE key = ?').bind(key).first();
  if (!row) return { allowed: true, attempts: 0 };
  if (row.blocked_until && Date.parse(row.blocked_until) > now.getTime()) {
    return { allowed: false, blockedUntil: row.blocked_until };
  }
  const windowElapsed = (now.getTime() - Date.parse(row.window_start || nowIso)) / 1000;
  if (windowElapsed > windowSec) {
    await db.prepare('DELETE FROM login_limits WHERE key = ?').bind(key).run();
    return { allowed: true, attempts: 0 };
  }
  return { allowed: row.attempts < maxAttempts, attempts: row.attempts };
}

export async function recordLoginFailure(db, key, maxAttempts = 8, blockSec = 600) {
  const now = new Date();
  const nowIso = now.toISOString();
  const row = await db.prepare('SELECT attempts, window_start FROM login_limits WHERE key = ?').bind(key).first();
  if (!row) {
    await db.prepare('INSERT INTO login_limits (key, attempts, window_start) VALUES (?, 1, ?)').bind(key, nowIso).run();
    return;
  }
  const next = Number(row.attempts || 0) + 1;
  const blockedUntil = next >= maxAttempts ? new Date(now.getTime() + blockSec * 1000).toISOString() : null;
  await db.prepare('UPDATE login_limits SET attempts = ?, blocked_until = ? WHERE key = ?').bind(next, blockedUntil, key).run();
}

export async function clearLoginLimit(db, key) {
  await db.prepare('DELETE FROM login_limits WHERE key = ?').bind(key).run();
}

export function isDangerousAttachmentName(filename) {
  const name = String(filename || '').trim().toLowerCase();
  return /\.(exe|bat|cmd|com|scr|msi|msp|vbs|vbe|js|jse|wsf|wsh|ps1|psm1|hta|cpl|jar|dll|sys|reg|sh|lnk|pif)$/.test(name);
}

export function sanitizeFilename(filename, fallback = 'tep-dinh-kem') {
  const base = String(filename || fallback)
    .replace(/[\r\n\t\0]/g, '')
    .replace(/[\/\\:*?"<>|]/g, '_')
    .trim();
  return base.slice(0, 180) || fallback;
}
