# HANDOVER — Bàn giao dự án lotto

- Ngày: 2026-12-26 · Người lập: Claude Opus 5.5 (Project "OOLT" trên claude.ai)
- Commit gần nhất lúc bàn giao: `1783b5b Improve SEO metadata across lottery pages` (2026-12-23), nhánh `main`, working tree sạch
- Repo: https://github.com/cva4com/lotto · Máy: `C:\Github\lotto` · Web: https://cva4.com/lotto/

## 0. Yêu cầu bàn giao (nguyên văn)

```text
1. Tôi chuẩn bị xóa dự án này, để chuyển và phát triển trên 1 tài khoản khác hoặc AI Agent khác
2. Hãy lưu lại tất cả thông tin cần thiết, thông tin chưa được lưu vào file vật lý trong dự án .v.v.
Ví trí có thể là: CLAUDE.md, PRD.md, Architecture.md, TASKS.md, RULES.md, Design.md, PROGRESS.md .v.v.
3. Hãy làm những việc cần thiết và có thể để giúp tôi phát triển tiếp mà không bị gián đoạn, vẫn thống nhất với những gì đã tạo, ít phát sinh lỗi nhất có thể, ít bị mất thông tin nhất có thể .v.v.
4. Những gì cần lưu ý khi tiếp tục dự án trên 1 tài khoản khác.
5. Soạn bộ prompt theo đúng quy trình của repo, rồi lưu vào docs/PROMPTS.md để sau này tôi có thể dễ dành thêm tính năng mới
thống nhất với những gì đã tạo, ít phát sinh lỗi nhất có thể, ít bị mất thông tin nhất có thể .v.v.
6. Lưu câu trả lời cho câu lệnh này vào vào file markdown vào docs/HANDOVER.md. 
7. Sau khi lưu câu trả lời thì báo xem tôi đã có thể xóa dự án chưa?
Lưu ý:
- Tôi chỉ xóa Project trên Claude. Không thay đổi GitHub
- Tôi sẽ push/commit code, bạn không cần kiểm tra trên GitHub
- Không sửa code, không quyết định thay bạn các mục đang chờ chốt.
- Không sao lưu skill, tôi đã có bản lưu. Bạn chỉ ghi danh sách và thứ tự cài.
```

## 1. Đã lưu những gì (mục 2, 3, 5, 6)

Không sửa dòng code nào. Chỉ thêm tài liệu (CRLF như các file khác):

| File | Nội dung |
|---|---|
| `CLAUDE.md` | Điểm vào cho Claude: dự án là gì, 8 quy tắc quan trọng nhất, cấu hình quy trình (2 mục CHƯA CHỐT) |
| `AGENTS.md` | Điểm vào cho AI Agent khác (Codex, Cursor...), trỏ về CLAUDE.md |
| `docs/ARCHITECTURE.md` | Cấu trúc repo, `lotto.js`, cấu hình `BaseLottery`, trang quốc gia, trang mô phỏng, trang mẫu nên nhân bản, khối SEO |
| `docs/PRD.md` | Mục tiêu sản phẩm, danh mục trang, thông số **từng giải** (id, thể thức, số bộ, logo, màu, giá, link ngoài), quy ước hiển thị đã chốt |
| `docs/RULES.md` | Quy tắc giao tiếp, đọc/ghi file, checklist thêm giải, nội dung, kiểm thử, git, quy trình khi không có skill |
| `docs/PROMPTS.md` | 13 câu lệnh mẫu (P0–P12) theo quy trình skill của repo |
| `docs/HANDOVER.md` | File này |

Thông tin trước đây chỉ nằm trong chat / bộ nhớ Project, nay đã đưa vào file: quy ước CRLF; phải đọc lại file trước/sau khi ghi; người dùng hay tự sửa file giữa các lượt; trang mẫu cho từng loại giải; màu, giá, link của từng giải; các quyết định đã chốt (cờ/logo dùng chung, vị trí logo RG, giải chữ số được lặp...); các chỗ AI đã tự quyết và chưa được chốt (mục 3); công cụ và cách kiểm thử (mục 7).

