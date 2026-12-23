// Xác thực phiên, đồng bộ tài khoản quản trị TK_ADMIN/MK_ADMIN và phân quyền theo Ban / Chức vụ

import { parseCookies } from './http.js';
import { hashPassword, randomToken, sha256Hex, timingSafeEqualStr, verifyPassword } from './security.js';
import { getBrandConfig } from '../config.js';

export const SESSION_COOKIE = 'nhn_session';
const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000;

export function getEnvAdminCredentials(env = {}) {
  const email = String(env.TK_ADMIN || '').trim().toLowerCase();
  const password = String(env.MK_ADMIN || '');
  return { email, password, configured: Boolean(email && password) };
}

// Đồng bộ tài khoản Super Admin từ biến môi trường TK_ADMIN / MK_ADMIN (không ghi cứng trong mã nguồn)
export async function syncEnvAdminIfMatched(env, inputEmail, inputPassword) {
  const creds = getEnvAdminCredentials(env);
  if (!creds.configured) return null;
  const email = String(inputEmail || '').trim().toLowerCase();
  if (email !== creds.email) return null;
  if (!timingSafeEqualStr(String(inputPassword || ''), creds.password)) return null;

  let user = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(creds.email).first();
  const { salt, hash, iterations } = await hashPassword(creds.password);

  if (!user) {
    const res = await env.DB.prepare(
      `INSERT INTO users (email, display_name, password_salt, password_hash, password_iterations, role, department_code, position_code, status, is_env_admin, verified_status)
       VALUES (?, ?, ?, ?, ?, 'super_admin', 'ban_dieu_hanh', 'truong_ban', 'active', 1, 'verified')`
    ).bind(creds.email, 'Ban Điều hành — Quản trị', salt, hash, iterations).run();
    const userId = res.meta.last_row_id;
    await env.DB.prepare(
      `INSERT OR IGNORE INTO mailboxes (user_id, address, display_name, is_primary, is_active)
       VALUES (?, ?, ?, 1, 1)`
    ).bind(userId, creds.email, 'Ban Điều hành — Quản trị').run();
    await env.DB.prepare('INSERT OR IGNORE INTO user_preferences (user_id) VALUES (?)').bind(userId).run();
    user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(userId).first();
  } else {
    const pwdMatches = await verifyPassword(creds.password, user.password_salt, user.password_hash, user.password_iterations);
    if (!pwdMatches || user.role !== 'super_admin' || user.status !== 'active' || !user.is_env_admin) {
      await env.DB.prepare(
        `UPDATE users SET password_salt = ?, password_hash = ?, password_iterations = ?, role = 'super_admin',
         status = 'active', is_env_admin = 1, department_code = 'ban_dieu_hanh', updated_at = CURRENT_TIMESTAMP WHERE id = ?`
      ).bind(salt, hash, iterations, user.id).run();
      user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first();
    }
    const mb = await env.DB.prepare('SELECT id FROM mailboxes WHERE user_id = ? LIMIT 1').bind(user.id).first();
    if (!mb) {
      await env.DB.prepare(
        `INSERT OR IGNORE INTO mailboxes (user_id, address, display_name, is_primary, is_active)
         VALUES (?, ?, ?, 1, 1)`
      ).bind(user.id, creds.email, user.display_name || 'Ban Điều hành — Quản trị').run();
    }
  }
  return user;
}

export async function createSessionCookie(request, env, userId) {
  const token = randomToken(32);
  const pepper = String(env.SESSION_PEPPER || env.ATTACHMENT_SIGNING_SECRET || env.VERIFIED_SYNC_SECRET || '');
  const tokenHash = await sha256Hex(`${pepper}:${token}`);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
  const ip = request.headers.get('CF-Connecting-IP') || '';
  const ua = (request.headers.get('User-Agent') || '').slice(0, 240);

  await env.DB.prepare(
    'INSERT INTO sessions (user_id, token_hash, ip, user_agent, expires_at) VALUES (?, ?, ?, ?, ?)'
  ).bind(userId, tokenHash, ip, ua, expiresAt).run();

  const isSecure = new URL(request.url).protocol === 'https:';
  const cookie = `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}${isSecure ? '; Secure' : ''}`;
  return { cookie, expiresAt };
}

