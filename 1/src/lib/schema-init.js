// Tự động khởi tạo toàn bộ bảng, chỉ mục và dữ liệu nền D1 nếu cơ sở dữ liệu mới chưa chạy migration
export const INITIAL_SCHEMA_STATEMENTS = [
  "CREATE TABLE IF NOT EXISTS departments (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  code TEXT NOT NULL UNIQUE COLLATE NOCASE,\n  name TEXT NOT NULL,\n  description TEXT DEFAULT '',\n  is_active INTEGER NOT NULL DEFAULT 1,\n  sort_order INTEGER NOT NULL DEFAULT 0,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS department_positions (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  code TEXT NOT NULL UNIQUE COLLATE NOCASE,\n  name TEXT NOT NULL,\n  level_rank INTEGER NOT NULL DEFAULT 1,\n  permissions_json TEXT NOT NULL DEFAULT '[]',\n  description TEXT DEFAULT '',\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS users (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  email TEXT NOT NULL UNIQUE COLLATE NOCASE,\n  display_name TEXT NOT NULL,\n  password_salt TEXT NOT NULL,\n  password_hash TEXT NOT NULL,\n  password_iterations INTEGER NOT NULL DEFAULT 100000,\n  role TEXT NOT NULL DEFAULT 'member',\n  department_code TEXT NOT NULL DEFAULT 'ban_chuyen_mon',\n  position_code TEXT NOT NULL DEFAULT 'thanh_vien',\n  status TEXT NOT NULL DEFAULT 'active',\n  quota_bytes INTEGER NOT NULL DEFAULT 536870912,\n  mfa_enabled INTEGER NOT NULL DEFAULT 0,\n  mfa_secret TEXT,\n  mfa_recovery_codes_json TEXT NOT NULL DEFAULT '[]',\n  verified_status TEXT NOT NULL DEFAULT 'unverified',\n  public_dossier_code TEXT,\n  is_env_admin INTEGER NOT NULL DEFAULT 0,\n  last_login_at TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS mailboxes (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  address TEXT NOT NULL UNIQUE COLLATE NOCASE,\n  display_name TEXT,\n  is_primary INTEGER NOT NULL DEFAULT 1,\n  is_active INTEGER NOT NULL DEFAULT 1,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS aliases (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  mailbox_id INTEGER NOT NULL,\n  address TEXT NOT NULL UNIQUE COLLATE NOCASE,\n  is_active INTEGER NOT NULL DEFAULT 1,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(mailbox_id) REFERENCES mailboxes(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS messages (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  mailbox_id INTEGER,\n  direction TEXT NOT NULL CHECK(direction IN ('inbound','outbound')),\n  folder TEXT NOT NULL DEFAULT 'inbox',\n  message_id_header TEXT,\n  thread_key TEXT,\n  sender TEXT NOT NULL,\n  recipients_json TEXT NOT NULL,\n  cc_json TEXT NOT NULL DEFAULT '[]',\n  bcc_json TEXT NOT NULL DEFAULT '[]',\n  subject TEXT NOT NULL DEFAULT '',\n  preview TEXT NOT NULL DEFAULT '',\n  storage_key TEXT NOT NULL,\n  raw_size INTEGER NOT NULL DEFAULT 0,\n  is_read INTEGER NOT NULL DEFAULT 0,\n  is_starred INTEGER NOT NULL DEFAULT 0,\n  is_important INTEGER NOT NULL DEFAULT 0,\n  recalled_at TEXT,\n  recall_note TEXT,\n  provider_message_id TEXT,\n  status TEXT NOT NULL DEFAULT 'received',\n  sent_at TEXT,\n  received_at TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(mailbox_id) REFERENCES mailboxes(id) ON DELETE SET NULL\n)",
  "CREATE TABLE IF NOT EXISTS attachments (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  message_id INTEGER NOT NULL,\n  filename TEXT NOT NULL,\n  content_type TEXT,\n  size INTEGER NOT NULL DEFAULT 0,\n  storage_key TEXT NOT NULL,\n  sha256 TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(message_id) REFERENCES messages(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS sessions (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  token_hash TEXT NOT NULL UNIQUE,\n  ip TEXT,\n  user_agent TEXT,\n  expires_at TEXT NOT NULL,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS login_history (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER,\n  email TEXT,\n  success INTEGER NOT NULL DEFAULT 1,\n  ip TEXT,\n  user_agent TEXT,\n  note TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS login_limits (\n  key TEXT PRIMARY KEY,\n  attempts INTEGER NOT NULL DEFAULT 0,\n  window_start TEXT NOT NULL,\n  blocked_until TEXT\n)",
  "CREATE TABLE IF NOT EXISTS user_preferences (\n  user_id INTEGER PRIMARY KEY,\n  theme TEXT NOT NULL DEFAULT 'light',\n  density TEXT NOT NULL DEFAULT 'comfortable',\n  reading_pane TEXT NOT NULL DEFAULT 'right',\n  undo_send_seconds INTEGER NOT NULL DEFAULT 5,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS contacts (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  owner_user_id INTEGER NOT NULL,\n  email TEXT NOT NULL COLLATE NOCASE,\n  display_name TEXT,\n  department_name TEXT,\n  notes TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  UNIQUE(owner_user_id, email),\n  FOREIGN KEY(owner_user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS signatures (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  mailbox_id INTEGER,\n  name TEXT NOT NULL,\n  content_html TEXT NOT NULL DEFAULT '',\n  is_default INTEGER NOT NULL DEFAULT 0,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,\n  FOREIGN KEY(mailbox_id) REFERENCES mailboxes(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS labels (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  name TEXT NOT NULL,\n  color TEXT NOT NULL DEFAULT '#8B1E1E',\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  UNIQUE(user_id, name),\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS message_labels (\n  message_id INTEGER NOT NULL,\n  label_id INTEGER NOT NULL,\n  PRIMARY KEY(message_id, label_id),\n  FOREIGN KEY(message_id) REFERENCES messages(id) ON DELETE CASCADE,\n  FOREIGN KEY(label_id) REFERENCES labels(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS mail_rules (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  mailbox_id INTEGER,\n  name TEXT NOT NULL,\n  sender_contains TEXT,\n  subject_contains TEXT,\n  action_folder TEXT,\n  action_star INTEGER NOT NULL DEFAULT 0,\n  action_read INTEGER NOT NULL DEFAULT 0,\n  is_active INTEGER NOT NULL DEFAULT 1,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,\n  FOREIGN KEY(mailbox_id) REFERENCES mailboxes(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS notifications (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  type TEXT NOT NULL DEFAULT 'system',\n  title TEXT NOT NULL,\n  body TEXT,\n  is_read INTEGER NOT NULL DEFAULT 0,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS compose_drafts (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  mailbox_id INTEGER NOT NULL,\n  to_json TEXT NOT NULL DEFAULT '[]',\n  cc_json TEXT NOT NULL DEFAULT '[]',\n  bcc_json TEXT NOT NULL DEFAULT '[]',\n  subject TEXT NOT NULL DEFAULT '',\n  body_text TEXT NOT NULL DEFAULT '',\n  body_html TEXT NOT NULL DEFAULT '',\n  attachment_keys_json TEXT NOT NULL DEFAULT '[]',\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,\n  FOREIGN KEY(mailbox_id) REFERENCES mailboxes(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS mail_templates (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  code TEXT UNIQUE,\n  owner_user_id INTEGER,\n  name TEXT NOT NULL,\n  category TEXT NOT NULL DEFAULT 'official',\n  subject TEXT NOT NULL DEFAULT '',\n  body_html TEXT NOT NULL DEFAULT '',\n  is_system INTEGER NOT NULL DEFAULT 0,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS auto_reply_configs (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL UNIQUE,\n  mailbox_id INTEGER,\n  is_enabled INTEGER NOT NULL DEFAULT 0,\n  subject TEXT NOT NULL DEFAULT 'Xác nhận đã tiếp nhận thư — Nhà Hán Ngữ',\n  body_html TEXT NOT NULL DEFAULT '',\n  start_at TEXT,\n  end_at TEXT,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE\n)",
  "CREATE TABLE IF NOT EXISTS auto_reply_logs (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER NOT NULL,\n  recipient TEXT NOT NULL,\n  message_id INTEGER,\n  sent_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS send_queue (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  operation_id TEXT NOT NULL UNIQUE,\n  user_id INTEGER NOT NULL,\n  mailbox_id INTEGER NOT NULL,\n  message_id INTEGER,\n  from_address TEXT NOT NULL,\n  to_json TEXT NOT NULL,\n  cc_json TEXT NOT NULL DEFAULT '[]',\n  bcc_json TEXT NOT NULL DEFAULT '[]',\n  subject TEXT NOT NULL,\n  mime_storage_key TEXT NOT NULL,\n  html_body TEXT,\n  text_body TEXT,\n  status TEXT NOT NULL DEFAULT 'queued',\n  attempts INTEGER NOT NULL DEFAULT 0,\n  max_attempts INTEGER NOT NULL DEFAULT 5,\n  next_attempt_at TEXT,\n  last_error TEXT,\n  provider_message_id TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS delivery_events (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  message_id INTEGER,\n  operation_id TEXT,\n  event_type TEXT NOT NULL,\n  recipient TEXT,\n  detail TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS message_recalls (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  message_id INTEGER NOT NULL,\n  user_id INTEGER NOT NULL,\n  reason TEXT,\n  recalled_count INTEGER NOT NULL DEFAULT 0,\n  status TEXT NOT NULL DEFAULT 'completed',\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS inbound_receipts (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  message_id_header TEXT,\n  sender TEXT,\n  recipient TEXT,\n  status TEXT NOT NULL,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS managed_domains (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  domain TEXT NOT NULL UNIQUE COLLATE NOCASE,\n  is_primary INTEGER NOT NULL DEFAULT 0,\n  is_active INTEGER NOT NULL DEFAULT 1,\n  status TEXT NOT NULL DEFAULT 'active',\n  spf_status TEXT DEFAULT 'unknown',\n  dkim_status TEXT DEFAULT 'unknown',\n  dmarc_status TEXT DEFAULT 'unknown',\n  mx_status TEXT DEFAULT 'unknown',\n  last_checked_at TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS settings (\n  key TEXT PRIMARY KEY,\n  value_json TEXT NOT NULL,\n  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE TABLE IF NOT EXISTS audit_logs (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  user_id INTEGER,\n  actor_email TEXT,\n  action TEXT NOT NULL,\n  target_type TEXT,\n  target_id TEXT,\n  metadata_json TEXT,\n  ip TEXT,\n  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP\n)",
  "CREATE INDEX IF NOT EXISTS idx_messages_mailbox_folder ON messages(mailbox_id, folder, id DESC)",
  "CREATE INDEX IF NOT EXISTS idx_messages_mailbox_read ON messages(mailbox_id, is_read, folder)",
  "CREATE INDEX IF NOT EXISTS idx_messages_thread ON messages(thread_key, id ASC)",
  "CREATE INDEX IF NOT EXISTS idx_attachments_message ON attachments(message_id)",
  "CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash)",
  "CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC)",
  "CREATE INDEX IF NOT EXISTS idx_send_queue_status ON send_queue(status, next_attempt_at)",
  "CREATE INDEX IF NOT EXISTS idx_users_dept ON users(department_code, position_code)",
  "INSERT OR IGNORE INTO departments (code, name, description, sort_order) VALUES\n  ('ban_dieu_hanh', 'Ban Điều hành', 'Điều phối chung hoạt động, nhân sự và định hướng phát triển của Nhà Hán Ngữ.', 1),\n  ('ban_chuyen_mon', 'Ban Chuyên môn', 'Phụ trách chương trình học thuật, học liệu, giảng dạy và nội dung chuyên môn.', 2),\n  ('ban_thiet_ke', 'Ban Thiết kế', 'Phụ trách nhận diện hình ảnh, ấn phẩm truyền thông và thiết kế học liệu.', 3),\n  ('ban_hop_tac', 'Ban Hợp tác Quốc gia và Quốc tế', 'Phụ trách kết nối đối tác, giao lưu học thuật trong nước và quốc tế.', 4)",
  "INSERT OR IGNORE INTO department_positions (code, name, level_rank, permissions_json, description) VALUES\n  ('truong_ban', 'Trưởng ban', 4, '[\"mail.use\",\"contacts.use\",\"templates.manage\",\"admin.department.view\",\"admin.department.users\",\"admin.audit.view\"]', 'Quản lý thành viên và xem nhật ký trong phạm vi Ban phụ trách.'),\n  ('pho_ban', 'Phó ban', 3, '[\"mail.use\",\"contacts.use\",\"templates.manage\",\"admin.department.view\",\"admin.audit.view\"]', 'Hỗ trợ điều hành, xem danh sách thành viên và nhật ký trong Ban.'),\n  ('thu_ky', 'Thư ký', 2, '[\"mail.use\",\"contacts.use\",\"templates.manage\",\"admin.department.view\"]', 'Quản lý mẫu thư, danh bạ và hỗ trợ tổng hợp thư tín của Ban.'),\n  ('thanh_vien', 'Thành viên', 1, '[\"mail.use\",\"contacts.use\"]', 'Sử dụng hộp thư, danh bạ, chữ ký, trả lời tự động và mẫu thư chung.')",
  "INSERT OR IGNORE INTO managed_domains (domain, is_primary, is_active, status)\nVALUES ('nhahanngu.io.vn', 1, 1, 'active')",
  "INSERT OR IGNORE INTO settings (key, value_json) VALUES\n  ('brand_name', '\"Nhà Hán Ngữ\"'),\n  ('brand_affiliation', '\"Đơn vị thuộc Hệ sinh thái Sky First\"'),\n  ('system_from_email', '\"mail@nhahanngu.io.vn\"'),\n  ('verified_hub_url', '\"https://mail.skyfirst.io.vn/verified\"'),\n  ('max_attachment_mb', '15')"
];