Không tạo `TASKS.md` / `PROGRESS.md` / `docs/TODO.md` riêng: việc dùng `docs/TODO.md` là mục đang chờ bạn chốt (3.12). Tiến độ và việc còn lại nằm ở mục 2 và 3 dưới đây. Không tạo `Design.md` vì quy ước giao diện đã có trong ARCHITECTURE + PRD mục 4 và `style/lotto.css`.

## 2. Lịch sử phát triển

| Thời gian | Việc | Nguồn |
|---|---|---|
| Khởi đầu | world.html (World Lottery Generator), europe.html, vietnam.html, lotto.js, lotto.css; Google Analytics; Follow us (FB, YouTube) | git log |
| Đầu 12/2026 | Vietnam: lotto5-35, lotto6-45, lotto6-55 (mô phỏng); hiệu ứng âm thanh | git log |
| ~04/12/2026 | Russia: russia.html + 8 trang Gosloto | git log, chat "Goslo" (07/12, không đọc được nội dung) |
| ~04/12/2026 | Philippines: philippines.html, pcso6-58/55/49/45/42, 6D/4D/3D/2D (thẻ); cờ/logo dùng chung; logo RG góc phải; 🏆/🔍 PCSO; `extraLinks`, `checkLink`; `?nums=` có dấu gạch | chat "001" |
| 07/12/2026 | Logo Chơi có trách nhiệm cho Russia (`rg-badge`) | commit 551f25f |
| ~19/12/2026 | Nigeria: nigeria.html, nln6-49, nln6-naijajackpot, nln-pick3, babaijebu5-90; bóng gradient theo vị trí; dán số + `?nums=` mọi dấu ngăn cách; README viết lại, cờ emoji → logo, `images/flag-eu.png` | chat "Nige" |
| 23/12/2026 | SEO: title, description, canonical, OG, Twitter, JSON-LD, sitemap.xml | commit 1783b5b |
| 26/12/2026 | Bàn giao: thêm tài liệu (phiên này) | — |

## 3. Việc đang chờ bạn chốt (AI KHÔNG được tự quyết)

| # | Mục | Hiện trạng trong code | Cần bạn |
|---|---|---|---|
| 3.1 | **Giá vé Russia (8 trang Gosloto)** | Chép từ Vietnam: `TICKET_PRICE_VND = 10000`, hiển thị $0.40/vé; README ghi $0.40 | Giá thật (₽) và cách hiển thị (₽ hay quy ra USD) |
| 3.2 | **Cơ cấu giải Nigeria** | Lotto 6/49 dùng nhãn PCSO (Third/Second/First/Jackpot ứng 3/4/5/6 số); Naija Mega Jackpot, Baba Ijebu: mức giải tạm; Pick 3: 4 mức tự đặt (1 vị trí, 2 vị trí, Box, Straight) | Bảng giải chính thức (trang chính thức chặn truy cập tự động) |
| 3.3 | **Logo Chơi có trách nhiệm cho Nigeria** | Đã bỏ khỏi các trang Nigeria (có CSS `.rg-logo` nhưng không có ảnh) | Ảnh + link nếu muốn gắn |
| 3.4 | **4D Lotto: 4 hay 6 chữ số** | Làm 4 chữ số (bạn ghi "6 columns", AI cho là chép nhầm từ 6D) | Xác nhận |
| 3.5 | **2D Lotto: được trùng, giữ thứ tự** | Hai số rút độc lập, có thể trùng (12-12), không sắp xếp | Xác nhận, hoặc đổi sang không trùng + tăng dần |
| 3.6 | **Hiện giá vé trên thẻ** | Giá giải chữ số (₱10) chỉ nằm trong comment lotto.js | Có muốn thêm dòng giá trên thẻ không |
| 3.7 | **Thẻ cũ "Lucky Dip" (`ng_lotto`)** | Vẫn còn trên world.html (vùng Châu Phi), không có trên nigeria.html | Giữ hay xóa |
| 3.8 | **Biểu tượng 🌍 trong README** | Giữ emoji (không phải cờ) | Có đổi sang ảnh không |
| 3.9 | **Logo RG không thống nhất** | Russia dùng `.rg-badge`, PH/VN dùng `.rg-logo`; Nigeria, Europe, World không có | Có cần thống nhất không (chỉ ghi nhận) |
| 3.10 | **europe.html** tiêu đề viết cứng tiếng Anh, không đổi theo ngôn ngữ | — | Có cần i18n không (chỉ ghi nhận) |
| 3.11 | **Không có `index.html`** trong repo, sitemap có `https://cva4.com/lotto/` | Chưa xác minh hosting trả về trang nào | Kiểm tra / quyết định |
| 3.12 | **Cấu hình quy trình**: giai đoạn dự án (đang phát triển / maintain), nhạy cảm hiệu năng, dùng `docs/TODO.md` | CLAUDE.md ghi "CHƯA CHỐT" | Trả lời 1 lần ở phiên đầu (prompt P0) |
| 3.13 | **Bingo 18 / Max 3D / Keno VN** chưa có trang mô phỏng; Bingo 18 đang sinh 3 số 0–9 không lặp | — | Có làm tiếp không, luật thật |
| 3.14 | **Chat "Goslo" (07/12/2026)** bật chế độ không lưu bộ nhớ, công cụ không đọc được nội dung | Có thể còn quyết định về Russia chưa ghi lại | Tự mở xem trước khi xóa Project: https://claude.ai/chat/a1f942d0-d51a-8abb-ba2d-8f07fa32f379 |

