/* ════ i18n ════ */
const LANGS = {
  en: { flag: '🇬🇧', label: 'EN' },
  fr: { flag: '🇫🇷', label: 'FR' },
  es: { flag: '🇪🇸', label: 'ES' },
  de: { flag: '🇩🇪', label: 'DE' },
  ru: { flag: '🇷🇺', label: 'RU' },
  ja: { flag: '🇯🇵', label: 'JA' },
  ko: { flag: '🇰🇷', label: 'KO' },
  zh: { flag: '🇨🇳', label: 'ZH' },
  vi: { flag: '🇻🇳', label: 'VI' },
};
const I18N = {
  // ── UI ──
  ui_title: {
    en: 'World Lottery Generator',
    vi: 'Máy Quay Xổ Số Thế Giới',
    fr: 'Générateur de Loterie Mondiale',
    es: 'Generador de Lotería Mundial',
    de: 'Weltweiter Lotteriegenerator',
    ru: 'Генератор мировых лотерей',
    ja: '世界くじ引きジェネレータ',
    ko: '세계 복권 생성기',
    zh: '世界彩票生成器'
  },
  ui_sub: {
    en: 'Generate winning numbers for lotteries across the globe',
    vi: 'Tạo số trúng thưởng cho các giải xổ số trên toàn thế giới',
    fr: 'Générez les numéros gagnants pour les loteries à travers le monde',
    es: 'Genera los números ganadores para loterias de todo el mundo',
    de: 'Erzeugen Sie Gewinnzahlen für Loterien auf der ganzen Welt',
    ru: 'Генерация выигрышных номеров для лотерей по всему миру',
    ja: '世界中のくじ引きで当たり番号を生成する',
    ko: '세계 각국의 복권 당첨 번호를 생성하세요',
    zh: '生成全世界彩票的中奖号码'
  },
  ui_draw: {
    en: 'Draw Selected',
    vi: 'Quay Chọn',
    fr: 'Tirer Sélectionné',
    es: 'Sortear Seleccionado',
    de: 'Ausgewählt Ziehen',
    ru: 'Разыграть выбранное',
    ja: '選択したくじを引く',
    ko: '선택한 복권 추첨',
    zh: '抽取已选'
  },
  ui_draw_region: {
    en: 'Draw Region',
    vi: 'Quay Vùng',
    fr: 'Tirer Région',
    es: 'Sortear Región',
    de: 'Region Ziehen',
    ru: 'Разыграть регион',
    ja: '地域を引く',
    ko: '지역 추첨',
    zh: '抽取地区'
  },
  ui_draw_all: {
    en: 'Draw All Lotteries', vi: 'Quay Tất Cả',
    fr: 'Tirer Toutes les Loteries', es: 'Sortear Todas las Loterias',
    de: 'Alle Loterien Ziehen', ru: 'Разыграть все лотереи', ja: '全くじを引く',
    ko: '모든 복권 추첨', zh: '抽取全部彩票'
  },
  ui_footer: {
    en: 'Numbers are randomly generated for entertainment only. Not affiliated with any official lottery.',
    vi: 'Các số được tạo ngẫu nhiên chỉ cho giải trí. Không liên quan đến bất kỳ xổ số nào chính thức.',
    fr: 'Les numéros sont générés aléatoirement à des fins de divertissement uniquement. Non affilié à une lotterie officielle.',
    es: 'Los números se generan aleatoriamente solo para entretenimiento. No afiliado a ninguna lotería oficial.',
    de: 'Die Zahlen werden zufällig nur zur Unterhaltung generiert. Nicht mit einer offiziellen Lotterie verbunden.',
    ru: 'Номера генерируются случайным образом исключительно в развлекательных целях. Не связано с официальными лотереями.',
    ja: '番号は娯楽のためのみランダムに生成されます。いかなる公式くじ引きにも関連しません。',
    ko: '숫자는 오락 목적으로만 무작위 생성됩니다. 공식 복권과 관련 없습니.다',
    zh: '号码仅供娱乐目的随机生成。与任何官方彩票无关。'
  },
  ui_sidebar: {
    en: 'Lotteries',
    vi: 'Các Giải Xổ Số',
    fr: 'Loteries',
    es: 'Loterias',
    de: 'Loterien',
    ru: 'Лотереи',
    ja: 'くじ引き',
    ko: '복권',
    zh: '彩票'
  },
  ui_toast: {
    en: 'Random numbers generated at {time}<br>Good luck!',
    vi: 'Bộ số ngẫu nhiên đã được tạo lúc {time}<br>Chúc bạn may mắn!',
    fr: 'Numéros aléatoires générés à {time}<br>Bonne chance!',
    es: 'Números aleatorios generados a las {time}<br>¡Buena suerte!',
    de: 'Zufallszahlen generiert um {time}<br>Viel Glück!',
    ru: 'Случайные номера сгенерированы в {time}<br>Удачи!',
    ja: '{time} にランダムな数字が生成されました。<br>幸運を！',
    ko: '무작위 숫자가 {time} 에 생성되었습니다.<br>행운을 빕니다!',
    zh: '随机数字已在 {time} 生成。<br>祝你好运！'
  },

  // ── REGIONS ──
  r_usa: { en: 'USA', vi: 'Mỹ', fr: 'USA', es: 'USA', de: 'USA', ru: 'США', ja: 'アメリカ', ko: '미국', zh: '美国' },
  r_europe: { en: 'Europe', vi: 'Châu Âu', fr: 'Europe', es: 'Europa', de: 'Europa', ru: 'Европа', ja: 'ヨーロッパ', ko: '유럽', zh: '欧洲' },
  r_russia: { en: 'Russia', vi: 'Nga', fr: 'Russie', es: 'Rusia', de: 'Russland', ru: 'Россия', ja: 'ロシア', ko: '러시아', zh: '俄罗斯' },
  r_asia: { en: 'Asia', vi: 'Châu Á', fr: 'Asie', es: 'Asia', de: 'Asien', ru: 'Азия', ja: 'アジア', ko: '아시아', zh: '亚洲' },
  r_oceania: { en: 'Oceania', vi: 'Châu Úc', fr: 'Océanie', es: 'Oceanía', de: 'Ozeanien', ru: 'Океания', ja: 'オセアニア', ko: '오세아니아', zh: '大洋洲' },
  r_americas: { en: 'Americas', vi: 'Châu Mỹ', fr: 'Amériques', es: 'Américas', de: 'Amerika', ru: 'Америка', ja: 'アメリカ大陸', ko: '아메리카', zh: '美洲' },
  r_africa: { en: 'Africa', vi: 'Châu Phi', fr: 'Afrique', es: 'África', de: 'Afrika', ru: 'Африка', ja: 'アフリカ', ko: '아프리카', zh: '非洲' },
  r_mideast: { en: 'Middle East', vi: 'Trung Đông', fr: 'Moyen-Orient', es: 'Oriente Medio', de: 'Nahost', ru: 'Ближний Восток', ja: '中東', ko: '중동', zh: '中东' },

  // ── GROUP LABELS (shared keys) ──
  g_main: { en: 'Main Numbers', vi: 'Số chính', fr: 'Numéros principaux', es: 'Números principales', de: 'Hauptzahlen', ru: 'Основные номера', ja: 'メインナンバー', ko: '본번호', zh: '主号码' },
  g_bonus: { en: 'Bonus', vi: 'Thưởng', fr: 'Bonus', es: 'Bonus', de: 'Bonus', ru: 'Бонус', ja: 'ボーナス', ko: '보너스', zh: '奖励球' },
  g_powerball: { en: 'Powerball', vi: 'Powerball', fr: 'Powerball', es: 'Powerball', de: 'Powerball', ru: 'Powerball', ja: 'パワーボール', ko: '파워볼', zh: '强力球' },
  g_megaball: { en: 'Mega Ball', vi: 'Mega Ball', fr: 'Mega Ball', es: 'Mega Ball', de: 'Mega Ball', ru: 'Mega Ball', ja: 'メガボール', ko: '메가볼', zh: '美佳球' },
  g_lucky: { en: 'Lucky Ball', vi: 'Bóng May Mắn', fr: 'Boule Chance', es: 'Bola de Suerte', de: 'Glückskugel', ru: 'Счастливый шар', ja: 'ラッキーボール', ko: '행운의 볼', zh: '幸运球' },
  g_stars: { en: 'Lucky Stars', vi: 'Ngôi Sao May Mắn', fr: 'Étoiles Chanceuses', es: 'Estrellas de Suerte', de: 'Glückssterne', ru: 'Счастливые звезды', ja: 'ラッキースター', ko: '행운의 별', zh: '幸运星' },
  g_euro: { en: 'Euro Numbers', vi: 'Số Euro', fr: 'Numéros Euro', es: 'Números Euro', de: 'Euro-Zahlen', ru: 'Евро-номера', ja: 'ユーロナンバー', ko: '유로 번호', zh: '欧元号码' },
  g_chance: { en: 'Numéro Chance', vi: 'Số May Mắn', fr: 'Numéro Chance', es: 'Número de Suerte', de: 'Glückszahl', ru: 'Номер Chance', ja: 'チャンスナンバー', 'ko': '행운 번호', zh: '幸运号码' },
  g_superzahl: { en: 'Super Zahl', vi: 'Super Số', fr: 'Super Nombre', es: 'Número Super', de: 'Super Zahl', ru: 'Суперчисло', ja: 'スーパー数', ko: '슈퍼 숫자', zh: '超级号码' },
  g_key: { en: 'Key Number', vi: 'Số Chìa', fr: 'Numéro Clé', es: 'Número Clave', de: 'Schlüsselzahl', ru: 'Ключевой номер', ja: 'キーナンバー', ko: '키 번호', zh: '关键号码' },
  g_zusatz: { en: 'Zusatzzahl', vi: 'Số Thêm', fr: 'Numéro Supplémentaire', es: 'Número Adicional', de: 'Zusatzzahl', ru: 'Дополнительный номер', ja: '追加番号', ko: '추가 번호', zh: '附加号码' },
  g_lucky_num: { en: 'Lucky Number', vi: 'Số May Mắn', fr: 'Nombre Chanceux', es: 'Número de Suerte', de: 'Glückszahl', ru: 'Счастливый номер', ja: 'ラッキーナンバー', 'ko': '행운 번호', zh: '幸运号码' },
  g_plus: { en: 'Plus Number', vi: 'Số Plus', fr: 'Numéro Plus', es: 'Número Plus', de: 'Plus-Zahl', ru: 'Номер Plus', ja: 'プラス番号', ko: '플러스 번호', zh: '加号码' },
  g_special: { en: 'Special', vi: 'Đặc Biệt', fr: 'Spécial', es: 'Especial', de: 'Spezial', ru: 'Специальный', ja: 'スペシャル', ko: '특별', zh: '特殊球' },
  g_6digit: { en: '6-Digit Number', vi: 'Số 6 Chữ Số', fr: 'Numéro 6 Chiffres', es: 'Número de 6 Dígitos', de: '6-Stellige Zahl', ru: '6-значный номер', ja: '6桁の番号', ko: '6자리 숫자', zh: '6位号码' },
  g_6digits: { en: '6 Digits (0 - 9)', vi: 'Bộ 6 chữ số (0 - 9)', fr: '6 chiffres (0 - 9)', es: '6 dígitos (0 - 9)', de: '6 Ziffern (0 - 9)', ru: '6 цифр (0 - 9)', ja: '6桁の数字 (0 - 9)', ko: '6자리 숫자 (0 - 9)', zh: '6位数字 (0 - 9)' },
  g_4digits: { en: '4 Digits (0 - 9)', vi: 'Bộ 4 chữ số (0 - 9)', fr: '4 chiffres (0 - 9)', es: '4 dígitos (0 - 9)', de: '4 Ziffern (0 - 9)', ru: '4 цифры (0 - 9)', ja: '4桁の数字 (0 - 9)', ko: '4자리 숫자 (0 - 9)', zh: '4位数字 (0 - 9)' },
  g_2numbers: { en: '2 Numbers (1 - 31)', vi: 'Bộ 2 số (1 - 31)', fr: '2 numéros (1 - 31)', es: '2 números (1 - 31)', de: '2 Zahlen (1 - 31)', ru: '2 числа (1 - 31)', ja: '2個の数字 (1 - 31)', ko: '2개 번호 (1 - 31)', zh: '2个号码 (1 - 31)' },
  g_4digit: { en: '4-Digit Number', vi: 'Số 4 Chữ Số', fr: 'Numéro 4 Chiffres', es: 'Número de 4 Dígitos', de: '4-Stellige Zahl', ru: '4-значный номер', ja: '4桁の番号', ko: '4자리 숫자', zh: '4位号码' },
  g_3digit: { en: '3-Digit Number', vi: 'Số 3 Chữ Số', fr: 'Numéro 3 Chiffres', es: 'Número de 3 Dígitos', de: '3-stellige Zahl', ru: '3-значный номер', ja: '3桁の番号', ko: '3자리 숫자', zh: '3位号码' },
  g_additional: { en: 'Additional', vi: 'Thêm', fr: 'Supplémentaire', es: 'Adicional', de: 'Zusätzlich', ru: 'Дополнительный', ja: '追加', ko: '추가', zh: '附加' },
  g_supp: { en: 'Supplementary', vi: 'Hỗ Trợ', fr: 'Supplémentaire', es: 'Suplementario', de: 'Ergänzend', ru: 'Дополнительный', ja: '補充', ko: '보충', zh: '补充球' },
  g_bonus_ball: { en: 'Bonus Ball', vi: 'Bóng Thưởng', fr: 'Boule Bonus', es: 'Bola Bonus', de: 'Bonuskugel', ru: 'Бонусный шар', ja: 'ボーナスボール', ko: '보너스 볼', zh: '奖励球' },
  g_digits: { en: '3 Digits (0 - 9)', vi: 'Bộ 3 chữ số (0 - 9)', fr: '3 chiffres (0 - 9)', es: '3 dígitos (0 - 9)', de: '3 Ziffern (0 - 9)', ru: '3 цифры (0 - 9)', ja: '3桁の数字 (0 - 9)', ko: '3자리 숫자 (0 - 9)', zh: '3位数字 (0 - 9)' },
  g_superprize: { en: 'Superprize', vi: 'Superprize', fr: 'Superprix', es: 'Superpremio', de: 'Superpreis', ru: 'Суперприз', ja: 'スーパープライズ', ko: '슈퍼프라이즈', zh: '超级大奖' },

  // ── LOTTERY NAMES ──
  l_powerball: { en: 'Powerball', vi: 'Powerball', fr: 'Powerball', es: 'Powerball', de: 'Powerball', ru: 'Powerball', ja: 'パワーボール', ko: '파워볼', zh: '强力球' },
  l_powerball_sub: { en: 'USA – Multi-State', vi: 'Mỹ – Đa Bang', fr: 'USA – Multi-État', es: 'USA – Multi-Estado', de: 'USA – Multi-Staat', ru: 'США – Мультиштат', ja: 'アメリカ – 複数州', ko: '미국 – 다주', zh: '美国 – 多州' },
  l_megamillions: { en: 'Mega Millions', vi: 'Mega Millions', fr: 'Mega Millions', es: 'Mega Millions', de: 'Mega Millions', ru: 'Mega Millions', ja: 'メガミリオンズ', ko: '메가밀리언즈', zh: '美佳百万' },
  l_luckylife: { en: 'Lucky for Life', vi: 'May Mắn Trọn Đời', fr: 'Lucky for Life', es: 'Lucky for Life', de: 'Lucky for Life', ru: 'Lucky for Life', ja: '一生のラッキー', ko: '평생의 행운', zh: '终身幸运' },
  l_euromillions: { en: 'EuroMillions', vi: 'EuroMillions', fr: 'EuroMillions', es: 'EuroMillions', de: 'EuroMillions', ru: 'EuroMillions', ja: 'ユーロミリオンズ', ko: '유로밀리언즈', zh: '欧百万' },
  l_euromillions_sub: { en: 'Europe – 9 Countries', vi: 'Châu Âu – 9 Quốc Gia', fr: 'Europe – 9 Pays', es: 'Europa – 9 Países', de: 'Europa – 9 Länder', ru: 'Европа – 9 стран', ja: 'ヨーロッパ – 9国', ko: '유럽 – 9개국', zh: '欧洲 – 9国' },
  l_eurojackpot: { en: 'EuroJackpot', vi: 'EuroJackpot', fr: 'EuroJackpot', es: 'EuroJackpot', de: 'EuroJackpot', ru: 'EuroJackpot', ja: 'ユーロジャックポット', 'ko': '유로잭포트', zh: '欧元大奖' },
  l_eurojackpot_sub: { en: 'Europe – 18 Countries', vi: 'Châu Âu – 18 Quốc Gia', fr: 'Europe – 18 Pays', es: 'Europa – 18 Países', de: 'Europa – 18 Länder', ru: 'Европа – 18 стран', ja: 'ヨーロッパ – 18国', ko: '유럽 – 18개국', zh: '欧洲 – 18国' },
  l_uk_lotto: { en: 'UK Lotto', vi: 'Xổ Số Anh', fr: 'Loterie UK', es: 'Lotería UK', de: 'UK Lotto', ru: 'UK Lotto', ja: 'UK Lotto', ko: '영국 로또', zh: '英国彩票' },
  l_uk_sub: { en: 'United Kingdom', vi: 'Vương Quốc Anh', fr: 'Royaume-Uni', es: 'Reino Unido', de: 'Vereinigtes Königreich', ru: 'Великобритания', 'ja': 'イギリス', ko: '영국', zh: '英国' },
  l_fr_loto: { en: 'Loto', vi: 'Xổ Số Pháp', fr: 'Loto', es: 'Lotería Francia', de: 'Loto', ru: 'Loto', ja: 'フランスロト', ko: '프랑스 로또', zh: '法国彩票' },
  l_fr_sub: { en: 'France – FDJ', vi: 'Pháp – FDJ', fr: 'France – FDJ', es: 'Francia – FDJ', de: 'Frankreich – FDJ', ru: 'Франция – FDJ', ja: 'フランス – FDJ', ko: '프랑스 – FDJ', zh: '法国 – FDJ' },
  l_de_lotto: { en: 'Lotto 6aus49', vi: 'Lotto 6/49 Đức', fr: 'Lotto 6aus49', es: 'Lotto 6aus49', de: 'Lotto 6aus49', ru: 'Lotto 6aus49', ja: 'ドイツロトto 6aus49', 'ko': '독일 로또 6aus49', zh: '德国彩票 6aus49' },
  l_de_sub: { en: 'Deutschland', vi: 'Đức', fr: 'Allemagne', es: 'Alemania', de: 'Deutschland', ru: 'Германия', ja: 'ドイツ', ko: '독일', zh: '德国' },
  l_it_sena: { en: 'SuperEnalotto', vi: 'SuperEnalotto', fr: 'SuperEnalotto', es: 'SuperEnalotto', de: 'SuperEnalotto', ru: 'SuperEnalotto', ja: 'スーパーエナロotto', ko: '이탈리아 슈퍼', zh: '意大利超级彩票' },
  l_it_sub: { en: 'Italy – GTECH', vi: 'Italy – GTECH', fr: 'Italie – GTECH', es: 'Italia – GTECH', de: 'Italien – GTECH', ru: 'Италия – GTECH', ja: 'イタリア – GTECH', ko: '이탈리아 – GTECH', zh: '意大利 – GTECH' },
  l_es_gordo: { en: 'El Gordo', vi: 'El Gordo', fr: 'El Gordo', es: 'El Gordo', de: 'El Gordo', ru: 'El Gordo', ja: 'エル・ゴルド', ko: '엘 고르도', zh: '大奖' },
  l_es_sub: { en: 'Spain – National', vi: 'Tây Ban Nha', fr: 'Espagne – National', es: 'España – Nacional', de: 'Spanien – National', ru: 'Испания – Национальная', ja: 'スペイン – 国立', ko: '스페인 – 국립', zh: '西班牙 – 国立' },
  l_nl_lotto: { en: 'Lotto', vi: 'Xổ Số Hà Lan', fr: 'Loterie Pays-Bas', es: 'Lotería Holanda', de: 'Lotto', ru: 'Lotto', ja: 'オランダロット', ko: '네덜란드 로또', zh: '荷兰彩票' },
  l_nl_sub: { en: 'Netherlands', vi: 'Hà Lan', fr: 'Pays-Bas', es: 'Holanda', de: 'Niederlande', ru: 'Нидерланды', ja: 'オランダ', ko: '네덜란드', zh: '荷兰' },
  l_at_lotto: { en: 'Lotto 6aus45', vi: 'Lotto 6/45 Áo', fr: 'Lotto 6aus45', es: 'Lotto 6aus45', de: 'Lotto 6aus45', ru: 'Lotto 6aus45', ja: 'オーストリアロット', 'ko': '오스트리아 로또', zh: '奥地利彩票' },
  l_at_sub: { en: 'Austria', vi: 'Áo', fr: 'Autriche', es: 'Austria', de: 'Österreich', ru: 'Австрия', ja: 'オーストリア', ko: '오스트리아', zh: '奥地利' },
  l_ch_lotto: { en: 'Swiss Lotto', vi: 'Xổ Số Thụy Sĩ', fr: 'Lotto Suisse', es: 'Lotería Suiza', de: 'Swiss Lotto', ru: 'Swiss Lotto', ja: 'スイスロット', ko: '스위스 로또', zh: '瑞士彩票' },
  l_ch_sub: { en: 'Switzerland – Swisslos', vi: 'Thụy Sĩ', fr: 'Suisse – Swisslos', es: 'Suiza – Swisslos', de: 'Schweiz – Swisslos', ru: 'Швейцария – Swisslos', ja: 'スイス – スイスロス', 'ko': '스위스 – 스위스로스', zh: '瑞士 – Swisslos' },
  l_pl_lotto: { en: 'Lotto 5z42', vi: 'Lotto 5/42 Ba Lan', fr: 'Lotto 5z42', es: 'Lotto 5z42', de: 'Lotto 5z42', ru: 'Lotto 5z42', ja: 'ポーランドロット', ko: '폴란드 로또', zh: '波兰彩票' },
  l_pl_sub: { en: 'Poland', vi: 'Ba Lan', fr: 'Pologne', es: 'Polonia', de: 'Polen', ru: 'Польша', ja: 'ポーランド', ko: '폴란드', zh: '波兰' },
  l_ie_lotto: { en: 'Lotto', vi: 'Xổ Số Ireland', fr: 'Loterie Irlande', es: 'Lotería Irlanda', de: 'Lotto', ru: 'Lotto', ja: 'アイルランドロット', 'ko': '아일랜드 로또', zh: '爱尔兰彩票' },
  l_ie_sub: { en: 'Ireland – An Post', vi: 'Ireland – An Post', fr: 'Irlande – An Post', es: 'Irlanda – An Post', de: 'Irland – An Post', ru: 'Ирландия – An Post', ja: 'アイルランド', ko: '아일랜드', zh: '爱尔兰' },
  l_jp_l6: { en: 'Lotto 6', vi: 'Lotto 6 Nhật', fr: 'Lotto 6 Japon', es: 'Lotto 6 Japón', de: 'Lotto 6 Japan', ru: 'Lotto 6', ja: 'ロットto 6', ko: '일본 로또 6', zh: '日本彩票 6' },
  l_jp_sub: { en: 'Japan – JCL', vi: 'Nhật Bản – JCL', fr: 'Japon – JCL', es: 'Japón – JCL', de: 'Japan – JCL', ru: 'Япония – JCL', ja: '日本 – JCL', ko: '일본 – JCL', zh: '日本 – JCL' },
  l_jp_l7: { en: 'Lotto 7', vi: 'Lotto 7 Nhật', fr: 'Lotto 7 Japon', es: 'Lotto 7 Japón', de: 'Lotto 7 Japan', ru: 'Lotto 7', ja: 'ロットto 7', ko: '일본 로또 7', zh: '日本彩票 7' },
  l_kr_lotto: { en: 'Lotto 6/45', vi: 'Lotto 6/45 Hàn', fr: 'Lotto 6/45 Corée', es: 'Lotto 6/45 Corea', de: 'Lotto 6/45 Südkorea', ru: 'Lotto 6/45', ja: '韓国ロット', ko: '한국 로또 6/45', zh: '韩国彩票 6/45' },
  l_kr_sub: { en: 'South Korea', vi: 'Hàn Quốc', fr: 'Corée du Sud', es: 'Corea del Sur', de: 'Südkorea', ru: 'Южная Корея', ja: '韓国', ko: '한국', zh: '韩国' },
  l_in_lotto: { en: 'Powertrolla', vi: 'Powertrolla India', fr: 'Powertrolla', es: 'Powertrolla', de: 'Powertrolla', ru: 'Powertrolla', ja: 'インドロット', ko: '인도 파워트롤라', zh: '印度彩票' },
  l_in_sub: { en: 'India – Kerala', vi: 'Ấn Độ – Kerala', fr: 'Inde – Kerala', es: 'India – Kerala', de: 'Indien – Kerala', ru: 'Индия – Керала', ja: 'インド – ケララ', ko: '인도 – 케ralа', zh: '印度 – 喀拉拉' },
  l_cn_lotto: { en: 'Welfare Lottery', vi: 'Xổ Số Phúc Lợi', fr: 'Loterie Sociale', es: 'Lotería Social', de: 'Wohlfahrtslotterie', ru: 'Welfare Lottery', ja: '福利宝ロット', ko: '중국 복지복권', zh: '福利彩票' },
  l_cn_sub: { en: 'China', vi: 'Trung Quốc', fr: 'Chine', es: 'China', de: 'China', ru: 'Китай', ja: '中国', ko: '중국', zh: '中国' },
  l_tw_lotto: { en: 'Lotto 6/45', vi: 'Lotto 6/45 Đài Loan', fr: 'Lotto 6/45 Taïwan', es: 'Lotto 6/45 Taiwán', de: 'Lotto 6/45 Taiwan', ru: 'Lotto 6/45', ja: '台湾ロット', ko: '타이완 로또', zh: '台湾彩票' },
  l_tw_sub: { en: 'Taiwan – TCPC', vi: 'Đài Loan – TCPC', fr: 'Taïwan – TCPC', es: 'Taiwán – TCPC', de: 'Taiwan – TCPC', ru: 'Тайвань – TCPC', ja: '台湾 – TCPC', ko: '타이완 – TCPC', zh: '台湾 – TCPC' },
  l_ph_6_58: { en: 'Ultra Lotto 6/58', vi: 'Ultra Lotto 6/58', fr: 'Ultra Lotto 6/58', es: 'Ultra Lotto 6/58', de: 'Ultra Lotto 6/58', ru: 'Ultra Lotto 6/58', ja: 'ウルトラロト 6/58', ko: '울트라 로또 6/58', zh: '超级乐透 6/58' },
  l_ph_6_55: { en: 'Grand Lotto 6/55', vi: 'Grand Lotto 6/55', fr: 'Grand Lotto 6/55', es: 'Grand Lotto 6/55', de: 'Grand Lotto 6/55', ru: 'Grand Lotto 6/55', ja: 'グランドロト 6/55', ko: '그랜드 로또 6/55', zh: '大乐透 6/55' },
  l_ph_6_49: { en: 'Super Lotto 6/49', vi: 'Super Lotto 6/49', fr: 'Super Lotto 6/49', es: 'Super Lotto 6/49', de: 'Super Lotto 6/49', ru: 'Super Lotto 6/49', ja: 'スーパーロト 6/49', ko: '슈퍼 로또 6/49', zh: '超级乐透 6/49' },
  l_ph_6_45: { en: 'Mega Lotto 6/45', vi: 'Mega Lotto 6/45', fr: 'Mega Lotto 6/45', es: 'Mega Lotto 6/45', de: 'Mega Lotto 6/45', ru: 'Mega Lotto 6/45', ja: 'メガロト 6/45', ko: '메가 로또 6/45', zh: '超级乐透 6/45' },
  l_ph_6_42: { en: 'Lotto 6/42', vi: 'Lotto 6/42', fr: 'Lotto 6/42', es: 'Lotto 6/42', de: 'Lotto 6/42', ru: 'Lotto 6/42', ja: 'ロト 6/42', ko: '로또 6/42', zh: '乐透 6/42' },
  l_ph_6d: { en: '6D Lotto', vi: '6D Lotto', fr: '6D Lotto', es: '6D Lotto', de: '6D Lotto', ru: '6D Lotto', ja: '6D ロト', ko: '6D 로또', zh: '6D 乐透' },
  l_ph_4d: { en: '4D Lotto', vi: '4D Lotto', fr: '4D Lotto', es: '4D Lotto', de: '4D Lotto', ru: '4D Lotto', ja: '4D ロト', ko: '4D 로또', zh: '4D 乐透' },
  l_ph_3d: { en: '3D Lotto', vi: '3D Lotto', fr: '3D Lotto', es: '3D Lotto', de: '3D Lotto', ru: '3D Lotto', ja: '3D ロト', ko: '3D 로또', zh: '3D 乐透' },
  l_ph_2d: { en: '2D Lotto', vi: '2D Lotto', fr: '2D Lotto', es: '2D Lotto', de: '2D Lotto', ru: '2D Lotto', ja: '2D ロト', ko: '2D 로또', zh: '2D 乐透' },
  l_ph_sub: { en: 'Philippines – PCSO', vi: 'Philippines – PCSO', fr: 'Philippines – PCSO', es: 'Filipinas – PCSO', de: 'Philippinen – PCSO', ru: 'Филиппины – PCSO', ja: 'フィリピン – PCSO', ko: '필리핀 – PCSO', zh: '菲律宾 – PCSO' },
  l_th_lotto: { en: 'Thai Lottery', vi: 'Xổ Số Thái', fr: 'Loterie Thaïe', es: 'Lotería Tailandesa', de: 'Thailändische Lotterie', ru: 'Thai Lottery', 'ja': 'タイロット', ko: '태국 복권', zh: '泰国彩票' },
  l_th_sub: { en: 'Thailand', vi: 'Thái Lan', fr: 'Thaïlande', es: 'Tailandia', de: 'Thailand', ru: 'Таиланд', ja: 'タイ', ko: '태국', zh: '泰国' },
  l_sg_toto: { en: 'TOTO', vi: 'TOTO Singapore', fr: 'TOTO Singapore', es: 'TOTO Singapur', de: 'TOTO Singapur', ru: 'TOTO', ja: 'シンガポールトトto', 'ko': '싱가포르 토토', zh: '新加坡TOTO' },
  l_sg_sub: { en: 'Singapore – Pools', vi: 'Singapore – Pools', fr: 'Singapore – Pools', es: 'Singapur – Pools', de: 'Singapur – Pools', ru: 'Сингапур – Pools', ja: 'シンガポール', ko: '싱가포르', zh: '新加坡' },
  l_my_4d: { en: '4D Lottery', vi: 'Xổ Số 4D Malaysia', fr: 'Loterie 4D Malaisie', es: 'Lotería 4D Malasia', de: '4D-Lotterie Malaysia', ru: '4D Lottery', ja: 'マレーシア4D', ko: '말레이시아 4D', zh: '马来西亚4D' },
  l_my_sub: { en: 'Malaysia – Sports Toto', vi: 'Malaysia – Sports Toto', fr: 'Malaisie – Sports Toto', es: 'Malasia – Sports Toto', de: 'Malaysia – Sports Toto', ru: 'Малайзия – Sports Toto', ja: 'マレーシア', ko: '말레이시아', zh: '马来西亚' },
  l_vn_5_35: { en: 'Lotto 5/35', vi: 'Xổ Số Lotto 5/35', fr: 'Lotto 5/35', es: 'Lotto 5/35', de: 'Lotto 5/35', ru: 'Lotto 5/35', ja: 'ロト 5/35', ko: '로또 5/35', zh: '乐透 5/35' },
  l_vn_6_45: { en: 'Mega 6/45', vi: 'Xổ Số Mega 6/45', fr: 'Mega 6/45', es: 'Mega 6/45', de: 'Mega 6/45', ru: 'Mega 6/45', ja: 'Mega 6/45', ko: 'Mega 6/45', zh: 'Mega 6/45' },
  l_vn_6_55: { en: 'Power 6/55', vi: 'Xổ Số Power 6/55', fr: 'Power 6/55', es: 'Power 6/55', de: 'Power 6/55', ru: 'Power 6/55', ja: 'Power 6/55', ko: 'Power 6/55', zh: 'Power 6/55' },
  l_vn_max3d: { en: 'Max 3D', vi: 'Max 3D', fr: 'Max 3D', es: 'Max 3D', de: 'Max 3D', ru: 'Max 3D', ja: 'Max 3D', ko: 'Max 3D', zh: 'Max 3D' },
  l_vn_bingo18: { en: 'Bingo 18', vi: 'Bingo 18', fr: 'Bingo 18', es: 'Bingo 18', de: 'Bingo 18', ru: 'Bingo 18', ja: 'Bingo 18', ko: 'Bingo 18', zh: 'Bingo 18' },
  l_vn_keno: { en: 'Keno', vi: 'Keno', fr: 'Keno', es: 'Keno', de: 'Keno', ru: 'Keno', ja: 'Keno', ko: 'Keno', zh: 'Keno' },
  l_vn_sub: { en: 'Vietnam', vi: 'Việt Nam', fr: 'Vietnam', es: 'Vietnam', de: 'Vietnam', ru: 'Вьетнам', ja: 'ベトナム', ko: '베트남', zh: '越南' },
  l_au_pb: { en: 'Powerball', vi: 'Powerball Úc', fr: 'Powerball Australie', es: 'Powerball Australia', de: 'Powerball Australien', ru: 'Powerball', ja: 'オーストラリアPB', ko: '호주 파워볼', zh: '澳大利亚强力球' },
  l_au_pb_sub: { en: 'Australia – The Lottery Corp', vi: 'Úc', fr: 'Australie', es: 'Australia', de: 'Australien', ru: 'Австралия – The Lottery Corp', ja: 'オーストラリア', ko: '호주', zh: '澳大利亚' },
  l_au_oz: { en: 'Oz Lotto', vi: 'Oz Lotto Úc', fr: 'Oz Lotto', es: 'Oz Lotto', de: 'Oz Lotto', ru: 'Oz Lotto', ja: 'オズロット', ko: '호주 오즈로또', zh: '澳大利亚Oz彩票' },
  l_nz_lotto: { en: 'Lotto NZ', vi: 'Lotto New Zealand', fr: 'Lotto NZ', es: 'Lotto NZ', de: 'Lotto NZ', ru: 'Lotto NZ', ja: 'ニュジーランドロット', 'ko': '뉴질란드 로또', zh: '新西兰彩票' },
  l_nz_sub: { en: 'New Zealand – NZMC', vi: 'New Zealand – NZMC', fr: 'Nouvelle-Zélande', es: 'Nueva Zelanda', de: 'Neuseeland', ru: 'Новая Зеландия – NZMC', ja: 'ニュジーランド', ko: '뉴질란드', zh: '新西兰' },
  l_ca_649: { en: 'Lotto 6/49', vi: 'Lotto 6/49 Canada', fr: 'Lotto 6/49 Canada', es: 'Lotto 6/49 Canadá', de: 'Lotto 6/49 Kanada', ru: 'Lotto 6/49', ja: 'カナダロット', ko: '캐나다 로또 6/49', zh: '加拿大彩票 6/49' },
  l_ca_sub: { en: 'Canada – OLG', vi: 'Canada – OLG', fr: 'Canada – OLG', es: 'Canadá – OLG', de: 'Kanada – OLG', ru: 'Канада – OLG', ja: 'カナダ – OLG', ko: '캐나다 – OLG', zh: '加拿大 – OLG' },
  l_ca_h2h: { en: 'Head to Head', vi: 'Đầu Đầu Canada', fr: 'Head to Head', es: 'Head to Head', de: 'Head to Head', ru: 'Head to Head', ja: 'ヘッドトヘッド', ko: '캐나다 H2H', zh: '加拿大 H2H' },
  l_br_mega: { en: 'Mega-Sena', vi: 'Mega-Sena Brazil', fr: 'Mega-Sena Brésil', es: 'Mega-Sena Brasil', de: 'Mega-Sena Brasilien', ru: 'Mega-Sena', ja: 'ブラジルメガセナ', ko: '브라질 메가세나', zh: '巴西Mega-Sena' },
  l_br_sub: { en: 'Brazil – Caixa', vi: 'Brazil – Caixa', fr: 'Brésil – Caixa', es: 'Brasil – Caixa', de: 'Brasilien – Caixa', ru: 'Бразилия – Caixa', ja: 'ブラジル – Caixa', ko: '브라질 – Caixa', zh: '巴西 – Caixa' },
  l_br_quina: { en: 'Quina', vi: 'Quina Brazil', fr: 'Quina Brésil', es: 'Quina Brasil', de: 'Quina Brasilien', ru: 'Quina', ja: 'ブラジルキナ', ko: '브라질 퀴나', zh: '巴西Quina' },
  l_mx_loteria: { en: 'Lotería', vi: 'Xổ Số Mexico', fr: 'Loterie Mexique', es: 'Lotería México', de: 'Lotterie Mexiko', ru: 'Lotería', ja: 'メキシコロット', ko: '멕시코 복권', zh: '墨西哥彩票' },
  l_mx_sub: { en: 'Mexico', vi: 'Mexico', fr: 'Mexique', es: 'México', de: 'Mexiko', ru: 'Мексика', ja: 'メキシコ', ko: '멕시코', zh: '墨西哥' },
  l_ar_quini: { en: 'Quini 6', vi: 'Quini 6 Argentina', fr: 'Quini 6 Argentine', es: 'Quini 6 Argentina', de: 'Quini 6 Argentinien', ru: 'Quini 6', ja: 'アルゼンチンキニ6', ko: '아르헨티나 퀴니6', zh: '阿根廷Quini 6' },
  l_ar_sub: { en: 'Argentina', vi: 'Argentina', fr: 'Argentine', es: 'Argentina', de: 'Argentinien', ru: 'Аргентина', ja: 'アルゼンチン', ko: '아르헨티나', zh: '阿根廷' },
  l_za_lotto: { en: 'Lotto', vi: 'Xổ Số Nam Phi', fr: 'Loterie Afrique du Sud', es: 'Lotería Sudáfrica', de: 'Lotto Südafrika', ru: 'Lotto', ja: '南アフリカロット', ko: '남아프리카 로또', zh: '南非彩票' },
  l_za_sub: { en: 'South Africa', vi: 'Nam Phi', fr: 'Afrique du Sud', es: 'Sudáfrica', de: 'Südafrika', ru: 'ЮАР', ja: '南アフリカ', ko: '남아프리카', zh: '南非' },
  l_za_pb: { en: 'PowerBall', vi: 'PowerBall Nam Phi', fr: 'PowerBall Afrique du Sud', es: 'PowerBall Sudáfrica', de: 'PowerBall Südafrika', ru: 'PowerBall', ja: '南アフリカPB', ko: '남아프리카 파워볼', zh: '南非强力球' },
  l_ng_lotto: { en: 'Lucky Dip', vi: 'Xổ Số Nigeria', fr: 'Loterie Nigeria', es: 'Lotería Nigeria', de: 'Lotterie Nigeria', ru: 'Lucky Dip', ja: 'ナイジェリアロット', 'ko': '나이제리아 로또', zh: '尼日利亚彩票' },
  l_ng_sub: { en: 'Nigeria', vi: 'Nigeria', fr: 'Nigeria', es: 'Nigeria', de: 'Nigeria', ru: 'Нигерия', ja: 'ナイジェリア', ko: '나이제리아', zh: '尼日利亚' },
  l_ng_6_49: { en: 'Lotto 6/49', vi: 'Lotto 6/49', fr: 'Lotto 6/49', es: 'Lotto 6/49', de: 'Lotto 6/49', ru: 'Lotto 6/49', ja: 'ロト 6/49', ko: '로또 6/49', zh: '乐透 6/49' },
  l_ng_naija: { en: 'Naija Mega Jackpot', vi: 'Naija Mega Jackpot', fr: 'Naija Mega Jackpot', es: 'Naija Mega Jackpot', de: 'Naija Mega Jackpot', ru: 'Naija Mega Jackpot', ja: 'ナイジャ・メガジャックポット', ko: '나이자 메가 잭팟', zh: 'Naija 超级大奖' },
  l_ng_pick3: { en: 'Pick 3', vi: 'Pick 3', fr: 'Pick 3', es: 'Pick 3', de: 'Pick 3', ru: 'Pick 3', ja: 'ピック3', ko: '픽 3', zh: 'Pick 3' },
  l_ng_baba: { en: 'Baba Ijebu Lotto', vi: 'Baba Ijebu Lotto', fr: 'Baba Ijebu Lotto', es: 'Baba Ijebu Lotto', de: 'Baba Ijebu Lotto', ru: 'Baba Ijebu Lotto', ja: 'ババ・イジェブ ロト', ko: '바바 이제부 로또', zh: 'Baba Ijebu 乐透' },
  l_baba_sub: { en: 'Nigeria – Baba Ijebu', vi: 'Nigeria – Baba Ijebu', fr: 'Nigeria – Baba Ijebu', es: 'Nigeria – Baba Ijebu', de: 'Nigeria – Baba Ijebu', ru: 'Нигерия – Baba Ijebu', ja: 'ナイジェリア – Baba Ijebu', ko: '나이지리아 – Baba Ijebu', zh: '尼日利亚 – Baba Ijebu' },
  l_nln_sub: { en: 'Nigeria – National Lottery', vi: 'Nigeria – Xổ số Quốc gia', fr: 'Nigeria – Loterie nationale', es: 'Nigeria – Lotería Nacional', de: 'Nigeria – Nationale Lotterie', ru: 'Нигерия – Национальная лотерея', ja: 'ナイジェリア – 国営宝くじ', ko: '나이지리아 – 국영 복권', zh: '尼日利亚 – 国家彩票' },
  l_ke_lotto: { en: 'Powerball', vi: 'Powerball Kenya', fr: 'Powerball Kenya', es: 'Powerball Kenia', de: 'Powerball Kenia', ru: 'Powerball', ja: 'ケニアPB', ko: '케냐 파워볼', zh: '肯尼亚强力球' },
  l_ke_sub: { en: 'Kenya – Gaming Board', vi: 'Kenya', fr: 'Kenya', es: 'Kenia', de: 'Kenia', ru: 'Кения – Gaming Board', ja: 'ケニア', ko: '케냐', zh: '肯尼亚' },
  l_il_lotto: { en: 'Lotto', vi: 'Xổ Số Israel', fr: 'Loterie Israël', es: 'Lotería Israel', de: 'Lotto Israel', ru: 'Lotto', ja: 'イスラエルロット', ko: '이스라엘 로또', zh: '以色列彩票' },
  l_il_sub: { en: 'Israel – Amidror', vi: 'Israel – Amidror', fr: 'Israël – Amidror', es: 'Israel – Amidror', de: 'Israel – Amidror', ru: 'Израиль – Amidror', ja: 'イスラエル', ko: '이스라엘', zh: '以色列' },
  l_pk_lotto: { en: 'National Lottery', vi: 'Xổ Số Quốc Gia Pak', fr: 'Loterie Nationale Pak', es: 'Lotería Nacional Pak', de: 'Nationallotterie Pak', ru: 'National Lottery', ja: 'パキスタン国立', ko: '파키스탄 국립복권', zh: '巴基斯坦国家彩票' },
  l_pk_sub: { en: 'Pakistan', vi: 'Pakistan', fr: 'Pakistan', es: 'Pakistán', de: 'Pakistan', ru: 'Пакистан', ja: 'パキスタン', ko: '파키스탄', zh: '巴基斯坦' },
  l_ru_5_36: { en: 'Gosloto 5/36', vi: 'Gosloto 5/36', fr: 'Gosloto 5/36', es: 'Gosloto 5/36', de: 'Gosloto 5/36', ru: 'Спортлото «5 из 36»', ja: 'ゴスロト 5/36', ko: '고슬로또 5/36', zh: '高斯乐透 5/36' },
  l_ru_5_50: { en: 'Gosloto 5/50', vi: 'Gosloto 5/50', fr: 'Gosloto 5/50', es: 'Gosloto 5/50', de: 'Gosloto 5/50', ru: 'Большое Спортлото', ja: 'ゴスロト 5/50', ko: '고슬로또 5/50', zh: '高斯乐透 5/50' },
  l_ru_8_20: { en: 'Rapido 2.0', vi: 'Rapido 2.0', fr: 'Rapido 2.0', es: 'Rapido 2.0', de: 'Rapido 2.0', ru: 'Рапидо Старт', ja: 'ラピド 2.0', ko: '라피도 2.0', zh: 'Rapido 2.0' },
  l_ru_12_24: { en: 'All or Nothing', vi: 'All or Nothing', fr: 'Tout ou rien', es: 'Todo o nada', de: 'Alles oder nichts', ru: 'Всё или ничего', ja: 'オール・オア・ナッシング', ko: '올 오어 낫싱', zh: '全中或全不中' },
  l_ru_top3: { en: 'Top 3', vi: 'Top 3', fr: 'Top 3', es: 'Top 3', de: 'Top 3', ru: 'Топ-3', ja: 'トップ3', ko: '톱 3', zh: 'Top 3' },
  l_ru_keno: { en: 'KENO', vi: 'KENO', fr: 'KENO', es: 'KENO', de: 'KENO', ru: 'КЕНО', ja: 'KENO', ko: 'KENO', zh: 'KENO' },
  l_ru_6_45_plus: { en: 'Gosloto 6/45 Plus', vi: 'Gosloto 6/45 Plus', fr: 'Gosloto 6/45 Plus', es: 'Gosloto 6/45 Plus', de: 'Gosloto 6/45 Plus', ru: 'Спортлото «6 из 45» Плюс', ja: 'ゴスロト 6/45 プラス', ko: '고슬로또 6/45 플러스', zh: '高斯乐透 6/45 Plus' },
  l_ru_6_45: { en: 'Gosloto 6/45', vi: 'Gosloto 6/45', fr: 'Gosloto 6/45', es: 'Gosloto 6/45', de: 'Gosloto 6/45', ru: 'Спортлото «6 из 45»', ja: 'ゴスロト 6/45', ko: '고슬로또 6/45', zh: '高斯乐透 6/45' },
  l_ru_7_49: { en: 'Gosloto 7/49', vi: 'Gosloto 7/49', fr: 'Gosloto 7/49', es: 'Gosloto 7/49', de: 'Gosloto 7/49', ru: 'Спортлото «7 из 49»', ja: 'ゴスロト 7/49', ko: '고슬로또 7/49', zh: '高斯乐透 7/49' },
  l_ru_sub: { en: 'Russia – Stoloto', vi: 'Nga – Stoloto', fr: 'Russie – Stoloto', es: 'Rusia – Stoloto', de: 'Russland – Stoloto', ru: 'Россия – Столото', ja: 'ロシア – Stoloto', ko: '러시아 – Stoloto', zh: '俄罗斯 – Stoloto' },
  ui_title_ru: { en: 'Russia Lottery Generator', vi: 'Máy Quay Xổ Số Nga', fr: 'Générateur de Loterie Russe', es: 'Generador de Lotería Rusa', de: 'Russischer Lotteriegenerator', ru: 'Генератор лотерей России', ja: 'ロシア宝くじジェネレーター', ko: '러시아 복권 생성기', zh: '俄罗斯彩票生成器' },
  ui_title_ph: { en: 'Philippines Lottery Generator', vi: 'Máy Quay Xổ Số Philippines', fr: 'Générateur de Loterie des Philippines', es: 'Generador de Lotería de Filipinas', de: 'Philippinischer Lotteriegenerator', ru: 'Генератор лотерей Филиппин', ja: 'フィリピン宝くじジェネレーター', ko: '필리핀 복권 생성기', zh: '菲律宾彩票生成器' },
  ui_sub_ph: { en: 'Generate winning numbers for lotteries in the Philippines', vi: 'Tạo số trúng thưởng cho các giải xổ số tại Philippines', fr: 'Générez des numéros gagnants pour les loteries aux Philippines', es: 'Genera números ganadores para loterías en Filipinas', de: 'Erzeugen Sie Gewinnzahlen für Lotterien auf den Philippinen', ru: 'Генерация выигрышных номеров для лотерей Филиппин', ja: 'フィリピンの宝くじの当選番号を生成', ko: '필리핀 복권 당첨 번호 생성', zh: '生成菲律宾彩票的中奖号码' },
  ui_title_ng: { en: 'Nigeria Lottery Generator', vi: 'Máy Quay Xổ Số Nigeria', fr: 'Générateur de Loterie du Nigeria', es: 'Generador de Lotería de Nigeria', de: 'Nigerianischer Lotteriegenerator', ru: 'Генератор лотерей Нигерии', ja: 'ナイジェリア宝くじジェネレーター', ko: '나이지리아 복권 생성기', zh: '尼日利亚彩票生成器' },
  ui_sub_ng: { en: 'Generate winning numbers for lotteries in Nigeria', vi: 'Tạo số trúng thưởng cho các giải xổ số tại Nigeria', fr: 'Générez des numéros gagnants pour les loteries au Nigeria', es: 'Genera números ganadores para loterías en Nigeria', de: 'Erzeugen Sie Gewinnzahlen für Lotterien in Nigeria', ru: 'Генерация выигрышных номеров для лотерей Нигерии', ja: 'ナイジェリアの宝くじの当選番号を生成', ko: '나이지리아 복권 당첨 번호 생성', zh: '生成尼日利亚彩票的中奖号码' },
  ui_sub_ru: { en: 'Generate winning numbers for lotteries in Russia', vi: 'Tạo số trúng thưởng cho các giải xổ số tại Nga', fr: 'Générez des numéros gagnants pour les loteries en Russie', es: 'Genera números ganadores para loterías en Rusia', de: 'Erzeugen Sie Gewinnzahlen für Lotterien in Russland', ru: 'Генерация выигрышных номеров для лотерей в России', ja: 'ロシアの宝くじの当選番号を生成', ko: '러시아 복권 당첨 번호 생성', zh: '生成俄罗斯彩票的中奖号码' },
};

