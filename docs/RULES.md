# RULES — Quy tắc làm việc trên repo lotto

Rút ra từ các phiên làm việc trước (Project OOLT, 12/2026). Mọi AI Agent phải tuân theo.

## 1. Giao tiếp

- Trả lời bằng **tiếng Việt**, ngắn gọn, nêu rõ file nào đã sửa và đã kiểm tra gì.
- Người dùng viết yêu cầu dạng gạch đầu dòng ngắn (tên trang, tên giải, cách chơi, logo, giá vé, mã màu, link 🏠/🔍). Phần còn lại tự suy ra từ trang mẫu được nêu, không hỏi lại điều đã rõ trong trang mẫu.
- Khi yêu cầu có chỗ có vẻ chép nhầm (ví dụ 4D Lotto ghi "6 columns"), làm theo cách hợp lý nhất **và nói rõ** để người dùng xác nhận; nếu sai lệch lớn thì hỏi trước.
- Chỗ nào AI tự quyết (giá trị tạm, cách hiển thị) phải liệt kê trong mục "Mình tự quyết định" ở câu trả lời, và ghi vào `docs/HANDOVER.md` mục 3 nếu chưa được chốt.

## 2. Đọc / ghi file

- **Đọc bản mới nhất trên máy ngay trước khi sửa.** Người dùng hay tự sửa file giữa các lượt (ví dụ tự thêm `checkLink` vào lotto.js). Nếu file khác bản mình đã đọc thì so sánh (diff) và giữ thay đổi của người dùng.
- **Sau khi ghi, đọc lại file trên máy để xác nhận** đã ghi thật. Đã từng có lần thay đổi bị mất do editor đang mở file ghi đè lại.
- **Xuống dòng CRLF** cho mọi file văn bản (HTML, JS, CSS, MD). Khi xử lý bằng script, đọc/ghi với `newline='\r\n'` (Python) hoặc chuẩn hóa rồi chuyển lại.
- Sửa tại chỗ (sed/awk/python đọc-sửa-ghi); không tái tạo cả file từ output công cụ (có thể bị cắt).
- Không đổi tên, không xóa file có sẵn nếu không được yêu cầu.
- Không format lại code, không đổi thụt lề, không sắp xếp lại thứ tự khối.

## 3. Thêm giải / trang mới — checklist bắt buộc

1. **Nhân bản trang mẫu** gần nhất (bảng ở `docs/ARCHITECTURE.md` mục 4) thành `<file mới>.html`.
2. Trong trang mới: tên giải, cách chơi (đủ 9 ngôn ngữ trong `SIM_I18N`), `MAX_MAIN`/`MAIN_COUNT`/bonus, màu bóng, giá vé + đơn vị tiền, logo giải, `.site-logo` + favicon (logo đơn vị → trang quốc gia), nút Draw N Tickets đúng số, logo Chơi có trách nhiệm (nếu có), các link ngoài.
3. **Khối SEO trong `<head>`**: title, description, canonical, og:*, twitter:card, JSON-LD WebApplication + BreadcrumbList, GA `G-0SM6SYKD3T`.
4. **script/lotto.js**: khóa I18N `l_<id>` (+ `l_<..>_sub` nếu đơn vị mới) đủ 9 ngôn ngữ; `PAL` nếu màu mới; `new BaseLottery({...})` đặt cạnh các giải cùng quốc gia, kèm comment giá vé; thêm id vào đúng vùng trong `REGIONS`.
5. **Trang quốc gia**: thêm id vào `*_IDS` (đúng thứ tự người dùng muốn). Trang quốc gia mới thì thêm `ui_title_xx`/`ui_sub_xx`.
6. **README.md**: bảng tổng quan (số giải, số trang mô phỏng) + bảng chi tiết của quốc gia (tên, thể thức, giá, link).
7. **sitemap.xml**: thêm `<url>` với `lastmod` = hôm nay.
8. Kiểm tra (mục 5) rồi báo cáo.

## 4. Nội dung

- **Không bịa cơ cấu giải, giá vé, luật chơi.** Các trang chính thức (nationallotterynigeria.com, flagcdn.com...) thường chặn truy cập tự động. Không lấy được thì dùng giá trị tạm theo trang mẫu, **nói rõ là tạm** và ghi vào HANDOVER mục 3.
- Nhãn mức giải mặc định khi chưa có dữ liệu thật: Third / Second / First Prize / Jackpot theo số bóng trùng (như PCSO).
- Giá vé hiển thị theo tiền tệ quốc gia (₱, ₦) — riêng Vietnam/Russia đang quy ra USD.
- Ảnh mới lấy từ nguồn hợp lệ (npm `svg-country-flags` dùng được cho cờ). Lưu vào `images/`.
- Footer: "Numbers are randomly generated for entertainment only. Not affiliated with any official lottery." — giữ nguyên.

## 5. Kiểm thử (không có test tự động)

- Chạy local: copy repo (hoặc `script/`, `style/`, `images/`, `audio/` + trang cần thử) vào thư mục tạm, mở bằng Playwright headless Chromium (hoặc `python -m http.server`).
- Kiểm tra tối thiểu: không có lỗi JS trong console; đổi đủ 9 ngôn ngữ; theme sáng/tối; bấm ngẫu nhiên; `?nums=` (dạng nối liền và có dấu ngăn cách); dán chuỗi số vào ô nhập; chạy mô phỏng đến khi dừng; nút Draw N Tickets; logo/link 🏠 🔍 🏆 mở đúng trang; trang quốc gia hiện thẻ mới và nút ➕ mở trang mô phỏng; sidebar có giải mới.
- Ghi Checklist test thủ công theo skill `test-checklist`.

## 6. Git

- **Không commit, không push, không tạo nhánh.** Người dùng tự làm.
- Cuối mỗi việc: liệt kê file đã thay đổi + đưa **2 bản commit message** (tiếng Anh, kiểu repo đang dùng: "Add Baba Ijebu Lotto 5/90", "Improve SEO metadata across lottery pages") để người dùng chọn.

## 7. Quy trình (khi không có skill)

Nếu Agent không có các skill của người dùng (xem HANDOVER mục 5), làm thủ công theo thứ tự:
1. Đọc yêu cầu, tìm chỗ thiếu / mơ hồ / mâu thuẫn → hỏi từng câu một, rồi nhắc lại yêu cầu theo cách hiểu và xin xác nhận.
2. Việc nhiều bước: lập Plan Markdown (`docs/specs/NNN-ten/` cho tính năng mới: spec.md, plan.md, test.md, changelog.md; `docs/issues/NNN-ten/` cho bug mức Trung bình trở lên), gồm nguyên văn prompt, yêu cầu theo cách hiểu của AI, giả định, danh sách việc, checklist test thủ công.
3. Có đổi giao diện: làm mockup HTML + PNG, chờ người dùng duyệt rồi mới code.
4. Triển khai theo mục 2–5 ở trên.
5. Chạy checklist test thủ công cùng người dùng, ghi Pass/Fail vào Plan.
