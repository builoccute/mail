// Thư điện tử Nhà Hán Ngữ — Đơn vị thuộc Hệ sinh thái Sky First

const ICONS = {
  mail: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  send: '<svg class="ico" viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  draft: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
  star: '<svg class="ico" viewBox="0 0 24 24"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
  archive: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a2 2 0 002 2h10a2 2 0 002-2V8"/><path d="M10 12h4"/></svg>',
  spam: '<svg class="ico" viewBox="0 0 24 24"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  trash: '<svg class="ico" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
  contacts: '<svg class="ico" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  template: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
  settings: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 010 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
  shield: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  admin: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="7" y1="17" x2="7.01" y2="17"/></svg>',
  search: '<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  menu: '<svg class="ico" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  sun: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>',
  logout: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  refresh: '<svg class="ico" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>',
  plus: '<svg class="ico" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  paperclip: '<svg class="ico" viewBox="0 0 24 24"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></svg>',
  undo: '<svg class="ico" viewBox="0 0 24 24"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 00-4-4H4"/></svg>',
  download: '<svg class="ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  close: '<svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
};

const state = {
  ready: false,
  user: null,
  brand: null,
  mailboxes: [],
  counts: {},
  labels: [],
  storage: { used_bytes: 0, quota_bytes: 536870912 },
  theme: localStorage.getItem('nhn_theme') || 'light',
  view: 'mail', // mail | contacts | templates | settings | admin
  folder: 'inbox',
  labelId: null,
  search: '',
  messages: [],
  drafts: [],
  selectedId: null,
  selectedMessage: null,
  contacts: [],
  templates: [],
  signatures: [],
  autoReply: null,
  rules: [],
  mfaSetup: null,
  adminTab: 'users',
  adminOverview: null,
  adminUsers: [],
  adminDomains: [],
  adminLogs: [],
  compose: null,
  adminEditUser: null,
  mfaChallenge: null,
  drawerOpen: false,
};

const PERM_LABELS = {
  'mail.use': 'Sử dụng hộp thư',
  'contacts.use': 'Quản lý danh bạ',
  'templates.manage': 'Quản lý mẫu thư',
  'admin.department.view': 'Xem quản trị Ban',
  'admin.department.users': 'Quản lý thành viên Ban',
  'admin.audit.view': 'Xem nhật ký hoạt động',
};
const STATUS_LABELS = {
  received: 'Đã nhận',
  sent: 'Đã gửi',
  queued: 'Đang chờ gửi lại',
  failed: 'Gửi thất bại',
  recalled: 'Đã thu hồi',
  delivered: 'Đã chuyển phát',
};
const DNS_LABELS = {
  configured: 'Đã cấu hình',
  pending: 'Chưa kiểm tra',
  missing: 'Chưa thiết lập',
  error: 'Lỗi kiểm tra',
};
const VERIFIED_LABELS = {
  verified: 'Đã xác minh',
  unverified: 'Chưa xác minh',
  pending: 'Đang xét duyệt',
  suspended: 'Tạm đình chỉ',
};
const AUDIT_LABELS = {
  'auth.login': 'Đăng nhập hệ thống',
  'auth.login.mfa': 'Đăng nhập xác thực 2 lớp',
  'auth.logout': 'Đăng xuất',
  'mail.send': 'Gửi thư điện tử',
  'mail.recall': 'Thu hồi thư',
  'account.password.changed': 'Đổi mật khẩu',
  'account.mfa.enabled': 'Bật bảo mật 2 lớp',
  'account.mfa.disabled': 'Tắt bảo mật 2 lớp',
  'settings.auto_reply.updated': 'Cập nhật trả lời tự động',
  'admin.user.created': 'Cấp tài khoản mới',
  'admin.user.updated': 'Cập nhật tài khoản',
  'admin.user.deleted': 'Xóa tài khoản',
  'admin.department.saved': 'Lưu thông tin Ban',
  'admin.position.saved': 'Lưu chức vụ',
  'admin.domain.added': 'Thêm tên miền',
  'admin.audit.exported': 'Xuất báo cáo nhật ký',
};

function labelPerm(code) { return PERM_LABELS[code] || code; }
function labelStatus(code) { return STATUS_LABELS[code] || code; }
function labelDns(code) { return DNS_LABELS[code] || code; }
function labelVerified(code) { return VERIFIED_LABELS[code] || 'Chưa xác minh'; }
function labelAudit(code) { return AUDIT_LABELS[code] || code; }
function buildSandboxedDoc(html) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><base target="_blank"><style>body{margin:14px;font-family:'Segoe UI',Arial,sans-serif;font-size:14.5px;line-height:1.65;color:#1F1B18;background:#FFFFFF;word-break:break-word;}img{max-width:100%;height:auto;}a{color:#8B1E1E;}</style></head><body>${html || ''}</body></html>`;
}

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtBytes(bytes) {
  const n = Number(bytes || 0);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function fmtDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(iso);
  }
}

function toast(msg, type = '') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({ ok: false, error: 'Phản hồi không hợp lệ.' }));
  if (!res.ok) throw new Error(data.error || `Lỗi ${res.status}`);
  return data;
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('nhn_theme', state.theme);
}

async function boot() {
  applyTheme(state.theme);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(regs => {
      for (const r of regs) r.unregister().catch(() => {});
    }).catch(() => {});
    if ('caches' in window) {
      caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(() => {});
    }
  }
  try {
    const data = await api('/api/init');
    state.user = data.user;
    state.brand = data.brand;
    state.mailboxes = data.mailboxes || [];
    state.counts = data.counts || {};
    state.labels = data.labels || [];
    state.storage = data.storage || state.storage;
    if (data.preferences?.theme) applyTheme(data.preferences.theme);
    state.ready = true;
    const initialPath = location.pathname;
    if (initialPath.startsWith('/admin') && state.user.can_admin) {
      state.view = 'admin';
      await loadAdminData();
    } else if (initialPath === '/contacts') {
      state.view = 'contacts';
      await loadContacts();
    } else if (initialPath === '/templates') {
      state.view = 'templates';
      await loadTemplates();
    } else if (initialPath === '/settings') {
      state.view = 'settings';
      await loadSettings();
    } else {
      await loadFolder('inbox');
    }
  } catch {
    state.user = null;
    state.ready = true;
  }
  render();
}

async function refreshInit() {
  const data = await api('/api/init');
  state.user = data.user;
  state.counts = data.counts || {};
  state.labels = data.labels || [];
  state.storage = data.storage || state.storage;
}

async function loadFolder(folder, labelId = null) {
  state.view = 'mail';
  state.folder = folder;
  state.labelId = labelId;
  state.selectedId = null;
  state.selectedMessage = null;
  state.drawerOpen = false;
  if (folder === 'drafts') {
    const d = await api('/api/drafts');
    state.drafts = d.drafts || [];
    state.messages = [];
  } else {
    const params = new URLSearchParams();
    if (labelId) params.set('labelId', String(labelId));
    else params.set('folder', folder);
    if (state.search) params.set('q', state.search);
    const res = await api(`/api/messages?${params.toString()}`);
    state.messages = res.messages || [];
  }
  render();
}

async function openMessage(id) {
  state.selectedId = id;
  const res = await api(`/api/messages/${id}`);
  state.selectedMessage = res.message;
  await refreshInit().catch(() => {});
  render();
}

async function loadContacts() {
  const res = await api('/api/contacts');
  state.contacts = res.contacts || [];
}

async function loadTemplates() {
  const res = await api('/api/templates');
  state.templates = res.templates || [];
}

async function loadSettings() {
  const [sigs, ar, rules] = await Promise.all([
    api('/api/signatures'),
    api('/api/auto-reply'),
    api('/api/rules'),
  ]);
  state.signatures = sigs.signatures || [];
  state.autoReply = ar.config || null;
  state.rules = rules.rules || [];
}

async function loadAdminData() {
  if (!state.user?.can_admin) return;
  const [ov, us, doms] = await Promise.all([
    api('/api/admin/overview'),
    api('/api/admin/users'),
    api('/api/admin/domains'),
  ]);
  state.adminOverview = ov;
  state.adminUsers = us.users || [];
  state.adminDomains = doms.domains || [];
  try {
    const lg = await api('/api/admin/audit?limit=120');
    state.adminLogs = lg.logs || [];
  } catch {
    state.adminLogs = [];
  }
}