let currentLang = 'en'; // default English

// ── shared translator ────────────────────────────────────
function t(key) {
  const row = I18N[key];
  if (!row) return key;
  return row[currentLang] || row['en'] || key;
}

/* ════ REGIONS ════ */
const REGIONS = [
  { key: 'r_usa', ids: ['powerball', 'megamillions', 'luckylife'] },
  { key: 'r_europe', ids: ['euromillions', 'eurojackpot', 'uk_lotto', 'fr_loto', 'de_lotto', 'it_sena', 'es_gordo', 'nl_lotto', 'at_lotto', 'ch_lotto', 'pl_lotto', 'ie_lotto'] },
  { key: 'r_russia', ids: ['ru_5_36', 'ru_5_50', 'ru_6_45', 'ru_7_49', 'ru_8_20', 'ru_12_24', 'ru_top3', 'ru_keno', 'ru_6_45_plus'] },
  { key: 'r_asia', ids: ['jp_l6', 'jp_l7', 'kr_lotto', 'in_lotto', 'cn_lotto', 'tw_lotto', 'ph_6_58', 'ph_6_55', 'ph_6_49', 'ph_6_45', 'ph_6_42', 'ph_6d', 'ph_4d', 'ph_3d', 'ph_2d', 'th_lotto', 'sg_toto', 'my_4d', 'vn_5_35', 'vn_6_45', 'vn_6_55', 'vn_max3d', 'vn_bingo18', 'vn_keno'] },
  { key: 'r_oceania', ids: ['au_pb', 'au_oz', 'nz_lotto'] },
  { key: 'r_americas', ids: ['ca_649', 'ca_h2h', 'br_mega', 'br_quina', 'mx_loteria', 'ar_quini'] },
  { key: 'r_africa', ids: ['za_lotto', 'za_pb', 'ng_6_49', 'ng_naija', 'ng_pick3', 'ng_baba', 'ng_lotto', 'ke_lotto'] },
  { key: 'r_mideast', ids: ['il_lotto', 'pk_lotto'] }
];

