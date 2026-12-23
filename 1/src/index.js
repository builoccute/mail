// ============================================================================
// THƯ ĐIỆN TỬ NHÀ HÁN NGỮ — CLOUDFLARE WORKER ENTRY
// Đơn vị thuộc Hệ sinh thái Sky First
// Hạ tầng: Cloudflare Workers + D1 (mail) + R2 (mailnhn) + Resend API
// ============================================================================

import { BRAND, FOLDERS, getBrandConfig } from './config.js';
import {
  applySecurityHeaders,
  badRequest,
  bodyJson,
  csvCell,
  escapeHtml,
  forbidden,
  json,
  notFound,
  tooManyRequests,
  unauthorized,
} from './lib/http.js';
import {
  checkLoginRateLimit,
  clearLoginLimit,
  generateRecoveryCodes,
  generateTotpSecret,
  hashPassword,
  hmacSha256Hex,
  isDangerousAttachmentName,
  randomToken,
  recordLoginFailure,
  sanitizeFilename,
  sha256Hex,
  signAttachmentToken,
  timingSafeEqualStr,
  verifyAttachmentToken,
  verifyPassword,
  verifyTotpCode,
} from './lib/security.js';
import {
  canAccessAdminPortal,
  clearSessionCookie,
  createSessionCookie,
  destroySession,
  getCurrentUser,
  getEnvAdminCredentials,
  hasPermission,
  isExecutiveHead,
  isSuperAdmin,
  syncEnvAdminIfMatched,
} from './lib/auth.js';
import { deleteObject, deleteObjects, getDecompressedBytes, getObject, putCompressedObject, putObject } from './lib/r2-storage.js';
import {
  buildBroadcastEmailHtml,
  buildContactCardFooterHtml,
  buildReactionEmailHtml,
  renderError403Html,
  renderError404Html,
  renderError500Html,
  renderMaintenance503Html,
} from './lib/system-pages.js';
import { buildZipArchive } from './lib/zip.js';
import {
  buildSimpleMime,
  decodeRfc2047,
  enforceTimesNewRomanHtml,
  extractEmailAddress,
  htmlToPlainText,
  isValidEmail,
  makePreview,
  normalizeEmail,
  parseRecipientList,
  parseStoredMime,
  plainTextToHtml,
  sanitizeEmailHtml,
} from './lib/mail.js';
import { inspectDomainDns, sendViaResend } from './lib/transport.js';
import { ensureSystemTemplates } from './lib/templates.js';
import { ensureDatabaseSchema } from './lib/schema-init.js';
import { redirectToVerifiedHub } from './lib/verified-bridge.js';

let templatesBootstrapped = false;

async function ensureBootstrapped(env) {
  if (!env?.DB) {
    throw new Error('MISSING_D1_BINDING');
  }
  await ensureDatabaseSchema(env.DB);
  if (templatesBootstrapped) return;
  try {
    await ensureSystemTemplates(env.DB);
    templatesBootstrapped = true;
  } catch (err) {
    console.warn('TEMPLATE_BOOTSTRAP_WARN', err?.message || err);
  }
}

function getClientIp(request) {
  return request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() || '0.0.0.0';
}

const DEFAULT_MAINTENANCE = {
  enabled: false,
  title: 'Hệ thống Thư điện tử Nhà Hán Ngữ đang bảo trì nâng cấp',
  message: 'Ban Điều hành đang tiến hành bảo trì định kỳ để nâng cao độ ổn định và bảo mật. Dữ liệu thư điện tử của bạn hoàn toàn an toàn.',
  expectedEnd: '',
  updatedAt: null,
  updatedBy: null,
};
let nhnMaintCache = { db: null, expiresAt: 0, value: null };

async function getMaintenanceConfig(env, forceRefresh = false) {
  if (!env?.DB) return { ...DEFAULT_MAINTENANCE };
  const now = Date.now();
  if (!forceRefresh && nhnMaintCache.db === env.DB && nhnMaintCache.value && now < nhnMaintCache.expiresAt) {
    return nhnMaintCache.value;
  }
  try {
    const row = await env.DB.prepare("SELECT value_json FROM settings WHERE key = 'maintenance_mode' LIMIT 1").first();
    const parsed = row?.value_json ? JSON.parse(row.value_json) : {};
    const cfg = { ...DEFAULT_MAINTENANCE, ...parsed, enabled: Boolean(parsed?.enabled) };
    nhnMaintCache = { db: env.DB, expiresAt: now + 8000, value: cfg };
    return cfg;
  } catch {
    return { ...DEFAULT_MAINTENANCE };
  }
}

async function saveMaintenanceConfig(env, patch = {}, actorEmail = null) {
  const prev = await getMaintenanceConfig(env, true);
  const next = {
    enabled: Boolean(patch.enabled),
    title: String(patch.title ?? prev.title).trim().slice(0, 180) || DEFAULT_MAINTENANCE.title,
    message: String(patch.message ?? prev.message).trim().slice(0, 1200) || DEFAULT_MAINTENANCE.message,
    expectedEnd: String(patch.expectedEnd ?? '').trim().slice(0, 120),
    updatedAt: new Date().toISOString(),
    updatedBy: actorEmail || prev.updatedBy || null,
  };
  await env.DB.prepare(
    `INSERT INTO settings (key, value_json, updated_at) VALUES ('maintenance_mode', ?, CURRENT_TIMESTAMP)
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = CURRENT_TIMESTAMP`
  ).bind(JSON.stringify(next)).run();
  nhnMaintCache = { db: env.DB, expiresAt: Date.now() + 8000, value: next };
  return next;
}

function isStaticAssetPath(pathname) {
  if (!pathname || pathname.startsWith('/api/')) return false;
  return /\.(?:js|mjs|css|png|jpe?g|gif|svg|ico|webp|avif|woff2?|ttf|eot|json|txt|xml|webmanifest|map)$/i.test(pathname);
}

function wantsHtmlResponse(request, pathname) {
  if (!pathname || pathname.startsWith('/api/') || isStaticAssetPath(pathname)) return false;
  const accept = String(request?.headers?.get('accept') || '').toLowerCase();
  if (accept.includes('application/json') && !accept.includes('text/html')) return false;
  return accept.includes('text/html') || accept.includes('*/*') || request?.method === 'GET';
}

