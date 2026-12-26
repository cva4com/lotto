# PROMPTS — Bộ câu lệnh mẫu cho repo lotto

Dùng với Claude (desktop app, đã kết nối thư mục `C:\Github\lotto`) hoặc Claude Code / AI Agent khác mở tại thư mục repo. Thay phần trong `<...>`, xóa dòng không dùng.

Quy trình chung của repo (theo skill đã cài):

```
Yêu cầu → clarify-before-acting (hỏi làm rõ, xác nhận)
        → model-routing-plan + code-change-plan (Plan: docs/specs/NNN-ten/ hoặc docs/plans/)
        → mockup (nếu đổi giao diện) → duyệt
        → triển khai theo docs/RULES.md
        → test-checklist → bạn tự commit
Bug    → issue-investigation (docs/issues/NNN-ten/) → sửa → test-checklist
```

---

## P0. Mở đầu phiên làm việc (dùng ở tài khoản / Agent mới)

```text
Đọc CLAUDE.md, docs/HANDOVER.md, docs/RULES.md, docs/ARCHITECTURE.md, docs/PRD.md trong repo lotto.
Tóm tắt ngắn: dự án là gì, cấu trúc file, các việc đang chờ chốt.
Chưa sửa gì. Hỏi tôi 2 mục còn "CHƯA CHỐT" trong CLAUDE.md (giai đoạn dự án, dùng docs/TODO.md) rồi ghi câu trả lời vào CLAUDE.md.
```

## P1. Thêm giải mới CÓ trang mô phỏng

```text
tham khảo <trang-mau.html>
tạo <ten-file-moi.html>

* quốc gia / trang chủ: <nigeria.html | philippines.html | russia.html | vietnam.html>
* tên: <Tên giải>  (link chính thức nếu có: <https://...>)
* cách chơi: "<Pick N numbers ranging from A to B ...>"
* số bonus / số phụ: <không | N số từ A đến B>
* mỗi lần quay (Draw N Tickets): <N> bộ số
* logo: \lotto\images\<logo-giai.png>
* ảnh click về trang home: \lotto\images\<logo-don-vi.png>
* giá vé: <₦100 | ₱25 | ...>
* mã màu bóng: <#xxxxxx>   (hoặc từng bóng: bóng 1 linear-gradient(145deg,#..,#..); ...)
* màu chữ số: <#fff>
* cơ cấu giải: <dán bảng giải thật | "chưa có, dùng tạm và ghi vào HANDOVER">
* logo Chơi có trách nhiệm: <\lotto\images\...png → https://... | không có>
* 🏠 click vào mở link <https://...>
* 🔍 click vào mở link <https://...>

Làm theo checklist "Thêm giải / trang mới" trong docs/RULES.md mục 3
(lotto.js, trang quốc gia, README.md, sitemap.xml, khối SEO, đủ 9 ngôn ngữ, giữ CRLF).
```

## P2. Thêm giải CHỈ có thẻ tạo số (không có trang mô phỏng)

```text
sửa <philippines.html>

* thêm giải: <6D Lotto>
* mỗi lần quay là tạo ra <5> bộ số
* cách chơi: <select one number (0-9) from each of the 6 columns>
* chữ số được lặp / giữ thứ tự: <có | không>
* logo \lotto\images\<...png>
* mã màu: <#F0B905>
* giá vé: <₱10>  (ghi comment trong lotto.js)
* link ngoài: <🏆 ... | 🔍 ...>

Cập nhật luôn README.md (bảng của quốc gia này).
```

## P3. Thêm trang quốc gia / khu vực mới

```text
tham khảo <nigeria.html>
tạo <ten-quoc-gia.html>

* tiêu đề: <🇽🇽 Xxx Lottery Generator> (đủ 9 ngôn ngữ: ui_title_xx, ui_sub_xx)
* logo top bar + favicon: \lotto\images\<...png>
* bắt đầu với giải: <...>  (kèm thông số như P1 nếu có trang mô phỏng)
* logo Chơi có trách nhiệm: <...| không có>

Thêm dòng vào bảng tổng quan README.md, thêm sitemap.xml, BreadcrumbList: World → <Quốc gia>.
```

## P4. Sửa / bổ sung tính năng đã có (change request)

```text
sửa <danh sách file hoặc "tất cả trang pcso*.html">

* thay đổi: <mô tả>
* vị trí: <ví dụ: góc phải, cùng hàng với tiêu đề h1>
* áp dụng cho: <các trang>
* hành vi khi click / theo ngôn ngữ: <...>

Lập Plan theo code-change-plan (chỉ phần FE/UI; BE/API ghi Không áp dụng).
Có đổi giao diện thì làm mockup trước, chờ tôi duyệt rồi mới code.
```

## P5. Báo lỗi

```text
Lỗi: <mô tả ngắn>
Trang: <file.html> · Trình duyệt: <Chrome/Firefox/Edge/mobile> · Ngôn ngữ: <...>
Cách tái hiện:
1. <...>
2. <...>
Kết quả mong muốn: <...>
Kết quả thực tế: <...>   (dán lỗi console nếu có)

Điều tra theo issue-investigation trước, chưa sửa code cho đến khi tôi duyệt hồ sơ.
```

## P6. Chốt một mục đang chờ (HANDOVER mục 3)

```text
Chốt mục "<tên mục trong docs/HANDOVER.md mục 3>":
<quyết định, ví dụ: giá vé Gosloto 5/36 = 80 ₽, hiển thị bằng ₽>
Sửa các file liên quan, cập nhật README.md, và đánh dấu mục này "Đã chốt <ngày>" trong docs/HANDOVER.md.
```

## P7. Cập nhật README / sitemap / SEO sau một loạt thay đổi

```text
Rà lại README.md, sitemap.xml và khối SEO của mọi trang cho khớp với code hiện tại
(số giải, số trang mô phỏng, giá vé, link). Chỉ báo cáo chỗ lệch trước, chưa sửa.
```

## P8. Chạy checklist test thủ công

```text
/test-checklist            (hoặc: /test-checklist fe | /test-checklist fail)
```

## P9. Việc dài (nhiều trang cùng lúc)

```text
<yêu cầu>
Việc này dài: chia đợt 20–30 phút theo model-routing-plan, hết mỗi đợt liệt kê file để tôi commit rồi làm tiếp.
```

## P10. Hỏi còn việc gì / tiếp tục

```text
Còn việc gì trong repo lotto? Đọc docs/HANDOVER.md mục 3 (và docs/TODO.md nếu có), đề xuất một việc nên làm tiếp.
```

## P11. Tài liệu minh họa / sơ đồ

```text
Tạo tài liệu minh họa cho <docs/specs/NNN-ten/plan.md> (plan-explain-doc).
/archify-a   (sơ đồ kiến trúc repo lotto)
```

## P12. Cuối phiên — cập nhật bàn giao

```text
Cập nhật docs/HANDOVER.md (lịch sử, mục đang chờ chốt), docs/PRD.md (bảng giải) và
docs/ARCHITECTURE.md nếu có thay đổi cấu trúc trong phiên này. Không sửa code.
Đưa 2 bản commit message.
```

---

### Mẹo để ít lỗi

- Luôn nêu **trang mẫu** ("tham khảo ...") — AI sẽ nhân bản đúng cấu trúc.
- Ghi đủ: logo, ảnh về home, giá vé, mã màu, link 🏠/🔍 → AI không phải đoán.
- Đang mở file trong editor thì **lưu và đóng** trước khi để AI sửa (tránh bị ghi đè).
- Không có bảng giải thật thì nói rõ "dùng tạm" để AI ghi vào HANDOVER.