// ============================================================
// Shared random switch: ALL cards show either the flag or the game's logo.
// Re-rolled once per full render (see rollCardIcon), never per card.
// ============================================================
// Firefox: random flag/logo (one shared value). Other browsers: always the logo
// (Chrome/Edge on Windows do not render flag emoji).
const IS_FIREFOX = /firefox/i.test(navigator.userAgent);
let CARD_ICON_USE_LOGO = IS_FIREFOX ? Math.random() < 0.5 : true;
function rollCardIcon() { CARD_ICON_USE_LOGO = IS_FIREFOX ? Math.random() < 0.5 : true; }

// ============================================================
// BASE CLASS — shared rendering & random logic
// ============================================================
class BaseLottery {
  constructor(cfg) {
    this.id = cfg.id;
    this.nameKey = cfg.nameKey;      // i18n key for name
    this.country = cfg.country;
    this.subKey = cfg.subKey;       // i18n key for subtitle
    this.groups = cfg.groups;       // { labelKey, min, max, count, palette, repeat? (digits may repeat, order kept) }
    this.drawCount = cfg.drawCount || 5;  // default 5 draws
    this.link = cfg.link || null;
    this.checkLink = cfg.checkLink || null;   // optional external results page; adds a 🔍 button right of the ➕ link
    this.checkTitle = cfg.checkTitle || 'Check results';
    this.extraLinks = cfg.extraLinks || [];   // optional extra external buttons: [{ icon, href, title }], shown right of the ➕ link
    this.logo = cfg.logo || null;   // optional logo image; shown instead of the flag when CARD_ICON_USE_LOGO is true
  }

