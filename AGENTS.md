# AGENTS.md

Hướng dẫn cho mọi AI Agent (Claude Code, Codex, Cursor, Copilot...) làm việc trên repo này.

Nội dung chính nằm ở `CLAUDE.md` — đọc file đó trước, rồi đến:

1. `docs/HANDOVER.md` — bối cảnh, lịch sử, việc đang chờ chốt
2. `docs/RULES.md` — quy tắc bắt buộc khi sửa code
3. `docs/ARCHITECTURE.md` — cấu trúc code, cách các file liên kết
4. `docs/PRD.md` — danh mục trang, giải, thông số từng giải
5. `docs/PROMPTS.md` — mẫu câu lệnh để thêm tính năng

Tóm tắt: website tĩnh HTML/CSS/JS, 9 ngôn ngữ, không build, không test tự động. Trả lời bằng tiếng Việt. Không commit/push. Giữ CRLF. Không tự quyết các mục đang chờ chốt.

Agent không có hệ thống skill của Claude: làm theo các bước được mô tả trong `docs/RULES.md` mục "Quy trình" (hỏi làm rõ → Plan → mockup nếu đổi giao diện → triển khai → checklist test thủ công).