Khi chốt mục nào: dùng prompt P6 trong `docs/PROMPTS.md`, rồi đánh dấu "Đã chốt <ngày>" ở bảng này.

## 4. Lưu ý khi tiếp tục trên tài khoản khác / Agent khác

1. **Chat của Project có thể mất cùng Project.** 3 chat cũ: "001" (Philippines) https://claude.ai/chat/883e5bf9-c332-48b7-a2a2-eecf7fbe1df0 · "Nige" (Nigeria) https://claude.ai/chat/f1b09936-7259-4f41-97fe-fc6820c74996 · "Goslo" (Russia) ở mục 3.14. Nội dung quan trọng đã chép vào docs; nếu muốn giữ nguyên văn, mở và lưu lại trước khi xóa.
2. **Bộ nhớ không đi theo tài khoản.** Tài khoản mới không có bộ nhớ, lịch sử chat, Project. Mọi bối cảnh phải đến từ `CLAUDE.md` + `docs/`. Phiên đầu tiên luôn dùng prompt **P0**.
3. **Cài lại skill** theo thứ tự ở mục 5. Thiếu skill thì Agent làm theo `docs/RULES.md` mục 7.
4. **Skill `todo` gắn với tài liệu Claude Docs "TODO" của tài khoản cũ** (id viết cứng trong skill). Ở tài khoản mới: chia sẻ tài liệu đó cho tài khoản mới, hoặc tạo TODO mới và sửa id trong skill. Hiện TODO chung không có việc nào của lotto.
5. **Kết nối thư mục:** trong Claude desktop app chọn "Add folder" → `C:\Github\lotto` (đường dẫn đã đổi từ `G:\GitHub\lotto`). Claude Code: mở terminal tại thư mục repo, `CLAUDE.md` được nạp tự động.
6. **Quyền GitHub:** repo `cva4com/lotto`. Bạn tự push; Agent không cần quyền push.
7. **Google Analytics** `G-0SM6SYKD3T` gắn trong mọi trang: tài khoản GA không phụ thuộc Claude, giữ nguyên.
8. **Môi trường của Claude chặn nhiều trang web** (trang xổ số chính thức, flagcdn.com). npm và GitHub thì vào được. Dữ liệu giải thật bạn nên tự dán vào prompt.
9. **Đóng file trong editor** trước khi để AI ghi (đã từng mất thay đổi do editor ghi đè).
10. **Agent khác (không phải Claude):** đọc `AGENTS.md`. Giữ CRLF (`git config core.autocrlf` trên máy đang không đặt; file trong repo là CRLF).
11. Archify (skill `archify-vi`) chỉ chạy trong Claude Code, cần cài plugin Archify riêng.