  static randRange(min, max, count) {
    const pool = [];
    for (let i = min; i <= max; i++) pool.push(i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count).sort((a, b) => a - b);
  }

  draw(drawCount = 1) {
    // Per group: shuffle the full pool once, deal numbers draw-by-draw
    // so numbers don't repeat across draws until the pool is exhausted.
    // 1. Mỗi group shuffle toàn bộ pool số một lần duy nhất (ví dụ: pool 1–45 cho Mega 6/45)
    // 2. Mỗi draw lấy (splice) lần lượt count số ra khỏi pool → số đã lấy không thể xuất hiện lại ở draw sau
    // 3. Khi pool cạn (không đủ số cho draw tiếp), mới shuffle thêm pool mới nối vào
    const groupDraws = this.groups.map(g => {
      const shuffle = () => {
        const p = [];
        for (let n = g.min; n <= g.max; n++) p.push(n);
        for (let i = p.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [p[i], p[j]] = [p[j], p[i]];
        }
        return p;
      };
      let pool = g.repeat ? [] : shuffle();
      const draws = [];
      for (let d = 0; d < drawCount; d++) {
        if (g.repeat) {
          // Digit games (e.g. Top 3): every digit is drawn independently, repeats allowed, order kept
          draws.push({
            label: t(g.labelKey),
            numbers: Array.from({ length: g.count }, () => g.min + Math.floor(Math.random() * (g.max - g.min + 1))),
            palette: g.palette
          });
          continue;
        }
        if (pool.length < g.count) pool = pool.concat(shuffle());
        draws.push({
          label: t(g.labelKey),
          numbers: pool.splice(0, g.count).sort((a, b) => a - b),
          palette: g.palette
        });
      }
      return draws;
    });
    // Transpose: groupDraws[groupIdx][drawIdx] → allResults[drawIdx][groupIdx]
    return Array.from({ length: drawCount }, (_, i) =>
      groupDraws.map(gd => gd[i])
    );
  }

