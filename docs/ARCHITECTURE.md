# Architecture — Lotto Lucky Number

Cập nhật: 2026-12-26 · Commit gần nhất khi viết: `1783b5b Improve SEO metadata across lottery pages`

## 1. Tổng quan

Website tĩnh, không build, không framework. Mở trực tiếp file HTML hoặc qua bất kỳ static server nào. Hosting thật: `https://cva4.com/lotto/`.

```
lotto/
├── world.html              ← trang tổng: tất cả giải (67) chia theo vùng
├── europe.html             ← trang quốc gia/khu vực: lọc theo *_IDS
├── russia.html  nigeria.html  philippines.html  vietnam.html
├── <game>.html             ← trang mô phỏng trúng thưởng (21 trang)
├── script/lotto.js         ← DÙNG CHUNG: i18n, danh sách giải, vẽ bóng, sidebar, theme
├── style/lotto.css         ← DÙNG CHUNG: theme sáng/tối, top bar, sidebar, card, responsive
├── images/                 ← logo giải, logo đơn vị, banner OG, logo Chơi có trách nhiệm
├── audio/                  ← hiệu ứng âm thanh cho trang mô phỏng
├── sitemap.xml             ← liệt kê thủ công mọi trang (lastmod sửa tay)
└── README.md               ← bảng giải + link (hiển thị trên GitHub)
```

Không có `index.html` trong repo (sitemap có URL gốc `https://cva4.com/lotto/` — cách hosting xử lý URL này chưa được xác minh).

## 2. script/lotto.js (≈990 dòng)

Thứ tự các khối:

| Khối | Nội dung |
|---|---|
| `LANGS` | 9 ngôn ngữ: en, fr, es, de, ru, ja, ko, zh, vi (cờ + nhãn) |
| `I18N` | Từ điển. Tiền tố khóa: `ui_*` giao diện, `ui_title_xx`/`ui_sub_xx` tiêu đề trang quốc gia (`ru`, `ph`, `ng`), `r_*` vùng, `g_*` nhãn nhóm bóng, `l_*` tên giải và `l_*_sub` dòng phụ (quốc gia – đơn vị) |
| `REGIONS` | Nhóm sidebar: `{ key: 'r_xxx', ids: [...] }`. Giải mới phải thêm id vào đúng vùng |
| `IS_FIREFOX`, `CARD_ICON_USE_LOGO`, `rollCardIcon()` | Một biến chung cho TẤT CẢ thẻ: hiện cờ hay logo. Firefox: ngẫu nhiên 1 lần mỗi lần render; trình duyệt khác: luôn logo (Chrome/Edge trên Windows không hiện được cờ emoji) |
| `class BaseLottery` | Cấu hình 1 giải + `draw()` + `renderBall()` (SVG) + `renderCard()` |
| `PAL` | Bảng màu bóng `{ bg, text, shine, grad? }`. Có thể là mảng = 1 màu cho mỗi vị trí bóng (ví dụ `PAL.baba`) |
| `LOTTERIES` | Mảng `new BaseLottery({...})` theo vùng: USA, Europe, Asia, Vietnam, Russia, Oceania, Americas, Africa, Middle East |
| Sidebar, draw, toast, render, lang, theme, phím tắt | `buildSidebar`, `drawRegion`, `drawOne`, `drawAll`, `showToast`, `renderGrid`, `applyLang`, `switchLang`, `toggleTheme`; Space/Enter = quay tất cả |

### Cấu hình một giải (`BaseLottery`)

```js
new BaseLottery({
  id: 'ng_6_49',                 // duy nhất; tiền tố theo nước: vn_, ru_, ph_, ng_ ...
  nameKey: 'l_ng_6_49',          // khóa I18N tên giải (đủ 9 ngôn ngữ)
  subKey: 'l_nln_sub',           // khóa I18N dòng phụ
  country: '🇳🇬',                // cờ emoji (hiện ở sidebar và khi không dùng logo)
  drawCount: 8,                  // số bộ số mỗi lần quay (mặc định 5)
  link: 'nln6-49.html',          // nút ➕ mở trang mô phỏng (bỏ nếu chưa có trang)
  logo: 'images/....png',        // logo trên thẻ
  checkLink: 'https://...', checkTitle: 'Dò số',            // nút 🔍 (kiểu Vietnam)
  extraLinks: [{ icon: '🏠', href: '...', title: '...' }],  // các nút ngoài, sau ➕ (kiểu PH/NG)
  groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 6, palette: PAL.nln649, repeat?: true }]
})
```

- `repeat: true` = giải chữ số: mỗi số rút độc lập, có thể trùng, giữ thứ tự, không sắp xếp (Top 3, 6D/4D/3D/2D, Pick 3, Superprize Keno).
- Không `repeat`: xáo trộn pool một lần, chia lần lượt cho các bộ → số không lặp giữa các bộ cho đến khi hết pool; trong mỗi bộ số được sắp tăng dần.
- Giá vé của giải không có trang mô phỏng chỉ ghi trong comment ngay trên định nghĩa (ví dụ `// 6D Lotto — ticket price: ₱10`), chưa hiển thị trên thẻ.

## 3. Trang quốc gia (russia / philippines / nigeria / vietnam / europe)

Mẫu chung (xem `nigeria.html`):

