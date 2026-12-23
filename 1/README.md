# Thư điện tử Nhà Hán Ngữ
**Đơn vị thuộc Hệ sinh thái Sky First** · *"Kết nối tri thức • Mở lối tương lai"*

- **Webmail:** `https://mail.nhahanngu.io.vn`
- **Tên miền email:** `@nhahanngu.io.vn`
- **Địa chỉ gửi tự động hệ thống:** `mail@nhahanngu.io.vn`
- **Cổng xác minh & tra cứu chính:** `https://mail.skyfirst.io.vn/verified` (`/verified` trên webmail sẽ hiển thị nhận diện Nhà Hán Ngữ và đấu nối/chuyển hướng trực tiếp về bản chính Sky First)
- **Hạ tầng:** Cloudflare Workers + D1 (`mail` · `df49ff7c-8148-4152-8c9c-ff525ad334fd`) + R2 (`mailnhn`) + Resend API + Cloudflare Email Routing

## Tính năng chính

- **Hộp thư đầy đủ:** Hộp thư đến, Đã gửi, Thư nháp, Gắn sao, Lưu trữ, Thư rác, Thùng rác, tìm kiếm, nhãn, bộ lọc tự động, danh bạ, đính kèm lưu trên R2 `mailnhn`.
- **Công cụ thư chuyên nghiệp:** Xác thực 2 lớp MFA/2FA (TOTP + mã khôi phục), chữ ký cá nhân, trả lời tự động (Auto-reply), 5 mẫu thư HTML chuẩn Nhà Hán Ngữ, thu hồi thư (Recall), xuất nhật ký hoạt động (CSV/JSON).
- **Quản trị & phân quyền theo Ban / Chức vụ (`/admin`):**
  - 4 Ban mặc định: Ban Điều hành, Ban Chuyên môn, Ban Thiết kế, Ban Hợp tác Quốc gia và Quốc tế (có thể thêm/sửa ban động).
  - 4 Chức vụ mặc định: Trưởng ban, Phó ban, Thư ký, Thành viên — cấp quyền đúng theo nhiệm vụ thực tế, không mặc định toàn quyền cho cấp ban.
  - Quản lý tài khoản, hộp thư, tên miền, kiểm tra DNS (SPF/DKIM/DMARC/MX), xem và xuất nhật ký hệ thống.
- **Tài khoản Quản trị cao nhất (Super Admin):** Đọc trực tiếp từ biến môi trường `TK_ADMIN` và `MK_ADMIN` trên Cloudflare Workers, tự đồng bộ khi đăng nhập, không còn trang `/api/bootstrap`.

## Hướng dẫn triển khai

1. **Cài đặt phụ thuộc:**
   ```bash
   npm install
   ```
2. **Thiết lập Secrets trên Cloudflare Workers:**
   ```bash
   npx wrangler secret put TK_ADMIN
   npx wrangler secret put MK_ADMIN
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put SESSION_PEPPER
   npx wrangler secret put ATTACHMENT_SIGNING_SECRET
npx wrangler secret put VERIFIED_SYNC_SECRET
   ```
3. **Áp dụng migration D1 mới (`mail`):**
   ```bash
   npm run db:migrate
   ```
4. **Triển khai Worker:**
   ```bash
   npm run deploy
   ```
5. **Cấu hình DNS & Email Routing trên Cloudflare cho `nhahanngu.io.vn`:**
   - Bật **Email Routing** → Catch-all / Custom address chuyển tới Worker `nha-han-ngu-mail`.
   - Xác minh tên miền `nhahanngu.io.vn` trên **Resend** (SPF, DKIM, DMARC) để gửi thư từ `mail@nhahanngu.io.vn` và `@nhahanngu.io.vn`.
   - Gắn Custom Domain `mail.nhahanngu.io.vn` vào Worker `nha-han-ngu-mail`.

## Kiểm thử nhanh

```bash
npm test
```

## Liên thông `/verified` giữa 2 tài khoản Cloudflare (Nhà Hán Ngữ ↔ Sky First)

- Đặt cùng 1 chuỗi khóa bí mật `VERIFIED_SYNC_SECRET` trên cả 2 Worker (`nha-han-ngu-mail` và `sky-first-mail-inbound`).
- Thay tệp `src/routes/verified-2026-api.js` bên repo Sky First bằng tệp cập nhật đi kèm rồi `npx wrangler deploy`.
- Khi tra cứu email `@nhahanngu.io.vn`, mã `NHN-...` hoặc tên miền `nhahanngu.io.vn` trên `https://mail.skyfirst.io.vn/verified`, Sky First sẽ tự động gọi sang `https://mail.nhahanngu.io.vn/api/verified-feed` để hiển thị hồ sơ, mã QR và xuất PDF.