  // A group's palette may be an array: one palette per ball position (1st, 2nd, ...)
  static pickPalette(palette, i) {
    return Array.isArray(palette) ? palette[i % palette.length] : palette;
  }

  static renderBall(num, palette, size = 40) {
    const { bg, text, shine, grad } = palette;
    const r = size / 2;
    const uid = `b${num}_${Math.random().toString(36).slice(2, 7)}`;
    // grad: [c1, c2] -> same look as CSS linear-gradient(145deg, c1, c2); otherwise the default radial ball
    const fillGrad = grad
      ? `<linearGradient id="g_${uid}" x1="21%" y1="9%" x2="79%" y2="91%">
          <stop offset="0%" stop-color="${grad[0]}"/>
          <stop offset="100%" stop-color="${grad[1]}"/>
        </linearGradient>`
      : `<radialGradient id="g_${uid}" cx="38%" cy="35%" r="60%">
          <stop offset="0%" stop-color="${shine}"/>
          <stop offset="45%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="color-mix(in srgb, ${bg} 60%, #000)"/>
        </radialGradient>`;
    return `<svg class="ball-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs>
        ${fillGrad}
        <radialGradient id="sh_${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stop-color="transparent"/>
          <stop offset="100%" stop-color="rgba(0,0,0,.35)"/>
        </radialGradient>
      </defs>
      <ellipse cx="${r}" cy="${size - 2.5}" rx="${r - 2}" ry="2" fill="rgba(0,0,0,.4)"/>
      <circle cx="${r}" cy="${r}" r="${r - 2}" fill="url(#g_${uid})"/>
      <circle cx="${r}" cy="${r}" r="${r - 2}" fill="url(#sh_${uid})"/>
      <circle cx="${r * .62}" cy="${r * .42}" r="${r * .15}" fill="rgba(255,255,255,.45)"/>
      <text x="${r}" y="${r + size * .14}" text-anchor="middle"
            font-family="'Orbitron',sans-serif" font-weight="700"
            font-size="${num >= 100 ? size * .27 : size * .32}" fill="${text}">${num}</text>
    </svg>`;
  }

