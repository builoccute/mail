// Gửi thư ra ngoài qua Resend API (RESEND_API_KEY) và kiểm tra DNS (SPF/DKIM/DMARC/MX)

import { getBrandConfig } from '../config.js';

export function buildResendPayload({
  from,
  to = [],
  cc = [],
  bcc = [],
  subject = '',
  html = '',
  text = '',
  replyTo = '',
  attachments = [],
  headers = null,
}) {
  const payload = {
    from,
    to,
    subject,
  };
  if (cc.length) payload.cc = cc;
  if (bcc.length) payload.bcc = bcc;
  if (html) payload.html = html;
  if (text) payload.text = text;
  if (replyTo) payload.reply_to = replyTo;
  if (headers && typeof headers === 'object' && Object.keys(headers).length) payload.headers = headers;
  if (attachments.length) {
    payload.attachments = attachments.map(a => ({
      filename: a.filename,
      content: a.base64,
      content_type: a.contentType || 'application/octet-stream',
    }));
  }
  return payload;
}

export async function sendViaResend(env, message) {
  const apiKey = String(env.RESEND_API_KEY || '').trim();
  const brand = getBrandConfig(env);
  if (!apiKey) {
    return {
      ok: false,
      status: 'unconfigured',
      error: 'Chưa cấu hình RESEND_API_KEY để gửi thư ra ngoài.',
    };
  }
  const fromEmail = message.from || `${brand.name} <${brand.systemFromEmail}>`;
  const payload = buildResendPayload({ ...message, from: fromEmail });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.id) {
      return { ok: true, status: 'accepted', providerMessageId: data.id };
    }
    return {
      ok: false,
      status: res.status === 429 || res.status >= 500 ? 'retryable' : 'failed',
      httpStatus: res.status,
      error: data?.message || `Resend trả mã ${res.status}`,
    };
  } catch (err) {
    return {
      ok: false,
      status: 'retryable',
      error: err?.message || 'Lỗi kết nối tới dịch vụ gửi thư.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function queryDnsRecord(name, type = 'TXT') {
  try {
    const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`;
    const res = await fetch(url, { headers: { Accept: 'application/dns-json' } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.Answer) ? data.Answer.map(a => String(a.data || '').replace(/^"|"$/g, '')) : [];
  } catch {
    return [];
  }
}

export async function inspectDomainDns(domain) {
  const clean = String(domain || '').trim().toLowerCase();
  const [mx, txt, dmarc, resendDkim] = await Promise.all([
    queryDnsRecord(clean, 'MX'),
    queryDnsRecord(clean, 'TXT'),
    queryDnsRecord(`_dmarc.${clean}`, 'TXT'),
    queryDnsRecord(`resend._domainkey.${clean}`, 'TXT'),
  ]);
  const hasSpf = txt.some(r => /v=spf1/i.test(r));
  const hasDmarc = dmarc.some(r => /v=DMARC1/i.test(r));
  const hasMx = mx.length > 0;
  const hasDkim = resendDkim.length > 0;
  return {
    domain: clean,
    checked_at: new Date().toISOString(),
    mx_status: hasMx ? 'configured' : 'missing',
    spf_status: hasSpf ? 'configured' : 'missing',
    dmarc_status: hasDmarc ? 'configured' : 'missing',
    dkim_status: hasDkim ? 'configured' : 'missing',
    records: { mx, spf: txt.filter(r => /v=spf1/i.test(r)), dmarc, dkim: resendDkim },
  };
}
