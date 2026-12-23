// Cấu hình thương hiệu, tên miền và phân quyền cốt lõi — Thư điện tử Nhà Hán Ngữ
// Đơn vị thuộc Hệ sinh thái Sky First

export const BRAND = {
  name: 'Nhà Hán Ngữ',
  shortName: 'NHN Mail',
  fullTitle: 'Thư điện tử Nhà Hán Ngữ',
  tagline: 'Kết nối tri thức • Mở lối tương lai',
  affiliation: 'Đơn vị thuộc Hệ sinh thái Sky First',
  primaryColor: '#8B1E1E',
  accentColor: '#B8862D',
  primaryDomain: 'nhahanngu.io.vn',
  webmailOrigin: 'https://mail.nhahanngu.io.vn',
  systemFromEmail: 'mail@nhahanngu.io.vn',
  verifiedHubUrl: 'https://mail.skyfirst.io.vn/verified',
};

export const FOLDERS = ['inbox', 'sent', 'drafts', 'spam', 'trash', 'archive'];

export const SYSTEM_ROLES = ['member', 'admin', 'super_admin'];

export const DEFAULT_DEPARTMENTS = [
  { code: 'ban_dieu_hanh', name: 'Ban Điều hành', description: 'Điều phối chung hoạt động, nhân sự và định hướng phát triển của Nhà Hán Ngữ.', sort_order: 1 },
  { code: 'ban_chuyen_mon', name: 'Ban Chuyên môn', description: 'Phụ trách chương trình học thuật, học liệu, giảng dạy và nội dung chuyên môn.', sort_order: 2 },
  { code: 'ban_thiet_ke', name: 'Ban Thiết kế', description: 'Phụ trách nhận diện hình ảnh, ấn phẩm truyền thông và thiết kế học liệu.', sort_order: 3 },
  { code: 'ban_hop_tac', name: 'Ban Hợp tác Quốc gia và Quốc tế', description: 'Phụ trách kết nối đối tác, giao lưu học thuật trong nước và quốc tế.', sort_order: 4 },
];

export const DEFAULT_POSITIONS = [
  {
    code: 'truong_ban',
    name: 'Trưởng ban',
    level_rank: 4,
    permissions: ['mail.use', 'contacts.use', 'templates.manage', 'admin.department.view', 'admin.department.users', 'admin.audit.view'],
    description: 'Quản lý thành viên và xem nhật ký trong phạm vi Ban phụ trách.',
  },
  {
    code: 'pho_ban',
    name: 'Phó ban',
    level_rank: 3,
    permissions: ['mail.use', 'contacts.use', 'templates.manage', 'admin.department.view', 'admin.audit.view'],
    description: 'Hỗ trợ điều hành, xem danh sách thành viên và nhật ký trong Ban.',
  },
  {
    code: 'thu_ky',
    name: 'Thư ký',
    level_rank: 2,
    permissions: ['mail.use', 'contacts.use', 'templates.manage', 'admin.department.view'],
    description: 'Quản lý mẫu thư, danh bạ và hỗ trợ tổng hợp thư tín của Ban.',
  },
  {
    code: 'thanh_vien',
    name: 'Thành viên',
    level_rank: 1,
    permissions: ['mail.use', 'contacts.use'],
    description: 'Sử dụng hộp thư, danh bạ, chữ ký, trả lời tự động và mẫu thư chung.',
  },
];

export function getBrandConfig(env = {}) {
  return {
    name: String(env.BRAND_NAME || BRAND.name),
    fullTitle: BRAND.fullTitle,
    tagline: BRAND.tagline,
    affiliation: String(env.BRAND_AFFILIATION || BRAND.affiliation),
    primaryColor: BRAND.primaryColor,
    accentColor: BRAND.accentColor,
    primaryDomain: String(env.PRIMARY_DOMAIN || BRAND.primaryDomain).toLowerCase(),
    webmailOrigin: String(env.WEBMAIL_ORIGIN || BRAND.webmailOrigin).replace(/\/+$/, ''),
    systemFromEmail: String(env.SYSTEM_FROM_EMAIL || BRAND.systemFromEmail).toLowerCase(),
    verifiedHubUrl: String(env.VERIFIED_HUB_URL || BRAND.verifiedHubUrl).replace(/\/+$/, ''),
    defaultQuotaBytes: Math.max(50, Number(env.DEFAULT_ACCOUNT_QUOTA_MB || 512)) * 1024 * 1024,
    maxAttachmentBytes: Math.max(1, Number(env.MAX_ATTACHMENT_SIZE_MB || 15)) * 1024 * 1024,
  };
}
