// Các trang lỗi chuẩn thương hiệu Nhà Hán Ngữ (403, 404, 500, 503 Bảo trì)
// và mẫu email thông báo / phản hồi cảm xúc / chân thư liên hệ (100% Times New Roman)

import { escapeHtml } from './http.js';

const NHN_PAGE_STYLES = `
  :root {
    --nhn-red: #8B1E1E;
    --nhn-red-dark: #6D1414;
    --nhn-gold: #B8862D;
    --nhn-paper: #FAF7F1;
    --nhn-card: #FFFFFF;
    --nhn-border: #E6DEC8;
    --nhn-ink: #1F1B18;
    --nhn-muted: #6E6257;
    --nhn-warn-bg: #FFF7ED;
    --nhn-warn-border: #F5CBA7;
    --nhn-warn-ink: #9A3412;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    min-height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: radial-gradient(circle at top right, #F3E9D8 0%, var(--nhn-paper) 55%, #F2ECE0 100%);
    color: var(--nhn-ink);
    -webkit-font-smoothing: antialiased;
  }
  .nhn-shell {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
  }
  .nhn-card {
    width: 100%;
    max-width: 560px;
    background: var(--nhn-card);
    border: 1px solid var(--nhn-border);
    border-radius: 18px;
    box-shadow: 0 20px 50px rgba(72, 24, 18, 0.08);
    overflow: hidden;
  }
  .nhn-banner {
    background: linear-gradient(135deg, #6B1414 0%, var(--nhn-red) 65%, #A32A2A 100%);
    border-bottom: 3px solid var(--nhn-gold);
    padding: 20px 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: #FFFFFF;
  }
  .nhn-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    color: #FFFFFF;
  }
  .nhn-brand img {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: #FFFFFF;
    padding: 3px;
    object-fit: contain;
  }
  .nhn-brand-name {
    font-weight: 800;
    font-size: 15px;
    letter-spacing: 0.04em;
    line-height: 1.2;
  }
  .nhn-brand-sub {
    font-size: 11px;
    color: #F3E5C2;
    margin-top: 2px;
  }
  .nhn-pill {
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(243, 229, 194, 0.45);
    color: #FFF8E7;
    white-space: nowrap;
  }
  .nhn-body {
    padding: 30px 26px 26px;
  }
  .nhn-icon {
    width: 54px;
    height: 54px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    background: #FBF3E4;
    color: var(--nhn-red);
    border: 1px solid var(--nhn-border);
  }
  .nhn-icon.is-err { background: #FEF2F2; color: #991B1B; border-color: #FECACA; }
  .nhn-icon.is-warn { background: var(--nhn-warn-bg); color: var(--nhn-warn-ink); border-color: var(--nhn-warn-border); }
  h1 {
    margin: 0 0 10px;
    font-size: 23px;
    line-height: 1.3;
    color: var(--nhn-ink);
    font-weight: 800;
  }
  p.nhn-desc {
    margin: 0 0 18px;
    font-size: 14.5px;
    line-height: 1.65;
    color: var(--nhn-muted);
  }
  .nhn-meta {
    background: var(--nhn-paper);
    border: 1px solid var(--nhn-border);
    border-radius: 12px;
    padding: 13px 16px;
    margin-bottom: 22px;
    font-size: 13px;
    line-height: 1.55;
    color: var(--nhn-muted);
  }
  .nhn-meta.warn {
    background: var(--nhn-warn-bg);
    border-color: var(--nhn-warn-border);
    color: var(--nhn-warn-ink);
  }
  .nhn-meta strong { color: var(--nhn-ink); }
  .nhn-meta.warn strong { color: var(--nhn-warn-ink); }
  .nhn-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .nhn-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .nhn-btn-primary {
    background: var(--nhn-red);
    color: #FFFFFF;
  }
  .nhn-btn-primary:hover { background: var(--nhn-red-dark); }
  .nhn-btn-secondary {
    background: #FFFFFF;
    color: var(--nhn-ink);
    border-color: var(--nhn-border);
  }
  .nhn-btn-secondary:hover { background: var(--nhn-paper); border-color: var(--nhn-gold); }
  .nhn-footer {
    padding: 14px 26px 16px;
    border-top: 1px solid var(--nhn-border);
    background: #FCF9F4;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: var(--nhn-muted);
  }
  .nhn-footer a {
    color: var(--nhn-red);
    text-decoration: none;
    font-weight: 600;
  }
  .nhn-footer a:hover { text-decoration: underline; }
  @media (max-width: 520px) {
    .nhn-banner, .nhn-body, .nhn-footer { padding-left: 18px; padding-right: 18px; }
    h1 { font-size: 20px; }
    .nhn-btn { width: 100%; }
  }
`;