```html
<script>
const NIGERIA_MODE = true;
const NG_IDS = ['ng_6_49', 'ng_naija', 'ng_pick3', 'ng_baba'];   // thứ tự = thứ tự thẻ
</script>
<script src="script/lotto.js"></script>
<script>
function renderNigeriaView() { rollCardIcon(); /* đặt tiêu đề t('ui_title_ng') ... render các thẻ lọc theo NG_IDS */ }
// bọc window.applyLang để đổi ngôn ngữ thì render lại
</script>
```

| Trang | Biến | Ghi chú |
|---|---|---|
| russia.html | `RUSSIA_MODE`, `RU_IDS` | logo Chơi có trách nhiệm dạng `.rg-badge` (stoloto.ru/beresponsible) |
| philippines.html | `PHILIPPINES_MODE`, `PH_IDS` | `.rg-logo` RG-logo.png → pcso.gov.ph ResponsibleGaming |
| nigeria.html | `NIGERIA_MODE`, `NG_IDS` | có CSS `.rg-logo` nhưng KHÔNG có logo (chưa có ảnh của Nigeria) |
| vietnam.html | `VIETNAM_MODE`, `VN_IDS` | `.rg-logo` choi-co-trach-nhiem.jpg, `updateRgLink()` đổi link theo ngôn ngữ (VI → trang tiếng Việt, còn lại → tiếng Anh) |
| europe.html | `EUROPE_MODE`, `EUROPE_IDS` | tiêu đề viết cứng tiếng Anh, không qua I18N |

## 4. Trang mô phỏng (`<game>.html`, ~1.600–2.400 dòng mỗi trang)

Mỗi trang **tự chứa** CSS + JS riêng (inline), nhưng vẫn nạp `style/lotto.css` và `script/lotto.js` (đặt `const VIETNAM_MODE = false;` trước khi nạp) để dùng top bar, theme, ngôn ngữ, `renderBall`.

Khối JS chính (tên hàm giống nhau giữa các trang 6/xx):

| Khối | Nội dung |
|---|---|
| Cấu hình đầu script | `MAX_MAIN`, `MAIN_COUNT`, `MAX_EXTRA`/`EXTRA_COUNT`/`MAX_BONUS`, `BALL_COLOR`, `BALL_PALETTE` ("Game configuration: edit here") |
| `SIM_I18N` + `simT()` | Từ điển riêng trang, 9 ngôn ngữ; `{max_main}`, `{extra_count}`... được thay khi hiển thị |
| `SFX` | Âm thanh: `rand`, `rand7`, `reset`, `spin[]`, `winHighest`, `winSecond`, `winOther` (file trong `audio/`) |
| Giá vé | `TICKET_PRICE_VND = 10000` + `VND_PER_USD = 25000` → hiển thị USD (Vietnam, **Russia**); `TICKET_PRICE_PHP = 25` (₱); `TICKET_PRICE_NGN = 100 / 50` (₦) |
| Nhập số | ô nhập từng số; dán chuỗi `17,28,29,38,41,42` (mọi ký tự ngăn cách) vào ô nào cũng được |
| URL | `?nums=` đọc khi mở trang: dạng nối 2 chữ số `264017...`, hoặc có ngăn cách `26-17-07-40-32-41`, `3,0,7`; khi bấm ngẫu nhiên thì URL được cập nhật |
| Mô phỏng | Điều kiện dừng (select), vòng lặp `simulationLoop()`, thống kê: số vé, chi phí, thời gian, bảng giải trúng + %, lịch sử |
| Nút Draw N Tickets | `drawSeven()` — số vé theo trang (7, 8, 9, 10, 4, 2/3/4, 5...) |
| Logo Chơi có trách nhiệm | `.rg-logo` / `.rg-badge`, góc phải cùng hàng `<h1>` |
| Top bar | `.site-logo` = logo đơn vị, bấm về trang quốc gia; favicon = logo đơn vị |

Trang mẫu nên nhân bản:

| Loại giải mới | Trang mẫu |
|---|---|
| 6 số / N, không bonus | `pcso6-49.html` hoặc `nln6-49.html` |
| 5 số + 1 số phụ | `lotto5-35.html`, `gosloto5-36.html` |
| 5 số + 2 bonus | `nln6-naijajackpot.html`, `gosloto5-50.html` |
| N số, màu theo vị trí bóng | `babaijebu5-90.html` |
| Chữ số 0–9, có lặp, có thứ tự | `nln-pick3.html` |
| 7/49, 8/20, 12/24, Keno 20/80 | `gosloto7-49.html`, `gosloto8-20.html`, `gosloto12-24.html`, `gosloto20-80.html` |

## 5. SEO (commit 1783b5b) — khối `<head>` bắt buộc cho mỗi trang

`<title>`, `meta description`, `link canonical` (https://cva4.com/lotto/<file>), `og:title/description/image/url/type/site_name/image:width/image:height` (ảnh `images/banner.jpg` 1200×630), `twitter:card=summary_large_image`, JSON-LD `WebApplication` + `BreadcrumbList` (World → quốc gia → trang), favicon, Google Analytics `G-0SM6SYKD3T`.

Mẫu tiêu đề: trang mô phỏng `"<Tên giải> Simulator – <Country> Lottery Odds"`; trang quốc gia `"<Country> Lottery Number Generator – <giải nổi bật>"`.

## 6. Liên kết ngoài

- Facebook: https://www.facebook.com/LottoLuckyNumber/ · YouTube: https://www.youtube.com/@CV_A4
- Google Analytics: `G-0SM6SYKD3T`
- Link kết quả chính thức của từng giải: xem `docs/PRD.md`.
