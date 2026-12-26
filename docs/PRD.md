# PRD — Lotto Lucky Number

Cập nhật: 2026-12-26 · Nguồn: code hiện tại (`script/lotto.js`, các trang HTML) và các chat cũ của Project OOLT.

## 1. Mục tiêu sản phẩm

- **Máy tạo số:** bấm một nút là có các bộ số ngẫu nhiên cho tất cả giải của một quốc gia / khu vực / toàn thế giới.
- **Mô phỏng trúng thưởng:** nhập số trúng thật (gõ, dán, hoặc `?nums=` trên URL), máy rút vé liên tục cho đến khi trúng mức giải đã chọn; hiển thị số vé đã mua, chi phí ước tính, thời gian, thống kê từng mức giải.
- **Thông điệp:** chỉ để giải trí, cho thấy xác suất trúng rất thấp. Không liên kết với đơn vị xổ số nào. Có logo "Chơi có trách nhiệm" khi có ảnh chính thức.
- **9 ngôn ngữ** cho mọi nội dung hiển thị: EN, FR, ES, DE, RU, JA, KO, ZH, VI.
- **Theme sáng/tối**, responsive (mobile có sidebar dạng ngăn kéo).
- **SEO + chia sẻ mạng xã hội** cho từng trang (xem ARCHITECTURE mục 5).

## 2. Danh mục trang

| Trang | Phạm vi | Số giải | Trang mô phỏng |
|---|---|---|---|
| world.html | Tất cả vùng | 67 | qua trang quốc gia |
| europe.html | 12 giải châu Âu | 12 | — |
| russia.html | Stoloto | 9 | 8 |
| nigeria.html | National Lottery of Nigeria, Baba Ijebu | 4 | 4 |
| philippines.html | PCSO | 9 | 5 |
| vietnam.html | Vietlott | 6 | 3 |

## 3. Thông số từng giải đã hỗ trợ

Cột "Bộ/lần" = `drawCount` trên thẻ. "Giá" = giá dùng để tính chi phí trong trang mô phỏng.

### Russia — Stoloto (home: russia.html, logo `stoloto.svg`)

| id | Giải | Thể thức | Bộ/lần | Trang mô phỏng | Logo | Giá |
|---|---|---|---|---|---|---|
| ru_5_36 | Gosloto 5/36 | 5/36 + Bonus 1/4 | 7 | gosloto5-36.html | sportloto5of36.svg | 10,000 VND → $0.40 ⚠ |
| ru_6_45 | Gosloto 6/45 | 6/45 | 7 | gosloto6-45.html | sportloto6of45.svg | ⚠ như trên |
| ru_7_49 | Gosloto 7/49 | 7/49 | 7 | gosloto7-49.html | sportloto7of49.svg | ⚠ |
| ru_5_50 | Gosloto 5/50 | 5/50 + 2 Bonus /10 | 10 | gosloto5-50.html | sportlotoBig.svg | ⚠ |
| ru_8_20 | Rapido 2.0 | 8/20 + Bonus 1/4 | 4 | gosloto8-20.html | rapido2.svg | ⚠ |
| ru_12_24 | All or Nothing | 12/24 | 4 | gosloto12-24.html | allin.svg | ⚠ |
| ru_top3 | Top 3 | 3 chữ số 0–9 (lặp) | 5 | — | top3.svg | — |
| ru_keno | KENO | 20/80 + Superprize 9 chữ số | 4 | gosloto20-80.html | keno2.png | ⚠ |
| ru_6_45_plus | Gosloto 6/45 Plus | 6/45 + Bonus 1/4 | 7 | gosloto6-45-plus.html | sportloto6of45plus.svg | ⚠ |

⚠ Giá vé Russia đang chép từ Vietnam — xem HANDOVER mục 3. Logo Chơi có trách nhiệm: `images/Ответственная игра.png` → https://www.stoloto.ru/beresponsible

### Nigeria (home: nigeria.html)

| id | Giải | Đơn vị | Thể thức | Bộ/lần | Trang | Màu bóng | Giá |
|---|---|---|---|---|---|---|---|
| ng_6_49 | Lotto 6/49 | National Lottery of Nigeria | 6/49 | 8 | nln6-49.html | `#186835`, chữ trắng | ₦100 |
| ng_naija | Naija Mega Jackpot | National Lottery of Nigeria | 5/50 + 2 Bonus /7 | 8 | nln6-naijajackpot.html | chính: nền `#fff` chữ `#003a90`; bonus: nền `#003a90` chữ trắng | ₦100 |
| ng_pick3 | Pick 3 | National Lottery of Nigeria | 3 chữ số 0–9 (lặp, có thứ tự) | 5 | nln-pick3.html | `#186835`, chữ trắng | ₦100 |
| ng_baba | Baba Ijebu Lotto | Baba Ijebu | 5/90 | 8 | babaijebu5-90.html | 5 màu gradient theo vị trí (đỏ, xanh dương, xanh lá, cam, tím), chữ trắng | ₦50 |
| ng_lotto | Lucky Dip (cũ) | — | 5/90 + 1/90 | 5 | — | — | — |