function renderNhnPage({ title, pill, iconClass = '', iconSvg, heading, description, metaHtml = '', actionsHtml, footerRight = '' }) {
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(title)} — Thư điện tử Nhà Hán Ngữ</title>
  <link rel="icon" type="image/png" href="/favicon.png">
  <style>${NHN_PAGE_STYLES}</style>
</head>
<body>
  <main class="nhn-shell">
    <section class="nhn-card" role="region" aria-label="${escapeHtml(title)}">
      <header class="nhn-banner">
        <a class="nhn-brand" href="/">
          <img src="/logo-nhahanngu-mark.png" alt="Nhà Hán Ngữ" onerror="this.style.display='none'">
          <div>
            <div class="nhn-brand-name">NHÀ HÁN NGỮ</div>
            <div class="nhn-brand-sub">Thư điện tử nội bộ &amp; đối ngoại</div>
          </div>
        </a>
        <span class="nhn-pill">${escapeHtml(pill)}</span>
      </header>
      <div class="nhn-body">
        <div class="nhn-icon ${iconClass}" aria-hidden="true">${iconSvg}</div>
        <h1>${escapeHtml(heading)}</h1>
        <p class="nhn-desc">${escapeHtml(description)}</p>
        ${metaHtml}
        <div class="nhn-actions">${actionsHtml}</div>
      </div>
      <footer class="nhn-footer">
        <span>Nhà Hán Ngữ · Đơn vị thuộc Hệ sinh thái Sky First</span>
        <span>${footerRight || '<a href="/">Hộp thư</a> · <a href="/verified">Xác minh danh tính</a>'}</span>
      </footer>
    </section>
  </main>
</body>
</html>`;
}

export function renderError403Html({ path = '/admin' } = {}) {
  return renderNhnPage({
    title: '403 · Không có quyền truy cập',
    pill: 'HTTP 403',
    iconClass: 'is-err',
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    heading: 'Bạn không có quyền truy cập khu vực này',
    description: 'Khu vực quản trị Nhà Hán Ngữ Mail chỉ dành riêng cho Quản trị cao nhất và Trưởng ban Ban Điều hành. Mọi tài khoản thuộc chức vụ hoặc Ban khác không có quyền xem hay tạo tài khoản.',
    metaHtml: `<div class="nhn-meta">Đường dẫn yêu cầu: <strong>${escapeHtml(String(path || '/admin').slice(0, 160))}</strong></div>`,
    actionsHtml: `
      <a class="nhn-btn nhn-btn-primary" href="/">Quay lại Hộp thư</a>
      <a class="nhn-btn nhn-btn-secondary" href="/verified">Cổng Xác minh</a>
    `,
  });
}

export function renderError404Html({ path = '/' } = {}) {
  return renderNhnPage({
    title: '404 · Không tìm thấy trang',
    pill: 'HTTP 404',
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8.5 11h5"/></svg>`,
    heading: 'Không tìm thấy trang bạn yêu cầu',
    description: 'Đường dẫn bạn vừa truy cập không tồn tại hoặc đã được thay đổi trên hệ thống Thư điện tử Nhà Hán Ngữ.',
    metaHtml: `<div class="nhn-meta">Đường dẫn: <strong>${escapeHtml(String(path || '/').slice(0, 160))}</strong></div>`,
    actionsHtml: `
      <a class="nhn-btn nhn-btn-primary" href="/">Về Hộp thư chính</a>
      <a class="nhn-btn nhn-btn-secondary" href="/verified">Cổng Xác minh</a>
    `,
  });
}