async function audit(env, user, action, targetType = null, targetId = null, metadata = null, ip = '') {
  try {
    await env.DB.prepare(
      `INSERT INTO audit_logs (user_id, actor_email, action, target_type, target_id, metadata_json, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        user?.id || null,
        user?.email || null,
        action,
        targetType,
        targetId != null ? String(targetId) : null,
        metadata ? JSON.stringify(metadata) : null,
        ip || ''
      )
      .run();
  } catch (err) {
    console.warn('AUDIT_WRITE_WARN', err?.message || err);
  }
}

async function notify(env, userId, title, body = '', type = 'system') {
  try {
    await env.DB.prepare(
      'INSERT INTO notifications (user_id, type, title, body) VALUES (?, ?, ?, ?)'
    ).bind(userId, type, title, body).run();
  } catch (err) {
    console.warn('NOTIFY_WRITE_WARN', err?.message || err);
  }
}

async function getUserMailboxes(env, userId) {
  const { results } = await env.DB.prepare(
    'SELECT id, user_id, address, display_name, is_primary, is_active, created_at FROM mailboxes WHERE user_id = ? AND is_active = 1 ORDER BY is_primary DESC, id ASC'
  ).bind(userId).all();
  return results || [];
}

async function getStorageUsageBytes(env, userId) {
  const row = await env.DB.prepare(
    `SELECT COALESCE(SUM(m.raw_size), 0) AS mail_bytes,
            COALESCE((SELECT SUM(a.size) FROM attachments a JOIN messages m2 ON m2.id = a.message_id JOIN mailboxes mb2 ON mb2.id = m2.mailbox_id WHERE mb2.user_id = ?), 0) AS att_bytes
     FROM messages m JOIN mailboxes mb ON mb.id = m.mailbox_id WHERE mb.user_id = ?`
  ).bind(userId, userId).first();
  return Number(row?.mail_bytes || 0) + Number(row?.att_bytes || 0);
}

function getSigningSecret(env) {
  return String(env.ATTACHMENT_SIGNING_SECRET || env.SESSION_PEPPER || env.VERIFIED_SYNC_SECRET || '').trim();
}

async function buildMfaChallengeToken(env, userId, ip) {
  const exp = Math.floor(Date.now() / 1000) + 300;
  const secret = String(env.SESSION_PEPPER || env.ATTACHMENT_SIGNING_SECRET || env.VERIFIED_SYNC_SECRET || '').trim();
  if (!secret) throw new Error('Thiếu cấu hình khóa bảo mật phiên.');
  const sig = await hmacSha256Hex(secret, `mfa:${userId}:${exp}:${ip}`);
  return `${userId}.${exp}.${sig}`;
}

async function verifyMfaChallengeToken(env, token, ip) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  const [uidStr, expStr, sig] = parts;
  const uid = Number(uidStr);
  const exp = Number(expStr);
  if (!uid || !exp || exp < Math.floor(Date.now() / 1000)) return null;
  const secret = String(env.SESSION_PEPPER || env.ATTACHMENT_SIGNING_SECRET || env.VERIFIED_SYNC_SECRET || '').trim();
  if (!secret) return null;
  const expected = await hmacSha256Hex(secret, `mfa:${uid}:${exp}:${ip}`);
  if (!timingSafeEqualStr(expected, sig)) return null;
  return uid;
}

function base64ToUint8Array(b64) {
  const clean = String(b64 || '').replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function uint8ArrayToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

// ============================================================================
// XỬ LÝ THƯ ĐẾN (CLOUDFLARE EMAIL ROUTING)
// ============================================================================
async function handleInboundEmail(message, env, ctx) {
  await ensureBootstrapped(env);
  const brand = getBrandConfig(env);
  const recipient = normalizeEmail(message.to);
  const sender = normalizeEmail(message.from);

  let mailbox = await env.DB.prepare(
    `SELECT mb.*, u.id AS uid, u.email AS user_email, u.status AS user_status, u.quota_bytes
     FROM mailboxes mb JOIN users u ON u.id = mb.user_id
     WHERE mb.address = ? AND mb.is_active = 1 AND u.status = 'active'`
  ).bind(recipient).first();

  if (!mailbox) {
    mailbox = await env.DB.prepare(
      `SELECT mb.*, u.id AS uid, u.email AS user_email, u.status AS user_status, u.quota_bytes
       FROM aliases al JOIN mailboxes mb ON mb.id = al.mailbox_id JOIN users u ON u.id = mb.user_id
       WHERE al.address = ? AND al.is_active = 1 AND mb.is_active = 1 AND u.status = 'active'`
    ).bind(recipient).first();
  }

  if (!mailbox) {
    await env.DB.prepare(
      'INSERT INTO inbound_receipts (message_id_header, sender, recipient, status) VALUES (?, ?, ?, ?)'
    ).bind(message.headers?.get('message-id') || null, sender, recipient, 'rejected_unknown_mailbox').run();
    if (typeof message.setReject === 'function') message.setReject('Địa chỉ hộp thư không tồn tại.');
    return;
  }

  const rawBuf = new Uint8Array(await new Response(message.raw).arrayBuffer());
  const parsed = await parseStoredMime(rawBuf);
  const subject = parsed.subject || '(Không có tiêu đề)';
  const preview = makePreview(parsed.text || htmlToPlainText(parsed.html));
  const msgIdHeader = parsed.messageId || message.headers?.get('message-id') || `<in-${crypto.randomUUID()}@${brand.primaryDomain}>`;
  const threadKey = (parsed.inReplyTo || subject.replace(/^(re|fwd|fw):\s*/i, '').trim() || msgIdHeader).slice(0, 180);

  // Áp dụng quy tắc lọc thư tự động
  let targetFolder = 'inbox';
  let actionStar = 0;
  let actionRead = 0;
  const { results: rules } = await env.DB.prepare(
    'SELECT * FROM mail_rules WHERE user_id = ? AND is_active = 1 AND (mailbox_id IS NULL OR mailbox_id = ?)'
  ).bind(mailbox.uid, mailbox.id).all();
  for (const r of rules || []) {
    const sMatch = !r.sender_contains || sender.includes(String(r.sender_contains).toLowerCase());
    const subMatch = !r.subject_contains || subject.toLowerCase().includes(String(r.subject_contains).toLowerCase());
    if (sMatch && subMatch) {
      if (r.action_folder && FOLDERS.includes(r.action_folder)) targetFolder = r.action_folder;
      if (r.action_star) actionStar = 1;
      if (r.action_read) actionRead = 1;
      break;
    }
  }

  const storageKey = `mail/${mailbox.id}/in/${Date.now()}-${randomToken(8)}.eml`;
  await putObject(env, storageKey, rawBuf, { contentType: 'message/rfc822' });

  const nowIso = new Date().toISOString();
  const insertRes = await env.DB.prepare(
    `INSERT INTO messages (mailbox_id, direction, folder, message_id_header, thread_key, sender, recipients_json, cc_json, subject, preview, storage_key, raw_size, is_read, is_starred, status, received_at)
     VALUES (?, 'inbound', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'received', ?)`
  )
    .bind(
      mailbox.id,
      targetFolder,
      msgIdHeader,
      threadKey,
      sender,
      JSON.stringify([recipient]),
      JSON.stringify((parsed.cc || []).map(c => c.address).filter(Boolean)),
      subject,
      preview,
      storageKey,
      rawBuf.byteLength,
      actionRead,
      actionStar,
      nowIso
    )
    .run();

  const messageId = insertRes.meta.last_row_id;

  // Lưu đính kèm an toàn vào R2
  for (const att of parsed.attachments || []) {
    const filename = sanitizeFilename(att.filename || 'tep-dinh-kem');
    if (isDangerousAttachmentName(filename)) continue;
    const content = att.content instanceof Uint8Array ? att.content : new Uint8Array(att.content || []);
    if (content.byteLength > brand.maxAttachmentBytes) continue;
    const attKey = `att/${mailbox.id}/${messageId}/${randomToken(8)}-${filename}`;
    const digest = await sha256Hex(content);
    await putObject(env, attKey, content, {
      contentType: att.mimeType || 'application/octet-stream',
      contentDisposition: `attachment; filename="${filename}"`,
    });
    await env.DB.prepare(
      'INSERT INTO attachments (message_id, filename, content_type, size, storage_key, sha256) VALUES (?, ?, ?, ?, ?, ?)'
    ).bind(messageId, filename, att.mimeType || 'application/octet-stream', content.byteLength, attKey, digest).run();
  }

  await env.DB.prepare(
    'INSERT INTO inbound_receipts (message_id_header, sender, recipient, status) VALUES (?, ?, ?, ?)'
  ).bind(msgIdHeader, sender, recipient, 'delivered').run();

  // Xử lý thông báo và trả lời tự động (Auto-reply) ở nền
  const postTasks = async () => {
    await notify(env, mailbox.uid, `Thư mới từ ${sender}`, subject, 'mail');
    await maybeSendAutoReply(env, mailbox, sender, subject, messageId);
  };
  if (ctx?.waitUntil) ctx.waitUntil(postTasks());
  else await postTasks();
}

async function maybeSendAutoReply(env, mailbox, senderEmail, originalSubject, messageId) {
  const brand = getBrandConfig(env);
  if (!isValidEmail(senderEmail)) return;
  if (senderEmail === mailbox.address || senderEmail === brand.systemFromEmail) return;
  if (/no-?reply|mailer-daemon|postmaster/i.test(senderEmail)) return;

  const cfg = await env.DB.prepare(
    'SELECT * FROM auto_reply_configs WHERE user_id = ? AND is_enabled = 1'
  ).bind(mailbox.uid).first();
  if (!cfg || !cfg.body_html) return;

  const now = Date.now();
  if (cfg.start_at && Date.parse(cfg.start_at) > now) return;
  if (cfg.end_at && Date.parse(cfg.end_at) < now) return;

  const recent = await env.DB.prepare(
    "SELECT id FROM auto_reply_logs WHERE user_id = ? AND recipient = ? AND sent_at >= datetime('now', '-1 day') LIMIT 1"
  ).bind(mailbox.uid, senderEmail).first();
  if (recent) return;

  const replySubject = cfg.subject || `Tự động phản hồi: ${originalSubject}`;
  const cleanHtml = sanitizeEmailHtml(cfg.body_html);
  const res = await sendViaResend(env, {
    from: `${brand.name} <${brand.systemFromEmail}>`,
    to: [senderEmail],
    replyTo: mailbox.address,
    subject: replySubject,
    html: cleanHtml,
    text: htmlToPlainText(cleanHtml),
  });

  if (res.ok) {
    await env.DB.prepare(
      'INSERT INTO auto_reply_logs (user_id, recipient, message_id) VALUES (?, ?, ?)'
    ).bind(mailbox.uid, senderEmail, messageId).run();
  }
}

// ============================================================================
// XỬ LÝ HÀNG ĐỢI GỬI LẠI (CRON)
// ============================================================================
async function processSendQueue(env) {
  const brand = getBrandConfig(env);
  const nowIso = new Date().toISOString();
  // Đánh thức các thư tạm ẩn (Snooze) đã đến giờ nhắc lại
  try {
    const { results: dueSnoozes } = await env.DB.prepare(
      `SELECT m.id, m.subject, m.sender, mb.user_id
       FROM messages m JOIN mailboxes mb ON mb.id = m.mailbox_id
       WHERE m.snoozed_until IS NOT NULL AND m.snoozed_until <= ? LIMIT 20`
    ).bind(nowIso).all();
    for (const sm of dueSnoozes || []) {
      await env.DB.prepare(
        "UPDATE messages SET snoozed_until = NULL, folder = 'inbox', is_read = 0 WHERE id = ?"
      ).bind(sm.id).run();
      await notify(env, sm.user_id, `Nhắc lại thư: ${sm.subject || '(Không có tiêu đề)'}`, `Từ ${sm.sender}`, 'snooze');
    }
  } catch (se) {
    console.warn('SNOOZE_WAKE_WARN', se?.message || se);
  }

  const { results: items } = await env.DB.prepare(
    `SELECT * FROM send_queue
     WHERE status IN ('queued', 'retrying', 'scheduled')
       AND (next_attempt_at IS NULL OR next_attempt_at <= ?)
     ORDER BY id ASC LIMIT 10`
  ).bind(nowIso).all();

  for (const item of items || []) {
    const to = JSON.parse(item.to_json || '[]');
    const cc = JSON.parse(item.cc_json || '[]');
    const bcc = JSON.parse(item.bcc_json || '[]');
    let replyTo = brand.systemFromEmail;
    if (item.mailbox_id) {
      const mbRow = await env.DB.prepare('SELECT address FROM mailboxes WHERE id = ?').bind(item.mailbox_id).first().catch(() => null);
      if (mbRow?.address) replyTo = mbRow.address;
    }
    const queuedAtts = [];
    if (item.message_id) {
      const { results: attRows } = await env.DB.prepare(
        'SELECT filename, content_type, storage_key FROM attachments WHERE message_id = ?'
      ).bind(item.message_id).all().catch(() => ({ results: [] }));
      for (const a of attRows || []) {
        const resObj = await getDecompressedBytes(env, a.storage_key).catch(() => null);
        if (resObj?.bytes) {
          queuedAtts.push({
            filename: a.filename,
            contentType: a.content_type || 'application/octet-stream',
            base64: uint8ArrayToBase64(resObj.bytes),
          });
        }
      }
    }
    const result = await sendViaResend(env, {
      from: item.from_address || `${brand.name} <${brand.systemFromEmail}>`,
      to,
      cc,
      bcc,
      replyTo,
      subject: item.subject,
      html: item.html_body || '',
      text: item.text_body || '',
      attachments: queuedAtts,
    });

    const attempts = Number(item.attempts || 0) + 1;
    if (result.ok) {
      await env.DB.prepare(
        "UPDATE send_queue SET status = 'accepted', attempts = ?, provider_message_id = ?, last_error = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).bind(attempts, result.providerMessageId, item.id).run();
      if (item.message_id) {
        await env.DB.prepare(
          "UPDATE messages SET folder = 'sent', status = 'sent', sent_at = CURRENT_TIMESTAMP, scheduled_at = NULL, provider_message_id = ? WHERE id = ?"
        ).bind(result.providerMessageId, item.message_id).run();
      }
      if (item.status === 'scheduled') {
        await notify(env, item.user_id, `Đã gửi thư hẹn giờ: ${item.subject}`, `Tới: ${to.join(', ')}`, 'mail');
      }
      await env.DB.prepare(
        'INSERT INTO delivery_events (message_id, operation_id, event_type, recipient, detail) VALUES (?, ?, ?, ?, ?)'
      ).bind(item.message_id, item.operation_id, 'accepted', to.join(', '), result.providerMessageId).run();
    } else {
      const nextStatus = result.status === 'retryable' && attempts < Number(item.max_attempts || 5) ? 'retrying' : 'failed';
      const delayMs = Math.min(3600000, 60000 * Math.pow(2, attempts));
      const nextAttempt = nextStatus === 'retrying' ? new Date(Date.now() + delayMs).toISOString() : null;
      await env.DB.prepare(
        'UPDATE send_queue SET status = ?, attempts = ?, next_attempt_at = ?, last_error = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      ).bind(nextStatus, attempts, nextAttempt, result.error || 'Lỗi gửi thư', item.id).run();
      if (item.message_id && nextStatus === 'failed') {
        await env.DB.prepare("UPDATE messages SET status = 'failed' WHERE id = ?").bind(item.message_id).run();
      }
    }
  }
}

// ============================================================================
// ĐỊNH TUYẾN API CHÍNH
// ============================================================================
async function handleApi(request, env, ctx) {
  await ensureBootstrapped(env);
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  const ip = getClientIp(request);
  const brand = getBrandConfig(env);

  // ---- Public health & brand metadata ----
  if (path === '/api/health' && method === 'GET') {
    return json({
      ok: true,
      brand: brand.name,
      affiliation: brand.affiliation,
      domain: brand.primaryDomain,
      verified_hub: brand.verifiedHubUrl,
      db_bound: Boolean(env.DB),
      r2_bound: Boolean(env.MAIL_STORAGE),
      admin_configured: getEnvAdminCredentials(env).configured,
    });
  }


  // ---- API liên thông xác minh công khai cho cổng chính Sky First (2 tài khoản Cloudflare khác nhau) ----
  if (path === '/api/verified-feed' && method === 'GET') {
    const configuredKey = String(env.VERIFIED_SYNC_SECRET || '').trim();
    const providedKey = String(request.headers.get('X-Verified-Key') || request.headers.get('X-Verified-Sync-Secret') || '').trim();
    if (!configuredKey || !timingSafeEqualStr(configuredKey, providedKey)) {
      return unauthorized('Khóa liên thông xác minh không hợp lệ.');
    }
    const q = String(url.searchParams.get('q') || url.searchParams.get('query') || '').trim();
    if (!q || q.length > 254) return badRequest('Thiếu từ khóa tra cứu.');
    const lowerQ = q.toLowerCase();

    // Tra cứu theo email hoặc alias trong D1 Nhà Hán Ngữ
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lowerQ)) {
      let row = await env.DB.prepare(
        `SELECT u.id, u.email, u.display_name, u.status, u.verified_status, u.public_dossier_code, u.created_at,
                d.name AS department_name, p.name AS position_name
         FROM users u
         LEFT JOIN departments d ON d.code = u.department_code
         LEFT JOIN department_positions p ON p.code = u.position_code
         WHERE lower(u.email) = lower(?) LIMIT 1`
      ).bind(lowerQ).first();
      if (!row) {
        row = await env.DB.prepare(
          `SELECT u.id, al.address AS email, u.display_name, u.status, u.verified_status, u.public_dossier_code, u.created_at,
                  d.name AS department_name, p.name AS position_name
           FROM aliases al
           JOIN mailboxes mb ON mb.id = al.mailbox_id
           JOIN users u ON u.id = mb.user_id
           LEFT JOIN departments d ON d.code = u.department_code
           LEFT JOIN department_positions p ON p.code = u.position_code
           WHERE lower(al.address) = lower(?) AND al.is_active = 1 LIMIT 1`
        ).bind(lowerQ).first();
      }
      if (!row) return json({ ok: true, found: false, query: q });
      const dossierCode = row.public_dossier_code || `NHN-${String(row.id).padStart(4, '0')}`;
      return json({
        ok: true,
        found: true,
        record: {
          profile_type: 'account',
          dossier_code: dossierCode,
          email: row.email,
          display_name: row.display_name,
          department_name: row.department_name || 'Nhà Hán Ngữ',
          position_name: row.position_name || 'Thành viên',
          status: row.status,
          verified_status: row.status !== 'active' ? 'suspended' : (row.verified_status || 'unverified'),
          organization: `${brand.name} (${brand.affiliation})`,
          domain: `@${brand.primaryDomain}`,
          created_at: row.created_at,
        },
      });
    }

    // Tra cứu theo mã hồ sơ NHN-xxxx
    if (/^nhn-/i.test(q)) {
      let row = await env.DB.prepare(
        `SELECT u.id, u.email, u.display_name, u.status, u.verified_status, u.public_dossier_code, u.created_at,
                d.name AS department_name, p.name AS position_name
         FROM users u
         LEFT JOIN departments d ON d.code = u.department_code
         LEFT JOIN department_positions p ON p.code = u.position_code
         WHERE upper(u.public_dossier_code) = upper(?) LIMIT 1`
      ).bind(q).first();
      if (!row) {
        const m = q.match(/^nhn-0*(\d+)$/i);
        if (m) {
          row = await env.DB.prepare(
            `SELECT u.id, u.email, u.display_name, u.status, u.verified_status, u.public_dossier_code, u.created_at,
                    d.name AS department_name, p.name AS position_name
             FROM users u
             LEFT JOIN departments d ON d.code = u.department_code
             LEFT JOIN department_positions p ON p.code = u.position_code
             WHERE u.id = ? LIMIT 1`
          ).bind(Number(m[1])).first();
        }
      }
      if (!row) return json({ ok: true, found: false, query: q });
      const dossierCode = row.public_dossier_code || `NHN-${String(row.id).padStart(4, '0')}`;
      return json({
        ok: true,
        found: true,
        record: {
          profile_type: 'account',
          dossier_code: dossierCode,
          email: row.email,
          display_name: row.display_name,
          department_name: row.department_name || 'Nhà Hán Ngữ',
          position_name: row.position_name || 'Thành viên',
          status: row.status,
          verified_status: row.status !== 'active' ? 'suspended' : (row.verified_status || 'unverified'),
          organization: `${brand.name} (${brand.affiliation})`,
          domain: `@${brand.primaryDomain}`,
          created_at: row.created_at,
        },
      });
    }

    // Tra cứu theo tên miền nhahanngu.io.vn
    const cleanDom = lowerQ.replace(/^@/, '');
    const domRow = await env.DB.prepare('SELECT * FROM managed_domains WHERE lower(domain) = lower(?) AND is_active = 1 LIMIT 1').bind(cleanDom).first();
    if (domRow) {
      return json({
        ok: true,
        found: true,
        record: {
          profile_type: 'domain',
          dossier_code: `NHN-DOM-${domRow.id}`,
          email: brand.systemFromEmail,
          display_name: `${brand.name} (@${domRow.domain})`,
          department_name: 'Ban Điều hành Nhà Hán Ngữ',
          position_name: 'Tên miền chính thức',
          status: 'active',
          verified_status: 'verified',
          organization: `${brand.name} (${brand.affiliation})`,
          domain: `@${domRow.domain}`,
          created_at: domRow.created_at,
        },
      });
    }

    return json({ ok: true, found: false, query: q });
  }

  // ---- Đăng nhập (hỗ trợ TK_ADMIN/MK_ADMIN + tài khoản D1 + MFA TOTP) ----
  if (path === '/api/auth/login' && method === 'POST') {
    const body = await bodyJson(request).catch(() => null);
    if (!body) return badRequest('Dữ liệu đăng nhập không hợp lệ.');
    const email = normalizeEmail(body.email);
    const password = String(body.password || '');
    const envAdminEmail = getEnvAdminCredentials(env).email;
    if ((!isValidEmail(email) && email !== envAdminEmail) || !password) return badRequest('Vui lòng nhập đầy đủ email và mật khẩu.');

    const rateKey = `login:${ip}:${email}`;
    const limit = await checkLoginRateLimit(env.DB, rateKey);
    if (!limit.allowed) return tooManyRequests('Bạn đã nhập sai nhiều lần. Vui lòng thử lại sau 10 phút.');

    // 1. Kiểm tra đồng bộ biến môi trường TK_ADMIN / MK_ADMIN
    let user = await syncEnvAdminIfMatched(env, email, password);
    if (!user) {
      const candidate = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
      if (candidate && candidate.status === 'active') {
        const ok = await verifyPassword(password, candidate.password_salt, candidate.password_hash, candidate.password_iterations);
        if (ok) user = candidate;
      }
    }

    if (!user) {
      await recordLoginFailure(env.DB, rateKey);
      await env.DB.prepare(
        'INSERT INTO login_history (email, success, ip, user_agent, note) VALUES (?, 0, ?, ?, ?)'
      ).bind(email, ip, (request.headers.get('User-Agent') || '').slice(0, 200), 'invalid_credentials').run();
      return unauthorized('Email hoặc mật khẩu không đúng.');
    }

    await clearLoginLimit(env.DB, rateKey);

    if (user.mfa_enabled && user.mfa_secret) {
      const challenge = await buildMfaChallengeToken(env, user.id, ip);
      return json({ ok: true, mfaRequired: true, challengeToken: challenge });
    }

    const { cookie } = await createSessionCookie(request, env, user.id);
    await env.DB.prepare('UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?').bind(user.id).run();
    await env.DB.prepare(
      'INSERT INTO login_history (user_id, email, success, ip, user_agent) VALUES (?, ?, 1, ?, ?)'
    ).bind(user.id, user.email, ip, (request.headers.get('User-Agent') || '').slice(0, 200)).run();
    await audit(env, user, 'auth.login', 'user', user.id, { method: user.is_env_admin ? 'env_admin' : 'password' }, ip);

    return json({ ok: true, user: { id: user.id, email: user.email, display_name: user.display_name, role: user.role } }, 200, {
      'Set-Cookie': cookie,
    });
  }

  // ---- Xác minh bước 2 MFA (TOTP hoặc mã khôi phục) ----
  if (path === '/api/auth/mfa/verify' && method === 'POST') {
    const mfaRateKey = `mfa:${ip}`;
    const mfaLimit = await checkLoginRateLimit(env.DB, mfaRateKey, 8, 600);
    if (!mfaLimit.allowed) {
      return json({ ok: false, error: 'Bạn đã nhập sai mã xác thực quá nhiều lần. Vui lòng thử lại sau 10 phút.' }, 429);
    }
    const body = await bodyJson(request).catch(() => null);
    if (!body) return badRequest('Dữ liệu không hợp lệ.');
    const uid = await verifyMfaChallengeToken(env, body.challengeToken, ip);
    if (!uid) return unauthorized('Phiên xác minh 2 lớp đã hết hạn. Vui lòng đăng nhập lại.');

    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ? AND status = 'active'").bind(uid).first();
    if (!user || !user.mfa_secret) return unauthorized('Tài khoản không hợp lệ.');

    const code = String(body.code || '').trim();
    let passed = await verifyTotpCode(user.mfa_secret, code);
    let usedRecovery = false;

    if (!passed) {
      let codes = [];
      try { codes = JSON.parse(user.mfa_recovery_codes_json || '[]'); } catch { codes = []; }
      const idx = codes.findIndex(c => timingSafeEqualStr(c, code.toUpperCase()));
      if (idx >= 0) {
        codes.splice(idx, 1);
        await env.DB.prepare('UPDATE users SET mfa_recovery_codes_json = ? WHERE id = ?').bind(JSON.stringify(codes), user.id).run();
        passed = true;
        usedRecovery = true;
      }
    }

    if (!passed) {
      await recordLoginFailure(env.DB, mfaRateKey, 8, 600);
      return unauthorized('Mã xác thực 2 lớp không đúng.');
    }
    await clearLoginLimit(env.DB, mfaRateKey);

    const { cookie } = await createSessionCookie(request, env, user.id);
    await env.DB.prepare('UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?').bind(user.id).run();
    await audit(env, user, 'auth.login.mfa', 'user', user.id, { usedRecovery }, ip);
    return json({ ok: true, usedRecovery }, 200, { 'Set-Cookie': cookie });
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    const user = await getCurrentUser(request, env);
    await destroySession(request, env);
    if (user) await audit(env, user, 'auth.logout', 'user', user.id, null, ip);
    return json({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie(request) });
  }

  // ---- Tải đính kèm qua chữ ký URL ----
  const attMatch = path.match(/^\/api\/attachments\/(\d+)\/download$/);
  if (attMatch && method === 'GET') {
    const attId = Number(attMatch[1]);
    const exp = Number(url.searchParams.get('exp') || 0);
    const sig = url.searchParams.get('sig') || '';
    const secret = getSigningSecret(env);
    let authorized = await verifyAttachmentToken(secret, attId, exp, sig);
    if (!authorized) {
      const u = await getCurrentUser(request, env);
      if (u) {
        const owns = await env.DB.prepare(
          `SELECT a.id FROM attachments a JOIN messages m ON m.id = a.message_id JOIN mailboxes mb ON mb.id = m.mailbox_id
           WHERE a.id = ? AND mb.user_id = ?`
        ).bind(attId, u.id).first();
        authorized = Boolean(owns);
      }
    }
    if (!authorized) return unauthorized('Liên kết tải tệp không hợp lệ hoặc đã hết hạn.');

    const att = await env.DB.prepare('SELECT * FROM attachments WHERE id = ?').bind(attId).first();
    if (!att) return notFound('Không tìm thấy tệp đính kèm.');
    const resObj = await getDecompressedBytes(env, att.storage_key);
    if (!resObj) return notFound('Tệp không còn tồn tại trong kho lưu trữ.');
    const safeName = sanitizeFilename(att.filename);
    const wantInline = url.searchParams.get('inline') === '1';
    const ct = att.content_type || 'application/octet-stream';
    const safeInlineTypes = /^(image\/(jpeg|jpg|png|gif|webp)|application\/pdf|text\/plain)$/i;
    const disp = wantInline && safeInlineTypes.test(ct) ? 'inline' : 'attachment';
    return applySecurityHeaders(
      new Response(resObj.bytes, {
        status: 200,
        headers: {
          'Content-Type': ct,
          'Content-Disposition': `${disp}; filename="${safeName}"`,
          'Cache-Control': 'private, max-age=300',
        },
      })
    );
  }

  // ============================================================================
  // YÊU CẦU ĐĂNG NHẬP CHO TOÀN BỘ API BÊN DƯỚI
  // ============================================================================
  const user = await getCurrentUser(request, env);
  if (!user) return unauthorized();

  const mailboxes = await getUserMailboxes(env, user.id);
  const mailboxIds = mailboxes.map(m => m.id);
  const primaryMailbox = mailboxes[0] || null;

  // ---- Khởi động nhanh 1 vòng gọi (/api/init) ----
  if (path === '/api/init' && method === 'GET') {
    const pref = (await env.DB.prepare('SELECT * FROM user_preferences WHERE user_id = ?').bind(user.id).first()) || {
      theme: 'light',
      density: 'comfortable',
      reading_pane: 'right',
    };
    const nowIsoInit = new Date().toISOString();
    const counts = { inbox: 0, sent: 0, drafts: 0, starred: 0, archive: 0, spam: 0, trash: 0, scheduled: 0, snoozed: 0, unread_inbox: 0 };
    if (mailboxIds.length) {
      const ph = mailboxIds.map(() => '?').join(',');
      const { results: folderRows } = await env.DB.prepare(
        `SELECT folder, COUNT(*) AS total, SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) AS unread
         FROM messages WHERE mailbox_id IN (${ph}) AND (snoozed_until IS NULL OR snoozed_until <= ?) GROUP BY folder`
      ).bind(...mailboxIds, nowIsoInit).all();
      for (const r of folderRows || []) {
        if (r.folder in counts) counts[r.folder] = Number(r.total || 0);
        if (r.folder === 'inbox') counts.unread_inbox = Number(r.unread || 0);
      }
      const starRow = await env.DB.prepare(
        `SELECT COUNT(*) AS c FROM messages WHERE mailbox_id IN (${ph}) AND is_starred = 1 AND folder != 'trash'`
      ).bind(...mailboxIds).first();
      counts.starred = Number(starRow?.c || 0);
      const snoozeRow = await env.DB.prepare(
        `SELECT COUNT(*) AS c FROM messages WHERE mailbox_id IN (${ph}) AND snoozed_until IS NOT NULL AND snoozed_until > ?`
      ).bind(...mailboxIds, nowIsoInit).first();
      counts.snoozed = Number(snoozeRow?.c || 0);
    }
    const draftCount = await env.DB.prepare('SELECT COUNT(*) AS c FROM compose_drafts WHERE user_id = ?').bind(user.id).first();
    counts.drafts = Number(draftCount?.c || 0);

    const { results: labels } = await env.DB.prepare(
      'SELECT id, name, color FROM labels WHERE user_id = ? ORDER BY name ASC'
    ).bind(user.id).all();
    const usedBytes = await getStorageUsageBytes(env, user.id);
    const notifRow = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM notifications WHERE user_id = ? AND is_read = 0'
    ).bind(user.id).first();
    let latestInboxId = 0;
    if (mailboxIds.length) {
      const ph = mailboxIds.map(() => '?').join(',');
      const latRow = await env.DB.prepare(
        `SELECT MAX(id) AS id FROM messages WHERE mailbox_id IN (${ph}) AND folder = 'inbox'`
      ).bind(...mailboxIds).first();
      latestInboxId = Number(latRow?.id || 0);
    }

    return json({
      ok: true,
      brand: {
        name: brand.name,
        fullTitle: brand.fullTitle,
        tagline: brand.tagline,
        affiliation: brand.affiliation,
        primaryDomain: brand.primaryDomain,
        systemFromEmail: brand.systemFromEmail,
        verifiedHubUrl: brand.verifiedHubUrl,
        maxAttachmentBytes: brand.maxAttachmentBytes,
      },
      user: {
        ...user,
        can_admin: canAccessAdminPortal(user),
      },
      mailboxes,
      preferences: pref,
      counts,
      unread_notifications: Number(notifRow?.c || 0),
      latest_inbox_id: latestInboxId,
      labels: labels || [],
      storage: { used_bytes: usedBytes, quota_bytes: user.quota_bytes },
    }, 200, { 'Cache-Control': 'no-store' });
  }

  // ---- Cấu hình & đăng ký Web Push (PWA) ----
  if (path === '/api/push/config' && method === 'GET') {
    const pub = String(env.VAPID_PUBLIC_KEY || '').trim();
    return json({ ok: true, enabled: Boolean(pub), publicKey: pub });
  }
  if (path === '/api/push/subscribe' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const endpoint = String(body.endpoint || '').trim();
    if (!endpoint) return badRequest('Thiếu endpoint thông báo.');
    await env.DB.prepare(
      `INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth, user_agent)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, user_agent = excluded.user_agent`
    ).bind(
      user.id,
      endpoint,
      String(body.keys?.p256dh || ''),
      String(body.keys?.auth || ''),
      String(request.headers.get('user-agent') || '').slice(0, 200)
    ).run();
    return json({ ok: true });
  }
  if (path === '/api/push/unsubscribe' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const endpoint = String(body.endpoint || '').trim();
    if (endpoint) {
      await env.DB.prepare('DELETE FROM push_subscriptions WHERE endpoint = ? AND user_id = ?').bind(endpoint, user.id).run();
    }
    return json({ ok: true });
  }

  // ---- Gợi ý người nhận (Danh bạ + Thành viên nội bộ + Nhóm Ban) ----
  if (path === '/api/recipients/suggest' && method === 'GET') {
    const { results: myContacts } = await env.DB.prepare(
      'SELECT email, display_name, department_name FROM contacts WHERE owner_user_id = ? ORDER BY display_name ASC'
    ).bind(user.id).all();
    const { results: orgUsers } = await env.DB.prepare(
      `SELECT u.email, u.display_name, u.department_code,
              COALESCE(d.name, u.department_code) AS department_name,
              COALESCE(p.name, u.position_code) AS position_name
       FROM users u
       LEFT JOIN departments d ON d.code = u.department_code
       LEFT JOIN department_positions p ON p.code = u.position_code
       WHERE u.status = 'active'
       ORDER BY d.sort_order ASC, u.display_name ASC`
    ).all();
    const map = new Map();
    for (const u of orgUsers || []) {
      map.set(u.email.toLowerCase(), {
        email: u.email,
        display_name: u.display_name,
        department_name: u.department_name || '',
        position_name: u.position_name || '',
        internal: true,
      });
    }
    for (const c of myContacts || []) {
      const k = c.email.toLowerCase();
      if (!map.has(k)) {
        map.set(k, {
          email: c.email,
          display_name: c.display_name || c.email,
          department_name: c.department_name || '',
          position_name: 'Danh bạ',
          internal: false,
        });
      }
    }
    const deptGroups = new Map();
    for (const u of orgUsers || []) {
      const code = u.department_code || 'khac';
      if (!deptGroups.has(code)) {
        deptGroups.set(code, { code, name: u.department_name || code, emails: [] });
      }
      deptGroups.get(code).emails.push(u.email);
    }
    return json({
      ok: true,
      people: Array.from(map.values()),
      departments: Array.from(deptGroups.values()).filter(d => d.emails.length > 0),
    });
  }

  // ---- Thao tác hàng loạt trên nhiều thư ----
  if (path === '/api/messages/bulk' && method === 'POST') {
    if (!mailboxIds.length) return json({ ok: true, affected: 0 });
    const body = await bodyJson(request).catch(() => ({}));
    const ids = Array.isArray(body.ids) ? body.ids.map(Number).filter(n => n > 0).slice(0, 100) : [];
    const action = String(body.action || '').trim();
    if (!ids.length) return badRequest('Vui lòng chọn ít nhất một thư.');
    const mbPh = mailboxIds.map(() => '?').join(',');
    const idPh = ids.map(() => '?').join(',');
    const baseWhere = `id IN (${idPh}) AND mailbox_id IN (${mbPh})`;
    const baseArgs = [...ids, ...mailboxIds];

    if (action === 'read') {
      await env.DB.prepare(`UPDATE messages SET is_read = 1 WHERE ${baseWhere}`).bind(...baseArgs).run();
    } else if (action === 'unread') {
      await env.DB.prepare(`UPDATE messages SET is_read = 0 WHERE ${baseWhere}`).bind(...baseArgs).run();
    } else if (action === 'star') {
      await env.DB.prepare(`UPDATE messages SET is_starred = 1 WHERE ${baseWhere}`).bind(...baseArgs).run();
    } else if (action === 'unstar') {
      await env.DB.prepare(`UPDATE messages SET is_starred = 0 WHERE ${baseWhere}`).bind(...baseArgs).run();
    } else if (action === 'pin') {
      await env.DB.prepare(`UPDATE messages SET is_pinned = 1 WHERE ${baseWhere}`).bind(...baseArgs).run();
    } else if (action === 'unpin') {
      await env.DB.prepare(`UPDATE messages SET is_pinned = 0 WHERE ${baseWhere}`).bind(...baseArgs).run();
    } else if (['archive', 'spam', 'trash', 'inbox'].includes(action)) {
      await env.DB.prepare(`UPDATE messages SET folder = ?, snoozed_until = NULL WHERE ${baseWhere}`).bind(action, ...baseArgs).run();
    } else if (action === 'label') {
      const lid = Number(body.label_id || 0);
      const own = await env.DB.prepare('SELECT id FROM labels WHERE id = ? AND user_id = ?').bind(lid, user.id).first();
      if (!own) return badRequest('Nhãn không hợp lệ.');
      const { results: validMsgs } = await env.DB.prepare(`SELECT id FROM messages WHERE ${baseWhere}`).bind(...baseArgs).all();
      for (const m of validMsgs || []) {
        await env.DB.prepare('INSERT OR IGNORE INTO message_labels (message_id, label_id) VALUES (?, ?)').bind(m.id, lid).run();
      }
    } else if (action === 'delete_permanent') {
      const { results: targets } = await env.DB.prepare(`SELECT id, storage_key FROM messages WHERE ${baseWhere}`).bind(...baseArgs).all();
      const keys = [];
      for (const m of targets || []) {
        if (m.storage_key) keys.push(m.storage_key);
        const { results: atts } = await env.DB.prepare('SELECT storage_key FROM attachments WHERE message_id = ?').bind(m.id).all();
        for (const a of atts || []) if (a.storage_key) keys.push(a.storage_key);
        await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(m.id).run();
      }
      if (keys.length) await deleteObjects(env, keys);
    } else {
      return badRequest('Hành động hàng loạt không hợp lệ.');
    }
    return json({ ok: true, affected: ids.length });
  }

  // ---- Dọn sạch Thùng rác hoặc Thư rác ----
  if (path === '/api/messages/empty-folder' && method === 'POST') {
    if (!mailboxIds.length) return json({ ok: true, deleted: 0 });
    const body = await bodyJson(request).catch(() => ({}));
    const folder = body.folder === 'spam' ? 'spam' : 'trash';
    const ph = mailboxIds.map(() => '?').join(',');
    const { results: targets } = await env.DB.prepare(
      `SELECT id, storage_key FROM messages WHERE mailbox_id IN (${ph}) AND folder = ?`
    ).bind(...mailboxIds, folder).all();
    const keys = [];
    for (const m of targets || []) {
      if (m.storage_key) keys.push(m.storage_key);
      const { results: atts } = await env.DB.prepare('SELECT storage_key FROM attachments WHERE message_id = ?').bind(m.id).all();
      for (const a of atts || []) if (a.storage_key) keys.push(a.storage_key);
      await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(m.id).run();
    }
    if (keys.length) await deleteObjects(env, keys);
    return json({ ok: true, deleted: (targets || []).length });
  }

  // ---- Hủy thư hẹn giờ gửi ----
  const cancelSchedMatch = path.match(/^\/api\/messages\/(\d+)\/cancel-schedule$/);
  if (cancelSchedMatch && method === 'POST') {
    const id = Number(cancelSchedMatch[1]);
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(`SELECT * FROM messages WHERE id = ? AND mailbox_id IN (${ph}) AND folder = 'scheduled'`).bind(id, ...mailboxIds).first();
    if (!msg) return notFound('Không tìm thấy thư hẹn gửi.');
    const qRow = await env.DB.prepare("SELECT html_body, text_body FROM send_queue WHERE message_id = ? AND status = 'scheduled' LIMIT 1").bind(id).first().catch(() => null);
    await env.DB.prepare("DELETE FROM send_queue WHERE message_id = ? AND status = 'scheduled'").bind(id).run();
    // Chuyển lại thành thư nháp để không mất nội dung
    await env.DB.prepare(
      'INSERT INTO compose_drafts (user_id, mailbox_id, to_json, cc_json, bcc_json, subject, body_text, body_html) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).bind(user.id, msg.mailbox_id, msg.recipients_json, msg.cc_json, msg.bcc_json, msg.subject, qRow?.text_body || msg.preview || '', qRow?.html_body || '').run();
    await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
    if (msg.storage_key) await deleteObjects(env, [msg.storage_key]);
    return json({ ok: true, moved_to_drafts: true });
  }

  // ---- Kiểm tra thư mới siêu nhẹ (Auto-polling 5s + chạy tác vụ hẹn giờ/tạm ẩn) ----
  if (path === '/api/mail/pulse' && method === 'GET') {
    await processSendQueue(env).catch(() => {});
    let totalInbox = 0;
    let unreadInbox = 0;
    let latestInboxId = 0;
    let latestMessage = null;
    if (mailboxIds.length) {
      const ph = mailboxIds.map(() => '?').join(',');
      const nowIsoPulse = new Date().toISOString();
      const stat = await env.DB.prepare(
        `SELECT COUNT(*) AS total,
                SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) AS unread,
                MAX(id) AS latest_id
         FROM messages WHERE mailbox_id IN (${ph}) AND folder = 'inbox' AND (snoozed_until IS NULL OR snoozed_until <= ?)`
      ).bind(...mailboxIds, nowIsoPulse).first();
      totalInbox = Number(stat?.total || 0);
      unreadInbox = Number(stat?.unread || 0);
      latestInboxId = Number(stat?.latest_id || 0);
      if (latestInboxId > 0) {
        latestMessage = await env.DB.prepare(
          'SELECT id, sender, subject, preview, received_at, created_at FROM messages WHERE id = ?'
        ).bind(latestInboxId).first();
      }
    }
    const notifRow = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM notifications WHERE user_id = ? AND is_read = 0'
    ).bind(user.id).first();
    return json({
      ok: true,
      total_inbox: totalInbox,
      unread_inbox: unreadInbox,
      latest_inbox_id: latestInboxId,
      unread_notifications: Number(notifRow?.c || 0),
      latest_message: latestMessage,
    }, 200, { 'Cache-Control': 'no-store' });
  }

  // ---- Trung tâm Thông báo (Notifications) ----
  if (path === '/api/notifications' && method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT id, type, title, body, is_read, created_at FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 40'
    ).bind(user.id).all();
    const unreadCount = (results || []).filter(n => !n.is_read).length;
    return json({ ok: true, notifications: results || [], unread_count: unreadCount }, 200, { 'Cache-Control': 'no-store' });
  }

  if (path === '/api/notifications/read-all' && method === 'POST') {
    await env.DB.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ? AND is_read = 0').bind(user.id).run();
    return json({ ok: true });
  }

  const notifReadMatch = path.match(/^\/api\/notifications\/(\d+)\/read$/);
  if (notifReadMatch && method === 'POST') {
    const nid = Number(notifReadMatch[1]);
    await env.DB.prepare('UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?').bind(nid, user.id).run();
    return json({ ok: true });
  }

  // ---- Danh sách thư (Hỗ trợ Ghim, Tạm ẩn, Hẹn gửi & Bộ lọc nâng cao) ----
  if (path === '/api/messages' && method === 'GET') {
    if (!mailboxIds.length) return json({ ok: true, messages: [] });
    const folder = url.searchParams.get('folder') || 'inbox';
    const q = String(url.searchParams.get('q') || '').trim();
    const labelId = Number(url.searchParams.get('labelId') || 0);
    const unreadOnly = url.searchParams.get('unread') === '1';
    const hasAtt = url.searchParams.get('has_attachment') === '1';
    const pinnedOnly = url.searchParams.get('pinned') === '1';
    const fromFilter = String(url.searchParams.get('from') || '').trim().toLowerCase();
    const dateFrom = String(url.searchParams.get('date_from') || '').trim();
    const dateTo = String(url.searchParams.get('date_to') || '').trim();
    const limit = Math.min(100, Math.max(10, Number(url.searchParams.get('limit') || 50)));
    const ph = mailboxIds.map(() => '?').join(',');
    const params = [...mailboxIds];
    const nowIsoList = new Date().toISOString();
    let where = `m.mailbox_id IN (${ph})`;
    let orderBy = 'm.is_pinned DESC, m.id DESC';

    if (labelId > 0) {
      where += ` AND EXISTS (SELECT 1 FROM message_labels ml WHERE ml.message_id = m.id AND ml.label_id = ?)`;
      params.push(labelId);
    } else if (folder === 'starred') {
      where += ` AND m.is_starred = 1 AND m.folder != 'trash'`;
    } else if (folder === 'snoozed') {
      where += ` AND m.snoozed_until IS NOT NULL AND m.snoozed_until > ?`;
      params.push(nowIsoList);
      orderBy = 'm.snoozed_until ASC';
    } else if (folder === 'scheduled') {
      where += ` AND m.folder = 'scheduled'`;
      orderBy = 'm.scheduled_at ASC, m.id DESC';
    } else if (FOLDERS.includes(folder)) {
      where += ` AND m.folder = ? AND (m.snoozed_until IS NULL OR m.snoozed_until <= ?)`;
      params.push(folder, nowIsoList);
    }

    if (unreadOnly) where += ` AND m.is_read = 0`;
    if (hasAtt) where += ` AND EXISTS (SELECT 1 FROM attachments a WHERE a.message_id = m.id)`;
    if (pinnedOnly) where += ` AND m.is_pinned = 1`;
    if (fromFilter) {
      where += ` AND lower(m.sender) LIKE ?`;
      params.push(`%${fromFilter}%`);
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateFrom)) {
      where += ` AND substr(COALESCE(m.received_at, m.sent_at, m.created_at), 1, 10) >= ?`;
      params.push(dateFrom);
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateTo)) {
      where += ` AND substr(COALESCE(m.received_at, m.sent_at, m.created_at), 1, 10) <= ?`;
      params.push(dateTo);
    }

    if (q) {
      where += ` AND (m.subject LIKE ? OR m.sender LIKE ? OR m.preview LIKE ? OR m.recipients_json LIKE ?)`;
      const like = `%${q}%`;
      params.push(like, like, like, like);
    }

    params.push(limit);
    const { results } = await env.DB.prepare(
      `SELECT m.id, m.mailbox_id, m.direction, m.folder, m.sender, m.recipients_json, m.cc_json,
              m.subject, m.preview, m.raw_size, m.is_read, m.is_starred, m.is_pinned, m.snoozed_until, m.scheduled_at, m.recalled_at, m.status,
              m.sent_at, m.received_at, m.created_at,
              (SELECT COUNT(*) FROM attachments a WHERE a.message_id = m.id) AS attachment_count
       FROM messages m
       WHERE ${where}
       ORDER BY ${orderBy} LIMIT ?`
    ).bind(...params).all();

    return json({ ok: true, messages: results || [] }, 200, { 'Cache-Control': 'no-store' });
  }

  // ---- Chi tiết thư ----
  const msgDetailMatch = path.match(/^\/api\/messages\/(\d+)$/);
  if (msgDetailMatch && method === 'GET') {
    const id = Number(msgDetailMatch[1]);
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(`SELECT * FROM messages WHERE id = ? AND mailbox_id IN (${ph})`).bind(id, ...mailboxIds).first();
    if (!msg) return notFound('Không tìm thấy thư.');

    if (!msg.is_read) {
      await env.DB.prepare('UPDATE messages SET is_read = 1 WHERE id = ?').bind(id).run();
      msg.is_read = 1;
    }

    let html = '';
    let text = msg.preview || '';
    let attachments = [];
    if (msg.recalled_at && msg.direction === 'inbound') {
      text = 'Thư này đã được người gửi thu hồi.';
      html = `<div style="padding:14px 16px;border-radius:10px;background:#FDECEB;color:#8B1E1E;font-size:14px;"><strong>Thư đã được người gửi thu hồi.</strong>${msg.recall_note ? `<div style="margin-top:6px;color:#6C6055;">Lý do: ${escapeHtml(msg.recall_note)}</div>` : ''}</div>`;
    } else {
      const obj = await getObject(env, msg.storage_key).catch(() => null);
      if (obj) {
        const rawBytes = new Uint8Array(await obj.arrayBuffer());
        const parsed = await parseStoredMime(rawBytes).catch(() => null);
        if (parsed) {
          html = parsed.html;
          text = parsed.text;
        } else {
          text = new TextDecoder().decode(rawBytes);
          html = plainTextToHtml(text);
        }
      } else {
        html = plainTextToHtml(text);
      }

      const { results: atts } = await env.DB.prepare('SELECT id, filename, content_type, size, created_at FROM attachments WHERE message_id = ?').bind(id).all();
      const secret = getSigningSecret(env);
      const exp = Math.floor(Date.now() / 1000) + 1800;
      attachments = await Promise.all(
        (atts || []).map(async a => ({
          ...a,
          download_url: secret
            ? `/api/attachments/${a.id}/download?exp=${exp}&sig=${await signAttachmentToken(secret, a.id, exp)}`
            : `/api/attachments/${a.id}/download`,
        }))
      );
    }

    const { results: msgLabels } = await env.DB.prepare(
      'SELECT l.id, l.name, l.color FROM labels l JOIN message_labels ml ON ml.label_id = l.id WHERE ml.message_id = ?'
    ).bind(id).all();

    const { results: reactions } = await env.DB.prepare(
      'SELECT id, reactor_email, emoji, label, sent_via_email, created_at FROM message_reactions WHERE message_id = ? ORDER BY id ASC'
    ).bind(id).all().catch(() => ({ results: [] }));

    // Ghi nhận trạng thái đã xem cho bản gửi nội bộ (Read Receipt nội bộ)
    if (msg.direction === 'inbound' && msg.message_id_header) {
      await env.DB.prepare(
        "UPDATE messages SET read_receipt_at = COALESCE(read_receipt_at, CURRENT_TIMESTAMP) WHERE message_id_header = ? AND direction = 'outbound'"
      ).bind(msg.message_id_header).run().catch(() => {});
    }

    // Gom các thư cùng chuỗi hội thoại (Thread View)
    let threadMessages = [];
    if (msg.thread_key) {
      const { results: th } = await env.DB.prepare(
        `SELECT id, direction, folder, sender, subject, preview, is_read, sent_at, received_at, created_at
         FROM messages WHERE mailbox_id IN (${ph}) AND thread_key = ? AND id != ?
         ORDER BY COALESCE(sent_at, received_at, created_at) ASC LIMIT 20`
      ).bind(...mailboxIds, msg.thread_key, id).all().catch(() => ({ results: [] }));
      threadMessages = th || [];
    }

    return json({
      ok: true,
      message: {
        ...msg,
        recipients: JSON.parse(msg.recipients_json || '[]'),
        cc: JSON.parse(msg.cc_json || '[]'),
        html,
        text,
        attachments,
        labels: msgLabels || [],
        reactions: reactions || [],
        thread_messages: threadMessages,
        zip_attachments_url: attachments.length > 0 ? `/api/messages/${id}/attachments.zip` : null,
      },
    });
  }

  // ---- Cập nhật trạng thái thư (đọc, sao, chuyển thư mục, nhãn) ----
  if (msgDetailMatch && method === 'PATCH') {
    const id = Number(msgDetailMatch[1]);
    const body = await bodyJson(request).catch(() => ({}));
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(`SELECT id FROM messages WHERE id = ? AND mailbox_id IN (${ph})`).bind(id, ...mailboxIds).first();
    if (!msg) return notFound();

    const sets = [];
    const vals = [];
    if (typeof body.is_read === 'boolean') { sets.push('is_read = ?'); vals.push(body.is_read ? 1 : 0); }
    if (typeof body.is_starred === 'boolean') { sets.push('is_starred = ?'); vals.push(body.is_starred ? 1 : 0); }
    if (typeof body.is_pinned === 'boolean') { sets.push('is_pinned = ?'); vals.push(body.is_pinned ? 1 : 0); }
    if (body.snoozed_until !== undefined) {
      sets.push('snoozed_until = ?');
      vals.push(body.snoozed_until ? String(body.snoozed_until) : null);
    }
    if (body.folder && FOLDERS.includes(body.folder)) { sets.push('folder = ?'); vals.push(body.folder); }
    if (sets.length) {
      await env.DB.prepare(`UPDATE messages SET ${sets.join(', ')} WHERE id = ?`).bind(...vals, id).run();
    }
    if (Array.isArray(body.label_ids)) {
      await env.DB.prepare('DELETE FROM message_labels WHERE message_id = ?').bind(id).run();
      for (const lid of body.label_ids) {
        const own = await env.DB.prepare('SELECT id FROM labels WHERE id = ? AND user_id = ?').bind(Number(lid), user.id).first();
        if (own) await env.DB.prepare('INSERT OR IGNORE INTO message_labels (message_id, label_id) VALUES (?, ?)').bind(id, own.id).run();
      }
    }
    return json({ ok: true });
  }

  // ---- Xóa thư (vào thùng rác hoặc xóa vĩnh viễn + dọn R2) ----
  if (msgDetailMatch && method === 'DELETE') {
    const id = Number(msgDetailMatch[1]);
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(`SELECT * FROM messages WHERE id = ? AND mailbox_id IN (${ph})`).bind(id, ...mailboxIds).first();
    if (!msg) return notFound();

    const permanent = url.searchParams.get('permanent') === '1' || msg.folder === 'trash';
    if (!permanent) {
      await env.DB.prepare("UPDATE messages SET folder = 'trash' WHERE id = ?").bind(id).run();
      return json({ ok: true, movedToTrash: true });
    }
    const { results: atts } = await env.DB.prepare('SELECT storage_key FROM attachments WHERE message_id = ?').bind(id).all();
    await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
    await deleteObjects(env, [msg.storage_key, ...(atts || []).map(a => a.storage_key)]);
    return json({ ok: true, deleted: true });
  }

  // ---- Tải tất cả tệp đính kèm của thư dưới dạng tệp nén .zip ----
  const zipAttMatch = path.match(/^\/api\/messages\/(\d+)\/attachments\.zip$/);
  if (zipAttMatch && method === 'GET') {
    const id = Number(zipAttMatch[1]);
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(`SELECT id, subject FROM messages WHERE id = ? AND mailbox_id IN (${ph})`).bind(id, ...mailboxIds).first();
    if (!msg) return notFound('Không tìm thấy thư.');
    const { results: atts } = await env.DB.prepare('SELECT id, filename, storage_key FROM attachments WHERE message_id = ?').bind(id).all();
    if (!atts || !atts.length) return notFound('Thư này không có tệp đính kèm.');
    const entries = [];
    for (const a of atts) {
      const resObj = await getDecompressedBytes(env, a.storage_key).catch(() => null);
      if (resObj?.bytes) entries.push({ name: a.filename, bytes: resObj.bytes });
    }
    if (!entries.length) return notFound('Tệp đính kèm không còn trong kho lưu trữ.');
    const zipBytes = buildZipArchive(entries);
    return applySecurityHeaders(
      new Response(zipBytes, {
        status: 200,
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="nhahanngu-dinh-kem-${id}.zip"`,
          'Cache-Control': 'private, no-store',
        },
      })
    );
  }

  // ---- Thả cảm xúc (Reaction) & tự động gửi email phản hồi cảm xúc về đúng luồng thư ----
  const reactMatch = path.match(/^\/api\/messages\/(\d+)\/react$/);
  if (reactMatch && method === 'POST') {
    const id = Number(reactMatch[1]);
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(`SELECT * FROM messages WHERE id = ? AND mailbox_id IN (${ph})`).bind(id, ...mailboxIds).first();
    if (!msg) return notFound('Không tìm thấy thư.');
    const body = await bodyJson(request).catch(() => ({}));
    const allowedMap = {
      '👍': 'Đã thích',
      '❤️': 'Yêu thích',
      '🎉': 'Chúc mừng',
      '🙏': 'Cảm ơn',
      '😊': 'Vui vẻ',
      '👏': 'Tuyệt vời',
      '👀': 'Đã ghi nhận',
    };
    const emoji = String(body.emoji || '').trim();
    if (!allowedMap[emoji]) return badRequest('Biểu tượng cảm xúc không hợp lệ.');
    const label = allowedMap[emoji];
    const sendEmailReply = body.send_email_reply !== false;

    const existing = await env.DB.prepare(
      'SELECT id FROM message_reactions WHERE message_id = ? AND reactor_email = ? AND emoji = ?'
    ).bind(id, user.email, emoji).first();

    let toggled = 'added';
    let emailSent = false;
    let emailNotice = '';
    if (existing) {
      await env.DB.prepare('DELETE FROM message_reactions WHERE id = ?').bind(existing.id).run();
      toggled = 'removed';
    } else {
      await env.DB.prepare(
        'INSERT INTO message_reactions (message_id, user_id, reactor_email, emoji, label, sent_via_email) VALUES (?, ?, ?, ?, ?, ?)'
      ).bind(id, user.id, user.email, emoji, label, sendEmailReply ? 1 : 0).run();

      // Gửi phản hồi cảm xúc về người gửi gốc (hỗ trợ cả nội bộ lẫn Gmail/Outlook/Sky First)
      const targetEmail = extractEmailAddress(msg.sender);
      if (sendEmailReply && isValidEmail(targetEmail) && targetEmail !== user.email) {
        const reactSubj = `Re: ${String(msg.subject || '(Không có tiêu đề)').replace(/^re:\s*/i, '')} [${emoji} ${label}]`;
        const reactHtml = buildReactionEmailHtml({
          emoji,
          label,
          originalSubject: msg.subject,
          senderName: user.display_name,
          senderEmail: user.email,
        });
        const reactText = `${user.display_name} (${user.email}) vừa thả cảm xúc ${emoji} (${label}) cho thư "${msg.subject || '(Không có tiêu đề)'}".`;
        const senderDomain = (user.email.split('@')[1] || '').toLowerCase();
        const outboundEmail = senderDomain === brand.primaryDomain ? user.email : brand.systemFromEmail;
        const fromHeader = `${user.display_name} <${outboundEmail}>`;

        // Kiểm tra xem người nhận có phải hộp thư nội bộ không
        const internalTarget = await env.DB.prepare(
          'SELECT id, user_id, address FROM mailboxes WHERE lower(address) = lower(?) AND is_active = 1 LIMIT 1'
        ).bind(targetEmail).first().catch(() => null);

        if (internalTarget) {
          const msgIdHdr = `<nhn-react-${crypto.randomUUID()}@${brand.primaryDomain}>`;
          const mimeBytes = new TextEncoder().encode(buildSimpleMime({
            from: fromHeader,
            to: [targetEmail],
            subject: reactSubj,
            text: reactText,
            html: reactHtml,
            messageId: msgIdHdr,
          }));
          const skey = `mail/${internalTarget.id}/in/${Date.now()}-${randomToken(6)}.eml`;
          await putObject(env, skey, mimeBytes, { contentType: 'message/rfc822' });
          await env.DB.prepare(
            `INSERT INTO messages (mailbox_id, direction, folder, message_id_header, thread_key, sender, recipients_json, subject, preview, storage_key, raw_size, is_read, status, received_at)
             VALUES (?, 'inbound', 'inbox', ?, ?, ?, ?, ?, ?, ?, ?, 0, 'received', CURRENT_TIMESTAMP)`
          ).bind(
            internalTarget.id, msgIdHdr, msg.thread_key || msgIdHdr, user.email,
            JSON.stringify([targetEmail]), reactSubj, makePreview(reactText), skey, mimeBytes.byteLength
          ).run();
          await notify(env, internalTarget.user_id, `${emoji} ${user.display_name} đã thả cảm xúc`, reactText, 'reaction');
          emailSent = true;
          emailNotice = 'Đã gửi phản hồi cảm xúc tới hộp thư nội bộ.';
        } else {
          try {
            const extraHeaders = msg.message_id_header ? { 'In-Reply-To': msg.message_id_header, References: msg.message_id_header } : {};
            const res = await sendViaResend(env, {
              from: fromHeader,
              to: [targetEmail],
              subject: reactSubj,
              html: reactHtml,
              text: reactText,
              replyTo: user.email,
              headers: extraHeaders,
            });
            emailSent = Boolean(res?.ok);
            emailNotice = emailSent ? 'Đã gửi email phản hồi cảm xúc về đúng luồng thư người gửi.' : (res?.error || 'Không gửi được email phản hồi.');
          } catch (re) {
            emailNotice = re?.message || 'Không gửi được email phản hồi.';
          }
        }
      }
    }

    const { results: reactions } = await env.DB.prepare(
      'SELECT id, reactor_email, emoji, label, sent_via_email, created_at FROM message_reactions WHERE message_id = ? ORDER BY id ASC'
    ).bind(id).all();
    return json({ ok: true, toggled, email_sent: emailSent, notice: emailNotice, reactions: reactions || [] });
  }

  // ---- Thiết lập / Cập nhật Thông tin liên hệ (Đăng nhập lần đầu + Chân thư) ----
  if (path === '/api/profile/contact' && method === 'GET') {
    return json({
      ok: true,
      contact: {
        display_name: user.display_name,
        contact_phone: user.contact_phone || '',
        contact_recovery_email: user.contact_recovery_email || '',
        contact_zalo: user.contact_zalo || '',
        contact_address: user.contact_address || '',
        contact_note: user.contact_note || '',
        include_contact_footer: user.include_contact_footer,
        onboarding_completed: user.onboarding_completed,
      },
    });
  }
  if (path === '/api/profile/contact' && method === 'PUT') {
    const body = await bodyJson(request).catch(() => ({}));
    const displayName = String(body.display_name || user.display_name || '').trim().slice(0, 120) || user.display_name;
    const phone = String(body.contact_phone || '').trim().slice(0, 40);
    const recovery = String(body.contact_recovery_email || '').trim().slice(0, 120);
    const zalo = String(body.contact_zalo || '').trim().slice(0, 80);
    const address = String(body.contact_address || '').trim().slice(0, 200);
    const note = String(body.contact_note || '').trim().slice(0, 240);
    const includeFooter = body.include_contact_footer === false ? 0 : 1;

    await env.DB.prepare(
      `UPDATE users
       SET display_name = ?, contact_phone = ?, contact_recovery_email = ?, contact_zalo = ?,
           contact_address = ?, contact_note = ?, include_contact_footer = ?, onboarding_completed = 1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    ).bind(displayName, phone, recovery, zalo, address, note, includeFooter, user.id).run();
    await env.DB.prepare('UPDATE mailboxes SET display_name = ? WHERE user_id = ? AND is_primary = 1').bind(displayName, user.id).run().catch(() => {});

    // Tùy chọn đổi mật khẩu ngay ở lần đăng nhập đầu tiên
    if (body.new_password && String(body.new_password).length >= 8) {
      const { salt, hash, iterations } = await hashPassword(String(body.new_password));
      await env.DB.prepare(
        'UPDATE users SET password_salt = ?, password_hash = ?, password_iterations = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      ).bind(salt, hash, iterations, user.id).run();
    }

    await audit(env, user, 'profile.contact.updated', 'user', user.id, { includeFooter, onboarding: true }, ip);
    return json({ ok: true });
  }

  // ---- Quản lý & Giải phóng dung lượng hộp thư ----
  if (path === '/api/storage/summary' && method === 'GET') {
    const usedBytes = await getStorageUsageBytes(env, user.id);
    let heavyMessages = [];
    let trashCount = 0;
    if (mailboxIds.length) {
      const ph = mailboxIds.map(() => '?').join(',');
      const { results: heavy } = await env.DB.prepare(
        `SELECT m.id, m.subject, m.sender, m.folder, m.raw_size, m.created_at,
                COALESCE((SELECT SUM(a.size) FROM attachments a WHERE a.message_id = m.id), 0) AS att_size,
                (SELECT COUNT(*) FROM attachments a WHERE a.message_id = m.id) AS att_count
         FROM messages m
         WHERE m.mailbox_id IN (${ph})
         ORDER BY (m.raw_size + att_size) DESC LIMIT 12`
      ).bind(...mailboxIds).all().catch(() => ({ results: [] }));
      heavyMessages = heavy || [];
      const tr = await env.DB.prepare(
        `SELECT COUNT(*) AS c FROM messages WHERE mailbox_id IN (${ph}) AND folder IN ('trash','spam')`
      ).bind(...mailboxIds).first().catch(() => ({ c: 0 }));
      trashCount = Number(tr?.c || 0);
    }
    return json({
      ok: true,
      used_bytes: usedBytes,
      quota_bytes: user.quota_bytes,
      trash_spam_count: trashCount,
      heavy_messages: heavyMessages,
    });
  }
  if (path === '/api/storage/cleanup' && method === 'POST') {
    if (!mailboxIds.length) return json({ ok: true, deleted_messages: 0, freed_bytes: 0 });
    const ph = mailboxIds.map(() => '?').join(',');
    const { results: targets } = await env.DB.prepare(
      `SELECT id, storage_key, raw_size FROM messages WHERE mailbox_id IN (${ph}) AND folder IN ('trash','spam')`
    ).bind(...mailboxIds).all();
    const keys = [];
    let freed = 0;
    for (const m of targets || []) {
      if (m.storage_key) keys.push(m.storage_key);
      freed += Number(m.raw_size || 0);
      const { results: atts } = await env.DB.prepare('SELECT storage_key, size FROM attachments WHERE message_id = ?').bind(m.id).all();
      for (const a of atts || []) {
        if (a.storage_key) keys.push(a.storage_key);
        freed += Number(a.size || 0);
      }
      await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(m.id).run();
    }
    if (keys.length) await deleteObjects(env, keys);
    await audit(env, user, 'storage.cleanup', 'mailbox', user.id, { deleted: (targets || []).length, freed }, ip);
    return json({ ok: true, deleted_messages: (targets || []).length, freed_bytes: freed });
  }

  // ---- Gửi thư mới (Outbound qua Resend + nội bộ trực tiếp + lưu R2) ----
  if (path === '/api/messages/send' && method === 'POST') {
    if (!primaryMailbox) return badRequest('Tài khoản chưa được cấp hộp thư gửi.');
    const body = await bodyJson(request, 25 * 1024 * 1024).catch(() => null);
    if (!body) return badRequest('Nội dung thư quá lớn hoặc không hợp lệ.');

    const to = parseRecipientList(body.to);
    const cc = parseRecipientList(body.cc);
    const bcc = parseRecipientList(body.bcc);
    if (!to.length) return badRequest('Vui lòng nhập ít nhất một địa chỉ người nhận hợp lệ.');

    const subject = String(body.subject || '').trim() || '(Không có tiêu đề)';
    const wantContactFooter = body.include_contact_footer === undefined ? Boolean(user.include_contact_footer) : Boolean(body.include_contact_footer);
    const contactFooterHtml = wantContactFooter ? buildContactCardFooterHtml(user) : '';
    const baseHtml = body.html ? sanitizeEmailHtml(body.html) : plainTextToHtml(body.text || '');
    const combinedHtml = contactFooterHtml ? `${baseHtml}${contactFooterHtml}` : baseHtml;
    const rawHtml = enforceTimesNewRomanHtml(combinedHtml);
    const textBody = String(body.text || '').trim() || htmlToPlainText(rawHtml);

    const fromMb = mailboxes.find(m => m.id === Number(body.mailbox_id)) || primaryMailbox;
    const senderDomain = (fromMb.address.split('@')[1] || '').toLowerCase();
    const verifiedDom = senderDomain
      ? await env.DB.prepare('SELECT id FROM managed_domains WHERE lower(domain) = lower(?) AND is_active = 1 LIMIT 1').bind(senderDomain).first().catch(() => null)
      : null;
    const outboundEmail = verifiedDom || senderDomain === brand.primaryDomain ? fromMb.address : brand.systemFromEmail;
    const fromHeader = `${fromMb.display_name || user.display_name} <${outboundEmail}>`;

    // Kiểm tra đính kèm
    const rawAttachments = Array.isArray(body.attachments) ? body.attachments : [];
    const preparedAtts = [];
    let totalAttBytes = 0;
    for (const a of rawAttachments) {
      const filename = sanitizeFilename(a.filename || 'tep-dinh-kem');
      if (isDangerousAttachmentName(filename)) {
        return badRequest(`Tệp "${filename}" không được phép gửi vì lý do bảo mật.`);
      }
      const bytes = base64ToUint8Array(a.base64 || '');
      if (bytes.byteLength > brand.maxAttachmentBytes) {
        return badRequest(`Tệp "${filename}" vượt quá giới hạn dung lượng cho phép.`);
      }
      totalAttBytes += bytes.byteLength;
      preparedAtts.push({
        filename,
        contentType: String(a.contentType || 'application/octet-stream'),
        bytes,
        base64: uint8ArrayToBase64(bytes),
      });
    }

    const usedBytes = await getStorageUsageBytes(env, user.id);
    if (usedBytes + totalAttBytes > user.quota_bytes) {
      return badRequest('Dung lượng hộp thư đã đầy. Vui lòng dọn thùng rác hoặc liên hệ quản trị.');
    }

    const msgIdHeader = `<nhn-${crypto.randomUUID()}@${brand.primaryDomain}>`;
    const mimeStr = buildSimpleMime({
      from: fromHeader,
      to,
      cc,
      subject,
      text: textBody,
      html: rawHtml,
      messageId: msgIdHeader,
    });
    const mimeBytes = new TextEncoder().encode(mimeStr);
    const storageKey = `mail/${fromMb.id}/out/${Date.now()}-${randomToken(8)}.eml`;
    await putObject(env, storageKey, mimeBytes, { contentType: 'message/rfc822' });

    const nowIso = new Date().toISOString();
    const preview = makePreview(textBody);
    const scheduledRaw = body.scheduled_at ? new Date(String(body.scheduled_at)) : null;
    const isScheduled = Boolean(scheduledRaw && !Number.isNaN(scheduledRaw.getTime()) && scheduledRaw.getTime() > Date.now() + 30000);
    const scheduledIso = isScheduled ? scheduledRaw.toISOString() : null;

    if (isScheduled) {
      const insSched = await env.DB.prepare(
        `INSERT INTO messages (mailbox_id, direction, folder, message_id_header, thread_key, sender, recipients_json, cc_json, bcc_json, subject, preview, storage_key, raw_size, is_read, status, scheduled_at)
         VALUES (?, 'outbound', 'scheduled', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'scheduled', ?)`
      ).bind(
        fromMb.id,
        msgIdHeader,
        subject.replace(/^(re|fwd|fw):\s*/i, '').trim().slice(0, 180) || msgIdHeader,
        fromMb.address,
        JSON.stringify(to),
        JSON.stringify(cc),
        JSON.stringify(bcc),
        subject,
        preview,
        storageKey,
        mimeBytes.byteLength,
        scheduledIso
      ).run();
      const schedMsgId = insSched.meta.last_row_id;
      for (const a of preparedAtts) {
        const attKey = `att/${fromMb.id}/${schedMsgId}/${randomToken(8)}-${a.filename}`;
        const digest = await sha256Hex(a.bytes);
        await putCompressedObject(env, attKey, a.bytes, { contentType: a.contentType, contentDisposition: `attachment; filename="${a.filename}"` });
        await env.DB.prepare(
          'INSERT INTO attachments (message_id, filename, content_type, size, storage_key, sha256) VALUES (?, ?, ?, ?, ?, ?)'
        ).bind(schedMsgId, a.filename, a.contentType, a.bytes.byteLength, attKey, digest).run();
      }
      const opId = `sched-${crypto.randomUUID()}`;
      await env.DB.prepare(
        `INSERT INTO send_queue (operation_id, user_id, mailbox_id, message_id, from_address, to_json, cc_json, bcc_json, subject, mime_storage_key, html_body, text_body, status, next_attempt_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'scheduled', ?)`
      ).bind(
        opId, user.id, fromMb.id, schedMsgId, fromHeader,
        JSON.stringify(to), JSON.stringify(cc), JSON.stringify(bcc),
        subject, storageKey, rawHtml, textBody, scheduledIso
      ).run();
      if (body.draft_id) {
        await env.DB.prepare('DELETE FROM compose_drafts WHERE id = ? AND user_id = ?').bind(Number(body.draft_id), user.id).run();
      }
      return json({ ok: true, scheduled: true, scheduled_at: scheduledIso, message_id: schedMsgId });
    }

    const ins = await env.DB.prepare(
      `INSERT INTO messages (mailbox_id, direction, folder, message_id_header, thread_key, sender, recipients_json, cc_json, bcc_json, subject, preview, storage_key, raw_size, is_read, status, sent_at)
       VALUES (?, 'outbound', 'sent', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'sending', ?)`
    )
      .bind(
        fromMb.id,
        msgIdHeader,
        subject.replace(/^(re|fwd|fw):\s*/i, '').trim().slice(0, 180) || msgIdHeader,
        fromMb.address,
        JSON.stringify(to),
        JSON.stringify(cc),
        JSON.stringify(bcc),
        subject,
        preview,
        storageKey,
        mimeBytes.byteLength,
        nowIso
      )
      .run();
    const sentMessageId = ins.meta.last_row_id;

    for (const att of preparedAtts) {
      const attKey = `att/${fromMb.id}/${sentMessageId}/${randomToken(8)}-${att.filename}`;
      const digest = await sha256Hex(att.bytes);
      const storedAtt = await putCompressedObject(env, attKey, att.bytes, {
        contentType: att.contentType,
        contentDisposition: `attachment; filename="${att.filename}"`,
      });
      await env.DB.prepare(
        'INSERT INTO attachments (message_id, filename, content_type, size, storage_key, sha256) VALUES (?, ?, ?, ?, ?, ?)'
      ).bind(sentMessageId, att.filename, att.contentType, storedAtt.storedSize, attKey, digest).run();
    }

    // Giao thư nội bộ trực tiếp cho người nhận có hộp thư cùng hệ thống
    const allRecipients = [...new Set([...to, ...cc, ...bcc])];
    const externalRecipients = [];
    for (const rcpt of allRecipients) {
      const internalMb = await env.DB.prepare(
        "SELECT mb.id, mb.user_id, mb.address FROM mailboxes mb JOIN users u ON u.id = mb.user_id WHERE mb.address = ? AND mb.is_active = 1 AND u.status = 'active'"
      ).bind(rcpt).first();

      if (internalMb) {
        const inKey = `mail/${internalMb.id}/in/${Date.now()}-${randomToken(8)}.eml`;
        await putObject(env, inKey, mimeBytes, { contentType: 'message/rfc822' });
        const inIns = await env.DB.prepare(
          `INSERT INTO messages (mailbox_id, direction, folder, message_id_header, thread_key, sender, recipients_json, cc_json, subject, preview, storage_key, raw_size, is_read, status, received_at)
           VALUES (?, 'inbound', 'inbox', ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'received', ?)`
        )
          .bind(
            internalMb.id,
            msgIdHeader,
            subject.replace(/^(re|fwd|fw):\s*/i, '').trim().slice(0, 180) || msgIdHeader,
            fromMb.address,
            JSON.stringify(to),
            JSON.stringify(cc),
            subject,
            preview,
            inKey,
            mimeBytes.byteLength,
            nowIso
          )
          .run();
        const inMsgId = inIns.meta.last_row_id;
        for (const att of preparedAtts) {
          const aKey = `att/${internalMb.id}/${inMsgId}/${randomToken(8)}-${att.filename}`;
          const digest = await sha256Hex(att.bytes);
          await putObject(env, aKey, att.bytes, { contentType: att.contentType });
          await env.DB.prepare(
            'INSERT INTO attachments (message_id, filename, content_type, size, storage_key, sha256) VALUES (?, ?, ?, ?, ?, ?)'
          ).bind(inMsgId, att.filename, att.contentType, att.bytes.byteLength, aKey, digest).run();
        }
        await notify(env, internalMb.user_id, `Thư mới từ ${fromMb.address}`, subject, 'mail');
      } else {
        externalRecipients.push(rcpt);
      }
    }

    let deliveryStatus = 'sent';
    let providerMessageId = null;
    let deliveryNotice = 'Đã gửi thư thành công.';

    if (externalRecipients.length > 0) {
      const opId = `op_${randomToken(10)}`;
      const extTo = to.filter(r => externalRecipients.includes(r));
      const extCc = cc.filter(r => externalRecipients.includes(r));
      const extBcc = bcc.filter(r => externalRecipients.includes(r));
      const resendTo = extTo.length ? extTo : (extCc.length ? extCc : [outboundEmail]);
      const resendCc = extTo.length ? extCc : [];
      const resendBcc = extBcc;
      const sendRes = await sendViaResend(env, {
        from: fromHeader,
        to: resendTo,
        cc: resendCc,
        bcc: resendBcc,
        replyTo: fromMb.address,
        subject,
        html: rawHtml,
        text: textBody,
        attachments: preparedAtts,
      });

      if (sendRes.ok) {
        providerMessageId = sendRes.providerMessageId;
        deliveryStatus = 'sent';
        await env.DB.prepare(
          'INSERT INTO delivery_events (message_id, operation_id, event_type, recipient, detail) VALUES (?, ?, ?, ?, ?)'
        ).bind(sentMessageId, opId, 'accepted', externalRecipients.join(', '), providerMessageId).run();
      } else if (sendRes.status === 'retryable') {
        deliveryStatus = 'queued';
        deliveryNotice = 'Thư đã lưu an toàn và đang chờ hệ thống tự động gửi lại.';
        await env.DB.prepare(
          `INSERT INTO send_queue (operation_id, user_id, mailbox_id, message_id, from_address, to_json, cc_json, bcc_json, subject, mime_storage_key, html_body, text_body, status, attempts, next_attempt_at, last_error)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'retrying', 1, ?, ?)`
        )
          .bind(
            opId,
            user.id,
            fromMb.id,
            sentMessageId,
            fromHeader,
            JSON.stringify(resendTo),
            JSON.stringify(resendCc),
            JSON.stringify(resendBcc),
            subject,
            storageKey,
            rawHtml,
            textBody,
            new Date(Date.now() + 120000).toISOString(),
            sendRes.error
          )
          .run();
      } else {
        deliveryStatus = 'failed';
        deliveryNotice = sendRes.error || 'Không thể gửi thư ra ngoài.';
      }
    }

    await env.DB.prepare('UPDATE messages SET status = ?, provider_message_id = ? WHERE id = ?')
      .bind(deliveryStatus, providerMessageId, sentMessageId)
      .run();

    if (body.draft_id) {
      await env.DB.prepare('DELETE FROM compose_drafts WHERE id = ? AND user_id = ?').bind(Number(body.draft_id), user.id).run();
    }

    await audit(env, user, 'mail.send', 'message', sentMessageId, { to, subject, status: deliveryStatus }, ip);
    return json({
      ok: deliveryStatus !== 'failed',
      message_id: sentMessageId,
      status: deliveryStatus,
      provider_message_id: providerMessageId,
      notice: deliveryNotice,
      error: deliveryStatus === 'failed' ? deliveryNotice : undefined,
    }, deliveryStatus === 'failed' ? 502 : 200);
  }

  // ---- Thu hồi thư (Recall) ----
  const recallMatch = path.match(/^\/api\/messages\/(\d+)\/recall$/);
  if (recallMatch && method === 'POST') {
    const id = Number(recallMatch[1]);
    const body = await bodyJson(request).catch(() => ({}));
    if (!mailboxIds.length) return notFound();
    const ph = mailboxIds.map(() => '?').join(',');
    const msg = await env.DB.prepare(
      `SELECT * FROM messages WHERE id = ? AND mailbox_id IN (${ph}) AND direction = 'outbound'`
    ).bind(id, ...mailboxIds).first();
    if (!msg) return notFound('Chỉ có thể thu hồi thư do bạn đã gửi.');
    if (msg.recalled_at) return badRequest('Thư này đã được thu hồi trước đó.');

    const reason = String(body.reason || 'Người gửi đã yêu cầu thu hồi thư.').slice(0, 240);
    const nowIso = new Date().toISOString();

    // Thu hồi bản sao nội bộ trong hộp thư người nhận cùng hệ thống
    let recalledCount = 0;
    if (msg.message_id_header) {
      const { results: copies } = await env.DB.prepare(
        "SELECT id, mailbox_id, storage_key FROM messages WHERE message_id_header = ? AND direction = 'inbound'"
      ).bind(msg.message_id_header).all();
      const keysToPurge = [];
      for (const c of copies || []) {
        if (c.storage_key) keysToPurge.push(c.storage_key);
        const { results: cAtts } = await env.DB.prepare('SELECT storage_key FROM attachments WHERE message_id = ?').bind(c.id).all();
        for (const a of cAtts || []) {
          if (a.storage_key) keysToPurge.push(a.storage_key);
        }
        await env.DB.prepare('DELETE FROM attachments WHERE message_id = ?').bind(c.id).run();
        await env.DB.prepare(
          "UPDATE messages SET subject = ?, preview = '[Thư đã được người gửi thu hồi]', recalled_at = ?, recall_note = ?, folder = 'trash' WHERE id = ?"
        ).bind(`[Đã thu hồi] ${msg.subject}`, nowIso, reason, c.id).run();
        recalledCount++;
      }
      if (keysToPurge.length) await deleteObjects(env, keysToPurge);
    }

    await env.DB.prepare(
      'UPDATE messages SET recalled_at = ?, recall_note = ?, status = ? WHERE id = ?'
    ).bind(nowIso, reason, 'recalled', msg.id).run();

    await env.DB.prepare(
      'INSERT INTO message_recalls (message_id, user_id, reason, recalled_count) VALUES (?, ?, ?, ?)'
    ).bind(msg.id, user.id, reason, recalledCount).run();

    await audit(env, user, 'mail.recall', 'message', msg.id, { recalledCount, reason }, ip);
    return json({
      ok: true,
      recalled_count: recalledCount,
      notice:
        recalledCount > 0
          ? `Đã thu hồi thành công ${recalledCount} bản thư nội bộ.`
          : 'Đã đánh dấu thu hồi thư (lưu ý: thư gửi tới máy chủ ngoài không thể xóa trực tiếp khỏi hộp thư đối tác).',
    });
  }

  // ---- Thư nháp (Drafts) ----
  if (path === '/api/drafts' && method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT * FROM compose_drafts WHERE user_id = ? ORDER BY updated_at DESC'
    ).bind(user.id).all();
    return json({ ok: true, drafts: results || [] });
  }
  if (path === '/api/drafts' && method === 'POST') {
    if (!primaryMailbox) return badRequest('Chưa có hộp thư.');
    const body = await bodyJson(request).catch(() => ({}));
    const to = parseRecipientList(body.to);
    const cc = parseRecipientList(body.cc);
    const bcc = parseRecipientList(body.bcc);
    const subject = String(body.subject || '').slice(0, 300);
    const bodyText = String(body.text || '');
    const bodyHtml = body.html ? sanitizeEmailHtml(body.html) : '';

    if (body.id) {
      await env.DB.prepare(
        `UPDATE compose_drafts SET to_json = ?, cc_json = ?, bcc_json = ?, subject = ?, body_text = ?, body_html = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ? AND user_id = ?`
      ).bind(JSON.stringify(to), JSON.stringify(cc), JSON.stringify(bcc), subject, bodyText, bodyHtml, Number(body.id), user.id).run();
      return json({ ok: true, id: Number(body.id) });
    }
    const res = await env.DB.prepare(
      `INSERT INTO compose_drafts (user_id, mailbox_id, to_json, cc_json, bcc_json, subject, body_text, body_html)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(user.id, primaryMailbox.id, JSON.stringify(to), JSON.stringify(cc), JSON.stringify(bcc), subject, bodyText, bodyHtml).run();
    return json({ ok: true, id: res.meta.last_row_id });
  }
  const draftMatch = path.match(/^\/api\/drafts\/(\d+)$/);
  if (draftMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM compose_drafts WHERE id = ? AND user_id = ?').bind(Number(draftMatch[1]), user.id).run();
    return json({ ok: true });
  }

  // ---- Danh bạ (Contacts) ----
  if (path === '/api/contacts' && method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT * FROM contacts WHERE owner_user_id = ? ORDER BY display_name ASC, email ASC'
    ).bind(user.id).all();
    return json({ ok: true, contacts: results || [] });
  }
  if (path === '/api/contacts' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const email = normalizeEmail(body.email);
    if (!isValidEmail(email)) return badRequest('Địa chỉ email không hợp lệ.');
    await env.DB.prepare(
      `INSERT INTO contacts (owner_user_id, email, display_name, department_name, notes)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(owner_user_id, email) DO UPDATE SET
         display_name = excluded.display_name,
         department_name = excluded.department_name,
         notes = excluded.notes,
         updated_at = CURRENT_TIMESTAMP`
    ).bind(user.id, email, String(body.display_name || '').trim(), String(body.department_name || '').trim(), String(body.notes || '').trim()).run();
    return json({ ok: true });
  }
  const contactMatch = path.match(/^\/api\/contacts\/(\d+)$/);
  if (contactMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM contacts WHERE id = ? AND owner_user_id = ?').bind(Number(contactMatch[1]), user.id).run();
    return json({ ok: true });
  }

  // ---- Nhãn (Labels) ----
  if (path === '/api/labels' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const name = String(body.name || '').trim().slice(0, 40);
    if (!name) return badRequest('Vui lòng nhập tên nhãn.');
    const color = /^#[0-9a-fA-F]{6}$/.test(body.color || '') ? body.color : '#8B1E1E';
    await env.DB.prepare('INSERT OR IGNORE INTO labels (user_id, name, color) VALUES (?, ?, ?)').bind(user.id, name, color).run();
    return json({ ok: true });
  }
  const labelMatch = path.match(/^\/api\/labels\/(\d+)$/);
  if (labelMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM labels WHERE id = ? AND user_id = ?').bind(Number(labelMatch[1]), user.id).run();
    return json({ ok: true });
  }

  // ---- Bộ lọc tự động (Mail Rules) ----
  if (path === '/api/rules' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT * FROM mail_rules WHERE user_id = ? ORDER BY id DESC').bind(user.id).all();
    return json({ ok: true, rules: results || [] });
  }
  if (path === '/api/rules' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const name = String(body.name || '').trim();
    if (!name) return badRequest('Vui lòng nhập tên quy tắc.');
    const actionFolder = FOLDERS.includes(body.action_folder) ? body.action_folder : null;
    await env.DB.prepare(
      `INSERT INTO mail_rules (user_id, name, sender_contains, subject_contains, action_folder, action_star, action_read)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        user.id,
        name.slice(0, 80),
        String(body.sender_contains || '').trim().toLowerCase() || null,
        String(body.subject_contains || '').trim() || null,
        actionFolder,
        body.action_star ? 1 : 0,
        body.action_read ? 1 : 0
      )
      .run();
    return json({ ok: true });
  }
  const ruleMatch = path.match(/^\/api\/rules\/(\d+)$/);
  if (ruleMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM mail_rules WHERE id = ? AND user_id = ?').bind(Number(ruleMatch[1]), user.id).run();
    return json({ ok: true });
  }

  // ---- Chữ ký cá nhân (Signatures) ----
  if (path === '/api/signatures' && method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT * FROM signatures WHERE user_id = ? ORDER BY is_default DESC, id DESC'
    ).bind(user.id).all();
    return json({ ok: true, signatures: results || [] });
  }
  if (path === '/api/signatures' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const name = String(body.name || '').trim().slice(0, 80);
    if (!name) return badRequest('Vui lòng nhập tên chữ ký.');
    const contentHtml = sanitizeEmailHtml(body.content_html || '');
    const isDefault = body.is_default ? 1 : 0;
    if (isDefault) {
      await env.DB.prepare('UPDATE signatures SET is_default = 0 WHERE user_id = ?').bind(user.id).run();
    }
    if (body.id) {
      await env.DB.prepare(
        'UPDATE signatures SET name = ?, content_html = ?, is_default = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?'
      ).bind(name, contentHtml, isDefault, Number(body.id), user.id).run();
    } else {
      await env.DB.prepare(
        'INSERT INTO signatures (user_id, mailbox_id, name, content_html, is_default) VALUES (?, ?, ?, ?, ?)'
      ).bind(user.id, primaryMailbox?.id || null, name, contentHtml, isDefault).run();
    }
    return json({ ok: true });
  }
  const sigMatch = path.match(/^\/api\/signatures\/(\d+)$/);
  if (sigMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM signatures WHERE id = ? AND user_id = ?').bind(Number(sigMatch[1]), user.id).run();
    return json({ ok: true });
  }

  // ---- Trả lời tự động (Auto-reply) ----
  if (path === '/api/auto-reply' && method === 'GET') {
    const cfg = (await env.DB.prepare('SELECT * FROM auto_reply_configs WHERE user_id = ?').bind(user.id).first()) || {
      is_enabled: 0,
      subject: 'Xác nhận đã tiếp nhận thư — Nhà Hán Ngữ',
      body_html: '<p>Cảm ơn bạn đã gửi thư tới Nhà Hán Ngữ (Đơn vị thuộc Hệ sinh thái Sky First). Tôi đã nhận được thư và sẽ phản hồi trong thời gian sớm nhất.</p>',
      start_at: '',
      end_at: '',
    };
    return json({ ok: true, config: cfg });
  }
  if (path === '/api/auto-reply' && method === 'PUT') {
    const body = await bodyJson(request).catch(() => ({}));
    const cleanHtml = sanitizeEmailHtml(body.body_html || '');
    await env.DB.prepare(
      `INSERT INTO auto_reply_configs (user_id, mailbox_id, is_enabled, subject, body_html, start_at, end_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(user_id) DO UPDATE SET
         is_enabled = excluded.is_enabled,
         subject = excluded.subject,
         body_html = excluded.body_html,
         start_at = excluded.start_at,
         end_at = excluded.end_at,
         updated_at = CURRENT_TIMESTAMP`
    )
      .bind(
        user.id,
        primaryMailbox?.id || null,
        body.is_enabled ? 1 : 0,
        String(body.subject || 'Tự động phản hồi — Nhà Hán Ngữ').slice(0, 200),
        cleanHtml,
        body.start_at || null,
        body.end_at || null
      )
      .run();
    await audit(env, user, 'settings.auto_reply.updated', 'user', user.id, { enabled: Boolean(body.is_enabled) }, ip);
    return json({ ok: true });
  }

  // ---- Mẫu thư HTML (Templates) ----
  if (path === '/api/templates' && method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT * FROM mail_templates WHERE is_system = 1 OR owner_user_id = ? ORDER BY is_system DESC, id ASC'
    ).bind(user.id).all();
    return json({ ok: true, templates: results || [] });
  }
  if (path === '/api/templates' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const name = String(body.name || '').trim().slice(0, 100);
    if (!name) return badRequest('Vui lòng nhập tên mẫu thư.');
    const isShared = Boolean(body.is_system) && hasPermission(user, 'templates.manage');
    await env.DB.prepare(
      'INSERT INTO mail_templates (owner_user_id, name, category, subject, body_html, is_system) VALUES (?, ?, ?, ?, ?, ?)'
    )
      .bind(
        isShared ? null : user.id,
        name,
        String(body.category || 'custom').slice(0, 40),
        String(body.subject || '').slice(0, 250),
        sanitizeEmailHtml(body.body_html || ''),
        isShared ? 1 : 0
      )
      .run();
    return json({ ok: true });
  }
  const tplMatch = path.match(/^\/api\/templates\/(\d+)$/);
  if (tplMatch && method === 'DELETE') {
    const tplId = Number(tplMatch[1]);
    const tpl = await env.DB.prepare('SELECT * FROM mail_templates WHERE id = ?').bind(tplId).first();
    if (!tpl) return notFound();
    if (tpl.is_system && !isSuperAdmin(user)) return forbidden('Không thể xóa mẫu thư hệ thống.');
    if (!tpl.is_system && tpl.owner_user_id !== user.id && !isSuperAdmin(user)) return forbidden();
    await env.DB.prepare('DELETE FROM mail_templates WHERE id = ?').bind(tplId).run();
    return json({ ok: true });
  }

  // ---- Cài đặt cá nhân, Đổi mật khẩu & MFA/2FA ----
  if (path === '/api/settings/preferences' && method === 'PUT') {
    const body = await bodyJson(request).catch(() => ({}));
    const theme = ['light', 'dark', 'system'].includes(body.theme) ? body.theme : 'light';
    const density = ['comfortable', 'compact'].includes(body.density) ? body.density : 'comfortable';
    await env.DB.prepare(
      `INSERT INTO user_preferences (user_id, theme, density, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(user_id) DO UPDATE SET theme = excluded.theme, density = excluded.density, updated_at = CURRENT_TIMESTAMP`
    ).bind(user.id, theme, density).run();
    return json({ ok: true, theme, density });
  }

  if (path === '/api/settings/password' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const currentPassword = String(body.current_password || '');
    const newPassword = String(body.new_password || '');
    if (newPassword.length < 8) return badRequest('Mật khẩu mới cần tối thiểu 8 ký tự.');
    const row = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first();
    if (row.is_env_admin) {
      return badRequest('Tài khoản quản trị cao nhất được đồng bộ từ cấu hình bảo mật hệ thống.');
    }
    const ok = await verifyPassword(currentPassword, row.password_salt, row.password_hash, row.password_iterations);
    if (!ok) return unauthorized('Mật khẩu hiện tại không đúng.');
    const { salt, hash, iterations } = await hashPassword(newPassword);
    await env.DB.prepare(
      'UPDATE users SET password_salt = ?, password_hash = ?, password_iterations = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).bind(salt, hash, iterations, user.id).run();
    await audit(env, user, 'account.password.changed', 'user', user.id, null, ip);
    return json({ ok: true });
  }

  if (path === '/api/settings/mfa/setup' && method === 'POST') {
    const secret = generateTotpSecret();
    const recoveryCodes = generateRecoveryCodes(8);
    await env.DB.prepare(
      'UPDATE users SET mfa_secret = ?, mfa_recovery_codes_json = ?, mfa_enabled = 0 WHERE id = ?'
    ).bind(secret, JSON.stringify(recoveryCodes), user.id).run();
    const issuer = encodeURIComponent(brand.name);
    const label = encodeURIComponent(`${brand.name}:${user.email}`);
    const otpauthUri = `otpauth://totp/${label}?secret=${secret}&issuer=${issuer}&algorithm=SHA1&digits=6&period=30`;
    return json({ ok: true, secret, otpauth_uri: otpauthUri, recovery_codes: recoveryCodes });
  }

  if (path === '/api/settings/mfa/enable' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const row = await env.DB.prepare('SELECT mfa_secret FROM users WHERE id = ?').bind(user.id).first();
    if (!row?.mfa_secret) return badRequest('Chưa khởi tạo khóa bảo mật 2 lớp.');
    const ok = await verifyTotpCode(row.mfa_secret, body.code);
    if (!ok) return badRequest('Mã xác thực 6 số không đúng.');
    await env.DB.prepare('UPDATE users SET mfa_enabled = 1 WHERE id = ?').bind(user.id).run();
    await audit(env, user, 'account.mfa.enabled', 'user', user.id, null, ip);
    return json({ ok: true });
  }

  if (path === '/api/settings/mfa/disable' && method === 'POST') {
    const body = await bodyJson(request).catch(() => ({}));
    const row = await env.DB.prepare('SELECT mfa_secret, mfa_recovery_codes_json, password_salt, password_hash, password_iterations, is_env_admin FROM users WHERE id = ?').bind(user.id).first();
    if (!row) return unauthorized();
    const code = String(body.code || '').trim();
    const password = String(body.password || '');
    let verified = false;
    if (code && row.mfa_secret) {
      verified = await verifyTotpCode(row.mfa_secret, code);
      if (!verified) {
        let codes = [];
        try { codes = JSON.parse(row.mfa_recovery_codes_json || '[]'); } catch { codes = []; }
        verified = codes.some(c => timingSafeEqualStr(c, code.toUpperCase()));
      }
    }
    if (!verified && password && !row.is_env_admin) {
      verified = await verifyPassword(password, row.password_salt, row.password_hash, row.password_iterations);
    }
    if (!verified) {
      return unauthorized('Vui lòng nhập mã xác thực 2 lớp (hoặc mật khẩu tài khoản) để tắt bảo mật 2 lớp.');
    }
    await env.DB.prepare("UPDATE users SET mfa_enabled = 0, mfa_secret = NULL, mfa_recovery_codes_json = '[]' WHERE id = ?").bind(user.id).run();
    await audit(env, user, 'account.mfa.disabled', 'user', user.id, null, ip);
    return json({ ok: true });
  }

  // ============================================================================
  // KHU VỰC QUẢN TRỊ (/api/admin/*) — PHÂN QUYỀN THEO BAN & CHỨC VỤ
  // ============================================================================
  if (path.startsWith('/api/admin/')) {
    if (!canAccessAdminPortal(user)) return forbidden('Chỉ Quản trị cao nhất hoặc Trưởng ban Ban Điều hành mới có quyền truy cập khu vực quản trị và tạo tài khoản.');
    const superFlag = isSuperAdmin(user);
    const fullAdminAccess = superFlag || isExecutiveHead(user);

    // ---- Tổng quan quản trị ----
    if (path === '/api/admin/overview' && method === 'GET') {
      const { results: departments } = await env.DB.prepare('SELECT * FROM departments ORDER BY sort_order ASC, id ASC').all();
      const { results: positions } = await env.DB.prepare('SELECT * FROM department_positions ORDER BY level_rank DESC').all();
      const userCount = fullAdminAccess
        ? await env.DB.prepare('SELECT COUNT(*) AS c FROM users').first()
        : await env.DB.prepare('SELECT COUNT(*) AS c FROM users WHERE department_code = ?').bind(user.department_code).first();
      const msgCount = await env.DB.prepare('SELECT COUNT(*) AS c FROM messages').first();
      const domCount = await env.DB.prepare('SELECT COUNT(*) AS c FROM managed_domains WHERE is_active = 1').first();
      const totalBytes = await env.DB.prepare(
        'SELECT COALESCE((SELECT SUM(raw_size) FROM messages), 0) + COALESCE((SELECT SUM(size) FROM attachments), 0) AS total'
      ).first();

      return json({
        ok: true,
        scope: fullAdminAccess ? 'all' : user.department_code,
        stats: {
          users: Number(userCount?.c || 0),
          messages: Number(msgCount?.c || 0),
          domains: Number(domCount?.c || 0),
          storage_bytes: Number(totalBytes?.total || 0),
        },
        departments: departments || [],
        positions: (positions || []).map(p => ({ ...p, permissions: JSON.parse(p.permissions_json || '[]') })),
      });
    }

    // ---- Quản lý Ban (chỉ Super Admin thêm/sửa) ----
    if (path === '/api/admin/departments' && method === 'POST') {
      if (!superFlag) return forbidden('Chỉ Quản trị cao nhất mới được thêm hoặc sửa Ban.');
      const body = await bodyJson(request).catch(() => ({}));
      const code = String(body.code || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
      const name = String(body.name || '').trim();
      if (!code || !name) return badRequest('Vui lòng nhập mã ban và tên ban.');
      await env.DB.prepare(
        `INSERT INTO departments (code, name, description, sort_order)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(code) DO UPDATE SET name = excluded.name, description = excluded.description, updated_at = CURRENT_TIMESTAMP`
      ).bind(code, name, String(body.description || '').trim(), Number(body.sort_order || 10)).run();
      await audit(env, user, 'admin.department.saved', 'department', code, { name }, ip);
      return json({ ok: true });
    }

    // ---- Quản lý Chức vụ (Super Admin tùy chỉnh quyền) ----
    if (path === '/api/admin/positions' && method === 'POST') {
      if (!superFlag) return forbidden('Chỉ Quản trị cao nhất mới được sửa chức vụ.');
      const body = await bodyJson(request).catch(() => ({}));
      const code = String(body.code || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
      const name = String(body.name || '').trim();
      if (!code || !name) return badRequest('Vui lòng nhập mã chức vụ và tên chức vụ.');
      const perms = Array.isArray(body.permissions) ? body.permissions.filter(Boolean) : ['mail.use', 'contacts.use'];
      await env.DB.prepare(
        `INSERT INTO department_positions (code, name, level_rank, permissions_json, description)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(code) DO UPDATE SET name = excluded.name, level_rank = excluded.level_rank, permissions_json = excluded.permissions_json, description = excluded.description`
      ).bind(code, name, Number(body.level_rank || 1), JSON.stringify(perms), String(body.description || '').trim()).run();
      await audit(env, user, 'admin.position.saved', 'position', code, { name, perms }, ip);
      return json({ ok: true });
    }

    // ---- Danh sách tài khoản (lọc theo phạm vi Ban nếu không phải Super Admin) ----
    if (path === '/api/admin/users' && method === 'GET') {
      const deptFilter = url.searchParams.get('department') || '';
      let query = `
        SELECT u.id, u.email, u.display_name, u.role, u.department_code, u.position_code, u.status,
               u.verified_status, u.quota_bytes, u.mfa_enabled, u.is_env_admin, u.last_login_at, u.created_at,
               d.name AS department_name, p.name AS position_name
        FROM users u
        LEFT JOIN departments d ON d.code = u.department_code
        LEFT JOIN department_positions p ON p.code = u.position_code`;
      const params = [];
      if (!fullAdminAccess) {
        query += ' WHERE u.department_code = ?';
        params.push(user.department_code);
      } else if (deptFilter) {
        query += ' WHERE u.department_code = ?';
        params.push(deptFilter);
      }
      query += ' ORDER BY u.id ASC';
      const { results } = await env.DB.prepare(query).bind(...params).all();
      return json({ ok: true, users: results || [] });
    }

    // ---- Tạo tài khoản & cấp hộp thư @nhahanngu.io.vn ----
    if (path === '/api/admin/users' && method === 'POST') {
      if (!superFlag && !hasPermission(user, 'admin.department.users')) {
        return forbidden('Chức vụ hiện tại không có quyền tạo tài khoản.');
      }
      const body = await bodyJson(request).catch(() => ({}));
      const email = normalizeEmail(body.email);
      const displayName = String(body.display_name || '').trim();
      const password = String(body.password || '');
      if (!isValidEmail(email) || !displayName || password.length < 8) {
        return badRequest('Vui lòng nhập email hợp lệ, họ tên và mật khẩu tối thiểu 8 ký tự.');
      }
      const departmentCode = fullAdminAccess ? String(body.department_code || 'ban_chuyen_mon') : user.department_code;
      const positionCode = String(body.position_code || 'thanh_vien');
      const posRow = await env.DB.prepare('SELECT code, level_rank FROM department_positions WHERE code = ?').bind(positionCode).first();
      if (!posRow) return badRequest('Chức vụ không tồn tại trong hệ thống.');
      if (!fullAdminAccess && Number(posRow.level_rank || 0) >= Number(user.level_rank || 0)) {
        return forbidden('Không thể gán chức vụ ngang bằng hoặc cao hơn chức vụ hiện tại của bạn.');
      }
      const role = superFlag && ['member', 'admin'].includes(body.role) ? body.role : 'member';
      const verifiedStatus = superFlag && ['verified', 'unverified', 'pending'].includes(body.verified_status) ? body.verified_status : 'unverified';
      const quotaMb = Math.min(5120, Math.max(50, Number(body.quota_mb || 512)));

      const exists = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
      if (exists) return badRequest('Địa chỉ email này đã tồn tại.');

      const { salt, hash, iterations } = await hashPassword(password);
      const res = await env.DB.prepare(
        `INSERT INTO users (email, display_name, password_salt, password_hash, password_iterations, role, department_code, position_code, status, verified_status, quota_bytes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`
      ).bind(email, displayName, salt, hash, iterations, role, departmentCode, positionCode, verifiedStatus, quotaMb * 1024 * 1024).run();
      const newId = res.meta.last_row_id;

      await env.DB.prepare(
        'INSERT INTO mailboxes (user_id, address, display_name, is_primary, is_active) VALUES (?, ?, ?, 1, 1)'
      ).bind(newId, email, displayName).run();
      await env.DB.prepare('INSERT OR IGNORE INTO user_preferences (user_id) VALUES (?)').bind(newId).run();

      await audit(env, user, 'admin.user.created', 'user', newId, { email, departmentCode, positionCode, role }, ip);
      return json({ ok: true, id: newId });
    }

    // ---- Cập nhật tài khoản (đổi Ban, Chức vụ, trạng thái, đặt lại mật khẩu) ----
    const adminUserMatch = path.match(/^\/api\/admin\/users\/(\d+)$/);
    if (adminUserMatch && method === 'PATCH') {
      if (!superFlag && !hasPermission(user, 'admin.department.users')) return forbidden();
      const targetId = Number(adminUserMatch[1]);
      const target = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(targetId).first();
      if (!target) return notFound('Không tìm thấy tài khoản.');
      if (target.is_env_admin && !superFlag) return forbidden('Không thể chỉnh sửa tài khoản Quản trị cao nhất.');
      if (!superFlag && target.department_code !== user.department_code) return forbidden('Bạn chỉ được quản lý thành viên trong Ban của mình.');

      const body = await bodyJson(request).catch(() => ({}));
      const sets = [];
      const vals = [];

      if (body.display_name) { sets.push('display_name = ?'); vals.push(String(body.display_name).trim()); }
      if (body.position_code) {
        const posRow = await env.DB.prepare('SELECT code, level_rank FROM department_positions WHERE code = ?').bind(String(body.position_code)).first();
        if (!posRow) return badRequest('Chức vụ không tồn tại trong hệ thống.');
        if (!superFlag && Number(posRow.level_rank || 0) >= Number(user.level_rank || 0)) {
          return forbidden('Không thể gán chức vụ ngang bằng hoặc cao hơn chức vụ hiện tại của bạn.');
        }
        sets.push('position_code = ?');
        vals.push(posRow.code);
      }
      if (superFlag && body.department_code) { sets.push('department_code = ?'); vals.push(String(body.department_code)); }
      if (superFlag && ['member', 'admin'].includes(body.role) && !target.is_env_admin) {
        sets.push('role = ?');
        vals.push(body.role);
      }
      if (superFlag && ['verified', 'unverified', 'pending', 'suspended'].includes(body.verified_status)) {
        sets.push('verified_status = ?');
        vals.push(body.verified_status);
      }
      if (['active', 'suspended'].includes(body.status) && !target.is_env_admin) {
        sets.push('status = ?');
        vals.push(body.status);
      }
      if (body.quota_mb) {
        sets.push('quota_bytes = ?');
        vals.push(Math.min(5120, Math.max(50, Number(body.quota_mb))) * 1024 * 1024);
      }
      if (body.reset_password && !target.is_env_admin) {
        if (String(body.reset_password).length < 8) return badRequest('Mật khẩu đặt lại cần tối thiểu 8 ký tự.');
        const { salt, hash, iterations } = await hashPassword(body.reset_password);
        sets.push('password_salt = ?, password_hash = ?, password_iterations = ?');
        vals.push(salt, hash, iterations);
      }
      if (sets.length) {
        sets.push('updated_at = CURRENT_TIMESTAMP');
        await env.DB.prepare(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`).bind(...vals, targetId).run();
      }
      await audit(env, user, 'admin.user.updated', 'user', targetId, { department: body.department_code, position: body.position_code, status: body.status }, ip);
      return json({ ok: true });
    }

    // ---- Xóa tài khoản an toàn (dọn dữ liệu R2 liên quan) ----
    if (adminUserMatch && method === 'DELETE') {
      if (!superFlag) return forbidden('Chỉ Quản trị cao nhất mới có quyền xóa tài khoản.');
      const targetId = Number(adminUserMatch[1]);
      if (targetId === user.id) return badRequest('Không thể tự xóa tài khoản đang đăng nhập.');
      const target = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(targetId).first();
      if (!target) return notFound();
      if (target.is_env_admin) return forbidden('Không thể xóa tài khoản Quản trị cao nhất.');

      const { results: mbs } = await env.DB.prepare('SELECT id FROM mailboxes WHERE user_id = ?').bind(targetId).all();
      const mbIds = (mbs || []).map(m => m.id);
      const keysToDelete = [];
      if (mbIds.length) {
        const ph = mbIds.map(() => '?').join(',');
        const { results: msgKeys } = await env.DB.prepare(`SELECT id, storage_key FROM messages WHERE mailbox_id IN (${ph})`).bind(...mbIds).all();
        const { results: attKeys } = await env.DB.prepare(
          `SELECT a.storage_key FROM attachments a JOIN messages m ON m.id = a.message_id WHERE m.mailbox_id IN (${ph})`
        ).bind(...mbIds).all();
        for (const k of msgKeys || []) keysToDelete.push(k.storage_key);
        for (const k of attKeys || []) keysToDelete.push(k.storage_key);
        await env.DB.prepare(`DELETE FROM messages WHERE mailbox_id IN (${ph})`).bind(...mbIds).run();
      }
      await env.DB.prepare('DELETE FROM users WHERE id = ?').bind(targetId).run();
      await deleteObjects(env, keysToDelete);
      await audit(env, user, 'admin.user.deleted', 'user', targetId, { email: target.email, cleaned_objects: keysToDelete.length }, ip);
      return json({ ok: true });
    }

    // ---- Quản lý tên miền & kiểm tra DNS ----
    if (path === '/api/admin/domains' && method === 'GET') {
      const { results } = await env.DB.prepare('SELECT * FROM managed_domains ORDER BY is_primary DESC, domain ASC').all();
      return json({ ok: true, domains: results || [] });
    }
    if (path === '/api/admin/domains' && method === 'POST') {
      if (!superFlag) return forbidden('Chỉ Quản trị cao nhất mới được thêm tên miền.');
      const body = await bodyJson(request).catch(() => ({}));
      const domain = String(body.domain || '').trim().toLowerCase();
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) return badRequest('Tên miền không hợp lệ.');
      await env.DB.prepare("INSERT OR IGNORE INTO managed_domains (domain, is_primary, is_active, status) VALUES (?, 0, 1, 'active')").bind(domain).run();
      await audit(env, user, 'admin.domain.added', 'domain', domain, null, ip);
      return json({ ok: true });
    }
    const domCheckMatch = path.match(/^\/api\/admin\/domains\/(\d+)\/check$/);
    if (domCheckMatch && method === 'POST') {
      if (!superFlag) return forbidden();
      const dom = await env.DB.prepare('SELECT * FROM managed_domains WHERE id = ?').bind(Number(domCheckMatch[1])).first();
      if (!dom) return notFound();
      const report = await inspectDomainDns(dom.domain);
      await env.DB.prepare(
        'UPDATE managed_domains SET mx_status = ?, spf_status = ?, dkim_status = ?, dmarc_status = ?, last_checked_at = ? WHERE id = ?'
      ).bind(report.mx_status, report.spf_status, report.dkim_status, report.dmarc_status, report.checked_at, dom.id).run();
      return json({ ok: true, report });
    }

    // ---- Nhật ký hệ thống & Xuất CSV/JSON ----
    if (path === '/api/admin/audit' && method === 'GET') {
      if (!superFlag && !hasPermission(user, 'admin.audit.view')) return forbidden();
      const limit = Math.min(500, Math.max(20, Number(url.searchParams.get('limit') || 100)));
      let rows;
      if (superFlag) {
        const res = await env.DB.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT ?').bind(limit).all();
        rows = res.results || [];
      } else {
        const res = await env.DB.prepare(
          `SELECT a.* FROM audit_logs a LEFT JOIN users u ON u.id = a.user_id
           WHERE u.department_code = ? OR a.user_id = ?
           ORDER BY a.id DESC LIMIT ?`
        ).bind(user.department_code, user.id, limit).all();
        rows = res.results || [];
      }
      return json({ ok: true, logs: rows });
    }

    if (path === '/api/admin/audit/export' && method === 'GET') {
      if (!superFlag && !hasPermission(user, 'admin.audit.view')) return forbidden();
      const format = (url.searchParams.get('format') || 'csv').toLowerCase();
      const res = superFlag
        ? await env.DB.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT 1000').all()
        : await env.DB.prepare(
            `SELECT a.* FROM audit_logs a LEFT JOIN users u ON u.id = a.user_id
             WHERE u.department_code = ? OR a.user_id = ?
             ORDER BY a.id DESC LIMIT 1000`
          ).bind(user.department_code, user.id).all();
      const logs = res.results || [];
      await audit(env, user, 'admin.audit.exported', 'audit', format, { count: logs.length }, ip);

      if (format === 'json') {
        return applySecurityHeaders(
          new Response(JSON.stringify({ exported_at: new Date().toISOString(), brand: brand.name, logs }, null, 2), {
            status: 200,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'Content-Disposition': 'attachment; filename="nhat-ky-nha-han-ngu.json"',
            },
          })
        );
      }
      const header = ['ID', 'Thời gian', 'Tài khoản', 'Hành động', 'Đối tượng', 'Mã đối tượng', 'IP', 'Chi tiết'].map(csvCell).join(',');
      const lines = logs.map(l =>
        [l.id, l.created_at, l.actor_email || '', l.action, l.target_type || '', l.target_id || '', l.ip || '', l.metadata_json || '']
          .map(csvCell)
          .join(',')
      );
      return applySecurityHeaders(
        new Response(`\uFEFF${header}\n${lines.join('\n')}`, {
          status: 200,
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="nhat-ky-nha-han-ngu.csv"',
          },
        })
      );
    }
    // ---- Chế độ Bảo trì Hệ thống & Gửi Email Thông báo Hàng loạt ----
    if (path === '/api/admin/maintenance' && method === 'GET') {
      const maintenance = await getMaintenanceConfig(env, true);
      const activeUsers = await env.DB.prepare("SELECT COUNT(*) AS c FROM users WHERE status = 'active'").first().catch(() => ({ c: 0 }));
      return json({ ok: true, maintenance, stats: { active_users: Number(activeUsers?.c || 0) } });
    }
    if (path === '/api/admin/maintenance' && method === 'PUT') {
      const body = await bodyJson(request).catch(() => ({}));
      const maintenance = await saveMaintenanceConfig(env, {
        enabled: Boolean(body.enabled),
        title: body.title,
        message: body.message,
        expectedEnd: body.expectedEnd,
      }, user.email);
      await audit(env, user, 'admin.maintenance.updated', 'system', 'maintenance', { enabled: maintenance.enabled, expectedEnd: maintenance.expectedEnd }, ip);
      return json({ ok: true, maintenance });
    }
    if (path === '/api/admin/maintenance/preview' && method === 'GET') {
      const maintenance = await getMaintenanceConfig(env, true);
      return applySecurityHeaders(new Response(renderMaintenance503Html(maintenance), {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
      }));
    }
    if (path === '/api/admin/maintenance/notify' && method === 'POST') {
      const body = await bodyJson(request).catch(() => ({}));
      const scope = String(body.scope || 'all').trim().toLowerCase();
      const category = ['maintenance', 'security', 'announcement'].includes(String(body.category || '')) ? String(body.category) : 'maintenance';
      const subject = String(body.subject || '').trim().slice(0, 200);
      const message = String(body.message || '').trim().slice(0, 6000);
      const expectedEnd = String(body.expectedEnd || '').trim().slice(0, 120);
      const alsoNotifyInApp = body.also_notify_in_app !== false;
      if (!subject || !message) return badRequest('Vui lòng nhập đầy đủ tiêu đề và nội dung thông báo.');

      let targetUsers = [];
      let recipients = [];
      if (scope === 'custom') {
        recipients = parseRecipientList(body.custom_emails || '');
        const { results: allU } = await env.DB.prepare("SELECT id, email, display_name FROM users WHERE status = 'active'").all().catch(() => ({ results: [] }));
        const rSet = new Set(recipients);
        targetUsers = (allU || []).filter(x => rSet.has(normalizeEmail(x.email)));
      } else if (scope.startsWith('dept:')) {
        const dCode = scope.slice(5);
        const { results } = await env.DB.prepare("SELECT id, email, display_name FROM users WHERE status = 'active' AND department_code = ?").bind(dCode).all().catch(() => ({ results: [] }));
        targetUsers = results || [];
        recipients = targetUsers.map(x => normalizeEmail(x.email)).filter(isValidEmail);
      } else {
        const { results } = await env.DB.prepare("SELECT id, email, display_name FROM users WHERE status = 'active'").all().catch(() => ({ results: [] }));
        targetUsers = results || [];
        recipients = targetUsers.map(x => normalizeEmail(x.email)).filter(isValidEmail);
      }
      recipients = [...new Set(recipients)];
      if (!recipients.length) return badRequest('Không tìm thấy địa chỉ email người nhận hợp lệ.');

      let inAppNotified = 0;
      if (alsoNotifyInApp && targetUsers.length) {
        const previewText = (expectedEnd ? `[Dự kiến hoàn tất: ${expectedEnd}] ` : '') + message.slice(0, 320);
        for (const tu of targetUsers) {
          await notify(env, tu.id, subject, previewText, 'system');
          inAppNotified++;
        }
      }

      const html = buildBroadcastEmailHtml({ subject, title: subject, message, expectedEnd, category });
      const text = `${subject}\n\n${message}${expectedEnd ? `\n\nThời gian dự kiến hoàn tất: ${expectedEnd}` : ''}\n\nNhà Hán Ngữ · Đơn vị thuộc Hệ sinh thái Sky First`;
      const fromHeader = `Nhà Hán Ngữ <${brand.systemFromEmail}>`;

      let sent = 0, failed = 0, providerError = '';
      const CHUNK = 25;
      for (let i = 0; i < recipients.length; i += CHUNK) {
        const chunk = recipients.slice(i, i + CHUNK);
        try {
          const res = await sendViaResend(env, {
            from: fromHeader,
            to: chunk.length === 1 ? chunk : [brand.systemFromEmail],
            bcc: chunk.length === 1 ? [] : chunk,
            subject,
            html,
            text,
            replyTo: user.email,
          });
          if (res?.ok) sent += chunk.length;
          else {
            failed += chunk.length;
            if (!providerError) providerError = res?.error || 'Lỗi gửi email qua Resend.';
          }
        } catch (err) {
          failed += chunk.length;
          if (!providerError) providerError = err?.message || 'Lỗi gửi email.';
        }
      }
      await audit(env, user, 'admin.maintenance.notify', 'system', 'broadcast', { scope, category, subject, total: recipients.length, sent, failed, inAppNotified }, ip);
      return json({ ok: true, total: recipients.length, sent, failed, in_app_notified: inAppNotified, provider_error: providerError || null });
    }
  }

  return notFound('Không tìm thấy API yêu cầu.');
}

// ============================================================================
// WORKER EXPORT
// ============================================================================
const NHN_SPA_PATHS = new Set(['/', '/mail', '/inbox', '/sent', '/drafts', '/archive', '/spam', '/trash', '/contacts', '/settings', '/login', '/admin', '/admin/']);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    try {
      // Chuyển hướng 302 trực tiếp /verified và /verified/* về cổng xác minh chính Sky First
      if (path === '/verified' || path.startsWith('/verified/')) {
        return redirectToVerifiedHub(request, env);
      }

      // Tài nguyên tĩnh (CSS, JS, logo, favicon, sw.js) phục vụ thẳng, không bị chặn bởi bảo trì hay D1
      if (path === '/sw.js' && env.ASSETS) {
        const swRes = await env.ASSETS.fetch(request);
        const headers = new Headers(swRes.headers);
        headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
        return applySecurityHeaders(new Response(swRes.body, { status: swRes.status, headers }));
      }
      if (isStaticAssetPath(path) && env.ASSETS) {
        const staticRes = await env.ASSETS.fetch(request);
        if (staticRes.status !== 404) return applySecurityHeaders(staticRes);
      }

      // Chế độ Bảo trì Hệ thống (HTTP 503) — Super Admin & Trưởng ban Ban Điều hành vẫn đi qua bình thường
      if (env.DB) {
        await ensureDatabaseSchema(env.DB).catch(() => {});
        const maint = await getMaintenanceConfig(env);
        if (maint?.enabled) {
          const isBypass = (
            path === '/api/health' ||
            path === '/api/verified-feed' ||
            path.startsWith('/api/auth/') ||
            path.startsWith('/api/admin/') ||
            path === '/login' ||
            path === '/admin' ||
            path === '/admin/'
          );
          if (!isBypass) {
            const u = await getCurrentUser(request, env).catch(() => null);
            if (!canAccessAdminPortal(u)) {
              if (path.startsWith('/api/')) {
                return applySecurityHeaders(new Response(JSON.stringify({
                  ok: false,
                  maintenance: true,
                  code: 'SYSTEM_MAINTENANCE',
                  error: maint.title,
                  message: maint.message,
                  expectedEnd: maint.expectedEnd || '',
                }), { status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Retry-After': '300', 'Cache-Control': 'no-store' } }));
              }
              return applySecurityHeaders(new Response(renderMaintenance503Html(maint), {
                status: 503,
                headers: { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '300', 'Cache-Control': 'no-store' },
              }));
            }
          }
        }
      }

      if (path.startsWith('/api/')) {
        try {
          return await handleApi(request, env, ctx);
        } catch (err) {
          const refId = 'NHN-' + Date.now().toString(36).toUpperCase();
          console.error('API_ERROR', { refId, path, message: err?.message || err });
          const msg = err?.message === 'MISSING_D1_BINDING'
            ? 'Chưa gắn kết nối cơ sở dữ liệu (binding DB) trên máy chủ.'
            : 'Hệ thống gặp sự cố tạm thời. Vui lòng thử lại.';
          return json({ ok: false, error: msg, code: 'APP_REQUEST_FAILED', refId }, 500);
        }
      }

      // Chặn trực tiếp /admin bằng trang 403 chuẩn Nhà Hán Ngữ nếu người dùng đã đăng nhập nhưng không có quyền
      if ((path === '/admin' || path === '/admin/') && env.DB) {
        const u = await getCurrentUser(request, env).catch(() => null);
        if (u && !canAccessAdminPortal(u)) {
          return applySecurityHeaders(new Response(renderError403Html({ path }), {
            status: 403,
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
          }));
        }
      }

      // Phục vụ tài nguyên tĩnh hoặc SPA cho các tuyến hợp lệ; tuyến không tồn tại trả trang 404 chuẩn thương hiệu
      if (env.ASSETS) {
        const assetRes = await env.ASSETS.fetch(request);
        if (assetRes.status !== 404) return applySecurityHeaders(assetRes);
        if (NHN_SPA_PATHS.has(path)) {
          const spaRes = await env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
          return applySecurityHeaders(spaRes);
        }
        if (wantsHtmlResponse(request, path)) {
          return applySecurityHeaders(new Response(renderError404Html({ path }), {
            status: 404,
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
          }));
        }
        return applySecurityHeaders(new Response('Not Found', { status: 404 }));
      }

      if (!NHN_SPA_PATHS.has(path) && wantsHtmlResponse(request, path)) {
        return applySecurityHeaders(new Response(renderError404Html({ path }), {
          status: 404,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        }));
      }

      return applySecurityHeaders(
        new Response(
          `<!doctype html><html lang="vi"><meta charset="utf-8"><title>${escapeHtml(BRAND.fullTitle)}</title><body><h1>${escapeHtml(BRAND.fullTitle)}</h1><p>${escapeHtml(BRAND.affiliation)}</p></body></html>`,
          { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        )
      );
    } catch (err) {
      const refId = 'NHN-' + Date.now().toString(36).toUpperCase();
      console.error('WORKER_ERROR', { refId, path, message: err?.message || err });
      if (wantsHtmlResponse(request, path)) {
        return applySecurityHeaders(new Response(renderError500Html({ refId, path }), {
          status: 500,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        }));
      }
      return json({ ok: false, error: 'Hệ thống gặp sự cố tạm thời. Vui lòng thử lại.', code: 'APP_REQUEST_FAILED', refId }, 500);
    }
  },

  async email(message, env, ctx) {
    return handleInboundEmail(message, env, ctx);
  },

  async scheduled(_event, env, ctx) {
    ctx.waitUntil(processSendQueue(env));
  },
};