let schemaBootstrapped = false;

export async function ensureDatabaseSchema(db) {
  if (schemaBootstrapped || !db) return;
  const check = await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='users'").first().catch(() => null);
  if (!check) {
    for (let i = 0; i < INITIAL_SCHEMA_STATEMENTS.length; i += 20) {
      const slice = INITIAL_SCHEMA_STATEMENTS.slice(i, i + 20);
      await db.batch(slice.map(sql => db.prepare(sql)));
    }
  }
  await db.prepare(`CREATE TABLE IF NOT EXISTS message_reactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    message_id INTEGER NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reactor_email TEXT NOT NULL,
    emoji TEXT NOT NULL,
    label TEXT,
    sent_via_email INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(message_id, reactor_email, emoji)
  )`).run().catch(() => {});
  await db.prepare(`CREATE INDEX IF NOT EXISTS idx_message_reactions_msg ON message_reactions(message_id)`).run().catch(() => {});
  for (const [col, def] of [
    ['contact_phone', 'TEXT'],
    ['contact_recovery_email', 'TEXT'],
    ['contact_zalo', 'TEXT'],
    ['contact_address', 'TEXT'],
    ['contact_note', 'TEXT'],
    ['include_contact_footer', 'INTEGER NOT NULL DEFAULT 1'],
    ['onboarding_completed', 'INTEGER NOT NULL DEFAULT 0'],
  ]) {
    await db.prepare(`ALTER TABLE users ADD COLUMN ${col} ${def}`).run().catch(() => {});
  }
  for (const [col, def] of [
    ['read_receipt_at', 'TEXT'],
    ['is_pinned', 'INTEGER NOT NULL DEFAULT 0'],
    ['snoozed_until', 'TEXT'],
    ['scheduled_at', 'TEXT'],
  ]) {
    await db.prepare(`ALTER TABLE messages ADD COLUMN ${col} ${def}`).run().catch(() => {});
  }
  await db.prepare(`CREATE TABLE IF NOT EXISTS push_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    endpoint TEXT NOT NULL UNIQUE,
    p256dh TEXT,
    auth TEXT,
    user_agent TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`).run().catch(() => {});
  await db.prepare(`CREATE INDEX IF NOT EXISTS idx_push_subs_user ON push_subscriptions(user_id)`).run().catch(() => {});
  await db.prepare(`UPDATE department_positions SET permissions_json='["mail.use","contacts.use","templates.manage"]' WHERE code IN ('truong_ban','pho_ban','thu_ky')`).run().catch(() => {});
  schemaBootstrapped = true;
}