async function openCompose(preset = {}) {
  if (!state.templates.length) await loadTemplates().catch(() => {});
  if (!state.signatures.length) {
    const s = await api('/api/signatures').catch(() => ({ signatures: [] }));
    state.signatures = s.signatures || [];
  }
  const defSig = state.signatures.find(s => s.is_default);
  let html = preset.html || '';
  if (!html && defSig?.content_html) {
    html = `<p><br></p><div style="margin-top:16px;padding-top:10px;border-top:1px solid #E7DFD2;">${defSig.content_html}</div>`;
  }
  state.compose = {
    draft_id: preset.draft_id || null,
    to: preset.to || '',
    cc: preset.cc || '',
    bcc: preset.bcc || '',
    subject: preset.subject || '',
    html,
    attachments: [],
  };
  render();
}

// ============================================================================
// RENDER GIAO DIỆN
// ============================================================================
function renderAuth() {
  return `
    <div class="auth-wrap">
      <div class="auth-card">
        <div class="auth-logo-wrap">
          <img class="auth-logo" src="/logo-nhahanngu.png" alt="Nhà Hán Ngữ">
        </div>
        <div class="auth-affil">Đơn vị thuộc Hệ sinh thái Sky First</div>
        ${
          state.mfaChallenge
            ? `
            <h1 class="auth-title">Xác thực 2 lớp</h1>
            <p class="auth-desc">Nhập mã 6 chữ số từ ứng dụng xác thực hoặc mã khôi phục.</p>
            <form id="mfa-form">
              <div class="field">
                <label for="mfa-code">Mã xác thực</label>
                <input id="mfa-code" class="input" required autocomplete="one-time-code" placeholder="000000">
              </div>
              <button class="btn btn-primary btn-block" type="submit">Xác nhận đăng nhập</button>
              <button class="btn btn-outline btn-block" type="button" id="mfa-cancel" style="margin-top:8px;">Quay lại</button>
            </form>`
            : `
            <h1 class="auth-title">Đăng nhập Thư điện tử</h1>
            <p class="auth-desc">Hệ thống thư điện tử chính thức dành cho thành viên và các Ban của Nhà Hán Ngữ.</p>
            <form id="login-form">
              <div class="field">
                <label for="login-email">Địa chỉ email</label>
                <input id="login-email" class="input" type="email" required autocomplete="username" placeholder="ten@nhahanngu.io.vn">
              </div>
              <div class="field">
                <label for="login-pass">Mật khẩu</label>
                <input id="login-pass" class="input" type="password" required autocomplete="current-password" placeholder="Nhập mật khẩu">
              </div>
              <button class="btn btn-primary btn-block" type="submit">Đăng nhập</button>
            </form>`
        }
        <div class="auth-foot">
          <a href="/verified">${ICONS.shield} Tra cứu xác minh</a>
          <button class="btn btn-sm btn-outline" type="button" id="toggle-theme-auth">${ICONS.sun} ${state.theme === 'dark' ? 'Giao diện Sáng' : 'Giao diện Tối'}</button>
        </div>
      </div>
    </div>`;
}

function renderSidebar() {
  const pct = Math.min(100, Math.round(((state.storage.used_bytes || 0) / Math.max(1, state.storage.quota_bytes || 1)) * 100));
  const navBtn = (id, label, ico, countKey, active) => `
    <button class="nav-item ${active ? 'active' : ''}" data-nav="${id}">
      ${ico}<span>${label}</span>
      ${countKey && state.counts[countKey] ? `<span class="count">${state.counts[countKey]}</span>` : ''}
    </button>`;

  return `
    <div class="drawer-overlay ${state.drawerOpen ? 'open' : ''}" id="drawer-overlay"></div>
    <aside class="sidebar ${state.drawerOpen ? 'open' : ''}">
      <div class="brand-box">
        <img class="brand-mark" src="/logo-nhahanngu-mark.png" alt="Nhà Hán Ngữ">
        <div class="brand-text">
          <b>Nhà Hán Ngữ</b>
          <small>Đơn vị thuộc Hệ sinh thái Sky First</small>
        </div>
      </div>

      <button class="btn btn-primary btn-block" id="btn-compose" style="margin-bottom:10px;">
        ${ICONS.plus} Soạn thư mới
      </button>

      ${navBtn('folder:inbox', 'Hộp thư đến', ICONS.mail, 'unread_inbox', state.view === 'mail' && !state.labelId && state.folder === 'inbox')}
      ${navBtn('folder:starred', 'Có gắn sao', ICONS.star, 'starred', state.view === 'mail' && !state.labelId && state.folder === 'starred')}
      ${navBtn('folder:sent', 'Đã gửi', ICONS.send, 'sent', state.view === 'mail' && !state.labelId && state.folder === 'sent')}
      ${navBtn('folder:drafts', 'Thư nháp', ICONS.draft, 'drafts', state.view === 'mail' && !state.labelId && state.folder === 'drafts')}
      ${navBtn('folder:archive', 'Lưu trữ', ICONS.archive, 'archive', state.view === 'mail' && !state.labelId && state.folder === 'archive')}
      ${navBtn('folder:spam', 'Thư rác', ICONS.spam, 'spam', state.view === 'mail' && !state.labelId && state.folder === 'spam')}
      ${navBtn('folder:trash', 'Thùng rác', ICONS.trash, 'trash', state.view === 'mail' && !state.labelId && state.folder === 'trash')}

      <div class="nav-section">Công cụ</div>
      ${navBtn('view:contacts', 'Danh bạ', ICONS.contacts, null, state.view === 'contacts')}
      ${navBtn('view:templates', 'Mẫu thư chuẩn', ICONS.template, null, state.view === 'templates')}
      ${navBtn('view:settings', 'Cài đặt & Bảo mật', ICONS.settings, null, state.view === 'settings')}
      ${state.user.can_admin ? navBtn('view:admin', 'Quản trị Ban', ICONS.admin, null, state.view === 'admin') : ''}
      <a class="nav-item" href="/verified" target="_blank" rel="noopener">${ICONS.shield}<span>Xác minh danh tính</span></a>

      <div class="nav-section" style="display:flex;align-items:center;justify-content:space-between;padding-right:6px;">
        <span>Nhãn của tôi</span>
        <button class="btn btn-sm btn-outline" id="btn-add-label" title="Thêm nhãn" style="padding:2px 6px;">+</button>
      </div>
      ${state.labels
        .map(
          l => `
        <div class="label-row">
          <button class="nav-item ${state.view === 'mail' && state.labelId === l.id ? 'active' : ''}" data-label="${l.id}">
            <span class="label-dot" style="background:${esc(l.color)}"></span>
            <span>${esc(l.name)}</span>
          </button>
          <button class="label-del-btn" data-del-label="${l.id}" title="Xóa nhãn">×</button>
        </div>`
        )
        .join('')}

      <div class="sidebar-foot">
        <div>Đã dùng <strong>${fmtBytes(state.storage.used_bytes)}</strong> / ${fmtBytes(state.storage.quota_bytes)}</div>
        <div class="quota-bar"><i style="width:${pct}%"></i></div>
        <div>${esc(state.user.department_name)} · ${esc(state.user.position_name)}</div>
      </div>
    </aside>`;
}

