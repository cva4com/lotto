# CLAUDE.md — Lotto Lucky Number (cva4.com/lotto)

> Đọc file này đầu tiên. Sau đó đọc `docs/HANDOVER.md` (bối cảnh, việc chờ chốt), `docs/RULES.md` (quy tắc bắt buộc), `docs/ARCHITECTURE.md` (cấu trúc code). Mẫu câu lệnh để thêm tính năng: `docs/PROMPTS.md`.

## Dự án là gì

Website tĩnh: máy tạo số xổ số ngẫu nhiên + trang mô phỏng trúng thưởng, 9 ngôn ngữ (EN, FR, ES, DE, RU, JA, KO, ZH, VI). Chỉ để giải trí, không liên kết với đơn vị xổ số nào.

- Bản chạy thật: https://cva4.com/lotto/ (ví dụ https://cva4.com/lotto/world.html)
- GitHub: https://github.com/cva4com/lotto (nhánh `main`)
- Thư mục trên máy người dùng: `C:\Github\lotto` (các chat cũ dùng `G:\GitHub\lotto`, đã chuyển)
- Không có build, không framework, không package.json, không test tự động. HTML + CSS + JS thuần.

## Quy tắc quan trọng nhất (chi tiết ở docs/RULES.md)

1. **Trả lời người dùng bằng tiếng Việt.** Nội dung trên web viết đủ 9 ngôn ngữ.
2. **Không commit, không push.** Người dùng tự commit. Cuối việc đưa 2 bản commit message để chọn.
3. **Không tự quyết các mục đang chờ chốt** (danh sách ở `docs/HANDOVER.md` mục 3). Hỏi người dùng.
4. **Giữ xuống dòng CRLF** cho mọi file văn bản trong repo. Sửa tại chỗ, không chép lại cả file từ output công cụ.
5. **Đọc lại file trên máy ngay trước khi sửa** (người dùng hay tự sửa giữa các lượt), và **đọc lại sau khi ghi** để xác nhận đã ghi thật.
6. **Trang mới = nhân bản trang có sẵn gần nhất**, rồi đăng ký vào `script/lotto.js`, trang quốc gia, `README.md`, `sitemap.xml`.
7. **Không bịa cơ cấu giải / giá vé.** Trang chính thức thường chặn truy cập tự động; nếu phải dùng giá trị tạm thì nói rõ và ghi vào HANDOVER mục 3.
8. **Sửa ít nhất**, theo convention có sẵn, không format lại code, không tiện tay sửa thứ khác (ghi vào "Phát hiện thêm").

## Quy trình làm việc (skill của người dùng)

Repo này làm việc theo bộ skill: `clarify-before-acting` → `model-routing-plan` + `code-change-plan` → triển khai → `test-checklist` → (bug: `issue-investigation`) → (`plan-explain-doc`, `archify-vi` khi cần). Danh sách và thứ tự cài: `docs/HANDOVER.md` mục 5.

## Cấu hình quy trình

```
## Giai đoạn dự án
- Giai đoạn: CHƯA CHỐT        <!-- đang phát triển | maintain — hỏi người dùng 1 lần rồi ghi vào đây -->
- Nhạy cảm hiệu năng: CHƯA CHỐT

## Quản lý công việc
- Dùng docs/TODO.md: CHƯA CHỐT  <!-- Có | Không — hỏi người dùng 1 lần rồi ghi vào đây -->

## Thư mục tài liệu
- Plan tính năng: docs/specs/NNN-ten/ (chưa có, số đầu tiên là 001)
- Hồ sơ bug: docs/issues/NNN-ten/ (chưa có)
- Plan 1 file: docs/plans/ (chưa có)
```

Dự án chỉ có phần FE tĩnh: không có BE, không có API của riêng dự án → các phần BE/API/Bruno trong `code-change-plan` ghi "Không áp dụng".