export function clearSessionCookie(request) {
  const isSecure = new URL(request.url).protocol === 'https:';
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isSecure ? '; Secure' : ''}`;
}

export async function getCurrentUser(request, env) {
  const cookies = parseCookies(request.headers.get('Cookie'));
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;
  const pepper = String(env.SESSION_PEPPER || env.ATTACHMENT_SIGNING_SECRET || env.VERIFIED_SYNC_SECRET || '');
  const tokenHash = await sha256Hex(`${pepper}:${token}`);
  const row = await env.DB.prepare(
    `SELECT u.id, u.email, u.display_name, u.role, u.department_code, u.position_code, u.status,
            u.quota_bytes, u.mfa_enabled, u.verified_status, u.public_dossier_code, u.is_env_admin,
            u.contact_phone, u.contact_recovery_email, u.contact_zalo, u.contact_address, u.contact_note,
            u.include_contact_footer, u.onboarding_completed,
            d.name AS department_name, p.name AS position_name, p.permissions_json, p.level_rank,
            s.expires_at, s.id AS session_id
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     LEFT JOIN departments d ON d.code = u.department_code
     LEFT JOIN department_positions p ON p.code = u.position_code
     WHERE s.token_hash = ?`
  ).bind(tokenHash).first();
  if (!row) return null;
  if (Date.parse(row.expires_at) < Date.now() || row.status !== 'active') {
    await env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(row.session_id).run();
    return null;
  }
  let permissions = [];
  try {
    permissions = JSON.parse(row.permissions_json || '[]');
  } catch {
    permissions = [];
  }
  const isExecHead = row.department_code === 'ban_dieu_hanh' && row.position_code === 'truong_ban' && row.status === 'active';
  if (row.role === 'super_admin' || Boolean(row.is_env_admin)) {
    permissions = ['*'];
  } else if (isExecHead) {
    permissions = [...new Set([...permissions, 'admin.portal', 'admin.department.view', 'admin.department.users', 'admin.audit.view', 'admin.maintenance', 'templates.manage'])];
  } else {
    // Tuyệt đối không cấp bất kỳ quyền quản trị nào cho các chức vụ/ban khác
    permissions = permissions.filter((p) => !String(p).startsWith('admin.') && p !== '*');
  }
  return {
    id: row.id,
    email: row.email,
    display_name: row.display_name,
    role: row.role,
    department_code: row.department_code,
    department_name: row.department_name || row.department_code,
    position_code: row.position_code,
    position_name: row.position_name || row.position_code,
    level_rank: Number(row.level_rank || 1),
    status: row.status,
    quota_bytes: Number(row.quota_bytes || getBrandConfig(env).defaultQuotaBytes),
    mfa_enabled: Boolean(row.mfa_enabled),
    verified_status: row.verified_status || 'unverified',
    public_dossier_code: row.public_dossier_code || null,
    is_env_admin: Boolean(row.is_env_admin),
    contact_phone: row.contact_phone || '',
    contact_recovery_email: row.contact_recovery_email || '',
    contact_zalo: row.contact_zalo || '',
    contact_address: row.contact_address || '',
    contact_note: row.contact_note || '',
    include_contact_footer: row.include_contact_footer === null || row.include_contact_footer === undefined ? true : Boolean(row.include_contact_footer),
    onboarding_completed: Boolean(row.onboarding_completed || row.is_env_admin),
    permissions,
    session_id: row.session_id,
  };
}

export async function destroySession(request, env) {
  const cookies = parseCookies(request.headers.get('Cookie'));
  const token = cookies[SESSION_COOKIE];
  if (!token) return;
  const pepper = String(env.SESSION_PEPPER || env.ATTACHMENT_SIGNING_SECRET || env.VERIFIED_SYNC_SECRET || '');
  const tokenHash = await sha256Hex(`${pepper}:${token}`);
  await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(tokenHash).run();
}

export function isSuperAdmin(user) {
  return Boolean(user && (user.role === 'super_admin' || user.is_env_admin));
}

export function isExecutiveHead(user) {
  return Boolean(
    user &&
    user.status === 'active' &&
    user.department_code === 'ban_dieu_hanh' &&
    user.position_code === 'truong_ban'
  );
}

export function hasPermission(user, perm) {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  if (String(perm).startsWith('admin.')) {
    return isExecutiveHead(user);
  }
  return Boolean(user.permissions?.includes(perm));
}

export function canAccessAdminPortal(user) {
  return Boolean(user && (isSuperAdmin(user) || isExecutiveHead(user)));
}