- Logo: 6/49 `lotto-649.1d5ab13b22e41e4b16c9.png`, Naija `niajalogo.4aee71c68bd8652138df.png`, Pick 3 `pick3logo.c57d9882e6c29a729a98.png`, Baba `baba-Ijebu.png`. Ảnh về trang chủ + favicon: `national-logo.bf542d39ac7a973809c6.png` (Baba: `babaijebu.png`).
- Nút ngoài: 🏠 trang giải, 🔍 kết quả.
  - 6/49: https://nationallotterynigeria.com/lotto649 · `?page=drawresults`
  - Naija: https://nationallotterynigeria.com/naijajackpot · `?page=drawresults`
  - Pick 3: https://nationallotterynigeria.com/pick3 · `?page=drawresults`
  - Baba: https://babaijebu.ng/en/lottery-results · https://babaijebu.app/archive
- Pick 3 mô phỏng 4 mức (tạm, tự đặt): trùng 1 vị trí · trùng 2 vị trí · Box (đủ 3 chữ số khác thứ tự) · Straight (đúng thứ tự, Jackpot). Mỗi vé chỉ tính mức cao nhất.
- `ng_lotto` "Lucky Dip" là thẻ cũ, chỉ có trên world.html (vùng Châu Phi), không có trên nigeria.html.

### Philippines — PCSO (home: philippines.html, logo + favicon `pcsoicon128x128.png`)

Màu bóng chung `#F0B905` (`PAL.pcso658`, chữ tối; số trúng tô đỏ vì chữ vàng không đọc được trên bóng vàng).

| id | Giải | Thể thức | Bộ/lần | Trang | Logo | Giá |
|---|---|---|---|---|---|---|
| ph_6_58 | Ultra Lotto 6/58 | 6/58 | 9 | pcso6-58.html | pcso658.png | ₱25 |
| ph_6_55 | Grand Lotto 6/55 | 6/55 | 9 | pcso6-55.html | pcso655.png | ₱25 |
| ph_6_49 | Super Lotto 6/49 | 6/49 | 8 | pcso6-49.html | pcso649.png | ₱25 |
| ph_6_45 | Mega Lotto 6/45 | 6/45 | 7 | pcso6-45.html | pcso645.png | ₱25 |
| ph_6_42 | Lotto 6/42 | 6/42 | 7 | pcso6-42.html | pcso642.png | ₱25 |
| ph_6d | 6D Lotto | 6 chữ số 0–9 (lặp) | 5 | — | Lotto-6D_128x128.png | ₱10 (comment) |
| ph_4d | 4D Lotto | 4 chữ số 0–9 (lặp) | 5 | — | Lotto-4D_128x128.png | ₱10 (comment) |
| ph_3d | 3D Lotto | 3 chữ số 0–9 (lặp) | 5 | — | Lotto-3D_128x128.png | ₱10 (comment) |
| ph_2d | 2D Lotto | 2 số 1–31 (lặp, giữ thứ tự) | 5 | — | Lotto-2D_128x128.png | ₱10 (comment) |

- Mọi thẻ PH có 🏆 https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx và 🔍 https://www.pcso.gov.ph/SearchLottoResult.aspx
- Logo Chơi có trách nhiệm `RG-logo.png` → https://www.pcso.gov.ph/Games/ResponsibleGaming.aspx (philippines.html + 5 trang pcso)
- Thẻ cũ `ph_lotto` (Lotto 6/49) đã xóa theo yêu cầu (thay bằng Super Lotto 6/49).

### Vietnam — Vietlott (home: vietnam.html, logo `vietlott.png`)

| id | Giải | Thể thức | Bộ/lần | Trang | Giá |
|---|---|---|---|---|---|
| vn_5_35 | Lotto 5/35 | 5/35 + Powerball 1/12 | 7 | lotto5-35.html | 10,000 VND (≈ $0.40) |
| vn_6_45 | Mega 6/45 | 6/45 | 7 | lotto6-45.html | 10,000 VND |
| vn_6_55 | Power 6/55 | 6/55 (+ số Bonus cho Jackpot 2) | 9 | lotto6-55.html | 10,000 VND |
| vn_max3d | Max 3D | 3 chữ số | 5 | — | — |
| vn_bingo18 | Bingo 18 | 3 số 0–9 | 5 | — | — |
| vn_keno | Keno | 10/80 | 5 | — | — |

- Nút 🔍 "Dò số" (checkLink) → `https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-<535|645|655|max-3D|bingo18|keno>`
- Logo Chơi có trách nhiệm `choi-co-trach-nhiem.jpg`, link đổi theo ngôn ngữ (`updateRgLink()`).

### Các vùng còn lại (chỉ có thẻ tạo số trên world.html / europe.html)

USA (Powerball, Mega Millions, Lucky for Life), Europe (12 giải), Asia (JP Lotto 6/7, KR, IN, CN, TW, TH, SG, MY), Oceania (AU Powerball, Oz Lotto, NZ), Americas (CA 6/49, H2H, BR Mega/Quina, MX, AR), Africa (ZA Lotto/Powerball, KE), Middle East (IL, PK). Thông số: xem `LOTTERIES` trong `script/lotto.js`.

## 4. Quy ước hiển thị đã chốt

- Tất cả thẻ trên một trang cùng hiện cờ hoặc cùng hiện logo (một biến ngẫu nhiên chung, không ngẫu nhiên từng thẻ). Ngoài Firefox luôn hiện logo.
- Logo Chơi có trách nhiệm đặt góc phải, cùng hàng với tiêu đề `<h1>` (không đặt góc trái).
- Giải chữ số: chữ số có thể lặp, giữ thứ tự, không sắp xếp. Giải số thường: không trùng, sắp tăng dần.
- Mỗi trang quốc gia có logo đơn vị ở top bar, bấm về chính trang quốc gia đó; trang mô phỏng có logo bấm về trang quốc gia.