export function renderError500Html({ refId = '', path = '/' } = {}) {
  const safeRef = refId || `NHN-${Date.now().toString(36).toUpperCase()}`;
  return renderNhnPage({
    title: '500 · Sự cố hệ thống tạm thời',
    pill: 'HTTP 500',
    iconClass: 'is-err',
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    heading: 'Hệ thống đang gặp sự cố tạm thời',
    description: 'Thư điện tử Nhà Hán Ngữ chưa thể hoàn tất yêu cầu lúc này. Toàn bộ hộp thư và tệp đính kèm của bạn vẫn an toàn. Vui lòng thử tải lại sau ít giây.',
    metaHtml: `<div class="nhn-meta">Mã tham chiếu: <strong>${escapeHtml(safeRef)}</strong><br>Tuyến truy cập: <strong>${escapeHtml(String(path || '/').slice(0, 160))}</strong></div>`,
    actionsHtml: `
      <button type="button" class="nhn-btn nhn-btn-primary" onclick="window.location.reload()">Tải lại trang</button>
      <a class="nhn-btn nhn-btn-secondary" href="/">Về Hộp thư</a>
    `,
  });
}

export function renderMaintenance503Html(config = {}) {
  const heading = String(config.title || 'Hệ thống Thư điện tử Nhà Hán Ngữ đang bảo trì nâng cấp').trim();
  const description = String(
    config.message ||
      'Ban Điều hành đang tiến hành bảo trì định kỳ để nâng cao chất lượng dịch vụ và độ ổn định. Dữ liệu thư điện tử của bạn hoàn toàn an toàn.'
  ).trim();
  const expectedEnd = String(config.expectedEnd || '').trim();
  const parts = [];
  if (expectedEnd) parts.push(`Thời gian dự kiến hoàn tất: <strong>${escapeHtml(expectedEnd)}</strong>`);
  parts.push('Trạng thái: <strong>Đang bảo trì có kế hoạch (HTTP 503)</strong>');

  return renderNhnPage({
    title: '503 · Bảo trì hệ thống',
    pill: 'BẢO TRÌ · 503',
    iconClass: 'is-warn',
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    heading,
    description,
    metaHtml: `<div class="nhn-meta warn">${parts.join('<br>')}</div>`,
    actionsHtml: `
      <button type="button" class="nhn-btn nhn-btn-primary" onclick="window.location.reload()">Kiểm tra lại</button>
      <a class="nhn-btn nhn-btn-secondary" href="/verified">Cổng Xác minh</a>
    `,
    footerRight: '<a href="/admin">Đăng nhập Quản trị</a> · <a href="/verified">Xác minh</a>',
  });
}