function renderMailView() {
  const folderNames = {
    inbox: 'Hộp thư đến',
    starred: 'Thư gắn sao',
    sent: 'Thư đã gửi',
    drafts: 'Thư nháp',
    archive: 'Lưu trữ',
    spam: 'Thư rác',
    trash: 'Thùng rác',
  };
  const title = state.labelId ? state.labels.find(l => l.id === state.labelId)?.name || 'Nhãn' : folderNames[state.folder] || 'Hộp thư';

  const listHtml =
    state.folder === 'drafts'
      ? state.drafts.length
        ? state.drafts
            .map(
              d => `
          <div class="mail-row" data-draft-open="${d.id}">
            <div class="mail-sender">Nháp tới: ${esc((JSON.parse(d.to_json || '[]') || []).join(', ') || '(Chưa chọn người nhận)')}</div>
            <div class="mail-date">${fmtDate(d.updated_at)} <button type="button" class="btn btn-sm btn-danger" data-draft-del="${d.id}" style="padding:2px 6px;margin-left:6px;">Xóa</button></div>
            <div class="mail-subj">${esc(d.subject || '(Không có tiêu đề)')}</div>
            <div class="mail-prev">${esc((d.body_text || '').slice(0, 110))}</div>
          </div>`
            )
            .join('')
        : '<div class="empty-pane"><p>Chưa có thư nháp nào.</p></div>'
      : state.messages.length
      ? state.messages
          .map(
            m => `
        <div class="mail-row ${m.is_read ? '' : 'unread'} ${state.selectedId === m.id ? 'active' : ''}" data-msg-id="${m.id}">
          <div class="mail-sender">${esc(m.direction === 'outbound' ? `Tới: ${(JSON.parse(m.recipients_json || '[]') || []).join(', ')}` : m.sender)}</div>
          <div class="mail-date">${fmtDate(m.received_at || m.sent_at || m.created_at)}</div>
          <div class="mail-subj">
            ${m.is_starred ? '<span class="badge badge-warn">Sao</span> ' : ''}
            ${m.recalled_at ? '<span class="badge badge-err">Đã thu hồi</span> ' : ''}
            ${esc(m.subject || '(Không có tiêu đề)')}
          </div>
          <div class="mail-prev">${m.attachment_count ? '[Tệp đính kèm] ' : ''}${esc(m.preview || '')}</div>
        </div>`
          )
          .join('')
      : '<div class="empty-pane"><p>Không có thư nào trong mục này.</p></div>';

  const msg = state.selectedMessage;
  const readerHtml = msg
    ? `
      <div class="reader-card">
        <div class="reader-toolbar">
          <button class="btn btn-sm btn-outline" id="btn-back-list">← Danh sách</button>
          <button class="btn btn-sm btn-primary" id="btn-reply">Trả lời</button>
          <button class="btn btn-sm btn-outline" id="btn-forward">Chuyển tiếp</button>
          <button class="btn btn-sm btn-outline" id="btn-star">${msg.is_starred ? 'Bỏ sao' : 'Gắn sao'}</button>
          <button class="btn btn-sm btn-outline" id="btn-unread">Đánh dấu chưa đọc</button>
          <button class="btn btn-sm btn-outline" id="btn-archive">Lưu trữ</button>
          ${msg.folder !== 'spam' ? '<button class="btn btn-sm btn-outline" id="btn-spam">Báo thư rác</button>' : ''}
          ${msg.direction === 'outbound' && !msg.recalled_at ? `<button class="btn btn-sm btn-outline" id="btn-recall">${ICONS.undo} Thu hồi thư</button>` : ''}
          <button class="btn btn-sm btn-danger" id="btn-delete">${msg.folder === 'trash' ? 'Xóa vĩnh viễn' : 'Chuyển thùng rác'}</button>
        </div>
        <h2 class="reader-subj">${esc(msg.subject)}</h2>
        <div class="msg-labels-bar">
          ${(msg.labels || []).map(l => `<span class="badge" style="border:1px solid ${esc(l.color)};color:${esc(l.color)};">${esc(l.name)} <button type="button" data-rm-msg-label="${l.id}" style="border:0;background:none;cursor:pointer;color:inherit;padding:0 2px;">×</button></span>`).join('')}
          ${
            state.labels.length
              ? `<select class="select" id="select-add-label" style="width:auto;padding:4px 8px;font-size:12px;">
                  <option value="">+ Gắn nhãn...</option>
                  ${state.labels.map(l => `<option value="${l.id}">${esc(l.name)}</option>`).join('')}
                </select>`
              : ''
          }
        </div>
        <div class="reader-meta">
          <div><strong>Từ:</strong> ${esc(msg.sender)}</div>
          <div><strong>Tới:</strong> ${esc((msg.recipients || []).join(', '))}</div>
          ${msg.cc?.length ? `<div><strong>Cc:</strong> ${esc(msg.cc.join(', '))}</div>` : ''}
          <div><strong>Thời gian:</strong> ${fmtDate(msg.received_at || msg.sent_at || msg.created_at)} · <span class="badge">${esc(labelStatus(msg.status))}</span></div>
          ${msg.recalled_at ? `<div class="badge badge-err" style="width:fit-content;margin-top:4px;">Đã thu hồi lúc ${fmtDate(msg.recalled_at)}</div>` : ''}
        </div>
        <iframe class="reader-frame" sandbox="allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer" title="Nội dung thư" srcdoc="${esc(buildSandboxedDoc(msg.html || ''))}"></iframe>
        ${
          msg.attachments?.length
            ? `<div class="att-list">
                ${msg.attachments
                  .map(
                    a => `<a class="att-chip" href="${esc(a.download_url)}" target="_blank" rel="noopener">${ICONS.paperclip} ${esc(a.filename)} (${fmtBytes(a.size)})</a>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>`
    : `<div class="empty-pane">
        <img src="/logo-nhahanngu-mark.png" alt="Nhà Hán Ngữ" style="width:72px;opacity:.65;">
        <div><strong>Thư điện tử Nhà Hán Ngữ</strong></div>
        <div style="font-size:13px;">Chọn một thư ở danh sách bên trái để đọc nội dung.</div>
      </div>`;

  return `
    <div class="mail-layout ${state.selectedMessage ? 'has-selection' : ''}">
      <section class="mail-list">
        <div class="list-head">
          <span>${esc(title)}</span>
          <button class="btn btn-sm btn-outline" id="btn-refresh-list" title="Làm mới">${ICONS.refresh}</button>
        </div>
        ${listHtml}
      </section>
      <section class="mail-reader">${readerHtml}</section>
    </div>`;
}

function renderContactsView() {
  return `
    <div class="panel-scroll">
      <div class="panel-head">
        <h2>Danh bạ liên hệ</h2>
      </div>
      <div class="card">
        <h3>Thêm hoặc cập nhật liên hệ</h3>
        <form id="contact-form" class="grid-2">
          <div class="field"><label>Email</label><input class="input" name="email" type="email" required placeholder="ten@nhahanngu.io.vn"></div>
          <div class="field"><label>Họ và tên</label><input class="input" name="display_name" placeholder="Nguyễn Văn A"></div>
          <div class="field"><label>Ban / Đơn vị</label><input class="input" name="department_name" placeholder="Ban Chuyên môn"></div>
          <div class="field"><label>Ghi chú</label><input class="input" name="notes" placeholder="Ghi chú ngắn"></div>
          <div style="grid-column:1/-1;"><button class="btn btn-primary" type="submit">Lưu liên hệ</button></div>
        </form>
      </div>
      <div class="card">
        <div class="table-wrap">
          <table class="tbl">
            <thead><tr><th>Họ tên</th><th>Email</th><th>Ban / Đơn vị</th><th>Ghi chú</th><th>Thao tác</th></tr></thead>
            <tbody>
              ${
                state.contacts.length
                  ? state.contacts
                      .map(
                        c => `<tr>
                    <td><strong>${esc(c.display_name || '—')}</strong></td>
                    <td>${esc(c.email)}</td>
                    <td>${esc(c.department_name || '—')}</td>
                    <td>${esc(c.notes || '')}</td>
                    <td>
                      <button class="btn btn-sm btn-outline" data-contact-mail="${esc(c.email)}">Soạn thư</button>
                      <button class="btn btn-sm btn-danger" data-contact-del="${c.id}">Xóa</button>
                    </td>
                  </tr>`
                      )
                      .join('')
                  : '<tr><td colspan="5" style="text-align:center;color:var(--muted);">Chưa có liên hệ nào.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

function renderTemplatesView() {
  return `
    <div class="panel-scroll">
      <div class="panel-head">
        <h2>Mẫu thư chuẩn Nhà Hán Ngữ</h2>
      </div>
      <div class="grid-2">
        ${state.templates
          .map(
            t => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <h3 style="margin:0;">${esc(t.name)}</h3>
              <span class="badge ${t.is_system ? 'badge-crimson' : ''}">${t.is_system ? 'Mẫu chuẩn' : 'Cá nhân'}</span>
            </div>
            <div style="font-size:13px;color:var(--muted);margin-bottom:12px;"><strong>Tiêu đề:</strong> ${esc(t.subject)}</div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-sm btn-primary" data-use-tpl="${t.id}">Dùng mẫu này</button>
              ${!t.is_system || state.user.role === 'super_admin' ? `<button class="btn btn-sm btn-danger" data-del-tpl="${t.id}">Xóa</button>` : ''}
            </div>
          </div>`
          )
          .join('')}
      </div>
      <div class="card">
        <h3>Tạo mẫu thư mới</h3>
        <form id="tpl-form">
          <div class="grid-2">
            <div class="field"><label>Tên mẫu</label><input class="input" name="name" required placeholder="Ví dụ: Thư thông báo lịch sinh hoạt"></div>
            <div class="field"><label>Tiêu đề mặc định</label><input class="input" name="subject" placeholder="[Nhà Hán Ngữ] ..."></div>
          </div>
          <div class="field"><label>Nội dung mẫu thư</label><textarea class="textarea" name="body_html" required placeholder="<p>Kính gửi...</p>"></textarea></div>
          <button class="btn btn-primary" type="submit">Lưu mẫu thư</button>
        </form>
      </div>
    </div>`;
}

function renderSettingsView() {
  const ar = state.autoReply || {};
  return `
    <div class="panel-scroll">
      <div class="panel-head">
        <h2>Cài đặt tài khoản &amp; Bảo mật</h2>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Xác thực 2 lớp</h3>
          <p style="color:var(--muted);margin-top:0;">Trạng thái hiện tại: <strong class="badge ${state.user.mfa_enabled ? 'badge-ok' : 'badge-warn'}">${state.user.mfa_enabled ? 'Đang bật' : 'Chưa bật'}</strong></p>
          ${
            state.user.mfa_enabled
              ? `<button class="btn btn-danger" id="btn-mfa-disable">Tắt xác thực 2 lớp</button>`
              : `<button class="btn btn-primary" id="btn-mfa-setup">Khởi tạo khóa bảo mật 2 lớp</button>`
          }
          ${
            state.mfaSetup
              ? `<div style="margin-top:14px;">
                  <div class="field"><label>Khóa bí mật (nhập vào Google Authenticator / Authy)</label><div class="code-box">${esc(state.mfaSetup.secret)}</div></div>
                  <div class="field"><label>8 mã khôi phục (lưu nơi an toàn)</label><div class="code-box">${esc((state.mfaSetup.recovery_codes || []).join('  |  '))}</div></div>
                  <form id="mfa-enable-form" style="display:flex;gap:8px;">
                    <input class="input" name="code" required placeholder="Nhập mã 6 số để kích hoạt">
                    <button class="btn btn-primary" type="submit">Kích hoạt</button>
                  </form>
                </div>`
              : ''
          }
        </div>

        <div class="card">
          <h3>Đổi mật khẩu</h3>
          ${
            state.user.is_env_admin
              ? '<p style="color:var(--muted);">Tài khoản quản trị cao nhất được đồng bộ từ cấu hình bảo mật hệ thống.</p>'
              : `<form id="pwd-form">
                  <div class="field"><label>Mật khẩu hiện tại</label><input class="input" type="password" name="current_password" required></div>
                  <div class="field"><label>Mật khẩu mới (tối thiểu 8 ký tự)</label><input class="input" type="password" name="new_password" required minlength="8"></div>
                  <button class="btn btn-primary" type="submit">Cập nhật mật khẩu</button>
                </form>`
          }
        </div>
      </div>

      <div class="card">
        <h3>Trả lời tự động</h3>
        <form id="autoreply-form">
          <div class="field">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input type="checkbox" name="is_enabled" ${ar.is_enabled ? 'checked' : ''}> Bật tự động phản hồi khi có thư đến (tự gửi qua mail@nhahanngu.io.vn)
            </label>
          </div>
          <div class="field"><label>Tiêu đề phản hồi</label><input class="input" name="subject" value="${esc(ar.subject || 'Xác nhận đã tiếp nhận thư — Nhà Hán Ngữ')}"></div>
          <div class="grid-2">
            <div class="field"><label>Áp dụng từ ngày/giờ (tùy chọn)</label><input class="input" type="datetime-local" name="start_at" value="${esc((ar.start_at || '').slice(0, 16))}"></div>
            <div class="field"><label>Đến ngày/giờ (tùy chọn)</label><input class="input" type="datetime-local" name="end_at" value="${esc((ar.end_at || '').slice(0, 16))}"></div>
          </div>
          <div class="field"><label>Nội dung phản hồi</label><textarea class="textarea" name="body_html">${esc(ar.body_html || '')}</textarea></div>
          <button class="btn btn-primary" type="submit">Lưu cài đặt trả lời tự động</button>
        </form>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Chữ ký cá nhân</h3>
          <form id="sig-form" style="margin-bottom:14px;">
            <div class="field"><label>Tên chữ ký</label><input class="input" name="name" required placeholder="Chữ ký công tác Nhà Hán Ngữ"></div>
            <div class="field"><label>Nội dung chữ ký</label><textarea class="textarea" name="content_html" required placeholder="<p><strong>Họ Tên</strong><br>Ban Chuyên môn — Nhà Hán Ngữ<br>Đơn vị thuộc Hệ sinh thái Sky First</p>"></textarea></div>
            <div class="field"><label><input type="checkbox" name="is_default" checked> Đặt làm chữ ký mặc định</label></div>
            <button class="btn btn-primary btn-sm" type="submit">Lưu chữ ký</button>
          </form>
          ${state.signatures
            .map(
              s => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--line);">
              <div><strong>${esc(s.name)}</strong> ${s.is_default ? '<span class="badge badge-crimson">Mặc định</span>' : ''}</div>
              <button class="btn btn-sm btn-danger" data-del-sig="${s.id}">Xóa</button>
            </div>`
            )
            .join('')}
        </div>

        <div class="card">
          <h3>Bộ lọc thư tự động</h3>
          <form id="rule-form" style="margin-bottom:14px;">
            <div class="field"><label>Tên quy tắc</label><input class="input" name="name" required placeholder="Gắn sao thư Ban Điều hành"></div>
            <div class="field"><label>Người gửi chứa</label><input class="input" name="sender_contains" placeholder="admin@nhahanngu.io.vn"></div>
            <div class="field"><label>Tiêu đề chứa</label><input class="input" name="subject_contains" placeholder="[Họp]"></div>
            <div class="field">
              <label>Chuyển vào thư mục</label>
              <select class="select" name="action_folder">
                <option value="">Giữ nguyên Hộp thư đến</option>
                <option value="archive">Lưu trữ</option>
                <option value="spam">Thư rác</option>
                <option value="trash">Thùng rác</option>
              </select>
            </div>
            <div class="field"><label><input type="checkbox" name="action_star"> Tự động gắn sao</label></div>
            <button class="btn btn-primary btn-sm" type="submit">Thêm bộ lọc</button>
          </form>
          ${state.rules
            .map(
              r => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--line);">
              <div><strong>${esc(r.name)}</strong><div style="font-size:12px;color:var(--muted);">${esc(r.sender_contains || '')} ${esc(r.subject_contains || '')}</div></div>
              <button class="btn btn-sm btn-danger" data-del-rule="${r.id}">Xóa</button>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </div>`;
}

function renderAdminView() {
  const ov = state.adminOverview || { stats: {}, departments: [], positions: [] };
  const isSuper = state.user.role === 'super_admin';
  const canManageUsers = isSuper || (state.user.permissions || []).includes('admin.department.users');
  const assignablePositions = isSuper
    ? (ov.positions || [])
    : (ov.positions || []).filter(p => Number(p.level_rank || 0) < Number(state.user.level_rank || 0));

  return `
    <div class="panel-scroll">
      <div class="panel-head">
        <h2>Quản trị Hệ thống — Nhà Hán Ngữ</h2>
        <span class="badge badge-crimson">${isSuper ? 'Quản trị cao nhất (Toàn đơn vị)' : `Phạm vi: ${esc(state.user.department_name)}`}</span>
      </div>

      <div class="grid-4">
        <div class="stat-card"><small>Tài khoản quản lý</small><strong>${ov.stats.users || 0}</strong></div>
        <div class="stat-card"><small>Tổng thư lưu trữ</small><strong>${ov.stats.messages || 0}</strong></div>
        <div class="stat-card"><small>Tên miền hoạt động</small><strong>${ov.stats.domains || 0}</strong></div>
        <div class="stat-card"><small>Dung lượng đã dùng</small><strong>${fmtBytes(ov.stats.storage_bytes || 0)}</strong></div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.adminTab === 'users' ? 'active' : ''}" data-admin-tab="users">Tài khoản &amp; Hộp thư</button>
        <button class="tab-btn ${state.adminTab === 'org' ? 'active' : ''}" data-admin-tab="org">Ban &amp; Chức vụ</button>
        <button class="tab-btn ${state.adminTab === 'domains' ? 'active' : ''}" data-admin-tab="domains">Tên miền &amp; DNS</button>
        <button class="tab-btn ${state.adminTab === 'audit' ? 'active' : ''}" data-admin-tab="audit">Nhật ký &amp; Xuất báo cáo</button>
      </div>

      ${
        state.adminTab === 'users'
          ? `
        ${
          canManageUsers
            ? `<div class="card">
          <h3>Cấp tài khoản &amp; hộp thư @nhahanngu.io.vn</h3>
          <form id="admin-create-user" class="grid-2">
            <div class="field"><label>Địa chỉ email</label><input class="input" name="email" type="email" required placeholder="thanhvien@nhahanngu.io.vn"></div>
            <div class="field"><label>Họ và tên</label><input class="input" name="display_name" required placeholder="Nguyễn Minh An"></div>
            <div class="field"><label>Mật khẩu khởi tạo</label><input class="input" name="password" type="password" required minlength="8" placeholder="Tối thiểu 8 ký tự"></div>
            <div class="field">
              <label>Ban công tác</label>
              <select class="select" name="department_code" ${isSuper ? '' : 'disabled'}>
                ${(ov.departments || [])
                  .map(d => `<option value="${esc(d.code)}" ${d.code === state.user.department_code ? 'selected' : ''}>${esc(d.name)}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="field">
              <label>Chức vụ</label>
              <select class="select" name="position_code">
                ${assignablePositions.map(p => `<option value="${esc(p.code)}">${esc(p.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>Hạn mức hộp thư (MB)</label><input class="input" name="quota_mb" type="number" value="512" min="50" max="5120"></div>
            ${
              isSuper
                ? `<div class="field">
                    <label>Trạng thái xác minh danh tính</label>
                    <select class="select" name="verified_status">
                      <option value="verified">Đã xác minh</option>
                      <option value="unverified" selected>Chưa xác minh</option>
                      <option value="pending">Đang xét duyệt</option>
                    </select>
                  </div>`
                : ''
            }
            <div style="grid-column:1/-1;"><button class="btn btn-primary" type="submit">Tạo tài khoản</button></div>
          </form>
        </div>`
            : ''
        }

        <div class="card">
          <div class="table-wrap">
            <table class="tbl">
              <thead><tr><th>Họ tên &amp; Email</th><th>Ban</th><th>Chức vụ</th><th>Trạng thái</th><th>Xác minh</th><th>Thao tác</th></tr></thead>
              <tbody>
                ${state.adminUsers
                  .map(
                    u => `<tr>
                  <td><strong>${esc(u.display_name)}</strong><div style="font-size:12px;color:var(--muted);">${esc(u.email)}</div></td>
                  <td>${esc(u.department_name || u.department_code)}</td>
                  <td><span class="badge">${esc(u.position_name || u.position_code)}</span> ${u.role === 'super_admin' ? '<span class="badge badge-crimson">Quản trị cao nhất</span>' : ''}</td>
                  <td><span class="badge ${u.status === 'active' ? 'badge-ok' : 'badge-err'}">${u.status === 'active' ? 'Hoạt động' : 'Tạm khóa'}</span></td>
                  <td><span class="badge ${u.verified_status === 'verified' ? 'badge-ok' : 'badge-warn'}">${esc(labelVerified(u.verified_status))}</span></td>
                  <td style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${
                      u.is_env_admin
                        ? '<span class="badge badge-crimson">Tài khoản gốc</span>'
                        : canManageUsers
                        ? `<button class="btn btn-sm btn-outline" data-user-edit="${u.id}">Sửa</button>
                           <button class="btn btn-sm btn-outline" data-user-toggle="${u.id}" data-status="${u.status}">${u.status === 'active' ? 'Khóa' : 'Mở khóa'}</button>
                           <button class="btn btn-sm btn-outline" data-user-reset="${u.id}">Đặt lại MK</button>
                           ${isSuper ? `<button class="btn btn-sm btn-danger" data-user-del="${u.id}">Xóa</button>` : ''}`
                        : '<span class="badge">Chỉ xem</span>'
                    }
                  </td>
                </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>`
          : ''
      }

      ${
        state.adminTab === 'org'
          ? `
        <div class="grid-2">
          <div class="card">
            <h3>Danh sách các Ban</h3>
            ${(ov.departments || [])
              .map(
                d => `<div style="padding:10px 0;border-bottom:1px solid var(--line);">
                <strong>${esc(d.name)}</strong>
                <div style="font-size:12.5px;color:var(--muted);margin-top:3px;">${esc(d.description || '')}</div>
              </div>`
              )
              .join('')}
            ${
              isSuper
                ? `<form id="admin-dept-form" style="margin-top:14px;">
                    <div class="field"><label>Mã ban (không dấu)</label><input class="input" name="code" required placeholder="ban_truyen_thong"></div>
                    <div class="field"><label>Tên ban</label><input class="input" name="name" required placeholder="Ban Truyền thông"></div>
                    <div class="field"><label>Mô tả nhiệm vụ</label><input class="input" name="description" placeholder="Phụ trách truyền thông sự kiện"></div>
                    <button class="btn btn-primary btn-sm" type="submit">Lưu Ban</button>
                  </form>`
                : ''
            }
          </div>
          <div class="card">
            <h3>Cơ cấu Chức vụ &amp; Quyền hạn thực tế</h3>
            ${(ov.positions || [])
              .map(
                p => `<div style="padding:10px 0;border-bottom:1px solid var(--line);">
                <strong>${esc(p.name)}</strong> <span class="badge badge-crimson">Cấp ${p.level_rank}</span>
                <div style="font-size:12.5px;color:var(--muted);margin:3px 0 6px;">${esc(p.description || '')}</div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${(p.permissions || []).map(x => `<span class="badge">${esc(labelPerm(x))}</span>`).join('')}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>`
          : ''
      }

      ${
        state.adminTab === 'domains'
          ? `
        <div class="card">
          <h3>Tên miền &amp; Cấu hình xác thực thư</h3>
          ${
            isSuper
              ? `<form id="admin-domain-form" style="display:flex;gap:8px;margin-bottom:14px;">
                  <input class="input" name="domain" required placeholder="nhahanngu.io.vn">
                  <button class="btn btn-primary" type="submit">Thêm tên miền</button>
                </form>`
              : ''
          }
          <div class="table-wrap">
            <table class="tbl">
              <thead><tr><th>Tên miền</th><th>MX</th><th>SPF</th><th>DKIM</th><th>DMARC</th><th>Kiểm tra</th></tr></thead>
              <tbody>
                ${state.adminDomains
                  .map(
                    d => `<tr>
                  <td><strong>${esc(d.domain)}</strong> ${d.is_primary ? '<span class="badge badge-crimson">Chính</span>' : ''}</td>
                  <td><span class="badge ${d.mx_status === 'configured' ? 'badge-ok' : 'badge-warn'}">${esc(labelDns(d.mx_status))}</span></td>
                  <td><span class="badge ${d.spf_status === 'configured' ? 'badge-ok' : 'badge-warn'}">${esc(labelDns(d.spf_status))}</span></td>
                  <td><span class="badge ${d.dkim_status === 'configured' ? 'badge-ok' : 'badge-warn'}">${esc(labelDns(d.dkim_status))}</span></td>
                  <td><span class="badge ${d.dmarc_status === 'configured' ? 'badge-ok' : 'badge-warn'}">${esc(labelDns(d.dmarc_status))}</span></td>
                  <td>${isSuper ? `<button class="btn btn-sm btn-outline" data-dom-check="${d.id}">Kiểm tra DNS</button>` : '—'}</td>
                </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>`
          : ''
      }

      ${
        state.adminTab === 'audit'
          ? `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <h3 style="margin:0;">Nhật ký hoạt động hệ thống</h3>
            <div style="display:flex;gap:8px;">
              <a class="btn btn-sm btn-primary" href="/api/admin/audit/export?format=csv">${ICONS.download} Xuất CSV</a>
              <a class="btn btn-sm btn-outline" href="/api/admin/audit/export?format=json">${ICONS.download} Xuất JSON</a>
            </div>
          </div>
          <div class="table-wrap">
            <table class="tbl">
              <thead><tr><th>Thời gian</th><th>Tài khoản</th><th>Hành động</th><th>Đối tượng</th><th>IP</th></tr></thead>
              <tbody>
                ${state.adminLogs
                  .map(
                    l => `<tr>
                  <td>${fmtDate(l.created_at)}</td>
                  <td>${esc(l.actor_email || 'Hệ thống')}</td>
                  <td><span class="badge">${esc(labelAudit(l.action))}</span></td>
                  <td>${esc(l.target_type || '')} ${esc(l.target_id || '')}</td>
                  <td>${esc(l.ip || '')}</td>
                </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>`
          : ''
      }
    </div>`;
}

function renderComposeModal() {
  if (!state.compose) return '';
  const c = state.compose;
  return `
    <div class="modal-backdrop" id="compose-backdrop">
      <div class="modal">
        <div class="modal-head">
          <h3>Soạn thư mới — Nhà Hán Ngữ</h3>
          <button class="btn btn-sm btn-outline" id="btn-close-compose">${ICONS.close}</button>
        </div>
        <form id="compose-form">
          <div class="field"><label>Người nhận (To)</label><input class="input" name="to" value="${esc(c.to)}" required placeholder="nguoinhan@example.com"></div>
          <div class="grid-2">
            <div class="field"><label>Cc</label><input class="input" name="cc" value="${esc(c.cc)}" placeholder="Tùy chọn"></div>
            <div class="field"><label>Bcc</label><input class="input" name="bcc" value="${esc(c.bcc)}" placeholder="Tùy chọn"></div>
          </div>
          <div class="grid-2">
            <div class="field"><label>Tiêu đề</label><input class="input" name="subject" value="${esc(c.subject)}" required placeholder="Nhập tiêu đề thư"></div>
            <div class="field">
              <label>Chèn mẫu thư Nhà Hán Ngữ</label>
              <select class="select" id="compose-tpl-select">
                <option value="">— Chọn mẫu thư chuẩn —</option>
                ${state.templates.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="field">
            <label>Nội dung thư</label>
            <textarea class="textarea" name="html" style="min-height:210px;">${esc(c.html)}</textarea>
          </div>
          <div class="field">
            <label>Tệp đính kèm (tối đa ${fmtBytes(state.brand?.maxAttachmentBytes || 15 * 1024 * 1024)}/tệp)</label>
            <input class="input" type="file" id="compose-files" multiple>
            <div id="compose-att-list" style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;">
              ${(c.attachments || []).map((a, i) => `<span class="badge">${esc(a.filename)} (${fmtBytes(a.size)}) <button type="button" data-rm-att="${i}" style="border:0;background:none;cursor:pointer;">×</button></span>`).join('')}
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn btn-outline" type="button" id="btn-save-draft">Lưu nháp</button>
            <button class="btn btn-primary" type="submit">${ICONS.send} Gửi thư</button>
          </div>
        </form>
      </div>
    </div>`;
}


function renderAdminEditModal() {
  const u = state.adminEditUser;
  if (!u) return '';
  const ov = state.adminOverview || { departments: [], positions: [] };
  const isSuper = state.user.role === 'super_admin';
  const assignablePositions = isSuper
    ? (ov.positions || [])
    : (ov.positions || []).filter(p => Number(p.level_rank || 0) < Number(state.user.level_rank || 0));
  const quotaMb = Math.round(Number(u.quota_bytes || 536870912) / (1024 * 1024));
  return `
    <div class="modal-backdrop">
      <div class="modal" style="max-width:520px;">
        <div class="modal-head">
          <h3>Cập nhật tài khoản</h3>
          <button class="btn btn-sm btn-outline" id="btn-close-edit-user">${ICONS.close}</button>
        </div>
        <form id="admin-edit-user-form">
          <div class="field"><label>Địa chỉ email</label><input class="input" value="${esc(u.email)}" disabled></div>
          <div class="field"><label>Họ và tên</label><input class="input" name="display_name" value="${esc(u.display_name)}" required></div>
          <div class="field">
            <label>Ban công tác</label>
            <select class="select" name="department_code" ${isSuper ? '' : 'disabled'}>
              ${(ov.departments || []).map(d => `<option value="${esc(d.code)}" ${d.code === u.department_code ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Chức vụ</label>
            <select class="select" name="position_code">
              ${assignablePositions.map(p => `<option value="${esc(p.code)}" ${p.code === u.position_code ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field"><label>Hạn mức hộp thư (MB)</label><input class="input" name="quota_mb" type="number" value="${quotaMb}" min="50" max="5120"></div>
          ${
            isSuper
              ? `<div class="field">
                  <label>Trạng thái xác minh danh tính</label>
                  <select class="select" name="verified_status">
                    <option value="verified" ${u.verified_status === 'verified' ? 'selected' : ''}>Đã xác minh</option>
                    <option value="unverified" ${!u.verified_status || u.verified_status === 'unverified' ? 'selected' : ''}>Chưa xác minh</option>
                    <option value="pending" ${u.verified_status === 'pending' ? 'selected' : ''}>Đang xét duyệt</option>
                    <option value="suspended" ${u.verified_status === 'suspended' ? 'selected' : ''}>Tạm đình chỉ</option>
                  </select>
                </div>`
              : ''
          }
          <div class="modal-foot">
            <button class="btn btn-outline" type="button" id="btn-cancel-edit-user">Hủy</button>
            <button class="btn btn-primary" type="submit">Lưu thay đổi</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderApp() {
  let contentHtml = '';
  if (state.view === 'mail') contentHtml = renderMailView();
  else if (state.view === 'contacts') contentHtml = renderContactsView();
  else if (state.view === 'templates') contentHtml = renderTemplatesView();
  else if (state.view === 'settings') contentHtml = renderSettingsView();
  else if (state.view === 'admin') contentHtml = renderAdminView();

  return `
    <div class="shell">
      ${renderSidebar()}
      <div class="main">
        <header class="topbar">
          <button class="btn btn-outline btn-sm menu-btn" id="btn-menu">${ICONS.menu}</button>
          <div class="search-wrap">
            ${ICONS.search}
            <input class="input" id="search-input" value="${esc(state.search)}" placeholder="Tìm kiếm thư theo tiêu đề, người gửi, nội dung...">
          </div>
          <div class="top-actions">
            <button class="btn btn-sm btn-outline" id="btn-theme" title="Đổi giao diện Sáng / Tối">${ICONS.sun}</button>
            <div class="user-chip">
              <strong>${esc(state.user.display_name)}</strong>
              <span class="badge badge-crimson">${esc(state.user.position_name)}</span>
            </div>
            <button class="btn btn-sm btn-outline" id="btn-logout" title="Đăng xuất">${ICONS.logout}</button>
          </div>
        </header>
        <main class="content">${contentHtml}</main>
      </div>
    </div>
    ${renderComposeModal()}${renderAdminEditModal()}`;
}

function render() {
  const root = document.getElementById('app');
  if (!state.ready) return;
  root.innerHTML = state.user ? renderApp() : renderAuth();
  bindEvents();
}

// ============================================================================
// SỰ KIỆN TƯƠNG TÁC
// ============================================================================
function bindEvents() {
  document.getElementById('toggle-theme-auth')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    render();
  });

  document.getElementById('login-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-pass').value;
    try {
      const res = await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      if (res.mfaRequired) {
        state.mfaChallenge = res.challengeToken;
        render();
        return;
      }
      toast('Đăng nhập thành công.', 'ok');
      await boot();
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  document.getElementById('mfa-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const code = document.getElementById('mfa-code').value.trim();
    try {
      await api('/api/auth/mfa/verify', {
        method: 'POST',
        body: JSON.stringify({ challengeToken: state.mfaChallenge, code }),
      });
      state.mfaChallenge = null;
      toast('Xác thực 2 lớp thành công.', 'ok');
      await boot();
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  document.getElementById('mfa-cancel')?.addEventListener('click', () => {
    state.mfaChallenge = null;
    render();
  });

  document.getElementById('btn-menu')?.addEventListener('click', () => {
    state.drawerOpen = !state.drawerOpen;
    render();
  });
  document.getElementById('drawer-overlay')?.addEventListener('click', () => {
    state.drawerOpen = false;
    render();
  });

  document.getElementById('btn-theme')?.addEventListener('click', async () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    api('/api/settings/preferences', { method: 'PUT', body: JSON.stringify({ theme: next }) }).catch(() => {});
    render();
  });

  document.getElementById('btn-logout')?.addEventListener('click', async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    state.user = null;
    render();
  });

  document.getElementById('btn-compose')?.addEventListener('click', () => openCompose());

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const target = btn.getAttribute('data-nav');
      state.drawerOpen = false;
      if (target.startsWith('folder:')) {
        history.replaceState(null, '', '/mail');
        await loadFolder(target.split(':')[1]);
      } else if (target === 'view:contacts') {
        state.view = 'contacts';
        history.replaceState(null, '', '/contacts');
        await loadContacts();
        render();
      } else if (target === 'view:templates') {
        state.view = 'templates';
        history.replaceState(null, '', '/templates');
        await loadTemplates();
        render();
      } else if (target === 'view:settings') {
        state.view = 'settings';
        history.replaceState(null, '', '/settings');
        await loadSettings();
        render();
      } else if (target === 'view:admin') {
        state.view = 'admin';
        history.replaceState(null, '', '/admin');
        await loadAdminData();
        render();
      }
    });
  });

  document.querySelectorAll('[data-label]').forEach(btn => {
    btn.addEventListener('click', () => loadFolder('inbox', Number(btn.getAttribute('data-label'))));
  });
  document.querySelectorAll('[data-del-label]').forEach(btn => {
    btn.addEventListener('click', async e => {
      e.stopPropagation();
      if (!confirm('Xóa nhãn này?')) return;
      try {
        await api(`/api/labels/${btn.getAttribute('data-del-label')}`, { method: 'DELETE' });
        if (state.labelId === Number(btn.getAttribute('data-del-label'))) state.labelId = null;
        await refreshInit();
        render();
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });

  document.getElementById('btn-add-label')?.addEventListener('click', async () => {
    const name = prompt('Nhập tên nhãn mới:');
    if (!name || !name.trim()) return;
    try {
      await api('/api/labels', { method: 'POST', body: JSON.stringify({ name: name.trim(), color: '#8B1E1E' }) });
      await refreshInit();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  document.getElementById('search-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      state.search = e.target.value.trim();
      loadFolder(state.folder, state.labelId);
    }
  });

  document.getElementById('btn-refresh-list')?.addEventListener('click', async () => {
    await refreshInit();
    await loadFolder(state.folder, state.labelId);
  });

  document.querySelectorAll('[data-msg-id]').forEach(row => {
    row.addEventListener('click', () => openMessage(Number(row.getAttribute('data-msg-id'))));
  });

  document.querySelectorAll('[data-draft-del]').forEach(btn => {
    btn.addEventListener('click', async e => {
      e.stopPropagation();
      try {
        await api(`/api/drafts/${btn.getAttribute('data-draft-del')}`, { method: 'DELETE' });
        toast('Đã xóa thư nháp.', 'ok');
        await refreshInit();
        await loadFolder('drafts');
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.querySelectorAll('[data-draft-open]').forEach(row => {
    row.addEventListener('click', () => {
      const id = Number(row.getAttribute('data-draft-open'));
      const d = state.drafts.find(x => x.id === id);
      if (!d) return;
      openCompose({
        draft_id: d.id,
        to: (JSON.parse(d.to_json || '[]') || []).join(', '),
        cc: (JSON.parse(d.cc_json || '[]') || []).join(', '),
        bcc: (JSON.parse(d.bcc_json || '[]') || []).join(', '),
        subject: d.subject || '',
        html: d.body_html || d.body_text || '',
      });
    });
  });

  // Reader actions
  document.getElementById('btn-back-list')?.addEventListener('click', () => {
    state.selectedMessage = null;
    state.selectedId = null;
    render();
  });
  document.getElementById('btn-reply')?.addEventListener('click', () => {
    const m = state.selectedMessage;
    if (!m) return;
    openCompose({
      to: m.sender,
      subject: m.subject.startsWith('Re:') ? m.subject : `Re: ${m.subject}`,
      html: `<p><br></p><blockquote style="border-left:3px solid #E7DFD2;padding-left:12px;color:#6C6055;">${m.html || ''}</blockquote>`,
    });
  });
  document.getElementById('btn-forward')?.addEventListener('click', () => {
    const m = state.selectedMessage;
    if (!m) return;
    openCompose({
      subject: m.subject.startsWith('Fwd:') ? m.subject : `Fwd: ${m.subject}`,
      html: `<p>---------- Thư chuyển tiếp ----------<br>Từ: ${esc(m.sender)}<br>Tiêu đề: ${esc(m.subject)}</p>${m.html || ''}`,
    });
  });
  document.getElementById('btn-star')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ is_starred: !m.is_starred }) });
    await openMessage(m.id);
  });
  document.getElementById('btn-unread')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ is_read: false }) });
    toast('Đã đánh dấu chưa đọc.', 'ok');
    await refreshInit();
    await loadFolder(state.folder, state.labelId);
  });
  document.getElementById('btn-archive')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ folder: 'archive' }) });
    toast('Đã chuyển vào Lưu trữ.', 'ok');
    await refreshInit();
    await loadFolder(state.folder);
  });
  document.getElementById('btn-spam')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ folder: 'spam' }) });
    toast('Đã chuyển vào Thư rác.', 'ok');
    await refreshInit();
    await loadFolder(state.folder);
  });
  document.getElementById('select-add-label')?.addEventListener('change', async e => {
    const labelId = Number(e.target.value);
    if (!labelId || !state.selectedMessage) return;
    try {
      await api(`/api/messages/${state.selectedMessage.id}/labels`, { method: 'POST', body: JSON.stringify({ label_id: labelId }) });
      await openMessage(state.selectedMessage.id);
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-rm-msg-label]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!state.selectedMessage) return;
      try {
        await api(`/api/messages/${state.selectedMessage.id}/labels/${btn.getAttribute('data-rm-msg-label')}`, { method: 'DELETE' });
        await openMessage(state.selectedMessage.id);
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.getElementById('btn-recall')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    const reason = prompt('Nhập lý do thu hồi thư (tùy chọn):', 'Cập nhật lại nội dung thư.');
    if (reason === null) return;
    try {
      const res = await api(`/api/messages/${m.id}/recall`, { method: 'POST', body: JSON.stringify({ reason }) });
      toast(res.notice || 'Đã thu hồi thư.', 'ok');
      await openMessage(m.id);
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('btn-delete')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    const perm = m.folder === 'trash' ? '?permanent=1' : '';
    await api(`/api/messages/${m.id}${perm}`, { method: 'DELETE' });
    toast(perm ? 'Đã xóa vĩnh viễn.' : 'Đã chuyển vào thùng rác.', 'ok');
    await refreshInit();
    await loadFolder(state.folder);
  });

  // Compose modal events
  document.getElementById('btn-close-compose')?.addEventListener('click', () => {
    state.compose = null;
    render();
  });
  document.getElementById('compose-tpl-select')?.addEventListener('change', e => {
    const tpl = state.templates.find(t => t.id === Number(e.target.value));
    if (!tpl) return;
    const form = document.getElementById('compose-form');
    form.elements.subject.value = tpl.subject || '';
    form.elements.html.value = tpl.body_html || '';
  });
  document.getElementById('compose-files')?.addEventListener('change', async e => {
    const files = [...(e.target.files || [])];
    for (const f of files) {
      const buf = new Uint8Array(await f.arrayBuffer());
      let bin = '';
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      state.compose.attachments.push({
        filename: f.name,
        contentType: f.type || 'application/octet-stream',
        size: f.size,
        base64: btoa(bin),
      });
    }
    const form = document.getElementById('compose-form');
    state.compose.to = form.elements.to.value;
    state.compose.cc = form.elements.cc.value;
    state.compose.bcc = form.elements.bcc.value;
    state.compose.subject = form.elements.subject.value;
    state.compose.html = form.elements.html.value;
    render();
  });
  document.querySelectorAll('[data-rm-att]').forEach(btn => {
    btn.addEventListener('click', () => {
      const form = document.getElementById('compose-form');
      if (form) {
        state.compose.to = form.elements.to.value;
        state.compose.cc = form.elements.cc.value;
        state.compose.bcc = form.elements.bcc.value;
        state.compose.subject = form.elements.subject.value;
        state.compose.html = form.elements.html.value;
      }
      state.compose.attachments.splice(Number(btn.getAttribute('data-rm-att')), 1);
      render();
    });
  });
  document.getElementById('btn-save-draft')?.addEventListener('click', async () => {
    const form = document.getElementById('compose-form');
    try {
      const res = await api('/api/drafts', {
        method: 'POST',
        body: JSON.stringify({
          id: state.compose.draft_id,
          to: form.elements.to.value,
          cc: form.elements.cc.value,
          bcc: form.elements.bcc.value,
          subject: form.elements.subject.value,
          html: form.elements.html.value,
          text: form.elements.html.value.replace(/<[^>]+>/g, ''),
        }),
      });
      state.compose.draft_id = res.id;
      toast('Đã lưu thư nháp.', 'ok');
      await refreshInit();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('compose-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target.elements;
    try {
      const res = await api('/api/messages/send', {
        method: 'POST',
        body: JSON.stringify({
          draft_id: state.compose.draft_id,
          to: f.to.value,
          cc: f.cc.value,
          bcc: f.bcc.value,
          subject: f.subject.value,
          html: f.html.value,
          attachments: state.compose.attachments || [],
        }),
      });
      state.compose = null;
      toast(res.notice || 'Đã gửi thư.', 'ok');
      await refreshInit();
      await loadFolder('sent');
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  // Contacts
  document.getElementById('contact-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/api/contacts', { method: 'POST', body: JSON.stringify(fd) });
      toast('Đã lưu liên hệ.', 'ok');
      await loadContacts();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-contact-mail]').forEach(b => {
    b.addEventListener('click', () => openCompose({ to: b.getAttribute('data-contact-mail') }));
  });
  document.querySelectorAll('[data-contact-del]').forEach(b => {
    b.addEventListener('click', async () => {
      await api(`/api/contacts/${b.getAttribute('data-contact-del')}`, { method: 'DELETE' });
      await loadContacts();
      render();
    });
  });

  // Templates
  document.querySelectorAll('[data-use-tpl]').forEach(b => {
    b.addEventListener('click', () => {
      const t = state.templates.find(x => x.id === Number(b.getAttribute('data-use-tpl')));
      if (t) openCompose({ subject: t.subject, html: t.body_html });
    });
  });
  document.querySelectorAll('[data-del-tpl]').forEach(b => {
    b.addEventListener('click', async () => {
      try {
        await api(`/api/templates/${b.getAttribute('data-del-tpl')}`, { method: 'DELETE' });
        await loadTemplates();
        render();
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.getElementById('tpl-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/api/templates', { method: 'POST', body: JSON.stringify(fd) });
      toast('Đã lưu mẫu thư.', 'ok');
      await loadTemplates();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  // Settings
  document.getElementById('btn-mfa-setup')?.addEventListener('click', async () => {
    try {
      state.mfaSetup = await api('/api/settings/mfa/setup', { method: 'POST' });
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('mfa-enable-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const code = new FormData(e.target).get('code');
    try {
      await api('/api/settings/mfa/enable', { method: 'POST', body: JSON.stringify({ code }) });
      state.mfaSetup = null;
      await refreshInit();
      toast('Đã kích hoạt xác thực 2 lớp.', 'ok');
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('btn-mfa-disable')?.addEventListener('click', async () => {
    const code = prompt('Nhập mã xác thực 6 số (hoặc mã khôi phục) để xác nhận tắt bảo mật 2 lớp:');
    if (!code || !code.trim()) return;
    try {
      await api('/api/settings/mfa/disable', { method: 'POST', body: JSON.stringify({ code: code.trim() }) });
      await refreshInit();
      toast('Đã tắt xác thực 2 lớp.', 'ok');
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('pwd-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/api/settings/password', { method: 'POST', body: JSON.stringify(fd) });
      toast('Đổi mật khẩu thành công.', 'ok');
      e.target.reset();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('autoreply-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target.elements;
    try {
      await api('/api/auto-reply', {
        method: 'PUT',
        body: JSON.stringify({
          is_enabled: f.is_enabled.checked,
          subject: f.subject.value,
          body_html: f.body_html.value,
          start_at: f.start_at?.value || null,
          end_at: f.end_at?.value || null,
        }),
      });
      toast('Đã lưu trả lời tự động.', 'ok');
      await loadSettings();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('sig-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target.elements;
    try {
      await api('/api/signatures', {
        method: 'POST',
        body: JSON.stringify({ name: f.name.value, content_html: f.content_html.value, is_default: f.is_default.checked }),
      });
      toast('Đã lưu chữ ký.', 'ok');
      await loadSettings();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-del-sig]').forEach(b => {
    b.addEventListener('click', async () => {
      await api(`/api/signatures/${b.getAttribute('data-del-sig')}`, { method: 'DELETE' });
      await loadSettings();
      render();
    });
  });
  document.getElementById('rule-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target.elements;
    try {
      await api('/api/rules', {
        method: 'POST',
        body: JSON.stringify({
          name: f.name.value,
          sender_contains: f.sender_contains.value,
          subject_contains: f.subject_contains.value,
          action_folder: f.action_folder.value || null,
          action_star: f.action_star.checked,
        }),
      });
      toast('Đã thêm bộ lọc thư.', 'ok');
      await loadSettings();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-del-rule]').forEach(b => {
    b.addEventListener('click', async () => {
      await api(`/api/rules/${b.getAttribute('data-del-rule')}`, { method: 'DELETE' });
      await loadSettings();
      render();
    });
  });

  // Admin
  document.querySelectorAll('[data-admin-tab]').forEach(b => {
    b.addEventListener('click', () => {
      state.adminTab = b.getAttribute('data-admin-tab');
      render();
    });
  });
  document.getElementById('admin-create-user')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/api/admin/users', { method: 'POST', body: JSON.stringify(fd) });
      toast('Đã tạo tài khoản và hộp thư mới.', 'ok');
      await loadAdminData();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-user-edit]').forEach(b => {
    b.addEventListener('click', () => {
      const id = Number(b.getAttribute('data-user-edit'));
      state.adminEditUser = state.adminUsers.find(u => u.id === id) || null;
      render();
    });
  });
  document.getElementById('btn-close-edit-user')?.addEventListener('click', () => {
    state.adminEditUser = null;
    render();
  });
  document.getElementById('btn-cancel-edit-user')?.addEventListener('click', () => {
    state.adminEditUser = null;
    render();
  });
  document.getElementById('admin-edit-user-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!state.adminEditUser) return;
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api(`/api/admin/users/${state.adminEditUser.id}`, { method: 'PATCH', body: JSON.stringify(fd) });
      state.adminEditUser = null;
      toast('Đã cập nhật tài khoản.', 'ok');
      await loadAdminData();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-user-toggle]').forEach(b => {
    b.addEventListener('click', async () => {
      const id = b.getAttribute('data-user-toggle');
      const next = b.getAttribute('data-status') === 'active' ? 'suspended' : 'active';
      await api(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify({ status: next }) });
      await loadAdminData();
      render();
    });
  });
  document.querySelectorAll('[data-user-reset]').forEach(b => {
    b.addEventListener('click', async () => {
      const pwd = prompt('Nhập mật khẩu mới (tối thiểu 8 ký tự):');
      if (!pwd) return;
      try {
        await api(`/api/admin/users/${b.getAttribute('data-user-reset')}`, { method: 'PATCH', body: JSON.stringify({ reset_password: pwd }) });
        toast('Đã đặt lại mật khẩu.', 'ok');
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.querySelectorAll('[data-user-del]').forEach(b => {
    b.addEventListener('click', async () => {
      if (!confirm('Xác nhận xóa vĩnh viễn tài khoản và toàn bộ thư của tài khoản này?')) return;
      try {
        await api(`/api/admin/users/${b.getAttribute('data-user-del')}`, { method: 'DELETE' });
        toast('Đã xóa tài khoản.', 'ok');
        await loadAdminData();
        render();
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.getElementById('admin-dept-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/api/admin/departments', { method: 'POST', body: JSON.stringify(fd) });
      toast('Đã lưu thông tin Ban.', 'ok');
      await loadAdminData();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('admin-domain-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/api/admin/domains', { method: 'POST', body: JSON.stringify(fd) });
      toast('Đã thêm tên miền.', 'ok');
      await loadAdminData();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-dom-check]').forEach(b => {
    b.addEventListener('click', async () => {
      try {
        await api(`/api/admin/domains/${b.getAttribute('data-dom-check')}/check`, { method: 'POST' });
        toast('Đã cập nhật trạng thái DNS.', 'ok');
        await loadAdminData();
        render();
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
}

boot();
