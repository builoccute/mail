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
  bell: '<svg class="ico" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>',
  clock: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  pin: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 01-1.11 1.79l-1.78.9A2 2 0 005 15.24V16a1 1 0 001 1h12a1 1 0 001-1v-.76a2 2 0 00-1.11-1.79l-1.78-.9A2 2 0 0115 10.76V7a1 1 0 011-1 2 2 0 000-4H8a2 2 0 000 4 1 1 0 011 1z"/></svg>',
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
  adminMaintenance: null,
  storageSummary: null,
  onboardingDismissed: false,
  reactSendEmail: true,
  unreadNotifications: 0,
  notifications: [],
  notifOpen: false,
  latestInboxId: 0,
  selectedIds: [],
  filters: { unread: false, has_attachment: false, pinned: false, from: '', date_from: '', date_to: '', showAdv: false },
  suggestPeople: [],
  suggestDepts: [],
  previewAtt: null,
  snoozeMenuOpen: false,
  installPrompt: null,
};
let composeAutoSaveTimer = null;
let undoSendTimer = null;
let mailPulseTimer = null;
let pulseInFlight = false;
let pollerBound = false;

function updateDocumentTitle() {
  const unread = Number(state.counts?.unread_inbox || 0);
  document.title = unread > 0 ? `(${unread}) Thư điện tử Nhà Hán Ngữ` : 'Thư điện tử Nhà Hán Ngữ';
}

function playNotifChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const playTone = (freq, start, dur) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };
    playTone(880, now, 0.16);
    playTone(1174.66, now + 0.12, 0.22);
    setTimeout(() => ctx.close().catch(() => {}), 500);
  } catch {}
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

async function subscribeWebPushIfAvailable() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
  try {
    const cfg = await api('/api/push/config').catch(() => null);
    if (!cfg?.enabled || !cfg.publicKey) return;
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(cfg.publicKey),
      });
    }
    if (sub) {
      await api('/api/push/subscribe', { method: 'POST', body: JSON.stringify(sub.toJSON()) }).catch(() => {});
    }
  } catch {}
}

function triggerBrowserNotification(title, body, messageId = null) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const opts = {
    body: body || 'Bạn có thư mới trong hộp thư Nhà Hán Ngữ.',
    icon: '/app-icon-192.png',
    badge: '/app-icon-192.png',
    tag: messageId ? `nhn-mail-${messageId}` : 'nhn-mail-new',
    data: { url: '/mail' },
  };
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then(reg => reg.showNotification(title, opts))
      .catch(() => {
        try { new Notification(title, opts); } catch {}
      });
    return;
  }
  try {
    const n = new Notification(title, opts);
    n.onclick = () => {
      window.focus();
      if (messageId) openMessage(messageId).catch(() => {});
      n.close();
    };
  } catch {}
}

function syncBadgesInDom() {
  updateDocumentTitle();
  const bellBtn = document.getElementById('btn-notif-bell');
  if (bellBtn) {
    let badge = bellBtn.querySelector('.bell-badge');
    if (state.unreadNotifications > 0) {
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'bell-badge';
        bellBtn.appendChild(badge);
      }
      badge.textContent = state.unreadNotifications > 99 ? '99+' : String(state.unreadNotifications);
    } else if (badge) {
      badge.remove();
    }
  }
}

async function pollMailPulse() {
  if (!state.user || document.hidden || pulseInFlight) return;
  pulseInFlight = true;
  try {
    const p = await api('/api/mail/pulse');
    const prevLatest = Number(state.latestInboxId || 0);
    const prevTotal = Number(state.counts.inbox || 0);
    const prevUnread = Number(state.counts.unread_inbox || 0);
    const prevNotif = Number(state.unreadNotifications || 0);

    const newLatest = Number(p.latest_inbox_id || 0);
    const newTotal = Number(p.total_inbox || 0);
    const newUnread = Number(p.unread_inbox || 0);
    const newNotif = Number(p.unread_notifications || 0);

    const hasNewMail = newLatest > prevLatest && (prevLatest > 0 || newTotal > prevTotal);

    state.latestInboxId = newLatest;
    state.counts.inbox = newTotal;
    state.counts.unread_inbox = newUnread;
    state.unreadNotifications = newNotif;

    if (hasNewMail) {
      const lm = p.latest_message;
      playNotifChime();
      const title = lm ? `Thư mới từ ${lm.sender}` : 'Bạn có thư mới';
      const body = lm ? (lm.subject || '(Không có tiêu đề)') : 'Hộp thư đến vừa tiếp nhận thư mới.';
      toast(`${title}: ${body}`, 'ok');
      triggerBrowserNotification(title, body, lm?.id || null);

      if (state.view === 'mail' && state.folder === 'inbox' && !state.labelId && !state.search && !state.compose) {
        const res = await api('/api/messages?folder=inbox').catch(() => null);
        if (res?.messages) state.messages = res.messages;
        render();
      } else {
        syncBadgesInDom();
      }
    } else if (newTotal !== prevTotal || newUnread !== prevUnread || newNotif !== prevNotif) {
      if (!state.compose && state.view === 'mail' && state.folder === 'inbox' && !state.labelId && !state.search) {
        const res = await api('/api/messages?folder=inbox').catch(() => null);
        if (res?.messages) state.messages = res.messages;
        render();
      } else {
        syncBadgesInDom();
      }
    }
  } catch {
  } finally {
    pulseInFlight = false;
  }
}

function startMailPoller() {
  if (mailPulseTimer) clearInterval(mailPulseTimer);
  mailPulseTimer = setInterval(pollMailPulse, 5000);
  if (!pollerBound) {
    pollerBound = true;
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && state.user) pollMailPulse();
    });
    window.addEventListener('focus', () => {
      if (state.user) pollMailPulse();
    });
  }
}

function stopMailPoller() {
  if (mailPulseTimer) {
    clearInterval(mailPulseTimer);
    mailPulseTimer = null;
  }
}

async function openNotifications() {
  state.notifOpen = true;
  render();
  try {
    const res = await api('/api/notifications');
    state.notifications = res.notifications || [];
    state.unreadNotifications = Number(res.unread_count || 0);
    render();
  } catch (err) {
    toast(err.message, 'err');
  }
}

function cleanPastedHtml(raw) {
  let html = String(raw || '');
  html = html.replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, '');
  html = html.replace(/<!--StartFragment-->|<!--EndFragment-->/gi, '');
  html = html.replace(/<\s*(script|iframe|object|embed|meta|link|base)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
  html = html.replace(/<\s*(script|iframe|object|embed|meta|link|base)[^>]*\/?>/gi, '');
  html = html.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  html = html.replace(/\b(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript):[^"']*\2/gi, '$1="#"');
  return html;
}

async function compressImageFile(file) {
  if (!file || !/^image\/(jpeg|png|webp)$/i.test(file.type) || file.size < 350 * 1024) {
    const buf = new Uint8Array(await file.arrayBuffer());
    return { filename: file.name, contentType: file.type || 'application/octet-stream', bytes: buf, compressed: false };
  }
  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 1800;
    let w = bitmap.width, h = bitmap.height;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0, w, h);
    const outType = file.type === 'image/png' ? 'image/jpeg' : file.type;
    const blob = await new Promise(resolve => canvas.toBlob(resolve, outType, 0.78));
    if (blob && blob.size < file.size * 0.9) {
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const outName = outType === 'image/jpeg' && /\.png$/i.test(file.name) ? file.name.replace(/\.png$/i, '.jpg') : file.name;
      return { filename: outName, contentType: outType, bytes, compressed: true, savedBytes: file.size - blob.size };
    }
  } catch {}
  const buf = new Uint8Array(await file.arrayBuffer());
  return { filename: file.name, contentType: file.type || 'application/octet-stream', bytes: buf, compressed: false };
}

function bytesToBase64(buf) {
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(bin);
}