  renderCard(results) {
    let groupsHtml = '';
    if (results) {
      // If results is array of arrays (multiple draws)
      if (Array.isArray(results[0]) && Array.isArray(results[0][0]?.numbers)) {
        groupsHtml = results.map((singleDraw, drawIndex) => `
          <div class="draw-result">
            ${drawIndex === 0 ? `<div class="draw-number">Draw ${results.length}/${results.length}</div>` : ''}
            ${singleDraw.map(g => `
              <div class="ball-group">
                ${drawIndex === 0 ? `<div class="ball-group-label">${g.label}</div>` : ''}
                <div class="ball-row">${g.numbers.map((n, i) => BaseLottery.renderBall(n, BaseLottery.pickPalette(g.palette, i))).join('')}</div>
              </div>`).join('')}
          </div>`).join('');
      } else {
        // Single draw (backward compatibility)
        groupsHtml = results.map(g => `
          <div class="ball-group">
            <div class="ball-group-label">${g.label}</div>
            <div class="ball-row">${g.numbers.map((n, i) => BaseLottery.renderBall(n, BaseLottery.pickPalette(g.palette, i))).join('')}</div>
          </div>`).join('');
      }
    } else {
      groupsHtml = this.groups.map(g => `
        <div class="ball-group">
          <div class="ball-group-label">${t(g.labelKey)}</div>
          <div class="ball-row" style="opacity:.18">${Array.from({ length: g.count }, (_, i) => BaseLottery.renderBall(g.min + i, BaseLottery.pickPalette(g.palette, i))).join('')}</div>
        </div>`).join('');
    }
    const linkHtml = this.link
      ? `<a href="${this.link}" class="card-link" target="_self" title="Xem chi tiết / Chạy giả lập">➕</a>`
      : '';
    const checkHtml = this.checkLink
      ? `<a href="${this.checkLink}" class="card-link card-check-link" target="_blank" rel="noopener noreferrer" title="${this.checkTitle}">🔍</a>`
      : '';
    const extraHtml = this.extraLinks.map(x =>
      `<a href="${x.href}" class="card-link card-extra-link" target="_blank" rel="noopener noreferrer" title="${x.title}">${x.icon}</a>`
    ).join('');
    // Games with a logo: show the flag or the logo, decided by the shared switch
    const showLogo = !!this.logo && CARD_ICON_USE_LOGO;
    const iconHtml = showLogo
      ? `<img src="${this.logo}" alt="${t(this.nameKey)}" style="height:40px;width:auto;display:block;border-radius:6px"/>`
      : `<span class="flag">${this.country}</span>`;
    return `<div class="card" id="card-${this.id}">
      <div class="card-header">
        ${iconHtml}
        <div>
          <div class="card-title">${t(this.nameKey)}</div>
          <div class="card-sub">${t(this.subKey)}</div>
        </div>
        ${linkHtml}${checkHtml}${extraHtml}
      </div>${groupsHtml}</div>`;
  }
}

// ============================================================
// COLOUR PALETTES
// ============================================================
const PAL = {
  white: { bg: '#e8e8e8', text: '#1a1a1a', shine: '#fff' },
  red: { bg: '#c0392b', text: '#fff', shine: '#e74c3c' },
  blue: { bg: '#2980b9', text: '#fff', shine: '#3498db' },
  green: { bg: '#27ae60', text: '#fff', shine: '#2ecc71' },
  purple: { bg: '#8e44ad', text: '#fff', shine: '#9b59b6' },
  gold: { bg: '#d4a017', text: '#fff', shine: '#f0c040' },
  orange: { bg: '#e67e22', text: '#fff', shine: '#f39c12' },
  navy: { bg: '#1a1a4e', text: '#fff', shine: '#2c2c7a' },
  teal: { bg: '#16a085', text: '#fff', shine: '#1abc9c' },
  crimson: { bg: '#a93226', text: '#fff', shine: '#cb4335' },
  sky: { bg: '#2e86c1', text: '#fff', shine: '#5dade2' },
  pcso658: { bg: '#F0B905', text: '#1a1a1a', shine: '#ffd84d' },
  nln649: { bg: '#186835', text: '#fff', shine: '#2a9d55' },
  // Baba Ijebu: one colour per ball position, linear-gradient(145deg, c1, c2), number #fff
  baba: [
    { bg: '#e74c3c', text: '#fff', shine: '#e74c3c', grad: ['#e74c3c', '#c0392b'] },
    { bg: '#3498db', text: '#fff', shine: '#3498db', grad: ['#3498db', '#2980b9'] },
    { bg: '#27ae60', text: '#fff', shine: '#27ae60', grad: ['#27ae60', '#1e8449'] },
    { bg: '#e67e22', text: '#fff', shine: '#e67e22', grad: ['#e67e22', '#ca6f1e'] },
    { bg: '#9b59b6', text: '#fff', shine: '#9b59b6', grad: ['#9b59b6', '#8e44ad'] }
  ],
  naijaMain: { bg: '#ffffff', text: '#003a90', shine: '#ffffff' },
  naijaBonus: { bg: '#003a90', text: '#fff', shine: '#3a6fd0' },
};

