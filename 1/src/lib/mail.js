// Xử lý MIME, làm sạch HTML theo allowlist an toàn, tạo preview và dựng nội dung thư

import PostalMime from 'postal-mime';
import { escapeHtml } from './http.js';

export function normalizeEmail(v) {
  return String(v || '').trim().toLowerCase();
}

export function isValidEmail(v) {
  const s = String(v || '').trim();
  return s.length > 3 && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export function extractEmailAddress(raw) {
  const str = String(raw || '').trim();
  const m = str.match(/<([^>]+)>/);
  return normalizeEmail(m ? m[1] : str);
}

export function parseRecipientList(value) {
  if (Array.isArray(value)) {
    return [...new Set(value.map(extractEmailAddress).filter(isValidEmail))];
  }
  return [...new Set(
    String(value || '')
      .split(/[,;\n]+/)
      .map(extractEmailAddress)
      .filter(isValidEmail)
  )];
}

export function decodeRfc2047(input) {
  const s = String(input || '');
  return s.replace(/=\?([^?]+)\?([bqBQ])\?([^?]*)\?=/g, (full, _charset, enc, text) => {
    try {
      if (enc.toLowerCase() === 'b') {
        const bin = atob(text.replace(/\s+/g, ''));
        const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
        return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
      }
      const qp = text.replace(/_/g, ' ').replace(/=([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
      const bytes = Uint8Array.from(qp, c => c.charCodeAt(0));
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    } catch {
      return full;
    }
  });
}

// Làm sạch HTML tập trung (loại bỏ script, event handlers, iframe, javascript: URL...)
export function sanitizeEmailHtml(html) {
  let out = String(html || '');
  // Loại bỏ hoàn toàn các thẻ nguy hiểm và nội dung bên trong
  out = out.replace(/<\s*(script|style|iframe|object|embed|applet|form|meta|link|base|svg|math)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
  out = out.replace(/<\s*(script|style|iframe|object|embed|applet|form|meta|link|base|input|button|textarea|select)[^>]*\/?>/gi, '');
  // Loại bỏ các thuộc tính sự kiện on* và srcdoc
  out = out.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  out = out.replace(/\s+srcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  // Vô hiệu hóa URL nguy hiểm (javascript:, vbscript:, data:text/html)
  out = out.replace(/\b(href|src|action|background)\s*=\s*(["'])\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"']*\2/gi, '$1="#"');
  out = out.replace(/\b(href|src|action|background)\s*=\s*(?:javascript|vbscript):[^\s>]+/gi, '$1="#"');
  // Loại bỏ expression() / url(javascript:) trong inline style
  out = out.replace(/style\s*=\s*(["'])([\s\S]*?)\1/gi, (_m, q, css) => {
    const cleanCss = css
      .replace(/expression\s*\([^)]*\)/gi, '')
      .replace(/url\s*\(\s*['"]?\s*(?:javascript|vbscript|data:text\/html)[^)]*\)/gi, '')
      .replace(/behavior\s*:[^;]+/gi, '');
    return `style=${q}${cleanCss}${q}`;
  });
  return out;
}

export function htmlToPlainText(html) {
  return String(html || '')
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/\s*(p|div|li|tr|h[1-6])\s*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function plainTextToHtml(text) {
  return `<div style="font-family:'Times New Roman',Times,serif;font-size:13.5pt;line-height:1.65;color:#1F1B18;">${escapeHtml(text).replace(/\r?\n/g, '<br>')}</div>`;
}

// Ép 100% font Times New Roman cho toàn bộ email gửi đi, giữ nguyên 100% xuống dòng, bố cục, bảng, màu sắc
export function enforceTimesNewRomanHtml(html) {
  let clean = sanitizeEmailHtml(html || '');
  if (!clean.trim()) return '';
  // Nếu nội dung là văn bản thuần (chưa có thẻ HTML xuống dòng/khối), chuyển toàn bộ \n thành <br> để Gmail không dính liền thành 1 đoạn
  const hasBlockOrBreakTag = /<(?:p|div|br|table|tr|td|th|li|ul|ol|h[1-6]|blockquote|hr|section|article)\b/i.test(clean);
  if (!hasBlockOrBreakTag) {
    clean = clean.replace(/\r?\n/g, '<br>');
  }
  // Chuẩn hóa mọi thuộc tính font-family bên trong inline style về Times New Roman
  clean = clean.replace(/font-family\s*:\s*[^;"']+(?=[;"']|$)/gi, "font-family:'Times New Roman',Times,serif");
  // Chuẩn hóa thẻ <font face="..."> cũ (hay xuất hiện khi copy từ Word/Docs)
  clean = clean.replace(/(<font\b[^>]*\bface\s*=\s*)(["'])[^"']*\2/gi, "$1$2Times New Roman$2");
  // Bổ sung font-family trực tiếp cho các thẻ p/div/td/th/li chưa khai báo để Gmail iOS/Android không ghi đè font hệ thống
  clean = clean.replace(/<(p|div|td|th|li)(\s[^>]*)?>/gi, (full, tag, attrs = '') => {
    if (/font-family/i.test(attrs)) return full;
    if (/style\s*=/i.test(attrs)) {
      return `<${tag}${attrs.replace(/style\s*=\s*(["'])([\s\S]*?)\1/i, (_sm, q, css) => `style=${q}font-family:'Times New Roman',Times,serif;${css}${q}`)}>`;
    }
    return `<${tag}${attrs} style="font-family:'Times New Roman',Times,serif;">`;
  });
  if (/<html\b/i.test(clean) && /<body\b/i.test(clean)) {
    return clean.replace(/<body([^>]*)>/i, (_m, attrs) => {
      if (/style\s*=/i.test(attrs)) {
        return `<body${attrs.replace(/style\s*=\s*(["'])([\s\S]*?)\1/i, (_sm, q, css) => `style=${q}font-family:'Times New Roman',Times,serif;${css}${q}`)}>`;
      }
      return `<body${attrs} style="font-family:'Times New Roman',Times,serif;">`;
    });
  }
  return `<div style="font-family:'Times New Roman',Times,serif;font-size:13.5pt;line-height:1.65;color:#1F1B18;">${clean}</div>`;
}

export function makePreview(text, maxLen = 160) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export async function parseStoredMime(rawBytes) {
  const parser = new PostalMime();
  const parsed = await parser.parse(rawBytes);
  const text = parsed.text || htmlToPlainText(parsed.html || '');
  const html = parsed.html ? sanitizeEmailHtml(parsed.html) : plainTextToHtml(text);
  return {
    subject: decodeRfc2047(parsed.subject || '(Không có tiêu đề)'),
    from: parsed.from || null,
    to: parsed.to || [],
    cc: parsed.cc || [],
    date: parsed.date || null,
    messageId: parsed.messageId || null,
    inReplyTo: parsed.inReplyTo || null,
    text,
    html,
    attachments: Array.isArray(parsed.attachments) ? parsed.attachments : [],
  };
}

export function buildSimpleMime({ from, to = [], cc = [], subject = '', text = '', html = '', messageId = '' }) {
  const boundary = `nhn_${crypto.randomUUID().replace(/-/g, '')}`;
  const encodedSubj = `=?UTF-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`;
  const lines = [
    `From: ${from}`,
    `To: ${to.join(', ')}`,
  ];
  if (cc.length) lines.push(`Cc: ${cc.join(', ')}`);
  if (messageId) lines.push(`Message-ID: ${messageId}`);
  lines.push(
    `Date: ${new Date().toUTCString()}`,
    `Subject: ${encodedSubj}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset="utf-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    text || htmlToPlainText(html),
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="utf-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    html || plainTextToHtml(text),
    '',
    `--${boundary}--`,
    ''
  );
  return lines.join('\r\n');
}
