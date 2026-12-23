// Các tiện ích phản hồi HTTP và header bảo mật chuẩn

export function applySecurityHeaders(response) {
  const headers = new Headers(response.headers);
  if (!headers.has('X-Content-Type-Options')) headers.set('X-Content-Type-Options', 'nosniff');
  if (!headers.has('X-Frame-Options')) headers.set('X-Frame-Options', 'SAMEORIGIN');
  if (!headers.has('Referrer-Policy')) headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (!headers.has('Permissions-Policy')) headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export function json(data, status = 200, extraHeaders = {}) {
  return applySecurityHeaders(
    new Response(JSON.stringify(data), {
      status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...extraHeaders,
      },
    })
  );
}

export async function bodyJson(request, maxBytes = 2 * 1024 * 1024) {
  const len = Number(request.headers.get('content-length') || 0);
  if (len > maxBytes) throw new Error('PAYLOAD_TOO_LARGE');
  const text = await request.text();
  if (!text) return {};
  if (text.length > maxBytes) throw new Error('PAYLOAD_TOO_LARGE');
  return JSON.parse(text);
}

export const badRequest = (error = 'Yêu cầu không hợp lệ.') => json({ ok: false, error }, 400);
export const unauthorized = (error = 'Bạn cần đăng nhập để tiếp tục.') => json({ ok: false, error }, 401);
export const forbidden = (error = 'Bạn không có quyền thực hiện thao tác này.') => json({ ok: false, error }, 403);
export const notFound = (error = 'Không tìm thấy dữ liệu yêu cầu.') => json({ ok: false, error }, 404);
export const tooManyRequests = (error = 'Thao tác quá nhanh. Vui lòng thử lại sau ít phút.') => json({ ok: false, error }, 429);

export function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) map[k] = decodeURIComponent(v);
  }
  return map;
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function csvCell(value) {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