// Mẫu email thông báo hàng loạt (100% Times New Roman)
export function buildBroadcastEmailHtml({ subject = '', title = '', message = '', expectedEnd = '', category = 'maintenance' } = {}) {
  const badgeMap = {
    maintenance: { label: 'THÔNG BÁO BẢO TRÌ HỆ THỐNG', bg: '#FFF7ED', color: '#9A3412', border: '#F5CBA7' },
    security: { label: 'CẢNH BÁO BẢO MẬT', bg: '#FEF2F2', color: '#991B1B', border: '#FECACA' },
    announcement: { label: 'THÔNG BÁO TỪ BAN ĐIỀU HÀNH', bg: '#FBF3E4', color: '#8B1E1E', border: '#E6DEC8' },
  };
  const badge = badgeMap[category] || badgeMap.announcement;
  const safeTitle = escapeHtml(title || subject || 'Thông báo từ Nhà Hán Ngữ');
  const bodyParagraphs = escapeHtml(message || '')
    .split(/\r?\n/)
    .map((line) => (line.trim() ? `<p style="margin:0 0 12px;font-family:'Times New Roman',Times,serif;font-size:13.5pt;line-height:1.65;color:#1F1B18;">${line}</p>` : ''))
    .join('');

  return `<!doctype html>
<html lang="vi">
<body style="margin:0;padding:24px 12px;background:#FAF7F1;font-family:'Times New Roman',Times,serif;color:#1F1B18;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;width:100%;background:#FFFFFF;border:1px solid #E6DEC8;border-radius:12px;overflow:hidden;font-family:'Times New Roman',Times,serif;">
          <tr>
            <td style="background:#8B1E1E;padding:20px 28px;border-bottom:3px solid #B8862D;font-family:'Times New Roman',Times,serif;">
              <div style="font-size:18pt;font-weight:700;letter-spacing:0.6px;color:#FFFFFF;font-family:'Times New Roman',Times,serif;">NHÀ HÁN NGỮ</div>
              <div style="font-size:11pt;color:#F3E5C2;margin-top:3px;font-family:'Times New Roman',Times,serif;">Đơn vị thuộc Hệ sinh thái Sky First · mail.nhahanngu.io.vn</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;font-family:'Times New Roman',Times,serif;">
              <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:${badge.bg};border:1px solid ${badge.border};color:${badge.color};font-size:10pt;font-weight:700;letter-spacing:0.4px;margin-bottom:14px;font-family:'Times New Roman',Times,serif;">${badge.label}</div>
              <h1 style="margin:0 0 16px;font-size:17pt;line-height:1.35;color:#8B1E1E;font-family:'Times New Roman',Times,serif;">${safeTitle}</h1>
              ${bodyParagraphs}
              ${
                expectedEnd
                  ? `<div style="margin:18px 0;padding:12px 16px;border-left:3px solid #B8862D;background:#FAF7F1;font-size:12.5pt;color:#1F1B18;font-family:'Times New Roman',Times,serif;">
                      <strong>Thời gian dự kiến hoàn tất:</strong> ${escapeHtml(expectedEnd)}
                    </div>`
                  : ''
              }
              <p style="margin:22px 0 4px;font-size:13pt;font-family:'Times New Roman',Times,serif;">Trân trọng,</p>
              <p style="margin:0;font-size:13pt;font-weight:700;color:#8B1E1E;font-family:'Times New Roman',Times,serif;">Ban Điều hành Nhà Hán Ngữ</p>
            </td>
          </tr>
          <tr>
            <td style="background:#FAF7F1;padding:14px 28px;border-top:1px solid #ECE4D4;font-size:10.5pt;color:#6E6257;text-align:center;font-family:'Times New Roman',Times,serif;">
              Nhà Hán Ngữ · Đơn vị thuộc Hệ sinh thái Sky First · <a href="https://www.nhahanngu.io.vn" style="color:#8B1E1E;text-decoration:none;font-weight:700;">www.nhahanngu.io.vn</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// Mẫu email phản hồi cảm xúc (100% Times New Roman)
export function buildReactionEmailHtml({ emoji = '👍', label = 'Đã thích', originalSubject = '', senderName = '', senderEmail = '' } = {}) {
  return `<!doctype html>
<html lang="vi">
<body style="margin:0;padding:20px 12px;background:#FAF7F1;font-family:'Times New Roman',Times,serif;color:#1F1B18;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="540" cellspacing="0" cellpadding="0" border="0" style="max-width:540px;width:100%;background:#FFFFFF;border:1px solid #E6DEC8;border-radius:12px;overflow:hidden;font-family:'Times New Roman',Times,serif;">
          <tr>
            <td style="background:#8B1E1E;padding:14px 22px;border-bottom:2px solid #B8862D;color:#FFFFFF;font-family:'Times New Roman',Times,serif;">
              <strong style="font-size:13.5pt;font-family:'Times New Roman',Times,serif;">NHÀ HÁN NGỮ</strong>
              <span style="font-size:10.5pt;color:#F3E5C2;margin-left:8px;font-family:'Times New Roman',Times,serif;">Phản hồi cảm xúc</span>
            </td>
          </tr>
          <tr>
            <td style="padding:22px;font-family:'Times New Roman',Times,serif;">
              <p style="margin:0 0 12px;font-size:13.5pt;line-height:1.6;font-family:'Times New Roman',Times,serif;">
                <strong>${escapeHtml(senderName || senderEmail)}</strong> vừa gửi phản hồi cảm xúc cho thư của bạn:
              </p>
              <div style="margin:14px 0;padding:14px 18px;border-radius:10px;background:#FAF7F1;border:1px solid #E6DEC8;font-size:15pt;font-family:'Times New Roman',Times,serif;">
                <span style="font-size:22pt;vertical-align:middle;margin-right:10px;">${escapeHtml(emoji)}</span>
                <strong style="color:#8B1E1E;vertical-align:middle;">${escapeHtml(label)}</strong>
              </div>
              <p style="margin:12px 0 0;font-size:12pt;color:#6E6257;font-family:'Times New Roman',Times,serif;">
                Chủ đề gốc: <em>${escapeHtml(originalSubject || '(Không có tiêu đề)')}</em>
              </p>
            </td>
          </tr>
          <tr>
            <td style="background:#FAF7F1;padding:12px 22px;border-top:1px solid #ECE4D4;font-size:10.5pt;color:#6E6257;font-family:'Times New Roman',Times,serif;">
              Nhà Hán Ngữ · Đơn vị thuộc Hệ sinh thái Sky First · mail.nhahanngu.io.vn
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// Khối thông tin liên hệ chính thức đính kèm cuối thư gửi đi (100% Times New Roman)
export function buildContactCardFooterHtml(user = {}) {
  const name = String(user.display_name || '').trim();
  const roleLine = [user.position_name, user.department_name].filter(Boolean).join(' · ');
  const email = String(user.email || '').trim();
  const phone = String(user.contact_phone || '').trim();
  const zalo = String(user.contact_zalo || '').trim();
  const recovery = String(user.contact_recovery_email || '').trim();
  const address = String(user.contact_address || '').trim();
  const note = String(user.contact_note || '').trim();

  if (!name && !phone && !zalo && !address && !note) return '';

  const details = [];
  if (email) details.push(`<strong>Email:</strong> ${escapeHtml(email)}`);
  if (phone) details.push(`<strong>Điện thoại:</strong> ${escapeHtml(phone)}`);
  if (zalo) details.push(`<strong>Zalo / Kênh liên hệ:</strong> ${escapeHtml(zalo)}`);
  if (recovery) details.push(`<strong>Email liên hệ phụ:</strong> ${escapeHtml(recovery)}`);
  if (address) details.push(`<strong>Địa chỉ:</strong> ${escapeHtml(address)}`);

  return `
<div data-nhn-contact-footer="1" style="margin-top:22px;padding-top:14px;border-top:2px solid #B8862D;font-family:'Times New Roman',Times,serif;color:#1F1B18;font-size:12pt;line-height:1.55;">
  <div style="font-weight:700;font-size:13pt;color:#8B1E1E;font-family:'Times New Roman',Times,serif;">${escapeHtml(name || email)}</div>
  ${roleLine ? `<div style="font-size:11.5pt;color:#5A4F45;margin-top:2px;font-family:'Times New Roman',Times,serif;">${escapeHtml(roleLine)} — Nhà Hán Ngữ</div>` : ''}
  ${details.length ? `<div style="margin-top:6px;font-size:11.5pt;color:#2A2420;font-family:'Times New Roman',Times,serif;">${details.join(' &nbsp;|&nbsp; ')}</div>` : ''}
  ${note ? `<div style="margin-top:4px;font-size:11pt;font-style:italic;color:#6E6257;font-family:'Times New Roman',Times,serif;">${escapeHtml(note)}</div>` : ''}
  <div style="margin-top:6px;font-size:10.5pt;color:#7A6E63;font-family:'Times New Roman',Times,serif;">Nhà Hán Ngữ · Đơn vị thuộc Hệ sinh thái Sky First · <a href="https://www.nhahanngu.io.vn" style="color:#8B1E1E;text-decoration:none;">www.nhahanngu.io.vn</a></div>
</div>`;
}