function printMessageTimesNewRoman(msg) {
  if (!msg) return;
  const w = window.open('', '_blank', 'width=860,height=720');
  if (!w) { toast('Trình duyệt đang chặn cửa sổ bật lên để in.', 'err'); return; }
  w.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>${esc(msg.subject)}</title><style>
    body{font-family:'Times New Roman',Times,serif;color:#1F1B18;margin:28px;line-height:1.6;font-size:13pt;}
    .hd{border-bottom:2px solid #8B1E1E;padding-bottom:10px;margin-bottom:16px;}
    .hd h1{margin:0 0 6px;font-size:16pt;color:#8B1E1E;}
    .meta{font-size:11.5pt;color:#4A423B;margin-bottom:14px;}
    .cnt{font-family:'Times New Roman',Times,serif;}
    @media print{.no-print{display:none;}}
  </style></head><body>
    <div class="hd"><div><strong>NHÀ HÁN NGỮ</strong> · Đơn vị thuộc Hệ sinh thái Sky First</div><h1>${esc(msg.subject)}</h1></div>
    <div class="meta">
      <div><strong>Từ:</strong> ${esc(msg.sender)}</div>
      <div><strong>Tới:</strong> ${esc((msg.recipients || []).join(', '))}</div>
      ${msg.cc?.length ? `<div><strong>Cc:</strong> ${esc(msg.cc.join(', '))}</div>` : ''}
      <div><strong>Thời gian:</strong> ${fmtDate(msg.received_at || msg.sent_at || msg.created_at)}</div>
    </div>
    <div class="cnt">${msg.html || esc(msg.text || '')}</div>
    <script>window.onload=function(){window.print();};<\/script>
  </body></html>`);
  w.document.close();
}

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
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    state.installPrompt = e;
    render();
  });
  try {
    const data = await api('/api/init');
    state.user = data.user;
    state.brand = data.brand;
    state.mailboxes = data.mailboxes || [];
    state.counts = data.counts || {};
    state.unreadNotifications = Number(data.unread_notifications || 0);
    state.latestInboxId = Number(data.latest_inbox_id || 0);
    state.labels = data.labels || [];
    state.storage = data.storage || state.storage;
    if (data.preferences?.theme) applyTheme(data.preferences.theme);
    updateDocumentTitle();
    startMailPoller();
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
  state.unreadNotifications = Number(data.unread_notifications || 0);
  if (data.latest_inbox_id !== undefined) state.latestInboxId = Number(data.latest_inbox_id || 0);
  state.labels = data.labels || [];
  state.storage = data.storage || state.storage;
  updateDocumentTitle();
}

async function loadFolder(folder, labelId = null) {
  state.view = 'mail';
  state.folder = folder;
  state.labelId = labelId;
  state.selectedId = null;
  state.selectedMessage = null;
  state.selectedIds = [];
  state.snoozeMenuOpen = false;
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
    if (state.filters.unread) params.set('unread', '1');
    if (state.filters.has_attachment) params.set('has_attachment', '1');
    if (state.filters.pinned) params.set('pinned', '1');
    if (state.filters.from) params.set('from', state.filters.from);
    if (state.filters.date_from) params.set('date_from', state.filters.date_from);
    if (state.filters.date_to) params.set('date_to', state.filters.date_to);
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
  const [sigs, ar, rules, stor] = await Promise.all([
    api('/api/signatures'),
    api('/api/auto-reply'),
    api('/api/rules'),
    api('/api/storage/summary').catch(() => null),
  ]);
  state.signatures = sigs.signatures || [];
  state.autoReply = ar.config || null;
  state.rules = rules.rules || [];
  state.storageSummary = stor;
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
    const [lg, mt] = await Promise.all([
      api('/api/admin/audit?limit=120'),
      api('/api/admin/maintenance').catch(() => null),
    ]);
    state.adminLogs = lg.logs || [];
    state.adminMaintenance = mt;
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
  if (!state.suggestPeople.length) {
    api('/api/recipients/suggest')
      .then(r => {
        state.suggestPeople = r.people || [];
        state.suggestDepts = r.departments || [];
        if (state.compose) render();
      })
      .catch(() => {});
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
    htmlMode: false,
    compressImages: true,
    includeContactFooter: state.user?.include_contact_footer !== false,
    showCcBcc: Boolean(preset.cc || preset.bcc),
    autoSaveStatus: '',
    scheduleEnabled: false,
    scheduledAt: '',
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
                <input id="login-email" class="input" type="text" required autocomplete="username" placeholder="ten@nhahanngu.io.vn">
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

      <button class="nav-item ${state.view === 'mail' && !state.labelId && state.folder === 'inbox' ? 'active' : ''}" data-nav="folder:inbox">
        ${ICONS.mail}<span>Hộp thư đến</span>
        <span class="count-group">
          ${state.counts.unread_inbox ? `<span class="count count-unread" title="Thư chưa đọc">${state.counts.unread_inbox}</span>` : ''}
          <span class="count" title="Tổng số thư trong Hộp thư đến">${Number(state.counts.inbox || 0)}</span>
        </span>
      </button>
      ${navBtn('folder:starred', 'Có gắn sao', ICONS.star, 'starred', state.view === 'mail' && !state.labelId && state.folder === 'starred')}
      ${navBtn('folder:sent', 'Đã gửi', ICONS.send, 'sent', state.view === 'mail' && !state.labelId && state.folder === 'sent')}
      ${navBtn('folder:drafts', 'Thư nháp', ICONS.draft, 'drafts', state.view === 'mail' && !state.labelId && state.folder === 'drafts')}
      ${navBtn('folder:scheduled', 'Hẹn giờ gửi', ICONS.clock, 'scheduled', state.view === 'mail' && !state.labelId && state.folder === 'scheduled')}
      ${navBtn('folder:snoozed', 'Tạm ẩn / Nhắc lại', ICONS.bell, 'snoozed', state.view === 'mail' && !state.labelId && state.folder === 'snoozed')}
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
        ${state.installPrompt ? `<button type="button" class="btn btn-sm btn-primary btn-block" id="btn-install-pwa" style="margin-bottom:8px;">+ Cài ứng dụng lên máy</button>` : ''}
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
    scheduled: 'Thư hẹn giờ gửi',
    snoozed: 'Thư tạm ẩn (Nhắc lại)',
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
        <div class="mail-row ${m.is_read ? '' : 'unread'} ${m.is_pinned ? 'pinned' : ''} ${state.selectedId === m.id ? 'active' : ''}" data-msg-id="${m.id}">
          <input type="checkbox" class="mail-chk" data-chk-id="${m.id}" ${state.selectedIds.includes(m.id) ? 'checked' : ''} aria-label="Chọn thư">
          <div class="mail-sender">${esc(m.direction === 'outbound' ? `Tới: ${(JSON.parse(m.recipients_json || '[]') || []).join(', ')}` : m.sender)}</div>
          <div class="mail-date">${fmtDate(m.scheduled_at || m.snoozed_until || m.received_at || m.sent_at || m.created_at)}</div>
          <div class="mail-subj">
            ${m.is_pinned ? '<span class="badge badge-crimson">📌 Ghim</span> ' : ''}
            ${m.is_starred ? '<span class="badge badge-warn">Sao</span> ' : ''}
            ${m.folder === 'scheduled' && m.scheduled_at ? `<span class="badge badge-ok">Hẹn gửi: ${fmtDate(m.scheduled_at)}</span> ` : ''}
            ${m.snoozed_until ? `<span class="badge badge-warn">Nhắc lúc: ${fmtDate(m.snoozed_until)}</span> ` : ''}
            ${m.recalled_at ? '<span class="badge badge-err">Đã thu hồi</span> ' : ''}
            ${esc(m.subject || '(Không có tiêu đề)')}
          </div>
          <div class="mail-prev">${m.attachment_count ? '📎 ' : ''}${esc(m.preview || '')}</div>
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
          <button class="btn btn-sm btn-outline" id="btn-pin">${msg.is_pinned ? 'Bỏ ghim' : '📌 Ghim đầu'}</button>
          <button class="btn btn-sm btn-outline" id="btn-star">${msg.is_starred ? 'Bỏ sao' : 'Gắn sao'}</button>
          <button class="btn btn-sm btn-outline" id="btn-snooze">${msg.snoozed_until ? 'Hủy tạm ẩn' : '⏰ Hẹn nhắc lại'}</button>
          ${msg.folder === 'scheduled' ? '<button class="btn btn-sm btn-danger" id="btn-cancel-schedule">Hủy hẹn gửi (về Nháp)</button>' : ''}
          <button class="btn btn-sm btn-outline" id="btn-unread">Chưa đọc</button>
          <button class="btn btn-sm btn-outline" id="btn-archive">Lưu trữ</button>
          ${msg.folder !== 'spam' ? '<button class="btn btn-sm btn-outline" id="btn-spam">Báo thư rác</button>' : ''}
          ${msg.direction === 'outbound' && !msg.recalled_at ? `<button class="btn btn-sm btn-outline" id="btn-recall">${ICONS.undo} Thu hồi thư</button>` : ''}
          <button class="btn btn-sm btn-outline" id="btn-print-msg">In / Lưu PDF</button>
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
          <div><strong>Thời gian:</strong> ${fmtDate(msg.received_at || msg.sent_at || msg.created_at)} · <span class="badge">${esc(labelStatus(msg.status))}</span>${msg.read_receipt_at ? ` · <span class="badge badge-ok">Đã xem lúc ${fmtDate(msg.read_receipt_at)}</span>` : ''}</div>
          ${msg.recalled_at ? `<div class="badge badge-err" style="width:fit-content;margin-top:4px;">Đã thu hồi lúc ${fmtDate(msg.recalled_at)}</div>` : ''}
        </div>
        <div class="reaction-bar">
          <span style="font-size:12.5px;font-weight:700;color:var(--muted);margin-right:4px;">Thả cảm xúc:</span>
          ${['👍', '❤️', '🎉', '🙏', '😊', '👏', '👀'].map(em => {
            const list = (msg.reactions || []).filter(r => r.emoji === em);
            const mine = list.some(r => r.reactor_email === state.user?.email);
            return `<button type="button" class="reaction-btn ${mine ? 'mine' : ''}" data-react-emoji="${em}" title="Thả cảm xúc ${em}">${em}${list.length ? ` <span>${list.length}</span>` : ''}</button>`;
          }).join('')}
          <label style="margin-left:auto;display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--muted);cursor:pointer;">
            <input type="checkbox" id="chk-react-email" ${state.reactSendEmail ? 'checked' : ''}> Gửi email phản hồi cảm xúc về người gửi
          </label>
        </div>
        <iframe class="reader-frame" sandbox="allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer" title="Nội dung thư" srcdoc="${esc(buildSandboxedDoc(msg.html || ''))}"></iframe>
        ${
          msg.attachments?.length
            ? `<div class="att-list">
                ${msg.attachments.length >= 1 && msg.zip_attachments_url ? `<a class="btn btn-sm btn-primary" href="${esc(msg.zip_attachments_url)}" target="_blank" rel="noopener">${ICONS.download} Tải tất cả (.zip)</a>` : ''}
                ${msg.attachments
                  .map(a => {
                    const isPrev = /^(image\/(jpeg|jpg|png|gif|webp)|application\/pdf)$/i.test(a.content_type || '');
                    const prevUrl = `${a.download_url}${a.download_url.includes('?') ? '&' : '?'}inline=1`;
                    return `<span class="att-chip">${ICONS.paperclip} <a href="${esc(a.download_url)}" target="_blank" rel="noopener">${esc(a.filename)} (${fmtBytes(a.size)})</a>${isPrev ? ` <button type="button" class="btn btn-sm btn-outline" style="padding:2px 7px;font-size:11.5px;" data-prev-url="${esc(prevUrl)}" data-prev-name="${esc(a.filename)}" data-prev-type="${esc(a.content_type || '')}" data-dl-url="${esc(a.download_url)}">👁 Xem</button>` : ''}</span>`;
                  })
                  .join('')}
              </div>`
            : ''
        }
        ${
          msg.thread_messages?.length
            ? `<div class="thread-box">
                <strong style="font-size:13px;color:var(--muted);">Chuỗi hội thoại cùng chủ đề (${msg.thread_messages.length} thư khác)</strong>
                ${msg.thread_messages.map(tm => `
                  <div class="thread-item" data-thread-id="${tm.id}">
                    <div><strong>${esc(tm.sender)}</strong> — ${esc(tm.preview || tm.subject)}</div>
                    <span style="font-size:11.5px;color:var(--muted);white-space:nowrap;">${fmtDate(tm.received_at || tm.sent_at || tm.created_at)}</span>
                  </div>
                `).join('')}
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
          <div class="list-head-left">
            <span class="list-head-title">${esc(title)}</span>
            ${
              !state.labelId && state.folder === 'inbox'
                ? `<span class="inbox-pill" title="Tổng số thư tại Hộp thư đến">Tổng ${Number(state.counts.inbox || 0)} thư</span>
                   ${Number(state.counts.unread_inbox || 0) > 0
                     ? `<span class="inbox-pill inbox-pill-unread">${Number(state.counts.unread_inbox)} chưa đọc</span>`
                     : `<span class="inbox-pill">Đã đọc hết</span>`}`
                : `<span class="inbox-pill">${state.folder === 'drafts' ? state.drafts.length : state.messages.length} thư</span>`
            }
          </div>
          <div class="list-head-right">
            ${
              (state.folder === 'trash' || state.folder === 'spam') && state.messages.length > 0
                ? `<button class="btn btn-sm btn-danger" id="btn-empty-folder">Dọn sạch</button>`
                : ''
            }
            <span class="live-dot" title="Tự động kiểm tra thư mới mỗi 5 giây"><span>Trực tuyến</span></span>
            <button class="btn btn-sm btn-outline" id="btn-refresh-list" title="Làm mới ngay">${ICONS.refresh}</button>
          </div>
        </div>
        ${
          state.folder !== 'drafts'
            ? `<div class="filter-bar">
                <button type="button" class="filter-chip ${state.filters.unread ? 'active' : ''}" data-filter-toggle="unread">Chưa đọc</button>
                <button type="button" class="filter-chip ${state.filters.has_attachment ? 'active' : ''}" data-filter-toggle="has_attachment">📎 Có tệp</button>
                <button type="button" class="filter-chip ${state.filters.pinned ? 'active' : ''}" data-filter-toggle="pinned">📌 Đã ghim</button>
                <button type="button" class="filter-chip ${state.filters.showAdv || state.filters.from || state.filters.date_from || state.filters.date_to ? 'active' : ''}" id="btn-toggle-adv-filter">Lọc nâng cao ▾</button>
                ${
                  state.filters.unread || state.filters.has_attachment || state.filters.pinned || state.filters.from || state.filters.date_from || state.filters.date_to
                    ? `<button type="button" class="filter-chip" id="btn-clear-filters">✕ Xóa lọc</button>`
                    : ''
                }
              </div>
              ${
                state.filters.showAdv
                  ? `<div class="adv-filter-box">
                      <input class="input" id="flt-from" placeholder="Người gửi (email)..." value="${esc(state.filters.from)}">
                      <input class="input" id="flt-date-from" type="date" title="Từ ngày" value="${esc(state.filters.date_from)}">
                      <input class="input" id="flt-date-to" type="date" title="Đến ngày" value="${esc(state.filters.date_to)}">
                      <div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:6px;">
                        <button type="button" class="btn btn-sm btn-primary" id="btn-apply-adv-filter">Áp dụng bộ lọc</button>
                      </div>
                    </div>`
                  : ''
              }`
            : ''
        }
        ${
          state.selectedIds.length > 0 && state.folder !== 'drafts'
            ? `<div class="bulk-bar">
                <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-weight:700;">
                  <input type="checkbox" id="chk-select-all" ${state.selectedIds.length === state.messages.length && state.messages.length > 0 ? 'checked' : ''}>
                  Đã chọn ${state.selectedIds.length}
                </label>
                <button type="button" class="btn btn-sm btn-outline" data-bulk-act="read">Đã đọc</button>
                <button type="button" class="btn btn-sm btn-outline" data-bulk-act="unread">Chưa đọc</button>
                <button type="button" class="btn btn-sm btn-outline" data-bulk-act="archive">Lưu trữ</button>
                <button type="button" class="btn btn-sm btn-danger" data-bulk-act="${state.folder === 'trash' ? 'delete_permanent' : 'trash'}">${state.folder === 'trash' ? 'Xóa vĩnh viễn' : 'Xóa'}</button>
                <button type="button" class="btn btn-sm btn-outline" id="btn-bulk-clear">Bỏ chọn</button>
              </div>`
            : ''
        }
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
        <h2>Cài đặt tài khoản, Liên hệ &amp; Dung lượng</h2>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Thông tin liên hệ &amp; Chân thư tự động</h3>
          <p style="color:var(--muted);font-size:13px;margin-top:0;">Thông tin này có thể tự động đính kèm cuối mỗi thư gửi đi bằng font <strong>Times New Roman</strong>. Bạn có thể tắt/bỏ bất cứ lúc nào.</p>
          <form id="contact-profile-form">
            <div class="grid-2">
              <div class="field"><label>Họ và tên hiển thị</label><input class="input" name="display_name" value="${esc(state.user.display_name || '')}" required></div>
              <div class="field"><label>Số điện thoại</label><input class="input" name="contact_phone" value="${esc(state.user.contact_phone || '')}" placeholder="09xx xxx xxx"></div>
            </div>
            <div class="grid-2">
              <div class="field"><label>Zalo / Kênh liên hệ</label><input class="input" name="contact_zalo" value="${esc(state.user.contact_zalo || '')}" placeholder="Zalo / Telegram / Facebook"></div>
              <div class="field"><label>Email liên hệ dự phòng</label><input class="input" type="email" name="contact_recovery_email" value="${esc(state.user.contact_recovery_email || '')}" placeholder="email@gmail.com"></div>
            </div>
            <div class="field"><label>Địa chỉ / Khu vực công tác</label><input class="input" name="contact_address" value="${esc(state.user.contact_address || '')}" placeholder="TP. Hồ Chí Minh / Hà Nội"></div>
            <div class="field"><label>Ghi chú ngắn (tùy chọn)</label><input class="input" name="contact_note" value="${esc(state.user.contact_note || '')}" placeholder="Ví dụ: Liên hệ giờ hành chính"></div>
            <div class="field">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                <input type="checkbox" name="include_contact_footer" ${state.user.include_contact_footer !== false ? 'checked' : ''}> Tự động hiện khối Thông tin liên hệ ở cuối mỗi thư gửi đi (có thể tắt khi soạn từng thư)
              </label>
            </div>
            <button class="btn btn-primary" type="submit">Lưu thông tin liên hệ</button>
          </form>
        </div>

        <div class="card">
          <h3>Quản lý &amp; Giải phóng dung lượng</h3>
          ${(() => {
            const st = state.storageSummary || state.storage || { used_bytes: 0, quota_bytes: 536870912, trash_spam_count: 0, heavy_messages: [] };
            const pct = Math.min(100, Math.round(((st.used_bytes || 0) / Math.max(1, st.quota_bytes || 1)) * 100));
            return `
              <div style="display:flex;justify-content:space-between;font-size:13px;">
                <strong>Đã dùng: ${fmtBytes(st.used_bytes || 0)}</strong>
                <span style="color:var(--muted);">Hạn mức: ${fmtBytes(st.quota_bytes || 536870912)} (${pct}%)</span>
              </div>
              <div class="quota-bar"><div class="quota-fill" style="width:${pct}%;"></div></div>
              <p style="font-size:12.5px;color:var(--muted);">Hệ thống tự động nén ảnh lớn khi gửi và nén tệp văn bản khi lưu trên kho lưu trữ để tiết kiệm dung lượng.</p>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;">
                <button class="btn btn-sm btn-danger" id="btn-storage-cleanup" type="button">Dọn sạch Thùng rác &amp; Thư rác (${st.trash_spam_count || 0})</button>
              </div>
              ${(st.heavy_messages || []).length ? `
                <div style="font-size:12.5px;font-weight:700;margin-bottom:6px;">Thư chiếm nhiều dung lượng nhất:</div>
                <div style="max-height:175px;overflow-y:auto;">
                  ${(st.heavy_messages || []).slice(0, 6).map(hm => `
                    <div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid var(--line);font-size:12.5px;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(hm.subject || '(Không tiêu đề)')}</span>
                      <strong style="white-space:nowrap;">${fmtBytes(Number(hm.raw_size || 0) + Number(hm.att_size || 0))}</strong>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            `;
          })()}
        </div>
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
  const isSuper = state.user.role === 'super_admin' || Boolean(state.user.is_env_admin);
  const isExecHead = state.user.department_code === 'ban_dieu_hanh' && state.user.position_code === 'truong_ban';
  const fullAdmin = isSuper || isExecHead;
  const canManageUsers = fullAdmin;
  const assignablePositions = ov.positions || [];

  return `
    <div class="panel-scroll">
      <div class="panel-head">
        <h2>Quản trị Hệ thống — Nhà Hán Ngữ</h2>
        <span class="badge badge-crimson">${isSuper ? 'Quản trị cao nhất (Toàn đơn vị)' : 'Trưởng ban Ban Điều hành (Toàn quyền quản trị)'}</span>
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
        <button class="tab-btn ${state.adminTab === 'maintenance' ? 'active' : ''}" data-admin-tab="maintenance">Bảo trì &amp; Thông báo</button>
        <button class="tab-btn ${state.adminTab === 'maintenance'
          ? (() => {
              const mt = state.adminMaintenance?.maintenance || {};
              const activeU = state.adminMaintenance?.stats?.active_users || ov.stats.users || 0;
              return `
                <div class="grid-2">
                  <div class="card">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                      <h3 style="margin:0;">Chế độ Bảo trì Hệ thống</h3>
                      <span class="badge ${mt.enabled ? 'badge-err' : 'badge-ok'}">${mt.enabled ? 'ĐANG BẬT BẢO TRÌ (503)' : 'Đang hoạt động'}</span>
                    </div>
                    <p style="font-size:13px;color:var(--muted);margin-top:0;">Khi bật bảo trì, thành viên thường sẽ thấy trang bảo trì 503 chuẩn Nhà Hán Ngữ. Quản trị cao nhất và Trưởng ban Điều hành vẫn truy cập bình thường.</p>
                    <form id="admin-maint-form">
                      <div class="field">
                        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                          <input type="checkbox" name="enabled" ${mt.enabled ? 'checked' : ''}> <strong>Bật chế độ bảo trì toàn hệ thống</strong>
                        </label>
                      </div>
                      <div class="field"><label>Tiêu đề trang bảo trì</label><input class="input" name="title" value="${esc(mt.title || 'Hệ thống Thư điện tử Nhà Hán Ngữ đang bảo trì nâng cấp')}" required></div>
                      <div class="field"><label>Nội dung thông báo</label><textarea class="textarea" name="message" rows="3">${esc(mt.message || '')}</textarea></div>
                      <div class="field"><label>Thời gian dự kiến hoàn tất</label><input class="input" name="expectedEnd" value="${esc(mt.expectedEnd || '')}" placeholder="Ví dụ: 23:30 hôm nay, 23/12/2026"></div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button class="btn btn-primary" type="submit">Lưu cấu hình bảo trì</button>
                        <a class="btn btn-outline" href="/api/admin/maintenance/preview" target="_blank">Xem trước trang 503 ↗</a>
                      </div>
                    </form>
                  </div>

                  <div class="card">
                    <h3 style="margin-top:0;">Gửi Email Thông báo Hàng loạt (100% Times New Roman)</h3>
                    <form id="admin-broadcast-form">
                      <div class="grid-2">
                        <div class="field">
                          <label>Loại thông báo</label>
                          <select class="select" name="category">
                            <option value="maintenance">Thông báo Bảo trì</option>
                            <option value="announcement">Thông báo Ban Điều hành</option>
                            <option value="security">Cảnh báo Bảo mật</option>
                          </select>
                        </div>
                        <div class="field">
                          <label>Đối tượng nhận</label>
                          <select class="select" name="scope" id="nhn-bcast-scope">
                            <option value="all">Tất cả tài khoản hoạt động (${activeU})</option>
                            ${(ov.departments || []).map(d => `<option value="dept:${esc(d.code)}">Ban: ${esc(d.name)}</option>`).join('')}
                            <option value="custom">Danh sách email tùy chọn</option>
                          </select>
                        </div>
                      </div>
                      <div class="field" id="nhn-bcast-custom-wrap" style="display:none;">
                        <label>Danh sách email tùy chọn (phân tách bằng dấu phẩy hoặc xuống dòng)</label>
                        <textarea class="textarea" name="custom_emails" rows="2" placeholder="a@nhahanngu.io.vn, b@gmail.com"></textarea>
                      </div>
                      <div class="field"><label>Tiêu đề email</label><input class="input" name="subject" required value="${esc(mt.title || '[Nhà Hán Ngữ] Thông báo bảo trì hệ thống')}"></div>
                      <div class="field"><label>Nội dung thông báo</label><textarea class="textarea" name="message" rows="4" required>${esc(mt.message || '')}</textarea></div>
                      <div class="field"><label>Thời gian dự kiến hoàn tất (tùy chọn)</label><input class="input" name="expectedEnd" value="${esc(mt.expectedEnd || '')}"></div>
                      <div class="field">
                        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                          <input type="checkbox" name="also_notify_in_app" checked> Đồng thời gửi thông báo trong hộp thư
                        </label>
                      </div>
                      <button class="btn btn-primary" type="submit">${ICONS.send} Gửi Email Thông báo</button>
                    </form>
                  </div>
                </div>
              `;
            })()
          : state.adminTab === 'audit' ? 'active' : ''}" data-admin-tab="audit">Nhật ký &amp; Xuất báo cáo</button>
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
              <select class="select" name="department_code" ${fullAdmin ? '' : 'disabled'}>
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
  const hasExternal = (c.to + ',' + c.cc + ',' + c.bcc)
    .split(/[,;\n]+/)
    .map(x => x.trim().toLowerCase())
    .some(x => x.includes('@') && !x.endsWith('@nhahanngu.io.vn'));
  return `
    <div class="modal-backdrop" id="compose-backdrop">
      <div class="modal modal-wide">
        <div class="modal-head">
          <div>
            <h3 style="margin:0;">Soạn thư mới — Nhà Hán Ngữ</h3>
            <small style="color:var(--muted);">Thư gửi đi chuẩn 100% font Times New Roman · Dán trực tiếp từ Word/HTML giữ nguyên định dạng</small>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="compose-autosave-label" style="font-size:12px;color:var(--muted);">${esc(c.autoSaveStatus || '')}</span>
            <button class="btn btn-sm btn-outline" id="btn-close-compose" type="button">${ICONS.close}</button>
          </div>
        </div>
        <form id="compose-form">
          <div class="field" style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <label>Người nhận (To)</label>
              <button type="button" class="btn btn-sm btn-outline" id="btn-toggle-ccbcc" style="padding:2px 8px;font-size:11.5px;">${c.showCcBcc ? 'Ẩn Cc / Bcc' : '+ Thêm Cc / Bcc'}</button>
            </div>
            <div class="ac-wrap">
              <input class="input" name="to" autocomplete="off" data-ac-field="to" value="${esc(c.to)}" required placeholder="Gõ tên thành viên, Ban hoặc địa chỉ email...">
              <div class="ac-dropdown" id="ac-drop-to" style="display:none;"></div>
            </div>
            ${
              state.suggestDepts.length
                ? `<div class="ac-dept-bar">
                    <span style="font-size:11.5px;color:var(--muted);align-self:center;">Gửi nhanh cả Ban:</span>
                    ${state.suggestDepts.map(d => `<button type="button" class="ac-dept-pill" data-add-dept="${esc(d.code)}">+ ${esc(d.name)} (${d.emails.length})</button>`).join('')}
                  </div>`
                : ''
            }
            <div id="compose-ext-badge">${hasExternal ? '<span class="ext-warn-pill">Lưu ý: Có người nhận ngoài đơn vị (@nhahanngu.io.vn)</span>' : ''}</div>
          </div>
          <div class="grid-2" id="compose-ccbcc-row" style="${c.showCcBcc ? '' : 'display:none;'}margin-bottom:8px;">
            <div class="field"><label>Cc</label><div class="ac-wrap"><input class="input" name="cc" autocomplete="off" data-ac-field="cc" value="${esc(c.cc)}" placeholder="Đồng gửi (tùy chọn)"><div class="ac-dropdown" id="ac-drop-cc" style="display:none;"></div></div></div>
            <div class="field"><label>Bcc</label><div class="ac-wrap"><input class="input" name="bcc" autocomplete="off" data-ac-field="bcc" value="${esc(c.bcc)}" placeholder="Ẩn danh người nhận (tùy chọn)"><div class="ac-dropdown" id="ac-drop-bcc" style="display:none;"></div></div></div>
          </div>
          <div class="grid-2" style="margin-bottom:8px;">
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
            <div class="word-toolbar" role="toolbar" aria-label="Thanh công cụ soạn thảo chuẩn Word">
              <button type="button" class="word-btn" data-cmd="undo" title="Hoàn tác">↶</button>
              <button type="button" class="word-btn" data-cmd="redo" title="Làm lại">↷</button>
              <span class="word-sep"></span>
              <button type="button" class="word-btn" data-cmd="bold" title="In đậm"><b>B</b></button>
              <button type="button" class="word-btn" data-cmd="italic" title="In nghiêng"><i>I</i></button>
              <button type="button" class="word-btn" data-cmd="underline" title="Gạch chân"><u>U</u></button>
              <button type="button" class="word-btn" data-cmd="strikeThrough" title="Gạch ngang"><s>S</s></button>
              <span class="word-sep"></span>
              <select class="word-select" id="word-font-size" title="Cỡ chữ">
                <option value="">Cỡ chữ</option>
                <option value="2">11pt (Nhỏ)</option>
                <option value="3">13pt (Chuẩn)</option>
                <option value="4">14pt (Vừa)</option>
                <option value="5">18pt (Lớn)</option>
                <option value="6">24pt (Tiêu đề)</option>
              </select>
              <input type="color" class="word-color" id="word-fore-color" value="#1F1B18" title="Màu chữ">
              <input type="color" class="word-color" id="word-back-color" value="#FFF3B0" title="Màu tô nền">
              <span class="word-sep"></span>
              <button type="button" class="word-btn" data-cmd="justifyLeft" title="Căn trái">≡L</button>
              <button type="button" class="word-btn" data-cmd="justifyCenter" title="Căn giữa">≡C</button>
              <button type="button" class="word-btn" data-cmd="justifyRight" title="Căn phải">≡R</button>
              <button type="button" class="word-btn" data-cmd="justifyFull" title="Căn đều">≡J</button>
              <span class="word-sep"></span>
              <button type="button" class="word-btn" data-cmd="insertUnorderedList" title="Danh sách chấm">• List</button>
              <button type="button" class="word-btn" data-cmd="insertOrderedList" title="Danh sách số">1. List</button>
              <button type="button" class="word-btn" data-cmd="outdent" title="Giảm thụt lề">⇤</button>
              <button type="button" class="word-btn" data-cmd="indent" title="Tăng thụt lề">⇥</button>
              <button type="button" class="word-btn" data-cmd="formatBlock" data-val="blockquote" title="Trích dẫn">❝</button>
              <button type="button" class="word-btn" data-cmd="insertHorizontalRule" title="Đường kẻ ngang">―</button>
              <span class="word-sep"></span>
              <button type="button" class="word-btn" id="word-insert-table" title="Chèn bảng">⊞ Bảng</button>
              <button type="button" class="word-btn" id="word-insert-link" title="Chèn liên kết">🔗 Link</button>
              <button type="button" class="word-btn" id="word-insert-img" title="Chèn ảnh nội tuyến">🖼 Ảnh</button>
              <button type="button" class="word-btn" data-cmd="removeFormat" title="Xóa định dạng">✕ Định dạng</button>
              <span class="word-sep"></span>
              <button type="button" class="word-btn ${c.htmlMode ? 'active' : ''}" id="word-toggle-html" title="Chế độ dán/sửa mã HTML trực tiếp">&lt;/&gt; HTML</button>
              <button type="button" class="word-btn" id="word-preview-btn" title="Xem trước thư gửi đi">👁 Xem trước</button>
            </div>
            ${
              c.htmlMode
                ? `<textarea class="word-source" id="word-source-box" name="html" placeholder="Dán mã HTML trực tiếp vào đây (giữ nguyên 100% bố cục)...">${esc(c.html)}</textarea>`
                : `<div class="word-editor" id="word-editor-box" contenteditable="true" spellcheck="true">${c.html || ''}</div><textarea name="html" style="display:none;">${esc(c.html)}</textarea>`
            }
          </div>
          <div class="field" style="margin-top:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <label style="margin:0;">Tệp đính kèm (tối đa ${fmtBytes(state.brand?.maxAttachmentBytes || 15 * 1024 * 1024)}/tệp)</label>
              <label style="font-size:12px;color:var(--muted);display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input type="checkbox" id="chk-compress-img" ${c.compressImages ? 'checked' : ''}> Tự động nén ảnh lớn để tiết kiệm dung lượng
              </label>
            </div>
            <input class="input" type="file" id="compose-files" multiple style="margin-top:4px;">
            <div id="compose-att-list" style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;">
              ${(c.attachments || []).map((a, i) => `<span class="badge">${esc(a.filename)} (${fmtBytes(a.size)}) <button type="button" data-rm-att="${i}" style="border:0;background:none;cursor:pointer;">×</button></span>`).join('')}
            </div>
          </div>
          <div class="compose-opts">
            <label>
              <input type="checkbox" id="chk-contact-footer" ${c.includeContactFooter ? 'checked' : ''}> Đính kèm thông tin liên hệ của tôi ở cuối thư (bỏ chọn nếu không muốn hiện)
            </label>
          </div>
          <div class="schedule-row">
            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:600;">
              <input type="checkbox" id="chk-schedule-send" ${c.scheduleEnabled ? 'checked' : ''}> ⏰ Hẹn giờ gửi tự động (giờ Việt Nam)
            </label>
            ${
              c.scheduleEnabled
                ? `<input class="input" type="datetime-local" id="input-schedule-at" value="${esc(c.scheduledAt || '')}" style="width:auto;padding:5px 10px;font-size:12.5px;" required>`
                : ''
            }
          </div>
          <div class="modal-foot">
            <button class="btn btn-outline" type="button" id="btn-save-draft">Lưu nháp</button>
            <button class="btn btn-primary" type="submit">${c.scheduleEnabled ? `${ICONS.clock} Đặt lịch gửi` : `${ICONS.send} Gửi thư`}</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderOnboardingModal() {
  if (!state.user || state.user.onboarding_completed || state.onboardingDismissed) return '';
  return `
    <div class="modal-backdrop">
      <div class="modal" style="max-width:560px;">
        <div class="modal-head">
          <div>
            <h3 style="margin:0;color:#8B1E1E;">Thiết lập Thông tin liên hệ lần đầu</h3>
            <small style="color:var(--muted);">Chào mừng bạn đến với Thư điện tử Nhà Hán Ngữ (${esc(state.user.email)})</small>
          </div>
        </div>
        <p style="font-size:13.5px;color:var(--muted);margin-top:0;">Nhập thông tin liên hệ để hệ thống tự động tạo khối chân thư chính thức (font <strong>Times New Roman</strong>) mỗi khi bạn gửi email. Bạn có thể tắt/bỏ tùy chọn này bất cứ lúc nào.</p>
        <form id="onboarding-contact-form">
          <div class="grid-2">
            <div class="field"><label>Họ và tên hiển thị</label><input class="input" name="display_name" value="${esc(state.user.display_name || '')}" required></div>
            <div class="field"><label>Số điện thoại</label><input class="input" name="contact_phone" placeholder="09xx xxx xxx"></div>
          </div>
          <div class="grid-2">
            <div class="field"><label>Zalo / Kênh liên hệ</label><input class="input" name="contact_zalo" placeholder="Zalo / Facebook"></div>
            <div class="field"><label>Email liên hệ dự phòng</label><input class="input" type="email" name="contact_recovery_email" placeholder="email@gmail.com"></div>
          </div>
          <div class="field"><label>Địa chỉ / Khu vực công tác</label><input class="input" name="contact_address" placeholder="TP. Hồ Chí Minh / Hà Nội"></div>
          <div class="field"><label>Đổi mật khẩu mới (tùy chọn — bỏ trống nếu giữ mật khẩu hiện tại)</label><input class="input" type="password" name="new_password" minlength="8" placeholder="Tối thiểu 8 ký tự"></div>
          <div class="field">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input type="checkbox" name="include_contact_footer" checked> Tự động hiển thị thông tin liên hệ ở cuối mỗi email gửi đi
            </label>
          </div>
          <div class="modal-foot">
            <button class="btn btn-outline" type="button" id="btn-skip-onboarding">Để sau</button>
            <button class="btn btn-primary" type="submit">Lưu &amp; Vào hộp thư</button>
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

function renderPreviewModal() {
  const a = state.previewAtt;
  if (!a) return '';
  const isPdf = /application\/pdf/i.test(a.type || '');
  return `
    <div class="modal-backdrop" id="preview-backdrop">
      <div class="modal modal-wide" style="max-width:880px;">
        <div class="modal-head">
          <h3 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(a.name)}</h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <a class="btn btn-sm btn-primary" href="${esc(a.downloadUrl)}" target="_blank" rel="noopener">${ICONS.download} Tải về</a>
            <button type="button" class="btn btn-sm btn-outline" id="btn-close-preview">${ICONS.close}</button>
          </div>
        </div>
        <div>
          ${
            isPdf
              ? `<iframe class="preview-frame" src="${esc(a.url)}" title="${esc(a.name)}"></iframe>`
              : `<img class="preview-img" src="${esc(a.url)}" alt="${esc(a.name)}">`
          }
        </div>
      </div>
    </div>`;
}

function renderNotifModal() {
  if (!state.notifOpen) return '';
  const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  const permHtml =
    perm === 'granted'
      ? `<span class="badge badge-ok">Đã bật thông báo trên thiết bị</span>`
      : perm === 'denied'
      ? `<span class="badge badge-warn">Trình duyệt đang chặn thông báo (bật lại trong Cài đặt trang web)</span>`
      : perm === 'default'
      ? `<button type="button" class="btn btn-sm btn-primary" id="btn-enable-push">Bật thông báo điện thoại / trình duyệt</button>`
      : `<span class="badge">Thiết bị chỉ hỗ trợ thông báo trong ứng dụng</span>`;

  return `
    <div class="modal-backdrop" id="notif-backdrop">
      <div class="modal" style="max-width:520px;">
        <div class="modal-head">
          <h3>Thông báo hộp thư (${state.unreadNotifications} chưa đọc)</h3>
          <button class="btn btn-sm btn-outline" type="button" id="notif-close">${ICONS.close}</button>
        </div>
        <div class="notif-banner">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            ${permHtml}
            ${state.installPrompt ? `<button type="button" class="btn btn-sm btn-outline" id="btn-install-pwa-modal">+ Cài ra màn hình chính</button>` : ''}
          </div>
          ${state.unreadNotifications > 0 ? `<button type="button" class="btn btn-sm btn-outline" id="btn-notif-read-all">Đánh dấu đã đọc tất cả</button>` : ''}
        </div>
        <div class="notif-list">
          ${
            state.notifications.length
              ? state.notifications
                  .map(
                    n => `
                <div class="notif-item ${n.is_read ? '' : 'unread'}" data-notif-id="${n.id}">
                  <span class="notif-dot"></span>
                  <div class="notif-content">
                    <div class="notif-title">${esc(n.title)}</div>
                    ${n.body ? `<div class="notif-body">${esc(n.body)}</div>` : ''}
                    <div class="notif-time">${fmtDate(n.created_at)}</div>
                  </div>
                </div>`
                  )
                  .join('')
              : '<div class="empty-pane" style="padding:28px;"><p>Chưa có thông báo nào.</p></div>'
          }
        </div>
      </div>
    </div>`;
}

function renderMobileBottomNav() {
  const unread = Number(state.counts.unread_inbox || 0);
  return `
    <nav class="mobile-bottom-nav" aria-label="Điều hướng nhanh">
      <button type="button" class="mbn-btn ${state.view === 'mail' && state.folder === 'inbox' && !state.labelId ? 'active' : ''}" data-nav="folder:inbox">
        ${ICONS.mail}
        <span>Hộp thư</span>
        ${unread > 0 ? `<span class="mbn-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
      </button>
      <button type="button" class="mbn-btn ${state.view === 'mail' && state.folder === 'sent' ? 'active' : ''}" data-nav="folder:sent">
        ${ICONS.send}
        <span>Đã gửi</span>
      </button>
      <button type="button" class="mbn-btn mbn-compose" id="btn-mobile-compose">
        ${ICONS.plus}
        <span>Soạn thư</span>
      </button>
      <button type="button" class="mbn-btn ${state.view === 'contacts' ? 'active' : ''}" data-nav="view:contacts">
        ${ICONS.contacts}
        <span>Danh bạ</span>
      </button>
      <button type="button" class="mbn-btn ${state.view === 'settings' ? 'active' : ''}" data-nav="view:settings">
        ${ICONS.settings}
        <span>Cài đặt</span>
      </button>
    </nav>`;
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
          <button class="btn btn-outline btn-sm menu-btn" id="btn-menu" aria-label="Mở danh mục">${ICONS.menu}</button>
          <div class="search-wrap">
            ${ICONS.search}
            <input class="input" id="search-input" value="${esc(state.search)}" placeholder="Tìm kiếm thư...">
          </div>
          <div class="top-actions">
            <button class="btn btn-sm btn-outline bell-btn" id="btn-notif-bell" title="Thông báo">
              ${ICONS.bell}
              ${state.unreadNotifications > 0 ? `<span class="bell-badge">${state.unreadNotifications > 99 ? '99+' : state.unreadNotifications}</span>` : ''}
            </button>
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
    ${renderMobileBottomNav()}
    ${renderPreviewModal()}${renderNotifModal()}${renderComposeModal()}${renderAdminEditModal()}${renderOnboardingModal()}`;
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
    stopMailPoller();
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    state.user = null;
    document.title = 'Thư điện tử Nhà Hán Ngữ';
    render();
  });

  document.getElementById('btn-compose')?.addEventListener('click', () => openCompose());
  document.getElementById('btn-mobile-compose')?.addEventListener('click', () => openCompose());

  document.getElementById('btn-notif-bell')?.addEventListener('click', () => openNotifications());
  document.getElementById('notif-close')?.addEventListener('click', () => {
    state.notifOpen = false;
    render();
  });
  document.getElementById('notif-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'notif-backdrop') {
      state.notifOpen = false;
      render();
    }
  });
  document.getElementById('btn-enable-push')?.addEventListener('click', async () => {
    if (typeof Notification === 'undefined') return;
    try {
      const res = await Notification.requestPermission();
      if (res === 'granted') {
        toast('Đã bật thông báo thư mới trên thiết bị.', 'ok');
        playNotifChime();
        subscribeWebPushIfAvailable();
      } else {
        toast('Bạn đã từ chối quyền thông báo trên trình duyệt.', 'err');
      }
      render();
    } catch {}
  });
  document.getElementById('btn-notif-read-all')?.addEventListener('click', async () => {
    try {
      await api('/api/notifications/read-all', { method: 'POST' });
      state.notifications = state.notifications.map(n => ({ ...n, is_read: 1 }));
      state.unreadNotifications = 0;
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.querySelectorAll('[data-notif-id]').forEach(item => {
    item.addEventListener('click', async () => {
      const nid = Number(item.getAttribute('data-notif-id'));
      api(`/api/notifications/${nid}/read`, { method: 'POST' }).catch(() => {});
      state.notifications = state.notifications.map(n => (n.id === nid ? { ...n, is_read: 1 } : n));
      state.unreadNotifications = state.notifications.filter(n => !n.is_read).length;
      state.notifOpen = false;
      await loadFolder('inbox');
    });
  });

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

  const triggerInstallPwa = async () => {
    if (!state.installPrompt) return;
    state.installPrompt.prompt();
    await state.installPrompt.userChoice.catch(() => {});
    state.installPrompt = null;
    render();
  };
  document.getElementById('btn-install-pwa')?.addEventListener('click', triggerInstallPwa);
  document.getElementById('btn-install-pwa-modal')?.addEventListener('click', triggerInstallPwa);

  // Filter chips & Advanced filter
  document.querySelectorAll('[data-filter-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-filter-toggle');
      state.filters[k] = !state.filters[k];
      loadFolder(state.folder, state.labelId);
    });
  });
  document.getElementById('btn-toggle-adv-filter')?.addEventListener('click', () => {
    state.filters.showAdv = !state.filters.showAdv;
    render();
  });
  document.getElementById('btn-apply-adv-filter')?.addEventListener('click', () => {
    state.filters.from = document.getElementById('flt-from')?.value.trim() || '';
    state.filters.date_from = document.getElementById('flt-date-from')?.value || '';
    state.filters.date_to = document.getElementById('flt-date-to')?.value || '';
    loadFolder(state.folder, state.labelId);
  });
  document.getElementById('btn-clear-filters')?.addEventListener('click', () => {
    state.filters = { unread: false, has_attachment: false, pinned: false, from: '', date_from: '', date_to: '', showAdv: false };
    loadFolder(state.folder, state.labelId);
  });

  // Bulk checkboxes & actions
  document.querySelectorAll('[data-chk-id]').forEach(chk => {
    chk.addEventListener('click', e => e.stopPropagation());
    chk.addEventListener('change', e => {
      const id = Number(chk.getAttribute('data-chk-id'));
      if (e.target.checked) {
        if (!state.selectedIds.includes(id)) state.selectedIds.push(id);
      } else {
        state.selectedIds = state.selectedIds.filter(x => x !== id);
      }
      render();
    });
  });
  document.getElementById('chk-select-all')?.addEventListener('change', e => {
    state.selectedIds = e.target.checked ? state.messages.map(m => m.id) : [];
    render();
  });
  document.getElementById('btn-bulk-clear')?.addEventListener('click', () => {
    state.selectedIds = [];
    render();
  });
  document.querySelectorAll('[data-bulk-act]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const act = btn.getAttribute('data-bulk-act');
      if (act === 'delete_permanent' && !confirm(`Xóa vĩnh viễn ${state.selectedIds.length} thư đã chọn?`)) return;
      try {
        await api('/api/messages/bulk', { method: 'POST', body: JSON.stringify({ ids: state.selectedIds, action: act }) });
        toast('Đã áp dụng thao tác hàng loạt.', 'ok');
        state.selectedIds = [];
        await refreshInit();
        await loadFolder(state.folder, state.labelId);
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.getElementById('btn-empty-folder')?.addEventListener('click', async () => {
    const label = state.folder === 'spam' ? 'Thư rác' : 'Thùng rác';
    if (!confirm(`Xóa vĩnh viễn toàn bộ thư trong ${label}? Không thể hoàn tác.`)) return;
    try {
      const res = await api('/api/messages/empty-folder', { method: 'POST', body: JSON.stringify({ folder: state.folder }) });
      toast(`Đã dọn sạch ${res.deleted || 0} thư.`, 'ok');
      await refreshInit();
      await loadFolder(state.folder, state.labelId);
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  // Inline attachment preview
  document.querySelectorAll('[data-prev-url]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      state.previewAtt = {
        url: btn.getAttribute('data-prev-url'),
        name: btn.getAttribute('data-prev-name'),
        type: btn.getAttribute('data-prev-type'),
        downloadUrl: btn.getAttribute('data-dl-url'),
      };
      render();
    });
  });
  document.getElementById('btn-close-preview')?.addEventListener('click', () => {
    state.previewAtt = null;
    render();
  });
  document.getElementById('preview-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'preview-backdrop') {
      state.previewAtt = null;
      render();
    }
  });

  // Pin, Snooze, Cancel Schedule
  document.getElementById('btn-pin')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    if (!m) return;
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ is_pinned: !m.is_pinned }) });
    toast(m.is_pinned ? 'Đã bỏ ghim thư.' : 'Đã ghim thư lên đầu hộp thư.', 'ok');
    await openMessage(m.id);
    await loadFolder(state.folder, state.labelId);
  });
  document.getElementById('btn-snooze')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    if (!m) return;
    if (m.snoozed_until) {
      await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ snoozed_until: null, folder: 'inbox' }) });
      toast('Đã đưa thư trở lại Hộp thư đến.', 'ok');
      await refreshInit();
      await loadFolder('inbox');
      return;
    }
    const choice = prompt('Chọn thời gian nhắc lại:\n1 = 3 giờ nữa\n2 = Sáng mai (08:00)\n3 = Thứ Hai tuần tới (08:00)\nHoặc nhập dạng YYYY-MM-DD HH:MM', '2');
    if (!choice) return;
    let until = null;
    const now = new Date();
    if (choice.trim() === '1') {
      until = new Date(now.getTime() + 3 * 3600 * 1000);
    } else if (choice.trim() === '2') {
      until = new Date(now);
      until.setDate(until.getDate() + 1);
      until.setHours(8, 0, 0, 0);
    } else if (choice.trim() === '3') {
      until = new Date(now);
      const diff = (8 - until.getDay()) % 7 || 7;
      until.setDate(until.getDate() + diff);
      until.setHours(8, 0, 0, 0);
    } else {
      until = new Date(choice.trim().replace(' ', 'T'));
    }
    if (!until || Number.isNaN(until.getTime()) || until.getTime() <= Date.now()) {
      toast('Thời gian nhắc lại không hợp lệ.', 'err');
      return;
    }
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ snoozed_until: until.toISOString() }) });
    toast(`Đã tạm ẩn thư, sẽ nhắc lại lúc ${fmtDate(until.toISOString())}.`, 'ok');
    await refreshInit();
    await loadFolder(state.folder, state.labelId);
  });
  document.getElementById('btn-cancel-schedule')?.addEventListener('click', async () => {
    const m = state.selectedMessage;
    if (!m || !confirm('Hủy lịch gửi và chuyển thư này về Thư nháp?')) return;
    try {
      await api(`/api/messages/${m.id}/cancel-schedule`, { method: 'POST' });
      toast('Đã hủy hẹn giờ gửi và lưu lại vào Thư nháp.', 'ok');
      await refreshInit();
      await loadFolder('drafts');
    } catch (err) {
      toast(err.message, 'err');
    }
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

  // Reader: Print PDF, Reactions, Thread view
  document.getElementById('btn-print-msg')?.addEventListener('click', () => printMessageTimesNewRoman(state.selectedMessage));
  document.getElementById('chk-react-email')?.addEventListener('change', e => {
    state.reactSendEmail = Boolean(e.target.checked);
  });
  document.querySelectorAll('[data-react-emoji]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const m = state.selectedMessage;
      if (!m) return;
      const emoji = btn.getAttribute('data-react-emoji');
      try {
        const res = await api(`/api/messages/${m.id}/react`, {
          method: 'POST',
          body: JSON.stringify({ emoji, send_email_reply: state.reactSendEmail }),
        });
        state.selectedMessage.reactions = res.reactions || [];
        toast(res.notice || (res.toggled === 'added' ? `Đã thả cảm xúc ${emoji}` : `Đã gỡ cảm xúc ${emoji}`), 'ok');
        render();
      } catch (err) {
        toast(err.message, 'err');
      }
    });
  });
  document.querySelectorAll('[data-thread-id]').forEach(el => {
    el.addEventListener('click', () => openMessage(Number(el.getAttribute('data-thread-id'))));
  });

  // First-login Contact Onboarding
  document.getElementById('btn-skip-onboarding')?.addEventListener('click', () => {
    state.onboardingDismissed = true;
    render();
  });
  document.getElementById('onboarding-contact-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    fd.include_contact_footer = Boolean(e.target.elements.include_contact_footer?.checked);
    try {
      await api('/api/profile/contact', { method: 'PUT', body: JSON.stringify(fd) });
      toast('Đã lưu thông tin liên hệ.', 'ok');
      await refreshInit();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  // Settings: Contact Profile & Storage Cleanup
  document.getElementById('contact-profile-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target).entries());
    fd.include_contact_footer = Boolean(e.target.elements.include_contact_footer?.checked);
    try {
      await api('/api/profile/contact', { method: 'PUT', body: JSON.stringify(fd) });
      toast('Đã cập nhật thông tin liên hệ & chân thư.', 'ok');
      await refreshInit();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('btn-storage-cleanup')?.addEventListener('click', async () => {
    if (!confirm('Xóa vĩnh viễn toàn bộ thư trong Thùng rác và Thư rác để giải phóng dung lượng?')) return;
    try {
      const res = await api('/api/storage/cleanup', { method: 'POST' });
      toast(`Đã dọn ${res.deleted_messages} thư, giải phóng ${fmtBytes(res.freed_bytes || 0)}.`, 'ok');
      await refreshInit();
      await loadSettings();
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  // Admin: Maintenance Mode & Broadcast Email
  document.getElementById('nhn-bcast-scope')?.addEventListener('change', e => {
    const wrap = document.getElementById('nhn-bcast-custom-wrap');
    if (wrap) wrap.style.display = e.target.value === 'custom' ? 'block' : 'none';
  });
  document.getElementById('admin-maint-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target.elements;
    try {
      const res = await api('/api/admin/maintenance', {
        method: 'PUT',
        body: JSON.stringify({
          enabled: Boolean(f.enabled.checked),
          title: f.title.value,
          message: f.message.value,
          expectedEnd: f.expectedEnd.value,
        }),
      });
      state.adminMaintenance = { ...(state.adminMaintenance || {}), maintenance: res.maintenance };
      toast(res.maintenance.enabled ? 'Đã bật chế độ bảo trì (HTTP 503).' : 'Đã tắt chế độ bảo trì.', 'ok');
      render();
    } catch (err) {
      toast(err.message, 'err');
    }
  });
  document.getElementById('admin-broadcast-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target.elements;
    if (!confirm(`Xác nhận gửi email thông báo "${f.subject.value}"?`)) return;
    try {
      const res = await api('/api/admin/maintenance/notify', {
        method: 'POST',
        body: JSON.stringify({
          category: f.category.value,
          scope: f.scope.value,
          custom_emails: f.custom_emails?.value || '',
          subject: f.subject.value,
          message: f.message.value,
          expectedEnd: f.expectedEnd.value,
          also_notify_in_app: Boolean(f.also_notify_in_app.checked),
        }),
      });
      toast(`Đã gửi email ${res.sent}/${res.total} người nhận${res.in_app_notified ? ` · ${res.in_app_notified} thông báo hộp thư` : ''}.`, res.failed && !res.sent ? 'err' : 'ok');
    } catch (err) {
      toast(err.message, 'err');
    }
  });

  // Compose modal events (Word-style Rich Text Editor + Format-Preserving Paste + Undo Send)
  const syncComposeFields = () => {
    const form = document.getElementById('compose-form');
    if (!form || !state.compose) return;
    state.compose.to = form.elements.to.value;
    state.compose.cc = form.elements.cc.value;
    state.compose.bcc = form.elements.bcc.value;
    state.compose.subject = form.elements.subject.value;
    const ed = document.getElementById('word-editor-box');
    const srcBox = document.getElementById('word-source-box');
    const htmlVal = ed ? ed.innerHTML : (srcBox ? srcBox.value : form.elements.html.value);
    state.compose.html = htmlVal;
    if (form.elements.html) form.elements.html.value = htmlVal;
  };

  if (composeAutoSaveTimer) { clearInterval(composeAutoSaveTimer); composeAutoSaveTimer = null; }
  if (state.compose) {
    composeAutoSaveTimer = setInterval(async () => {
      if (!state.compose) { clearInterval(composeAutoSaveTimer); return; }
      syncComposeFields();
      if (!state.compose.subject && !state.compose.html && !state.compose.to) return;
      try {
        const res = await api('/api/drafts', {
          method: 'POST',
          body: JSON.stringify({
            id: state.compose.draft_id,
            to: state.compose.to,
            cc: state.compose.cc,
            bcc: state.compose.bcc,
            subject: state.compose.subject,
            html: state.compose.html,
            text: state.compose.html.replace(/<[^>]+>/g, ''),
          }),
        });
        state.compose.draft_id = res.id;
        const t = new Date();
        state.compose.autoSaveStatus = `Đã tự lưu nháp lúc ${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`;
        const lbl = document.getElementById('compose-autosave-label');
        if (lbl) lbl.textContent = state.compose.autoSaveStatus;
      } catch {}
    }, 15000);
  }

  document.getElementById('btn-close-compose')?.addEventListener('click', () => {
    if (composeAutoSaveTimer) { clearInterval(composeAutoSaveTimer); composeAutoSaveTimer = null; }
    state.compose = null;
    render();
  });
  document.getElementById('btn-toggle-ccbcc')?.addEventListener('click', () => {
    syncComposeFields();
    state.compose.showCcBcc = !state.compose.showCcBcc;
    render();
  });
  document.getElementById('chk-compress-img')?.addEventListener('change', e => {
    if (state.compose) state.compose.compressImages = Boolean(e.target.checked);
  });
  document.getElementById('chk-contact-footer')?.addEventListener('change', e => {
    if (state.compose) state.compose.includeContactFooter = Boolean(e.target.checked);
  });
  document.getElementById('chk-schedule-send')?.addEventListener('change', e => {
    if (!state.compose) return;
    syncComposeFields();
    state.compose.scheduleEnabled = Boolean(e.target.checked);
    if (state.compose.scheduleEnabled && !state.compose.scheduledAt) {
      const def = new Date(Date.now() + 3600 * 1000);
      const pad = n => String(n).padStart(2, '0');
      state.compose.scheduledAt = `${def.getFullYear()}-${pad(def.getMonth() + 1)}-${pad(def.getDate())}T${pad(def.getHours())}:${pad(def.getMinutes())}`;
    }
    render();
  });
  document.getElementById('input-schedule-at')?.addEventListener('change', e => {
    if (state.compose) state.compose.scheduledAt = e.target.value;
  });

  // Gửi nhanh cả Ban
  document.querySelectorAll('[data-add-dept]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state.compose) return;
      syncComposeFields();
      const code = btn.getAttribute('data-add-dept');
      const dept = state.suggestDepts.find(d => d.code === code);
      if (!dept) return;
      const cur = state.compose.to.split(/[,;\s]+/).map(s => s.trim()).filter(Boolean);
      const merged = Array.from(new Set([...cur, ...dept.emails]));
      state.compose.to = merged.join(', ');
      render();
      toast(`Đã thêm ${dept.emails.length} thành viên ${dept.name}.`, 'ok');
    });
  });

  // Gợi ý địa chỉ email tự động (Autocomplete To/Cc/Bcc)
  document.querySelectorAll('[data-ac-field]').forEach(inp => {
    const fieldName = inp.getAttribute('data-ac-field');
    const drop = document.getElementById(`ac-drop-${fieldName}`);
    if (!drop) return;
    const renderDrop = () => {
      const parts = inp.value.split(',');
      const token = (parts[parts.length - 1] || '').trim().toLowerCase();
      if (!token) { drop.style.display = 'none'; return; }
      const hits = state.suggestPeople
        .filter(p =>
          p.email.toLowerCase().includes(token) ||
          (p.display_name || '').toLowerCase().includes(token) ||
          (p.department_name || '').toLowerCase().includes(token)
        )
        .slice(0, 7);
      if (!hits.length) { drop.style.display = 'none'; return; }
      drop.innerHTML = hits
        .map(
          p => `<button type="button" class="ac-item" data-pick-email="${esc(p.email)}">
            <div><strong>${esc(p.display_name || p.email)}</strong><div style="font-size:11.5px;color:var(--muted);">${esc(p.email)}</div></div>
            <span class="badge">${esc(p.department_name || p.position_name || '')}</span>
          </button>`
        )
        .join('');
      drop.style.display = 'block';
      drop.querySelectorAll('[data-pick-email]').forEach(item => {
        item.addEventListener('mousedown', ev => {
          ev.preventDefault();
          const email = item.getAttribute('data-pick-email');
          const baseParts = inp.value.split(',').slice(0, -1).map(s => s.trim()).filter(Boolean);
          if (!baseParts.includes(email)) baseParts.push(email);
          inp.value = baseParts.join(', ') + ', ';
          if (state.compose) state.compose[fieldName] = inp.value;
          drop.style.display = 'none';
          inp.focus();
        });
      });
    };
    inp.addEventListener('input', renderDrop);
    inp.addEventListener('focus', renderDrop);
    inp.addEventListener('blur', () => setTimeout(() => { drop.style.display = 'none'; }, 160));
  });

  // Format-preserving Paste (Word / Google Docs / HTML)
  const wordEditor = document.getElementById('word-editor-box');
  if (wordEditor) {
    wordEditor.addEventListener('paste', e => {
      const cd = e.clipboardData;
      if (!cd) return;
      const htmlData = cd.getData('text/html');
      const plainData = cd.getData('text/plain');
      if (htmlData) {
        e.preventDefault();
        document.execCommand('insertHTML', false, cleanPastedHtml(htmlData));
        syncComposeFields();
      } else if (plainData && /^\s*<(?:!doctype|html|table|div|p|section|h[1-6])/i.test(plainData)) {
        e.preventDefault();
        document.execCommand('insertHTML', false, cleanPastedHtml(plainData));
        syncComposeFields();
      } else if (plainData) {
        e.preventDefault();
        const preserved = esc(plainData).replace(/\r?\n/g, '<br>');
        document.execCommand('insertHTML', false, preserved);
        syncComposeFields();
      }
    });
    wordEditor.addEventListener('input', syncComposeFields);
  }

  document.querySelectorAll('.word-btn[data-cmd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ed = document.getElementById('word-editor-box');
      if (!ed) return;
      ed.focus();
      document.execCommand(btn.getAttribute('data-cmd'), false, btn.getAttribute('data-val') || null);
      syncComposeFields();
    });
  });
  document.getElementById('word-font-size')?.addEventListener('change', e => {
    const ed = document.getElementById('word-editor-box');
    if (ed && e.target.value) { ed.focus(); document.execCommand('fontSize', false, e.target.value); syncComposeFields(); }
    e.target.value = '';
  });
  document.getElementById('word-fore-color')?.addEventListener('input', e => {
    const ed = document.getElementById('word-editor-box');
    if (ed) { ed.focus(); document.execCommand('foreColor', false, e.target.value); syncComposeFields(); }
  });
  document.getElementById('word-back-color')?.addEventListener('input', e => {
    const ed = document.getElementById('word-editor-box');
    if (ed) { ed.focus(); document.execCommand('hiliteColor', false, e.target.value); syncComposeFields(); }
  });
  document.getElementById('word-insert-table')?.addEventListener('click', () => {
    const ed = document.getElementById('word-editor-box');
    if (!ed) return;
    const rows = Math.min(20, Math.max(1, Number(prompt('Số hàng của bảng:', '3')) || 3));
    const cols = Math.min(10, Math.max(1, Number(prompt('Số cột của bảng:', '3')) || 3));
    let t = '<table style="width:100%;border-collapse:collapse;margin:10px 0;font-family:\'Times New Roman\',Times,serif;"><tbody>';
    for (let r = 0; r < rows; r++) {
      t += '<tr>';
      for (let c = 0; c < cols; c++) {
        t += `<td style="border:1px solid #CFC6B8;padding:6px 10px;">${r === 0 ? `<strong>Cột ${c + 1}</strong>` : '&nbsp;'}</td>`;
      }
      t += '</tr>';
    }
    t += '</tbody></table><p><br></p>';
    ed.focus();
    document.execCommand('insertHTML', false, t);
    syncComposeFields();
  });
  document.getElementById('word-insert-link')?.addEventListener('click', () => {
    const ed = document.getElementById('word-editor-box');
    if (!ed) return;
    const href = prompt('Nhập địa chỉ liên kết (https://...):', 'https://www.nhahanngu.io.vn');
    if (href) { ed.focus(); document.execCommand('createLink', false, href); syncComposeFields(); }
  });
  document.getElementById('word-insert-img')?.addEventListener('click', () => {
    const ed = document.getElementById('word-editor-box');
    if (!ed) return;
    const srcUrl = prompt('Nhập đường dẫn hình ảnh (https://...):', 'https://');
    if (srcUrl && /^https?:\/\//i.test(srcUrl)) {
      ed.focus();
      document.execCommand('insertHTML', false, `<img src="${esc(srcUrl)}" alt="" style="max-width:100%;height:auto;border-radius:6px;">`);
      syncComposeFields();
    }
  });
  document.getElementById('word-toggle-html')?.addEventListener('click', () => {
    syncComposeFields();
    state.compose.htmlMode = !state.compose.htmlMode;
    render();
  });
  document.getElementById('word-preview-btn')?.addEventListener('click', () => {
    syncComposeFields();
    const w = window.open('', '_blank', 'width=760,height=640');
    if (!w) { toast('Trình duyệt đang chặn cửa sổ xem trước.', 'err'); return; }
    w.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Xem trước thư — Nhà Hán Ngữ</title><style>body{margin:24px;background:#FAF7F1;font-family:'Times New Roman',Times,serif;color:#1F1B18;font-size:13.5pt;line-height:1.65;} .card{max-width:680px;margin:0 auto;background:#fff;border:1px solid #E6DEC8;border-radius:12px;padding:26px;}</style></head><body><div class="card"><h2 style="margin-top:0;color:#8B1E1E;">${esc(state.compose.subject || '(Chưa có tiêu đề)')}</h2><div>${state.compose.html || '<em>(Chưa có nội dung)</em>'}</div></div></body></html>`);
    w.document.close();
  });

  document.getElementById('compose-tpl-select')?.addEventListener('change', e => {
    const tpl = state.templates.find(t => t.id === Number(e.target.value));
    if (!tpl) return;
    syncComposeFields();
    state.compose.subject = tpl.subject || '';
    state.compose.html = tpl.body_html || '';
    render();
  });
  document.getElementById('compose-files')?.addEventListener('change', async e => {
    syncComposeFields();
    const files = [...(e.target.files || [])];
    let totalSaved = 0;
    for (const f of files) {
      const processed = state.compose.compressImages ? await compressImageFile(f) : { filename: f.name, contentType: f.type || 'application/octet-stream', bytes: new Uint8Array(await f.arrayBuffer()), compressed: false };
      if (processed.savedBytes) totalSaved += processed.savedBytes;
      state.compose.attachments.push({
        filename: processed.filename,
        contentType: processed.contentType,
        size: processed.bytes.byteLength,
        base64: bytesToBase64(processed.bytes),
      });
    }
    if (totalSaved > 0) toast(`Đã tự động nén ảnh, tiết kiệm ${fmtBytes(totalSaved)}.`, 'ok');
    render();
  });
  document.querySelectorAll('[data-rm-att]').forEach(btn => {
    btn.addEventListener('click', () => {
      syncComposeFields();
      state.compose.attachments.splice(Number(btn.getAttribute('data-rm-att')), 1);
      render();
    });
  });
  document.getElementById('btn-save-draft')?.addEventListener('click', async () => {
    syncComposeFields();
    try {
      const res = await api('/api/drafts', {
        method: 'POST',
        body: JSON.stringify({
          id: state.compose.draft_id,
          to: state.compose.to,
          cc: state.compose.cc,
          bcc: state.compose.bcc,
          subject: state.compose.subject,
          html: state.compose.html,
          text: state.compose.html.replace(/<[^>]+>/g, ''),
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
    syncComposeFields();
    const schedInput = document.getElementById('input-schedule-at')?.value || state.compose.scheduledAt;
    const isScheduledSend = Boolean(state.compose.scheduleEnabled && schedInput);
    let scheduledIso = null;
    if (isScheduledSend) {
      const dt = new Date(schedInput);
      if (Number.isNaN(dt.getTime()) || dt.getTime() <= Date.now() + 30000) {
        toast('Vui lòng chọn thời điểm hẹn gửi lớn hơn hiện tại ít nhất 1 phút.', 'err');
        return;
      }
      scheduledIso = dt.toISOString();
    }
    const payload = {
      draft_id: state.compose.draft_id,
      to: state.compose.to,
      cc: state.compose.cc,
      bcc: state.compose.bcc,
      subject: state.compose.subject,
      html: state.compose.html,
      attachments: state.compose.attachments || [],
      include_contact_footer: state.compose.includeContactFooter,
      ...(scheduledIso ? { scheduled_at: scheduledIso } : {}),
    };
    const plainCheck = (payload.subject + ' ' + payload.html.replace(/<[^>]+>/g, ' ')).toLowerCase();
    if (!payload.attachments.length && /đính kèm|dinh kem|gửi kèm|tệp kèm|file đính kèm/i.test(plainCheck)) {
      if (!confirm('Nội dung thư có nhắc tới tệp đính kèm nhưng bạn chưa chọn tệp nào. Bạn vẫn muốn gửi thư?')) return;
    }

    const savedDraftCompose = { ...state.compose };
    if (composeAutoSaveTimer) { clearInterval(composeAutoSaveTimer); composeAutoSaveTimer = null; }
    state.compose = null;
    render();

    if (scheduledIso) {
      try {
        await api('/api/messages/send', { method: 'POST', body: JSON.stringify(payload) });
        toast(`Đã đặt lịch gửi thư lúc ${fmtDate(scheduledIso)}.`, 'ok');
        await refreshInit();
        await loadFolder('scheduled');
      } catch (err) {
        state.compose = savedDraftCompose;
        toast(err.message || 'Đặt lịch gửi thất bại.', 'err');
        render();
      }
      return;
    }

    // Thanh đếm ngược Hoàn tác gửi 8 giây (Undo Send)
    const oldBar = document.getElementById('undo-send-bar');
    if (oldBar) oldBar.remove();
    const bar = document.createElement('div');
    bar.id = 'undo-send-bar';
    bar.className = 'undo-send-bar';
    let sec = 8;
    bar.innerHTML = `<span id="undo-sec-text">Đang gửi thư sau ${sec} giây...</span><button type="button" class="btn btn-sm btn-outline" id="btn-undo-send" style="color:#fff;border-color:#B8862D;">Hoàn tác</button><button type="button" class="btn btn-sm btn-primary" id="btn-send-now">Gửi ngay</button>`;
    document.body.appendChild(bar);

    const dispatchNow = async () => {
      if (undoSendTimer) { clearInterval(undoSendTimer); undoSendTimer = null; }
      bar.remove();
      try {
        const res = await api('/api/messages/send', { method: 'POST', body: JSON.stringify(payload) });
        toast(res.notice || 'Đã gửi thư thành công.', 'ok');
        await refreshInit();
        await loadFolder('sent');
      } catch (err) {
        state.compose = savedDraftCompose;
        toast(err.message || 'Gửi thư thất bại.', 'err');
        render();
      }
    };

    bar.querySelector('#btn-undo-send').addEventListener('click', () => {
      if (undoSendTimer) { clearInterval(undoSendTimer); undoSendTimer = null; }
      bar.remove();
      state.compose = savedDraftCompose;
      toast('Đã hoàn tác gửi thư.', 'ok');
      render();
    });
    bar.querySelector('#btn-send-now').addEventListener('click', dispatchNow);

    undoSendTimer = setInterval(() => {
      sec--;
      const lbl = bar.querySelector('#undo-sec-text');
      if (lbl) lbl.textContent = `Đang gửi thư sau ${sec} giây...`;
      if (sec <= 0) dispatchNow();
    }, 1000);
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