// ============================================================
// LOTTERY DEFINITIONS
// ============================================================
const LOTTERIES = [
  // USA
  new BaseLottery({
    id: 'powerball', nameKey: 'l_powerball', country: '🇺🇸', subKey: 'l_powerball_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 69, count: 5, palette: PAL.white }, { labelKey: 'g_powerball', min: 1, max: 26, count: 1, palette: PAL.red }]
  }),
  new BaseLottery({
    id: 'megamillions', nameKey: 'l_megamillions', country: '🇺🇸', subKey: 'l_powerball_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 70, count: 5, palette: PAL.gold }, { labelKey: 'g_megaball', min: 1, max: 25, count: 1, palette: PAL.blue }]
  }),
  new BaseLottery({
    id: 'luckylife', nameKey: 'l_luckylife', country: '🇺🇸', subKey: 'l_powerball_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 48, count: 5, palette: PAL.navy }, { labelKey: 'g_lucky', min: 1, max: 18, count: 1, palette: PAL.gold }]
  }),
  // EUROPE
  new BaseLottery({
    id: 'euromillions', nameKey: 'l_euromillions', country: '🇪🇺', subKey: 'l_euromillions_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 50, count: 5, palette: PAL.blue }, { labelKey: 'g_stars', min: 1, max: 12, count: 2, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'eurojackpot', nameKey: 'l_eurojackpot', country: '🇪🇺', subKey: 'l_eurojackpot_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 50, count: 5, palette: PAL.navy }, { labelKey: 'g_euro', min: 1, max: 10, count: 2, palette: PAL.orange }]
  }),
  new BaseLottery({
    id: 'uk_lotto', nameKey: 'l_uk_lotto', country: '🇬🇧', subKey: 'l_uk_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 59, count: 6, palette: PAL.blue }, { labelKey: 'g_bonus_ball', min: 1, max: 59, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'fr_loto', nameKey: 'l_fr_loto', country: '🇫🇷', subKey: 'l_fr_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 5, palette: PAL.blue }, { labelKey: 'g_chance', min: 1, max: 10, count: 1, palette: PAL.red }]
  }),
  new BaseLottery({
    id: 'de_lotto', nameKey: 'l_de_lotto', country: '🇩🇪', subKey: 'l_de_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 6, palette: PAL.green }, { labelKey: 'g_superzahl', min: 0, max: 9, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'it_sena', nameKey: 'l_it_sena', country: '🇮🇹', subKey: 'l_it_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 90, count: 6, palette: PAL.crimson }]
  }),
  new BaseLottery({
    id: 'es_gordo', nameKey: 'l_es_gordo', country: '🇪🇸', subKey: 'l_es_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 54, count: 5, palette: PAL.orange }, { labelKey: 'g_key', min: 0, max: 9, count: 1, palette: PAL.red }]
  }),
  new BaseLottery({
    id: 'nl_lotto', nameKey: 'l_nl_lotto', country: '🇳🇱', subKey: 'l_nl_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.teal }, { labelKey: 'g_bonus', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'at_lotto', nameKey: 'l_at_lotto', country: '🇦🇹', subKey: 'l_at_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.blue }, { labelKey: 'g_zusatz', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'ch_lotto', nameKey: 'l_ch_lotto', country: '🇨🇭', subKey: 'l_ch_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 42, count: 6, palette: PAL.red }, { labelKey: 'g_lucky_num', min: 1, max: 9, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'pl_lotto', nameKey: 'l_pl_lotto', country: '🇵🇱', subKey: 'l_pl_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 42, count: 5, palette: PAL.white }, { labelKey: 'g_plus', min: 1, max: 9, count: 1, palette: PAL.blue }]
  }),
  new BaseLottery({
    id: 'ie_lotto', nameKey: 'l_ie_lotto', country: '🇮🇪', subKey: 'l_ie_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.green }, { labelKey: 'g_bonus', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  // ASIA
  new BaseLottery({
    id: 'jp_l6', nameKey: 'l_jp_l6', country: '🇯🇵', subKey: 'l_jp_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 43, count: 6, palette: PAL.crimson }]
  }),
  new BaseLottery({
    id: 'jp_l7', nameKey: 'l_jp_l7', country: '🇯🇵', subKey: 'l_jp_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 31, count: 7, palette: PAL.navy }]
  }),
  new BaseLottery({
    id: 'kr_lotto', nameKey: 'l_kr_lotto', country: '🇰🇷', subKey: 'l_kr_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.blue }, { labelKey: 'g_bonus', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'in_lotto', nameKey: 'l_in_lotto', country: '🇮🇳', subKey: 'l_in_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 99, count: 6, palette: PAL.orange }]
  }),
  new BaseLottery({
    id: 'cn_lotto', nameKey: 'l_cn_lotto', country: '🇨🇳', subKey: 'l_cn_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 36, count: 6, palette: PAL.red }, { labelKey: 'g_special', min: 1, max: 36, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'tw_lotto', nameKey: 'l_tw_lotto', country: '🇹🇼', subKey: 'l_tw_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.purple }, { labelKey: 'g_bonus', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'ph_6_58', nameKey: 'l_ph_6_58', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 9, link: 'pcso6-58.html', logo: 'images/pcso658.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 58, count: 6, palette: PAL.pcso658 }]
  }),
  new BaseLottery({
    id: 'ph_6_55', nameKey: 'l_ph_6_55', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 9, link: 'pcso6-55.html', logo: 'images/pcso655.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 55, count: 6, palette: PAL.pcso658 }]
  }),
  new BaseLottery({
    id: 'ph_6_49', nameKey: 'l_ph_6_49', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 8, link: 'pcso6-49.html', logo: 'images/pcso649.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 6, palette: PAL.pcso658 }]
  }),
  new BaseLottery({
    id: 'ph_6_45', nameKey: 'l_ph_6_45', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 7, link: 'pcso6-45.html', logo: 'images/pcso645.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.pcso658 }]
  }),
  new BaseLottery({
    id: 'ph_6_42', nameKey: 'l_ph_6_42', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 7, link: 'pcso6-42.html', logo: 'images/pcso642.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 42, count: 6, palette: PAL.pcso658 }]
  }),
  // 6D Lotto — ticket price: ₱10
  new BaseLottery({
    id: 'ph_6d', nameKey: 'l_ph_6d', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 5, logo: 'images/Lotto-6D_128x128.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_6digits', min: 0, max: 9, count: 6, palette: PAL.pcso658, repeat: true }]
  }),
  // 4D Lotto — ticket price: ₱10
  new BaseLottery({
    id: 'ph_4d', nameKey: 'l_ph_4d', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 5, logo: 'images/Lotto-4D_128x128.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_4digits', min: 0, max: 9, count: 4, palette: PAL.pcso658, repeat: true }]
  }),
  // 3D Lotto — ticket price: ₱10
  new BaseLottery({
    id: 'ph_3d', nameKey: 'l_ph_3d', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 5, logo: 'images/Lotto-3D_128x128.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_digits', min: 0, max: 9, count: 3, palette: PAL.pcso658, repeat: true }]
  }),
  // 2D Lotto — ticket price: ₱10 (two numbers from 1-31; each drawn independently, order kept, repeats allowed)
  new BaseLottery({
    id: 'ph_2d', nameKey: 'l_ph_2d', country: '🇵🇭', subKey: 'l_ph_sub', drawCount: 5, logo: 'images/Lotto-2D_128x128.png',
    extraLinks: [
      { icon: '🏆', href: 'https://www.pcso.gov.ph/Cotejo/CotejoSearch.aspx', title: 'Cotejo for Lotto Draw Results' },
      { icon: '🔍', href: 'https://www.pcso.gov.ph/SearchLottoResult.aspx', title: 'Search Lotto Draw Result by Date' }
    ],
    groups: [{ labelKey: 'g_2numbers', min: 1, max: 31, count: 2, palette: PAL.pcso658, repeat: true }]
  }),
  new BaseLottery({
    id: 'th_lotto', nameKey: 'l_th_lotto', country: '🇹🇭', subKey: 'l_th_sub',
    groups: [{ labelKey: 'g_6digit', min: 0, max: 999999, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'sg_toto', nameKey: 'l_sg_toto', country: '🇸🇬', subKey: 'l_sg_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 6, palette: PAL.teal }, { labelKey: 'g_additional', min: 1, max: 49, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'my_4d', nameKey: 'l_my_4d', country: '🇲🇾', subKey: 'l_my_sub',
    groups: [{ labelKey: 'g_4digit', min: 0, max: 9999, count: 1, palette: PAL.purple }]
  }),
  // VIETNAM
  new BaseLottery({
    id: 'vn_5_35', nameKey: 'l_vn_5_35', country: '🇻🇳', subKey: 'l_vn_sub', drawCount: 7, link: 'lotto5-35.html', checkLink: 'https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-535', checkTitle: 'Dò số',
    groups: [{ labelKey: 'g_main', min: 1, max: 35, count: 5, palette: PAL.green }, { labelKey: 'g_powerball', min: 1, max: 12, count: 1, palette: PAL.orange }]
  }),
  new BaseLottery({
    id: 'vn_6_45', nameKey: 'l_vn_6_45', country: '🇻🇳', subKey: 'l_vn_sub', drawCount: 7, link: 'lotto6-45.html', checkLink: 'https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-645',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.red }]
  }),
  new BaseLottery({
    id: 'vn_6_55', nameKey: 'l_vn_6_55', country: '🇻🇳', subKey: 'l_vn_sub', drawCount: 9, link: 'lotto6-55.html', checkLink: 'https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-655',
    groups: [{ labelKey: 'g_main', min: 1, max: 55, count: 6, palette: PAL.blue }]
  }),
  new BaseLottery({
    id: 'vn_max3d', nameKey: 'l_vn_max3d', country: '🇻🇳', subKey: 'l_vn_sub', checkLink: 'https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-max-3D',
    groups: [{ labelKey: 'g_3digit', min: 0, max: 9, count: 3, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'vn_bingo18', nameKey: 'l_vn_bingo18', country: '🇻🇳', subKey: 'l_vn_sub', checkLink: 'https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-bingo18',
    groups: [{ labelKey: 'g_main', min: 0, max: 9, count: 3, palette: PAL.purple }]
  }),
  new BaseLottery({
    id: 'vn_keno', nameKey: 'l_vn_keno', country: '🇻🇳', subKey: 'l_vn_sub', checkLink: 'https://vietlott.vn/vi/trung-thuong/ket-qua-trung-thuong/winning-number-keno',
    groups: [{ labelKey: 'g_main', min: 1, max: 80, count: 10, palette: PAL.orange }]
  }),
  // RUSSIA
  new BaseLottery({
    id: 'ru_5_36', nameKey: 'l_ru_5_36', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 7, link: 'gosloto5-36.html', logo: 'images/sportloto5of36.svg',
    groups: [
      { labelKey: 'g_main', min: 1, max: 36, count: 5, palette: PAL.green },
      { labelKey: 'g_bonus', min: 1, max: 4, count: 1, palette: PAL.red }
    ]
  }),
  new BaseLottery({
    id: 'ru_5_50', nameKey: 'l_ru_5_50', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 10, link: 'gosloto5-50.html', logo: 'images/sportlotoBig.svg',
    groups: [
      { labelKey: 'g_main', min: 1, max: 50, count: 5, palette: PAL.green },
      { labelKey: 'g_bonus', min: 1, max: 10, count: 2, palette: PAL.red }
    ]
  }),
  new BaseLottery({
    id: 'ru_6_45', nameKey: 'l_ru_6_45', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 7, link: 'gosloto6-45.html', logo: 'images/sportloto6of45.svg',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'ru_6_45_plus', nameKey: 'l_ru_6_45_plus', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 7, link: 'gosloto6-45-plus.html', logo: 'images/sportloto6of45plus.svg',
    groups: [
      { labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.sky },
      { labelKey: 'g_bonus', min: 1, max: 4, count: 1, palette: PAL.orange }
    ]
  }),
  new BaseLottery({
    id: 'ru_7_49', nameKey: 'l_ru_7_49', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 7, link: 'gosloto7-49.html', logo: 'images/sportloto7of49.svg',
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 7, palette: PAL.purple }]
  }),
  new BaseLottery({
    id: 'ru_8_20', nameKey: 'l_ru_8_20', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 4, link: 'gosloto8-20.html', logo: 'images/rapido2.svg',
    groups: [
      { labelKey: 'g_main', min: 1, max: 20, count: 8, palette: PAL.teal },
      { labelKey: 'g_bonus', min: 1, max: 4, count: 1, palette: PAL.orange }
    ]
  }),
  new BaseLottery({
    id: 'ru_12_24', nameKey: 'l_ru_12_24', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 4, link: 'gosloto12-24.html', logo: 'images/allin.svg',
    groups: [
      { labelKey: 'g_main', min: 1, max: 24, count: 12, palette: PAL.blue }
    ]
  }),
  new BaseLottery({
    id: 'ru_top3', nameKey: 'l_ru_top3', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 5, logo: 'images/top3.svg',
    groups: [
      { labelKey: 'g_digits', min: 0, max: 9, count: 3, palette: PAL.crimson, repeat: true }
    ]
  }),
  new BaseLottery({
    id: 'ru_keno', nameKey: 'l_ru_keno', country: '🇷🇺', subKey: 'l_ru_sub', drawCount: 4, link: 'gosloto20-80.html', logo: 'images/keno2.png',
    groups: [
      { labelKey: 'g_main', min: 1, max: 80, count: 20, palette: PAL.blue },
      { labelKey: 'g_superprize', min: 0, max: 9, count: 9, palette: PAL.gold, repeat: true }
    ]
  }),
  // OCEANIA
  new BaseLottery({
    id: 'au_pb', nameKey: 'l_au_pb', country: '🇦🇺', subKey: 'l_au_pb_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 35, count: 5, palette: PAL.blue }, { labelKey: 'g_powerball', min: 1, max: 20, count: 1, palette: PAL.red }]
  }),
  new BaseLottery({
    id: 'au_oz', nameKey: 'l_au_oz', country: '🇦🇺', subKey: 'l_au_pb_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 7, palette: PAL.green }, { labelKey: 'g_supp', min: 1, max: 45, count: 2, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'nz_lotto', nameKey: 'l_nz_lotto', country: '🇳🇿', subKey: 'l_nz_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 40, count: 6, palette: PAL.teal }, { labelKey: 'g_bonus', min: 1, max: 40, count: 1, palette: PAL.gold }]
  }),
  // AMERICAS
  new BaseLottery({
    id: 'ca_649', nameKey: 'l_ca_649', country: '🇨🇦', subKey: 'l_ca_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 6, palette: PAL.white }, { labelKey: 'g_bonus', min: 1, max: 49, count: 1, palette: PAL.red }]
  }),
  new BaseLottery({
    id: 'ca_h2h', nameKey: 'l_ca_h2h', country: '🇨🇦', subKey: 'l_ca_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 5, palette: PAL.navy }, { labelKey: 'g_bonus', min: 1, max: 49, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'br_mega', nameKey: 'l_br_mega', country: '🇧🇷', subKey: 'l_br_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 60, count: 6, palette: PAL.green }]
  }),
  new BaseLottery({
    id: 'br_quina', nameKey: 'l_br_quina', country: '🇧🇷', subKey: 'l_br_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 80, count: 5, palette: PAL.blue }]
  }),
  new BaseLottery({
    id: 'mx_loteria', nameKey: 'l_mx_loteria', country: '🇲🇽', subKey: 'l_mx_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.orange }, { labelKey: 'g_bonus', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'ar_quini', nameKey: 'l_ar_quini', country: '🇦🇷', subKey: 'l_ar_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 46, count: 6, palette: PAL.sky }]
  }),
  // AFRICA
  new BaseLottery({
    id: 'za_lotto', nameKey: 'l_za_lotto', country: '🇿🇦', subKey: 'l_za_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 52, count: 6, palette: PAL.green }, { labelKey: 'g_bonus', min: 1, max: 52, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'za_pb', nameKey: 'l_za_pb', country: '🇿🇦', subKey: 'l_za_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 50, count: 5, palette: PAL.navy }, { labelKey: 'g_powerball', min: 1, max: 50, count: 1, palette: PAL.orange }]
  }),
  // Lotto 6/49 (National Lottery of Nigeria) — ticket price: ₦100
  new BaseLottery({
    id: 'ng_6_49', nameKey: 'l_ng_6_49', country: '🇳🇬', subKey: 'l_nln_sub', drawCount: 8, link: 'nln6-49.html', logo: 'images/lotto-649.1d5ab13b22e41e4b16c9.png',
    extraLinks: [
      { icon: '🏠', href: 'https://nationallotterynigeria.com/lotto649', title: 'Lotto 6/49 – National Lottery of Nigeria' },
      { icon: '🔍', href: 'https://nationallotterynigeria.com/lotto649?page=drawresults', title: 'Lotto 6/49 Draw Results' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 49, count: 6, palette: PAL.nln649 }]
  }),
  // Naija Mega Jackpot (National Lottery of Nigeria) — ticket price: ₦100
  new BaseLottery({
    id: 'ng_naija', nameKey: 'l_ng_naija', country: '🇳🇬', subKey: 'l_nln_sub', drawCount: 8, link: 'nln6-naijajackpot.html', logo: 'images/niajalogo.4aee71c68bd8652138df.png',
    extraLinks: [
      { icon: '🏠', href: 'https://nationallotterynigeria.com/naijajackpot', title: 'Naija Mega Jackpot – National Lottery of Nigeria' },
      { icon: '🔍', href: 'https://nationallotterynigeria.com/naijajackpot?page=drawresults', title: 'Naija Mega Jackpot Draw Results' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 50, count: 5, palette: PAL.naijaMain }, { labelKey: 'g_bonus', min: 1, max: 7, count: 2, palette: PAL.naijaBonus }]
  }),
  // Pick 3 (National Lottery of Nigeria) — ticket price: ₦100 (3 digits 0-9, drawn independently, order kept, repeats allowed)
  new BaseLottery({
    id: 'ng_pick3', nameKey: 'l_ng_pick3', country: '🇳🇬', subKey: 'l_nln_sub', drawCount: 5, link: 'nln-pick3.html', logo: 'images/pick3logo.c57d9882e6c29a729a98.png',
    extraLinks: [
      { icon: '🏠', href: 'https://nationallotterynigeria.com/pick3', title: 'Pick 3 – National Lottery of Nigeria' },
      { icon: '🔍', href: 'https://nationallotterynigeria.com/pick3?page=drawresults', title: 'Pick 3 Draw Results' }
    ],
    groups: [{ labelKey: 'g_digits', min: 0, max: 9, count: 3, palette: PAL.nln649, repeat: true }]
  }),
  // Baba Ijebu Lotto (Nigeria) — ticket price: ₦50 (5 numbers from 1-90)
  new BaseLottery({
    id: 'ng_baba', nameKey: 'l_ng_baba', country: '🇳🇬', subKey: 'l_baba_sub', drawCount: 8, link: 'babaijebu5-90.html', logo: 'images/baba-Ijebu.png',
    extraLinks: [
      { icon: '🏠', href: 'https://babaijebu.ng/en/lottery-results', title: 'Baba Ijebu – Lottery Results' },
      { icon: '🔍', href: 'https://babaijebu.app/archive', title: 'Baba Ijebu – Results Archive' }
    ],
    groups: [{ labelKey: 'g_main', min: 1, max: 90, count: 5, palette: PAL.baba }]
  }),
  new BaseLottery({
    id: 'ng_lotto', nameKey: 'l_ng_lotto', country: '🇳🇬', subKey: 'l_ng_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 90, count: 5, palette: PAL.green }, { labelKey: 'g_bonus', min: 1, max: 90, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'ke_lotto', nameKey: 'l_ke_lotto', country: '🇰🇪', subKey: 'l_ke_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 45, count: 6, palette: PAL.crimson }, { labelKey: 'g_bonus', min: 1, max: 45, count: 1, palette: PAL.gold }]
  }),
  // MIDDLE EAST
  new BaseLottery({
    id: 'il_lotto', nameKey: 'l_il_lotto', country: '🇮🇱', subKey: 'l_il_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 42, count: 6, palette: PAL.blue }, { labelKey: 'g_bonus', min: 1, max: 42, count: 1, palette: PAL.gold }]
  }),
  new BaseLottery({
    id: 'pk_lotto', nameKey: 'l_pk_lotto', country: '🇵🇰', subKey: 'l_pk_sub',
    groups: [{ labelKey: 'g_main', min: 1, max: 99, count: 5, palette: PAL.green }, { labelKey: 'g_bonus', min: 1, max: 99, count: 1, palette: PAL.gold }]
  }),
];
function getL(id) { return LOTTERIES.find(x => x.id === id) }

