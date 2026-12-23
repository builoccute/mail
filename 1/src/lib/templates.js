// 5 mẫu thư HTML chuẩn thương hiệu Nhà Hán Ngữ — Đơn vị thuộc Hệ sinh thái Sky First

function wrapBrandEmail({ title, greeting, bodyHtml, closing = 'Trân trọng,' }) {
  return `<!doctype html>
<html lang="vi">
<body style="margin:0;padding:0;background:#F7F4EE;font-family:'Times New Roman',Times,serif;color:#1F1B18;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F7F4EE;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#FFFFFF;border:1px solid #E6DEC8;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:#8B1E1E;padding:20px 28px;border-bottom:3px solid #B8862D;">
              <div style="font-size:18px;font-weight:700;letter-spacing:0.6px;color:#FFFFFF;">NHÀ HÁN NGỮ</div>
              <div style="font-size:12px;color:#F3E5C2;margin-top:3px;">Kết nối tri thức • Mở lối tương lai</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <h2 style="margin:0 0 16px;font-size:18px;color:#8B1E1E;font-weight:700;">${title}</h2>
              <p style="margin:0 0 14px;font-size:14.5px;line-height:1.65;">${greeting}</p>
              <div style="font-size:14.5px;line-height:1.7;color:#2A2420;">${bodyHtml}</div>
              <p style="margin:22px 0 6px;font-size:14.5px;">${closing}</p>
              <p style="margin:0;font-size:14px;font-weight:700;color:#8B1E1E;">Nhà Hán Ngữ</p>
              <p style="margin:2px 0 0;font-size:12.5px;color:#6E6257;">Đơn vị thuộc Hệ sinh thái Sky First · mail@nhahanngu.io.vn</p>
            </td>
          </tr>
          <tr>
            <td style="background:#FAF7F1;padding:14px 28px;border-top:1px solid #ECE4D4;font-size:11.5px;color:#7A6E63;text-align:center;">
              Nhà Hán Ngữ · Đơn vị thuộc Hệ sinh thái Sky First · Xác minh danh tính tại <a href="https://mail.skyfirst.io.vn/verified" style="color:#8B1E1E;text-decoration:none;font-weight:600;">mail.skyfirst.io.vn/verified</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const SYSTEM_EMAIL_TEMPLATES = [
  {
    code: 'thu-moi-hop-tac',
    name: '01. Thư mời hợp tác',
    category: 'official',
    subject: '[Nhà Hán Ngữ] Thư mời hợp tác chương trình học thuật và giao lưu văn hóa',
    body_html: wrapBrandEmail({
      title: 'Thư mời hợp tác',
      greeting: 'Kính gửi Quý đối tác / Anh (Chị),',
      bodyHtml: `
        <p style="margin:0 0 12px;">Lời đầu tiên, <strong>Nhà Hán Ngữ</strong> (Đơn vị thuộc Hệ sinh thái Sky First) trân trọng gửi lời chào và lời chúc sức khỏe đến Quý đơn vị.</p>
        <p style="margin:0 0 12px;">Với định hướng lan tỏa ngôn ngữ và văn hóa Hán ngữ đến cộng đồng học tập Việt Nam, chúng tôi mong muốn trao đổi cơ hội hợp tác cùng Quý đơn vị trong các hoạt động đào tạo, học liệu và giao lưu học thuật sắp tới.</p>
        <p style="margin:0;">Rất mong nhận được phản hồi từ Quý đơn vị để hai bên sắp xếp buổi trao đổi cụ thể.</p>
      `,
    }),
  },
  {
    code: 'thu-moi-hop',
    name: '02. Thư mời họp',
    category: 'internal',
    subject: '[Nhà Hán Ngữ] Thư mời tham dự cuộc họp điều phối',
    body_html: wrapBrandEmail({
      title: 'Thư mời họp điều phối',
      greeting: 'Kính gửi Anh/Chị thành viên các Ban,',
      bodyHtml: `
        <p style="margin:0 0 12px;">Ban Điều hành <strong>Nhà Hán Ngữ</strong> trân trọng kính mời Anh/Chị tham dự buổi họp định kỳ với thông tin sau:</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="8" style="background:#FAF7F1;border-left:3px solid #8B1E1E;margin:12px 0;font-size:14px;">
          <tr><td><strong>Thời gian:</strong> [Điền ngày, giờ]</td></tr>
          <tr><td><strong>Hình thức / Địa điểm:</strong> [Trực tuyến / Trực tiếp]</td></tr>
          <tr><td><strong>Nội dung chính:</strong> [Điền chương trình họp]</td></tr>
        </table>
        <p style="margin:0;">Kính đề nghị Anh/Chị sắp xếp thời gian tham dự đúng giờ và phản hồi xác nhận qua thư này.</p>
      `,
    }),
  },
  {
    code: 'de-xuat-phoi-hop',
    name: '03. Đề xuất phối hợp',
    category: 'official',
    subject: '[Nhà Hán Ngữ] Đề xuất phối hợp triển khai hoạt động chuyên môn',
    body_html: wrapBrandEmail({
      title: 'Đề xuất phối hợp',
      greeting: 'Kính gửi Quý đơn vị / Ban phụ trách,',
      bodyHtml: `
        <p style="margin:0 0 12px;"><strong>Nhà Hán Ngữ</strong> trân trọng gửi đề xuất phối hợp triển khai chương trình với các hạng mục dự kiến:</p>
        <ul style="margin:0 0 12px;padding-left:20px;">
          <li><strong>Mục tiêu chương trình:</strong> [Mô tả ngắn gọn mục tiêu]</li>
          <li><strong>Thời gian dự kiến:</strong> [Điền mốc thời gian]</li>
          <li><strong>Nội dung phối hợp:</strong> [Nêu rõ vai trò các bên]</li>
        </ul>
        <p style="margin:0;">Kính mong nhận được ý kiến đóng góp và phản hồi để hoàn thiện kế hoạch triển khai.</p>
      `,
    }),
  },
  {
    code: 'xac-nhan-tiep-nhan',
    name: '04. Xác nhận tiếp nhận',
    category: 'official',
    subject: '[Nhà Hán Ngữ] Xác nhận đã tiếp nhận thông tin / hồ sơ',
    body_html: wrapBrandEmail({
      title: 'Xác nhận tiếp nhận',
      greeting: 'Kính gửi Anh/Chị,',
      bodyHtml: `
        <p style="margin:0 0 12px;"><strong>Nhà Hán Ngữ</strong> xác nhận đã tiếp nhận thành công thư và hồ sơ/thông tin do Anh/Chị gửi đến hệ thống.</p>
        <p style="margin:0 0 12px;">Bộ phận phụ trách sẽ rà soát nội dung và phản hồi chi tiết trong thời gian sớm nhất.</p>
        <p style="margin:0;">Nếu cần bổ sung thêm thông tin, Anh/Chị vui lòng phản hồi trực tiếp lại thư này.</p>
      `,
    }),
  },
  {
    code: 'thu-cam-on-theo-doi',
    name: '05. Thư cảm ơn & theo dõi',
    category: 'official',
    subject: '[Nhà Hán Ngữ] Thư cảm ơn Quý đối tác / Anh (Chị)',
    body_html: wrapBrandEmail({
      title: 'Thư cảm ơn',
      greeting: 'Kính gửi Quý đối tác / Anh (Chị),',
      bodyHtml: `
        <p style="margin:0 0 12px;">Thay mặt <strong>Nhà Hán Ngữ</strong> (Đơn vị thuộc Hệ sinh thái Sky First), chúng tôi xin gửi lời cảm ơn chân thành đến Quý vị đã dành thời gian trao đổi và đồng hành cùng chúng tôi.</p>
        <p style="margin:0 0 12px;">Các nội dung đã thống nhất sẽ được tổng hợp và cập nhật kịp thời trong thư kế tiếp.</p>
        <p style="margin:0;">Kính chúc Quý vị nhiều sức khỏe và thành công.</p>
      `,
    }),
  },
];

export async function ensureSystemTemplates(db) {
  for (const tpl of SYSTEM_EMAIL_TEMPLATES) {
    await db.prepare(
      `INSERT INTO mail_templates (code, owner_user_id, name, category, subject, body_html, is_system)
       VALUES (?, NULL, ?, ?, ?, ?, 1)
       ON CONFLICT(code) DO UPDATE SET body_html = excluded.body_html WHERE is_system = 1`
    ).bind(tpl.code, tpl.name, tpl.category, tpl.subject, tpl.body_html).run();
  }
}