## 5. Skill: danh sách và thứ tự cài

Cài theo thứ tự (skill sau dùng/viện dẫn skill trước):

| # | Skill | Vai trò trong repo |
|---|---|---|
| 1 | `clarify-before-acting` | Kiểm tra mọi yêu cầu, hỏi từng câu bằng popup, xác nhận trước khi làm |
| 2 | `model-routing-plan` | Định dạng Plan, `docs/specs/NNN-ten/` (spec/plan/test/changelog), nhãn [SONNET]/[OPUS], mockup bắt buộc khi có FE/UI, chia đợt việc dài, `docs/TODO.md` |
| 3 | `code-change-plan` | Plan khi thêm/sửa code: giai đoạn dự án, FE/BE, nguyên tắc sửa code an toàn, checklist theo phần, 2 bản commit message |
| 4 | `test-checklist` | Chạy Checklist test thủ công, ghi Pass/Fail vào Plan |
| 5 | `issue-investigation` | Hồ sơ bug `docs/issues/NNN-ten/` trước khi sửa |
| 6 | `archify-vi` | Lệnh `/archify-*` vẽ sơ đồ (cần Archify trong Claude Code) |
| 7 | `plan-explain-doc` | Tài liệu minh họa `*-explain.md` cho Plan dài (dùng Archify nếu có) |
| 8 | `todo` | `/todo`, `/hi`: TODO chung trên Claude Docs (xem lưu ý 4.4) |

Không cần cài thêm skill nào khác cho repo này (các skill docx/xlsx/pptx/pdf là skill có sẵn của Claude).

## 6. Bắt đầu lại như thế nào

1. Commit và push các file tài liệu mới (gợi ý commit message ở cuối file).
2. Tài khoản / Agent mới: cài skill (mục 5), kết nối thư mục, gửi prompt **P0**.
3. Chốt dần các mục ở mục 3 bằng prompt **P6**. Thêm giải mới bằng **P1–P3**.

## 7. Ghi chú kỹ thuật cho AI (cách đã làm ở các phiên trước)

- Claude trên claude.ai/desktop đọc/ghi file máy người dùng qua `device_bash` (thư mục gắn ở `$HOME/mnt/lotto`) hoặc `device_stage_files` → sửa → `device_commit_files` (kèm `expectedMtimeMs` để không ghi đè bản người dùng vừa sửa). Sau khi ghi, chờ 1–3 giây rồi đọc lại và so `cmp`.
- Kiểm thử: Playwright headless Chromium trên bản copy trong `/tmp/site` (kèm `script/`, `style/`, `images/`); giả lập dán bằng `ClipboardEvent`.
- Lấy danh sách giải, thể thức, giá trực tiếp từ `lotto.js` và các hằng `TICKET_PRICE_*` khi cập nhật README, để README luôn khớp code.

## 8. Đã có thể xóa Project chưa?

Có thể xóa, sau khi bạn làm xong 3 việc:

1. **Commit + push** 7 file tài liệu mới (CLAUDE.md, AGENTS.md, docs/*.md). Chưa push thì thông tin chỉ nằm trên máy bạn.
2. **Mở chat "Goslo"** (mục 3.14) xem có quyết định nào về Russia chưa có trong mục 3 không — công cụ của Claude không đọc được chat đó.
3. (Tùy chọn) Lưu lại nguyên văn 2 chat "001" và "Nige" nếu muốn giữ lịch sử đầy đủ.

Gợi ý commit message:

- `Add handover docs for continuing development`
- `docs: add CLAUDE.md, AGENTS.md and project handover documentation`