/* ════ SIDEBAR ════ */
function buildSidebar() {
  document.getElementById('sb-header').textContent = t('ui_sidebar');
  document.getElementById('sb-body').innerHTML = REGIONS.map(region => {
    const items = region.ids.map(id => { const l = getL(id); return '<div class="sb-item" id="sbi-' + id + '" onclick="sidebarSelect(\'' + id + '\')"><span class="sb-flag">' + l.country + '</span><span class="sb-name">' + t(l.nameKey) + '</span></div>' }).join('');
    return '<div class="sb-region open" id="sbr-' + region.key + '"><div class="sb-region-head" onclick="toggleRegion(\'' + region.key + '\')"><span class="region-label">' + t(region.key) + '</span><span class="region-arrow">▶</span></div><div class="sb-items">' + items + '<button class="sb-draw-region" onclick="drawRegion(\'' + region.key + '\')">🎲 ' + t('ui_draw_region') + '</button></div></div>';
  }).join('');
}

function toggleRegion(k) { document.getElementById('sbr-' + k).classList.toggle('open') }

function sidebarSelect(id) {
  document.querySelectorAll('.sb-item').forEach(e => e.classList.remove('active'));
  document.getElementById('sbi-' + id).classList.add('active');
  const card = document.getElementById('card-' + id);
  if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.add('highlight'); setTimeout(() => card.classList.remove('highlight'), 1200) }
  if (window.innerWidth <= 720) toggleSidebar();
}

function drawRegion(rk) {
  rollCardIcon();
  const r = REGIONS.find(x => x.key === rk);
  if (r) r.ids.forEach(id => drawOne(id));
  showToast();
}

/* ════ DRAW ════ */
function drawOne(id) {
  const lottery = LOTTERIES.find(l => l.id === id);
  if (!lottery) return;
  const card = document.getElementById('card-' + id);
  if (card) card.outerHTML = lottery.renderCard(lottery.draw(lottery.drawCount));
}
function drawAll() {
  rollCardIcon();
  LOTTERIES.forEach(l => drawOne(l.id));
  showToast();
}

function showToast() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const timeStr = `${h}:${m}:${s}`;

  const msgTemplate = t('ui_toast');
  const msgHTML = msgTemplate.replace('{time}', timeStr);

  let toast = document.getElementById('lotto-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'lotto-toast';
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: 'rgba(0,0,0,0.85)',
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
      zIndex: 9999,
      textAlign: 'center',
      fontSize: '15px',
      lineHeight: '1.5',
      opacity: '0',
      transition: 'opacity 0.3s ease, bottom 0.3s ease',
      pointerEvents: 'none',
      backdropFilter: 'blur(4px)'
    });
    document.body.appendChild(toast);
  }

  toast.innerHTML = msgHTML;
  toast.style.bottom = '40px';
  toast.style.opacity = '1';

  if (toast.timeoutId) clearTimeout(toast.timeoutId);
  toast.timeoutId = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.bottom = '20px';
  }, 6886);
}

/* ════ RENDER ════ */
function renderGrid() {
  document.getElementById('lottery-grid').innerHTML = LOTTERIES.map(l => l.renderCard(null)).join('');
  document.querySelectorAll('.card').forEach((c, i) => { c.style.animationDelay = (i * .03) + 's' });
}

/* ════ LANG + THEME ════ */
function buildLangPills() {
  const container = document.getElementById('lang-pills');
  container.innerHTML = Object.entries(LANGS).map(([code, info]) =>
    `<button class="lang-pill${code === currentLang ? ' active' : ''}" onclick="switchLang('${code}')">${info.flag} ${info.label}</button>`
  ).join('');
}

// ── update all UI text ──
function applyLang() {
  document.getElementById('h-title').textContent = t('ui_title');
  document.getElementById('h-sub').textContent = t('ui_sub');
  document.getElementById('btn-all').innerHTML = `🎰 ${t('ui_draw_all')} <span style="margin-left: 8px;">[Space / Enter]</span>`;
  document.getElementById('footer-text').textContent = t('ui_footer');
  buildLangPills();
  buildSidebar();
}

// ── switch language ──
function switchLang(code) {
  currentLang = code;
  applyLang();
  // renderAll(); // re-render cards with new labels
}

// ── theme toggle ──
let currentTheme = 'light';
function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', currentTheme);
  document.getElementById('icon-dark').classList.toggle('active', currentTheme === 'dark');
  document.getElementById('icon-light').classList.toggle('active', currentTheme === 'light');
}

/* ════ MOBILE SIDEBAR ════ */
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sb-overlay').classList.toggle('open') }

// ── wire buttons ──
document.getElementById('btn-all').onclick = drawAll;

// ── keyboard shortcuts ──
document.addEventListener('keydown', (e) => {
  if ((e.code === 'Space' || e.code === 'Enter') && !e.target.matches('input, textarea, button')) {
    e.preventDefault();
    drawAll();
  }
});

/* ════ INIT ════ */
applyLang();
renderGrid();

// globals
window.switchLang = switchLang;
window.toggleTheme = toggleTheme;
window.toggleSidebar = toggleSidebar;
window.toggleRegion = toggleRegion;
window.sidebarSelect = sidebarSelect;
window.drawRegion = drawRegion;
window.drawOne = drawOne;