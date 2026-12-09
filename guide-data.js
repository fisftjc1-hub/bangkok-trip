// Guide content. Facts were checked on 2026-11-12; items marked 「再確認」 had conflicting or secondary sources.
// 2026-12-09: updated from the organiser's pre-departure briefing (briefing, day alerts, cash, vans, weather).
// Do not put booking confirmations, personal contacts or credentials in this public file.
window.GUIDE = {
  updated: '2026-12-09',
  disclaimer: '開放時間、票價、船班與法規以 2026/11/12 查到的公開資料整理，12/9 依主辦的行前通知更新；標示「再確認」者來源不一致。出發前與當天請以主辦通知、官方公告和訂房確認信為準。',
  trip: {name: '曼谷・沙美島', start: '2026-12-11', end: '2026-12-16', people: 15, route: '沙美島 1 晚 → 曼谷 3 晚', rate: 0.98, tdacOpen: '2026-12-09',
    flights: [
      {label: '去程', code: 'CI837', date: '12/11（五）', from: 'TPE', fromName: '桃園・第一航廈', to: 'BKK', toName: '曼谷・蘇凡納布', dep: '22:30', arr: '01:35', arrNote: '+1', text: '桃園 TPE 第一航廈 22:30 → 蘇凡納布 BKK 01:35（12/12）'},
      {label: '回程', code: 'CI832', date: '12/16（三）', from: 'BKK', fromName: '曼谷・蘇凡納布', to: 'TPE', toName: '桃園', dep: '14:05', arr: '18:40', text: '蘇凡納布 BKK 14:05 → 桃園 TPE 18:40'}
    ]},

  // Organiser's pre-departure briefing of 2026-12-09. Day-specific items live on each day (alertTitle / alerts).
  briefing: {date: '2026-12-09', source: '主辦 12/9 行前通知',
    head: [
      {when: '12/11（五）', title: '出發：各自到機場', href: '#move/flights', lines: ['CI837，22:30 桃園第一航廈起飛；電子機票已經發在群組。', '沒有統一集合：自己抓好到機場的時間，掛行李的時間也要算進去。', '記得先填入境卡 TDAC。']},
      {when: '必帶', title: '護照、現金、雨傘', href: '#info/packing', lines: ['護照最重要：上機捷或計程車前再確認一次。', '每人至少 2 萬泰銖或等值外幣現金：入境時海關會隨機抽查，搭渡輪和有些店家也只收泰銖。', 'eSIM、旅平險、個人藥品、防曬，有需要的先準備。', '雨傘：可能會有陣雨（不會整天下），也可以拿來遮太陽。', '兩間住宿在 Booking 都顯示提供免費盥洗用品，習慣用自己的也可以帶。']}
    ],
    tail: [
      {when: '包車', title: '淘泰朗，分 3 台車，先確認車牌', href: '#move/van', lines: ['上車前先確認車牌再上車。', '這家車行有泰國公司登記，也在泰國陸運局的持照廂型車業者名單上。', '包車和包船都已經訂好。']},
      {when: '天氣', title: '很熱，記得多喝水', href: '#info/weather', lines: ['白天大約 33–35°C，晚上也有 25–26°C 左右；做好防曬。']}
    ]},

  // Shown on the always-visible emergency button.
  sos: [['觀光警察（可說英文）', '1155'], ['救護車', '1669'], ['警察', '191'], ['駐泰辦事處急難救助', '+66 81 666 4006']],

  stays: [
    {
      id: 'ratchada', main: true, mapHome: 'ratchada',
      name: 'Ratchada Retreat Boutique Suites', short: 'Ratchada Retreat', zh: '曼谷 Ratchada／Din Daeng',
      when: '12/13–12/16 · 3 晚', who: '全團',
      query: 'Ratchada Retreat Boutique Suites', placeId: 'ChIJu2qNA6ef4jARC7qjW5LbJAA', lat: 13.7628673, lng: 100.5634893,
      address: '582/30 Thanon Asok - Din Daeng, Khwaeng Din Daeng, Khet Din Daeng, Bangkok 10400',
      addressTh: '582/30 ถ. อโศก - ดินแดง แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '+66 83 847 2513',
      facts: [
        ['入住', '15:00 後（12/13）'],
        ['退房', '11:00 前（12/16）'],
        ['最近捷運', 'MRT 藍線 Phra Ram 9（BL20），步行約 10–12 分鐘（約 850 m）'],
        ['盥洗用品', 'Booking 頁面顯示免費提供（主辦 12/9 查詢）；習慣用自己的也可以帶']
      ],
      notes: [
        '步行約 9 分鐘可到 Central Rama 9 百貨（超市、美食街、換匯）。',
        '往北約 1 km 是 MRT Thailand Cultural Centre 站一帶的夜市與 Esplanade。',
        '同一業主另有名稱相近的物業（Boutique Homestay、Bespoke Urban Villa），叫車時請認明地址 582/30 Asok-Din Daeng。'
      ],
      warn: '電話與泰文地址取自 Google 地圖商家資料（2026/11/12）；入住方式與聯絡窗口仍以訂房確認信為準。',
      links: [['Booking 頁面', 'https://www.booking.com/hotel/th/ratchada-retreat-boutique-suites.html']]
    },
    {
      id: 'baanploy', mapPlace: 'baanploy', island: true, via: 'banphe',
      name: 'Baan Ploy Sea', short: 'Baan Ploy Sea', zh: '班普羅海飯店・沙美島 Ao Noi Na',
      when: '12/12 · 1 晚', who: '全團',
      query: 'Baan Ploy Sea Koh Samet', lat: 12.57543, lng: 101.45715,
      address: '84 Moo 4 Koh Samed, Tumbol Phe, Amphur Muang, Rayong 21160（在島上北岸 Ao Noi Na）',
      addressTh: 'บ้านพลอยทะเล เกาะเสม็ด (อ่าวน้อยหน่า)',
      phone: '+66 38 644 355',
      facts: [
        ['入住', '15:00'],
        ['退房', '12:00'],
        ['飯店手機', '+66 61 413 8457'],
        ['接駁船碼頭', 'Ban Phe 的 Ao Prao Pier（飯店集團自有碼頭，不是 Nuan Thip）'],
        ['去程船班', 'Ban Phe → 沙美島：11:00／13:30／16:00'],
        ['回程船班', 'Na Dan 碼頭 → Ao Prao Pier：10:00／12:30／15:00（提前 30 分鐘在大廳等）'],
        ['船資', '來回成人 340 泰銖；包快艇單程 7–18 人每艘 5,000 泰銖'],
        ['周邊', '便利商店與 ATM 約 850 m；Sai Kaew Beach 約 1.2 km；大廳前有島上計程車'],
        ['盥洗用品', 'Booking 頁面顯示免費提供（主辦 12/9 查詢）；習慣用自己的也可以帶']
      ],
      notes: [
        '包車與包船主辦已經訂好（12/9 通知）；在哪個碼頭、幾點上船以主辦通知為準。飯店接駁船的時刻留在這裡當參考。',
        '上島需付國家公園門票，是否由飯店代收未確認，請每人備 300 泰銖現金。'
      ],
      links: [['飯店官網', 'https://www.baanploysea.com/'], ['接駁船說明', 'https://www.baanploysea.com/transportation/'], ['Ao Prao Pier 位置', 'https://goo.gl/maps/q6UnTsFds2mRZZme7']]
    },
    {
      id: 'seaqueen', mapPlace: 'seaqueen', island: true, via: 'banphe',
      name: 'SEAQUEEN The Pool, Koh Samed', short: 'SEAQUEEN The Pool', zh: '沙美島・Na Dan 碼頭附近',
      when: '12/12 · 1 晚', who: '部分成員',
      query: 'SEAQUEEN The Pool Koh Samed', lat: 12.5738074, lng: 101.464078,
      address: 'No. 8, Na Dan Pier, Koh Samet, Phe, Rayong 21160（Na Dan 碼頭旁，Sai Kaew Beach 約 750 m）',
      addressTh: 'เลขที่ 8 ท่าเรือหน้าด่าน เกาะเสม็ด ตำบลเพ เมือง ระยอง 21160',
      phone: '+66 94 956 4850',
      facts: [
        ['入住', '14:00 起（21:00 後抵達請前一天告知）'],
        ['退房', '11:30 或 12:00（各訂房站寫法不同，再確認）'],
        ['接駁', '飯店不提供接駁；由 Na Dan 碼頭步行或搭雙條車'],
        ['與 Baan Ploy Sea', '直線約 0.8 km，步行約 15 分鐘或搭雙條車'],
        ['與 Na Dan 碼頭', '直線約 150 m，下船走路就到'],
        ['和大家會合', 'Baan Ploy Sea 的人往 Sai Kaew Beach 會經過 Na Dan 碼頭，約在碼頭口最順']
      ],
      links: [['走到 Baan Ploy Sea', 'https://www.google.com/maps/dir/?api=1&origin=12.5738074,101.464078&destination=12.57543,101.45715&travelmode=walking'], ['Booking 頁面', 'https://www.booking.com/hotel/th/seaqueen-the-pool-koh-samed.html']]
    }
  ],
  stayNotes: [
    {id: 'near-rama9', title: 'Central Rama 9', sub: '離 Ratchada Retreat 最近的百貨', paras: ['步行約 9 分鐘，就在 MRT Phra Ram 9 站旁。超市、美食街、藥妝與換匯都在這裡解決。']},
    {id: 'near-night', title: 'Ratchada 夜市', sub: 'MRT Thailand Cultural Centre 站 3、4 號出口', paras: ['原 The One Ratchada（17:00–24:00）所在地，距住宿約 1 km。'], warn: '夜市名稱與營運狀況近期有變動（有來源稱 2026 年 3 月改以 Train Night Market Ratchada 重開），去之前先查 Google 地圖最新評論。'}
  ],

  // Extra details for the places in itinerary.js (names and coordinates come from there).
  places: {
    banphe: {thai: 'ท่าเรืออ่าวพร้าว บ้านเพ ระยอง', name: 'Ban Phe・Ao Prao Pier（碼頭）', short: 'Ban Phe 碼頭', query: 'Ao Prao Pier Ban Phe', noTransit: true, brief: '從機場包車到這裡，再搭船上島',
      driverNote: '這是 Baan Ploy Sea 飯店接駁船用的 Ao Prao Pier。包船實際在哪個碼頭上船以主辦通知為準，出發前先確認。',
      facts: [['飯店船班', '11:00／13:30／16:00（Baan Ploy Sea 接駁船）'], ['碼頭電話', '+66 38 651 134'], ['碼頭時間', '每日 07:00–18:00'], ['船資', '來回成人 340 泰銖']],
      tips: ['12/12 從機場出發的包車是開到碼頭，不是開到飯店；跟司機確認目的地時，給他看的是碼頭。', '包船在哪個碼頭上船以主辦通知為準；Ao Prao Pier 是飯店接駁船用的碼頭。', '搭飯店接駁船的話，出發前 30 分鐘到碼頭報到。', '地圖上的標記是 Ban Phe 碼頭區的概略位置，Ao Prao Pier 請用下面的「Ao Prao Pier 位置」連結。', '住 SEAQUEEN 的人也可改搭 Nuan Thip 碼頭的公船到 Na Dan（單程約 50 泰銖，約每小時一班，船滿才開）。'],
      links: [['Ao Prao Pier 位置', 'https://goo.gl/maps/q6UnTsFds2mRZZme7']], keywords: '碼頭 船 接駁 Nuan Thip'},
    nadan: {thai: 'ท่าเรือหน้าด่าน เกาะเสม็ด', short: 'Na Dan 碼頭', noTransit: true, brief: '沙美島主要碼頭；回程接駁船在這裡上船',
      facts: [['回程飯店船', '10:00／12:30／15:00 → Ao Prao Pier'], ['公船', '往 Ban Phe 約 08:00–18:00，末班時間各來源不一，再確認']],
      tips: ['碼頭附近可租機車（每日約 400 泰銖起）、搭雙條車。', '國家公園售票處在碼頭往 Sai Kaew 的路上。'], keywords: '碼頭 船'},
    seaqueen: {name: 'SEAQUEEN The Pool（部分成員住宿）', query: 'SEAQUEEN The Pool Koh Samed', noTransit: true, brief: 'Na Dan 碼頭旁，14:00 起入住',
      paras: ['離碼頭直線約 150 m，下船後可先放行李。到 Baan Ploy Sea 直線約 0.8 km。'], links: [['住宿詳情', '#stay/seaqueen']]},
    baanploy: {name: 'Baan Ploy Sea（今晚住宿）', query: 'Baan Ploy Sea Koh Samet', noTransit: true, brief: '北岸 Ao Noi Na，15:00 入住',
      paras: ['全團住宿。SEAQUEEN The Pool 在 Na Dan 碼頭旁，兩邊直線約 0.8 km。'], links: [['住宿詳情', '#stay/baanploy']]},
    saikaew: {thai: 'หาดทรายแก้ว', noTransit: true, brief: '島上最熱鬧的白沙灘，適合游泳',
      paras: ['沙細水淺，餐廳、酒吧最集中；晚上有海灘酒吧與火舞表演。離 Baan Ploy Sea 約 1.2 km。'],
      facts: [['國家公園門票', '外國成人 200 或 300 泰銖（來源不一），請備 300 泰銖現金']],
      tips: ['售票處可能不收卡。', '票根留著，進出海灘可能會查。'], keywords: '海灘 火舞 酒吧 門票'},
    aophai: {thai: 'อ่าวไผ่', noTransit: true, brief: 'Sai Kaew 南邊步行約 10 分鐘，稍微安靜', paras: ['一樣有海灘酒吧與火舞，但人比 Sai Kaew 少，適合看夕陽後續攤。'], keywords: '海灘 酒吧 夕陽'},

    palace: {thai: 'พระบรมมหาราชวัง', query: 'Grand Palace Bangkok', brief: '外國人 500 泰銖・15:30 前入場',
      facts: [['售票／入場', '08:30–15:30（官網關門時間寫法不一，請 15:30 前進場）'], ['門票', '500 泰銖，含玉佛寺；線上票不可退改'], ['入口', 'Mani Noppharat 門'], ['最近車站', 'MRT Sanam Chai 步行約 15 分鐘；或 Tha Chang 碼頭']],
      tips: ['服裝要遮肩、遮膝：不可無袖、短褲、短裙、破褲。', '門口附近自稱「今天休館」來搭話的人不要理，直接走到售票處。'],
      warn: '詩麗吉王太后的皇家火化儀式在 12/15–19 舉行（12/16 火化，地點是大皇宮旁的 Sanam Luang）。皇室事務局已公告 12/6、12/12 彩排日休館；另有媒體報導 12/12–12/20 每天都不對外開放，但沒查到官方的完整公告（2026/12/9 查詢）。要去之前務必先看官網。',
      links: [['官方購票', 'https://www.royalgrandpalace.th/en/buy-ticket']], keywords: '大皇宮 門票 服裝 寺廟'},
    emerald: {thai: 'วัดพระแก้ว', query: 'Wat Phra Kaew Bangkok', brief: '在大皇宮內，同一張門票', paras: ['玉佛寺位於大皇宮範圍內，不需另外購票。殿內不可拍照，進殿需脫鞋。'], keywords: '玉佛寺 寺廟'},
    watpho: {thai: 'วัดโพธิ์ ท่าเตียน', query: 'Wat Pho Bangkok', brief: '300 泰銖・08:00–19:30',
      facts: [['開放', '08:00–19:30'], ['門票', '300 泰銖'], ['最近車站', 'MRT Sanam Chai 1 號出口，步行 3–10 分鐘']],
      tips: ['不可穿短褲，需穿著得體。', '寺內有著名的泰式按摩學校，想按要現場排。'], links: [['官方資訊', 'https://watpho.com/en/contact/plan']], keywords: '臥佛寺 門票 按摩 寺廟'},
    watarun: {thai: 'วัดอรุณ', query: 'Wat Arun Bangkok', brief: '對岸；從 Tha Tien 搭渡船過河',
      facts: [['開放', '約 08:00–18:00，最後入場約 17:30（再確認）'], ['門票', '多數資料寫 200 泰銖（再確認）'], ['過河渡船', 'Tha Tien 碼頭上船，約 5–8 泰銖，請備零錢；約營運到 18:00']],
      tips: ['遮肩遮膝，門口可借沙龍。', '塔上階梯很陡，穿好走的鞋。', '傍晚從對岸（Tha Tien 一側）看夕陽最漂亮。'], keywords: '鄭王廟 渡船 門票 夕陽 寺廟'},
    supanniga: {thai: 'ร้านสุพรรณิการ์ อีทติ้งรูม ท่าเตียน', query: 'Supanniga Eating Room Tha Tien', brief: '河景泰菜・15 人請先訂位',
      facts: [['地址', '392/25-26 Maha Rat Rd'], ['電話', '+66 92 253 9251'], ['營業', '約 11:00–22:00（各來源略有出入，另有一說週一公休，再確認）']],
      tips: ['頂樓可看鄭王廟夕陽，晚餐時段要先訂。12 月中日落約 17:50，想看夕陽請訂 17:00–17:15 入座。', '可電話、米其林指南頁面或 Klook 套餐訂位。'],
      links: [['米其林頁面', 'https://guide.michelin.com/en/bangkok-region/bangkok/restaurant/supanniga-eating-room-tha-tian']], keywords: '餐廳 晚餐 訂位 泰菜'},
    iconsiam: {thai: 'ไอคอนสยาม', query: 'ICONSIAM', brief: '河岸百貨・10:00–22:00',
      facts: [['營業', '10:00–22:00'], ['接駁船', 'Sathorn 碼頭（BTS Saphan Taksin）出發，約 8–12 泰銖，每 15–20 分鐘一班'], ['捷運', '金線 Charoen Nakhon 站有連通道']],
      tips: ['G 樓 SookSiam 是室內水上市場風格的小吃區。', '回 Ratchada 人多時直接叫車最省事。'], keywords: '百貨 購物 接駁船'},
    paragon: {thai: 'สยามพารากอน', query: 'Siam Paragon', brief: 'BTS Siam 直通・10:00–22:00', facts: [['營業', '每日 10:00–22:00'], ['最近車站', 'BTS Siam 直通']], tips: ['地下樓 Gourmet Market 適合買伴手禮；同店同日滿 2,000 泰銖可辦退稅。'], keywords: '百貨 購物 伴手禮 退稅'},
    central: {thai: 'เซ็นทรัลเวิลด์', query: 'CentralWorld Bangkok', brief: '空橋連 Siam 與 Chit Lom・10:00–22:00', facts: [['營業', '10:00–22:00'], ['最近車站', 'BTS Chit Lom 或 Siam，走空橋']], keywords: '百貨 購物'},
    erawan: {thai: 'ศาลพระพรหมเอราวัณ', query: 'Erawan Shrine Bangkok', brief: '免費・BTS Chit Lom 8 號出口',
      facts: [['開放', '約 06:00–22:00（有來源寫到 24:00）'], ['費用', '免費；供品現場購買'], ['最近車站', 'BTS Chit Lom 8 號出口約 100 m']],
      tips: ['順時針拜四面；穿著端莊即可。', '供品在神壇內的攤位買，路邊兜售的較貴。'], keywords: '四面佛 拜拜'},
    mega: {thai: 'เมกาบางนา', query: 'Mega Bangna', driveOnly: true, brief: '大型購物中心・10:00–22:00',
      facts: [['營業', '每日 10:00–22:00'], ['免費接駁車', 'BTS Udom Suk 5 號出口，7-Eleven 前站牌；約每 30 分鐘一班，車程約 40 分鐘'], ['接駁時間', 'Udom Suk 發車 08:00–22:00；商場回程 08:30–23:30']],
      tips: ['15 人從 Siam 過去建議包車或分車叫 Grab，比轉 BTS＋接駁車省時。'], links: [['官方交通說明', 'https://www.mega-bangna.com/en/service-guide/การเดินทาง/5']], keywords: '百貨 購物 接駁車 IKEA'},
    topgolf: {thai: 'ท็อปกอล์ฟ เมกาซิตี้ บางนา', query: 'Topgolf Megacity Bangkok', driveOnly: true, brief: '在 Mega Bangna 旁・按打位計時收費',
      facts: [['營業', '週日至週四 09:00–23:00；週五、六 09:00–24:00'], ['收費', '按打位每小時計，每打位最多 6 人；價格依星期與時段變動'], ['參考價', '舊資料每打位每小時 850–1,450 泰銖，現價再確認']],
      tips: ['15 人需要 3 個打位，務必先預約（可在 14 天前到 3 小時前訂）。', '不需要自備球具。'], keywords: '高爾夫 預約'},
    terminal: {thai: 'เทอร์มินอล 21 อโศก', query: 'Terminal 21 Asok', brief: 'MRT Sukhumvit／BTS Asok 直通・10:00–22:00', facts: [['營業', '10:00–22:00'], ['從住宿', 'MRT Phra Ram 9 搭 2 站到 Sukhumvit，約 5 分鐘']], tips: ['5 樓 Pier 21 美食街便宜又多選擇，先在櫃台儲值卡片。'], keywords: '百貨 購物 美食街'},
    emsphere: {thai: 'เอ็มสเฟียร์', query: 'EmSphere Bangkok', brief: 'BTS Phrom Phong・週五六開到 24:00', facts: [['營業', '週日至週四 10:00–22:00；週五、六 10:00–24:00'], ['最近車站', 'BTS Phrom Phong']], keywords: '百貨 購物'},
    emquartier: {thai: 'เอ็มควอเทียร์', query: 'EmQuartier Bangkok', brief: 'BTS Phrom Phong 直通・10:00–22:00', facts: [['營業', '10:00–22:00'], ['最近車站', 'BTS Phrom Phong 直通']], keywords: '百貨 購物'},
    bigc: {thai: 'บิ๊กซี ราชดำริ', query: 'Big C Ratchadamri', brief: '零食伴手禮採買・09:00 開門',
      facts: [['營業', '09:00 起，多數資料寫到凌晨 02:00（關門時間再確認）'], ['退稅', '同日滿 2,000 泰銖，憑護照到店內退稅櫃台開 P.P.10 表單'], ['最近車站', 'BTS Chit Lom']],
      tips: ['退稅櫃台樓層各來源不一，到場直接問。', '比百貨早開門，適合放在最後一天早上。'], keywords: '超市 伴手禮 零食 退稅'},
    airport: {thai: 'สนามบินสุวรรณภูมิ ขาออก', short: '蘇凡納布機場', query: 'Suvarnabhumi Airport Departures', driveOnly: true, brief: '蘇凡納布 BKK・回程',
      facts: [['班機', 'CI832 14:05 起飛，18:40 抵達桃園'], ['出發', '原規劃 10:30 從住宿出發；12/16 是泰國特別公休日，主辦會多留交通時間，實際時間以主辦通知為準'], ['車程', '不塞車推估 40–60 分鐘；尖峰（07:00–09:30、16:00–19:00）可能加倍']],
      tips: ['退稅金額滿 20,000 泰銖的人，報到前先到海關檢查櫃台驗貨。', '過移民關後到 VAT Refund 辦公室領款。'], links: [['退稅流程', '#info/vat'], ['機場交通', '#move/airport']], keywords: '機場 退稅 回程'}
  },

  days: [
    {id: 'd12', date: '2026-12-12', title: '沙美島', brief: '包車到 Ban Phe，搭船上島', sleep: 'baanploy', sun: '沙美島日落約 17:50',
      summary: '凌晨 01:35 抵達曼谷，從機場包車到 Ban Phe 的碼頭，搭船上島，入住 Baan Ploy Sea，下午到傍晚在 Sai Kaew Beach 與 Ao Phai。包車與包船已訂好，上船的碼頭與時間以主辦通知為準。',
      steps: [
        {title: '抵達蘇凡納布機場 BKK', icon: '機', time: '01:35', paras: ['中華航空 CI837，12/11（五）22:30 從桃園第一航廈起飛。入境、領行李後大約 02:30–03:00 才出得了機場。', '出機場後直接上包車往 Ban Phe 的碼頭，車程約 2.5–3 小時。到碼頭後幾點上船以主辦通知為準；Baan Ploy Sea 15:00 才能入住。'], links: [['落地流程清單', '#info/arrive']]},
        {title: '機場 → Ban Phe 碼頭（包車）', icon: '車', driver: ['banphe'], paras: ['淘泰朗的包車從機場直接開到 Ban Phe 的碼頭，不會先到飯店；跟司機確認目的地時，給他看的是碼頭。', '車程約 2.5–3.5 小時，尖峰更久。全團分 3 台車，上車前先確認車牌（主辦 12/9 通知）。']},
        {place: 'banphe'},
        {title: '搭船上島', icon: '船', paras: ['包車與包船主辦已經訂好（12/9 通知）；在哪個碼頭、幾點上船以主辦通知為準。', '參考：Baan Ploy Sea 的飯店接駁船是 11:00／13:30／16:00。渡輪只收泰銖。']},
        {place: 'nadan'}, {place: 'seaqueen'}, {place: 'baanploy'}, {place: 'saikaew'}, {place: 'aophai'}
      ],
      tips: ['每人備 300 泰銖現金付國家公園門票。', '島上便利商店與 ATM 離飯店約 850 m，防曬、水、現金先帶好。', '島上移動靠雙條車：共乘到 Sai Kaew／Ao Phai 每人約 20–60 泰銖，沒有公告價，上車前先講好。'],
      pending: ['凌晨抵達後到上船前的安排', '上船時間與碼頭', '海灘酒吧／夕陽地點']},
    {id: 'd13', date: '2026-12-13', title: '回曼谷', brief: '搭船、包車回曼谷，路上會塞車', sleep: 'ratchada', noHomeRoute: true, sun: '沙美島日出約 06:25・曼谷日落約 17:50',
      alertTitle: '回曼谷的路上會塞車',
      alerts: ['剛好碰到 Tomorrowland（全球前幾大的電音節）最後一天，回曼谷的路上會遇到封路，可能要繞路、塞車，就趁機在車上補眠。'],
      context: 'Tomorrowland Thailand 在 12/11–13 於春武里府 Bang Lamung 的 Wisdom Valley 舉行（芭達雅近郊），從羅勇回曼谷的公路會經過這一帶。封路的路段與時間沒查到官方公告（2026/12/9 查詢）。',
      stale: '11/12 的舊規劃，還沒依主辦的新行程表更新，只當參考；實際行程以主辦在群組發的行程表為準。',
      summary: '上午離開沙美島，搭船回 Ban Phe，再搭包車回曼谷，入住 Ratchada Retreat。回程會遇到 Tomorrowland 的封路。下午與晚上的行程以主辦的行程表為準。',
      steps: [
        {title: '沙美島 → Ban Phe → 曼谷', icon: '船', keep: true, paras: ['回程幾點、在哪個碼頭上船以主辦通知為準（包船已訂）。Baan Ploy Sea 12:00 前退房。', '參考：飯店接駁船 10:00／12:30／15:00 從 Na Dan 碼頭開，提前 30 分鐘在飯店大廳等。', '上岸後包車回曼谷約 2.5–3.5 小時。Ratchada Retreat 15:00 後才能入住。', '島上到碼頭搭雙條車，給司機看的是碼頭；上岸後包車的目的地在曼谷（第一站以主辦通知為準）。'], driver: ['nadan', 'ratchada']},
        {place: 'palace'}, {place: 'emerald'}, {place: 'watpho'}, {place: 'watarun'}, {place: 'supanniga'}, {place: 'iconsiam'}
      ],
      oldTips: ['時間很緊：大皇宮 15:30 停止入場。搭 10:00 的船、11:00 左右從 Ban Phe 出發，最快也要 14:00 前後才到舊城。', '建議讓車直接開到大皇宮，行李留在車上，逛完再回住宿；或把大皇宮改到別天上午。', '今天全程寺廟：出門就穿遮肩、遮膝的衣服，鞋子好穿脫。', '晚上回住宿：MRT Sanam Chai 搭藍線直達 Phra Ram 9（11 站，約 25 分鐘）。'],
      pending: ['回程上船與包車時間', '當天下午、晚上的行程']},
    {id: 'd14', date: '2026-12-14', title: '曼谷・寺廟', brief: '早上參觀寺廟要遮肩遮膝，下午起服裝自由', sleep: 'ratchada', sun: '日落約 17:50',
      alertTitle: '早上參觀寺廟：遮肩遮膝',
      alerts: ['早上參觀寺廟：不能穿無袖、短褲、短裙，肩膀和膝蓋要遮住。', '剛好遇到泰國國喪期間，去寺廟這類地方建議穿素一點。', '只有早上有服裝規定，可以帶件外套或長裙套著；下午到晚餐都沒有服裝規定。'],
      stale: '11/12 的舊規劃，還沒依主辦的新行程表更新，只當參考；實際行程以主辦在群組發的行程表為準。',
      summary: '早上參觀寺廟，有服裝規定；下午到晚餐沒有服裝規定。去哪幾間、幾點集合以主辦的行程表為準。',
      steps: [
        {title: '住宿 → Siam', icon: '車', paras: ['MRT Phra Ram 9 → Sukhumvit，轉 BTS Asok 往 Khu Khot 方向 4 站到 Siam，含轉乘約 25–30 分鐘。MRT 可刷感應信用卡，BTS 要另外買票。']},
        {place: 'paragon'}, {place: 'central'}, {place: 'erawan'},
        {title: 'Siam → Bangna', icon: '車', paras: ['包車或分車叫 Grab 最省時。大眾運輸是 BTS 到 Udom Suk 再轉 Mega Bangna 免費接駁車（車程約 40 分鐘）。']},
        {place: 'mega'}, {place: 'topgolf'},
        {title: 'Bangna → 住宿', icon: '車', driver: ['ratchada'], paras: ['距離遠、時間晚，直接叫車回 Ratchada。']}
      ],
      oldTips: ['Topgolf 按打位計時，15 人訂 3 個打位。', '百貨多半 10:00 才開門，不用太早出發。'],
      pending: ['早上的寺廟是哪幾間', '下午與晚上的行程']},
    {id: 'd15', date: '2026-12-15', title: '曼谷・寺廟與晚餐', brief: '寺廟和晚餐都有服裝規定，記得帶護照', sleep: 'ratchada', sun: '日落約 17:50',
      alertTitle: '寺廟和晚餐都有服裝規定',
      alerts: ['寺廟：一樣要遮住肩膀和膝蓋。', '晚餐餐廳：不能穿短褲、運動褲、海灘裝，也不能穿夾腳拖。', '入場可能會查證件，記得帶護照；背包也不要帶太大的。'],
      context: '12/15–19 是詩麗吉王太后的皇家火化儀式期間。彩排日大皇宮、Sanam Luang 一帶封閉了多條道路；儀式當天的管制範圍沒查到官方公告（2026/12/9 查詢），往舊城區請多留時間。',
      stale: '11/12 的舊規劃，還沒依主辦的新行程表更新，只當參考；實際行程以主辦在群組發的行程表為準。',
      summary: '這天有寺廟行程，晚餐的餐廳也有服裝規定，入場可能會查證件。去哪幾間、餐廳與集合時間以主辦的行程表為準。',
      steps: [
        {title: '住宿 → Asok', icon: '車', paras: ['MRT Phra Ram 9 搭 2 站到 Sukhumvit，出站就是 Terminal 21，約 5 分鐘。']},
        {place: 'terminal'},
        {title: 'Asok → Phrom Phong', icon: '車', paras: ['BTS Asok 往 Kheha 方向 1 站；走路約 15 分鐘也到得了。']},
        {place: 'emsphere'}, {place: 'emquartier'},
        {title: '按摩・Rooftop', icon: '夜', paras: ['店家尚未決定。15 人按摩要先預約，可以分兩家或分兩批。']}
      ],
      tips: ['最後一晚：先把退稅單與護照整理好，隔天直接帶去機場。', 'BTS 末班車約 24:00，建議 23:00 前進站，不然就叫車。'],
      pending: ['寺廟是哪幾間', '晚餐餐廳與集合時間']},
    {id: 'd16', date: '2026-12-16', title: '回程', brief: '14:05 班機回台，提早出發去機場', sleep: null,
      stale: '11/12 的舊規劃（當天早上去 Big C 採買），還沒依主辦的新行程表更新，只當參考。',
      alertTitle: '泰國特別公休日，提早去機場',
      alerts: ['這天剛好是泰國的特別公休日，去機場會多留一點交通時間；出發時間以主辦通知為準。'],
      context: '12/16 是詩麗吉王太后皇家火化儀式當天（16:30 在大皇宮旁的 Sanam Luang），泰國內閣 11/10 核定為特別公休日；有報導說銀行也休息（2026/12/9 查詢）。',
      summary: 'Ratchada Retreat 11:00 前退房，前往蘇凡納布機場，搭 14:05 的 CI832 回桃園。這天是泰國特別公休日，會提早出發，時間以主辦通知為準。',
      steps: [
        {place: 'bigc'},
        {title: '退房、前往機場', icon: '車', keep: true, driver: ['airport'], paras: ['Ratchada Retreat 11:00 前退房。原規劃 10:30 出發；這天是泰國特別公休日，主辦會多留交通時間，實際出發時間以主辦通知為準。', '搭包車的話一樣分 3 台車，上車前先確認車牌。']},
        {place: 'airport', keep: true},
        {title: 'CI832 起飛', icon: '機', keep: true, time: '14:05', paras: ['中華航空 CI832，18:40 抵達桃園。']}
      ],
      tips: ['這天會提早出發去機場，早上幾乎沒有採買時間：想買伴手禮請排在前幾天，Big C 開到深夜，前一晚先去買比較從容。', '退稅商品與護照、P.P.10 表單放隨身，不要託運前就封箱。'],
      pending: ['往機場的出發時間']}
  ],

  quick: [
    {title: '緊急電話', text: '觀光警察 1155・救護 1669', action: 'sos'},
    {title: '給司機看', text: '泰文地址放大顯示', action: 'driver'},
    {title: '匯率換算', text: '泰銖 ↔ 台幣、多人分攤', action: 'money'},
    {title: '泰語放大', text: '常用句指給對方看', action: 'thai'},
    {title: '落地流程', text: '01:35 抵達後，到上包車為止', href: '#info/arrive'},
    {title: '回住宿', tonight: true},
    {title: '捷運怎麼搭', text: '從住宿到各商圈', href: '#move/routes'},
    {title: '沙美島船班', text: '飯店接駁船與公船', href: '#move/boat'},
    {title: '班機', text: '去 CI837 22:30・回 CI832 14:05', href: '#move/flights'},
    {title: '入境 TDAC', text: '抵達前 3 天內線上填（12/9 起）', href: '#info/entry'},
    {title: '退稅', text: '滿 2,000 泰銖・P.P.10', href: '#info/vat'},
    {title: '寺廟服裝', text: '遮肩遮膝、好穿脫的鞋', href: '#info/temple'}
  ],

  todo: [
    {id: 'todo-tdac', text: '線上填好入境卡 TDAC（12/9 起可以填），確認信截圖存在手機'},
    {id: 'todo-passport', text: '護照效期 6 個月以上；上機捷或計程車前再確認一次有帶'},
    {id: 'todo-cash', text: '每人至少 2 萬泰銖或等值外幣現金（入境抽查；渡輪和有些店家只收泰銖）'},
    {id: 'todo-ticket', text: '在群組找到自己的電子機票'},
    {id: 'todo-airport', text: '算好自己到桃園機場的時間，掛行李也要算進去（CI837 22:30，第一航廈）'},
    {id: 'todo-prep', text: 'eSIM、旅平險、個人藥品、防曬、雨傘'},
    {id: 'todo-clothes', text: '衣服：12/14 早上和 12/15 去寺廟要遮肩遮膝、穿素一點；12/15 晚餐不能穿短褲、運動褲、海灘裝、夾腳拖'},
    {id: 'todo-drinks', until: '2026-12-10', text: '晚上的飲料還沒點的人：回群組看訊息點完（主辦提醒 12/9 當天要點完）'},
    {id: 'todo-line', text: '加入泰國行的 Line 群'}
  ],

  move: [
    {id: 'routes', title: '從住宿出發', wide: true, cards: [
      {id: 'mrt-table', title: '從 Ratchada Retreat 搭捷運', sub: '起點：MRT 藍線 Phra Ram 9（BL20），步行約 10–12 分鐘',
        line: {name: 'MRT 藍線・往 Lak Song 方向', color: '#1f4fa3', stops: [
          {name: 'Phra Ram 9', note: '住宿・Central Rama 9', key: true}, {name: 'Phetchaburi'}, {name: 'Sukhumvit', note: '轉 BTS Asok・Terminal 21', key: true}, {name: 'Queen Sirikit'}, {name: 'Khlong Toei'}, {name: 'Lumphini'},
          {name: 'Si Lom', note: '轉 BTS Sala Daeng', key: true}, {name: 'Sam Yan'}, {name: 'Hua Lamphong'}, {name: 'Wat Mangkon', note: '中國城', key: true}, {name: 'Sam Yot'}, {name: 'Sanam Chai', note: '大皇宮・臥佛寺', key: true}]},
        table: {head: ['目的地', '怎麼搭', '時間', '票價'], rows: [
          ['Sanam Chai（大皇宮、臥佛寺）', '藍線往 Lak Song 方向直達，11 站，不用轉車', '約 25 分鐘', '約 42 泰銖'],
          ['Sukhumvit／Asok（Terminal 21）', '藍線 2 站到 Sukhumvit', '約 5 分鐘', '約 20 泰銖'],
          ['Phrom Phong（EmSphere、EmQuartier）', 'MRT 到 Sukhumvit，轉 BTS Asok 往 Kheha 方向 1 站', '約 20 分鐘', 'MRT＋BTS 分開買'],
          ['Siam（Paragon、CentralWorld）', 'MRT 到 Sukhumvit，轉 BTS Asok 往 Khu Khot 方向 4 站', '約 25–30 分鐘', 'MRT＋BTS 分開買']]},
        warn: '行車時間以每站約 2 分鐘推估，不含走到車站與等車；實際請用 Google 地圖查。'}
    ]},
    {id: 'rail', title: '捷運 MRT／BTS', cards: [
      {id: 'mrt', title: 'MRT（地鐵）', facts: [['付款', '可直接刷感應信用卡（Visa／Mastercard／銀聯）進出站'], ['票價', '17–44 泰銖'], ['營運', '約 06:00–24:00']], tips: ['一人一卡，不能一張卡刷多人。', '進站要過安檢門，大包包可能被要求打開。']},
      {id: 'bts', title: 'BTS（空鐵）', facts: [['付款', '不能刷信用卡；買單程票或 Rabbit 卡'], ['票價', '約 17–65 泰銖'], ['營運', '約 06:00–24:00']], tips: ['售票機多半只收硬幣或小鈔，人多時直接到櫃台買。', 'MRT 與 BTS 是不同系統，轉乘要出站重新買票。', '深夜回程抓 23:00 前進站。']}
    ]},
    {id: 'car', title: '叫車與包車', cards: [
      {id: 'grab', title: 'Grab／Bolt', paras: ['兩個 App 都能用。Bolt 通常便宜兩三成，Grab 車多、較穩定；尖峰與下雨會加價。'], tips: ['沒有包車的時段才需要自己叫車：15 人要分 4 台一般車，或叫 2–3 台大車（GrabVan／6 人座）。', '上車地點選好找的大門或 7-Eleven，司機比較不會迷路。', '路邊計程車請司機跳表（meter）；不跳表就換一台。']},
      {id: 'van', title: '包車：淘泰朗（全團分 3 台）', sub: '主辦 12/9 通知', paras: ['包車訂的是淘泰朗，全團分成 3 台車。上車前先確認車牌再上車。'], facts: [['車行', '淘泰朗；有泰國公司登記，也在泰國陸運局的持照廂型車業者名單上'], ['會用到的路段', '12/12 機場 → Ban Phe 碼頭。12/13 回曼谷、12/16 去機場通知沒有明寫是不是同一家包車，其他天也一樣，都以行程表為準'], ['曼谷 ↔ Ban Phe', '單程約 2.5–3.5 小時，尖峰更久']], tips: ['各車的車牌、司機與集合地點以群組通知為準。', '12/13 回曼谷會遇到 Tomorrowland 最後一天的封路，可能要繞路、塞車。', '12/16 是泰國特別公休日，去機場會多留交通時間。']}
    ]},
    {id: 'boat', title: '沙美島船班', cards: [
      {id: 'hotel-boat', title: 'Baan Ploy Sea 接駁船', sub: 'Ban Phe 的 Ao Prao Pier ↔ 沙美島',
        boards: [{title: 'DEPARTURES・Ban Phe → 沙美島', rows: [['11:00', '沙美島 Baan Ploy Sea', '首班'], ['13:30', '沙美島 Baan Ploy Sea', ''], ['16:00', '沙美島 Baan Ploy Sea', '末班']]}, {title: 'DEPARTURES・沙美島 Na Dan → Ban Phe', rows: [['10:00', 'Ao Prao Pier', '首班'], ['12:30', 'Ao Prao Pier', ''], ['15:00', 'Ao Prao Pier', '末班']]}],
        facts: [['去程', '11:00／13:30／16:00'], ['回程', '10:00／12:30／15:00（Na Dan 碼頭 → Ao Prao Pier）'], ['船資', '來回成人 340 泰銖'], ['包快艇', '單程每艘：1–6 人 2,500 泰銖；7–18 人 5,000 泰銖'], ['碼頭電話', '+66 38 651 134'], ['碼頭停車', '住客每車每晚 100 泰銖']],
        tips: ['出發前 30 分鐘到碼頭報到。', '回程提前 30 分鐘在飯店大廳等。'], warn: '包車與包船主辦已經訂好（12/9 通知）。這張卡是飯店接駁船的時刻與碼頭，當參考用；實際在哪個碼頭、幾點上船以主辦通知為準。', links: [['官方船班', 'https://www.baanploysea.com/transportation/'], ['Ao Prao Pier 位置', 'https://goo.gl/maps/q6UnTsFds2mRZZme7']]},
      {id: 'public-boat', title: '公船與快艇', sub: 'Nuan Thip 碼頭 ↔ Na Dan 碼頭',
        facts: [['公船', 'Ban Phe 出發約 09:00 起每小時一班；單程 50、來回 100 泰銖'], ['末班', '16:00–18:00 之間，各來源不一，再確認'], ['快艇', '無固定班次，10 人分攤約每人 250 泰銖']],
        tips: ['公船是船滿才開，時刻只能參考。', 'SEAQUEEN The Pool 離 Na Dan 碼頭近，搭公船最順。']},
      {id: 'island', title: '島上交通與門票', facts: [['雙條車', '共乘到 Sai Kaew／Ao Phai 每人約 20–60 泰銖；包車到南部海灘 200–600 泰銖'], ['租機車', 'Na Dan 碼頭附近每日約 400 泰銖起'], ['國家公園門票', '外國成人 200 或 300 泰銖，請備 300 泰銖現金']], tips: ['雙條車沒有公告價，上車前先講好。', '島上路陡且多沙，不熟機車不要騎。']}
    ]},
    {id: 'airport', title: '機場', cards: [
      {id: 'flights', title: '班機', sub: '中華航空・桃園 TPE 第一航廈 ↔ 蘇凡納布 BKK',
        boards: [{title: 'FLIGHTS・中華航空', rows: [['22:30', 'CI837 → 曼谷 BKK', '12/11 桃園 T1'], ['14:05', 'CI832 → 桃園 TPE', '12/16 BKK']]}],
        facts: [['去程 CI837', '12/11（五）22:30 桃園起飛 → 12/12（六）01:35 抵達曼谷'], ['回程 CI832', '12/16（三）14:05 曼谷起飛 → 18:40 抵達桃園']],
        tips: ['時間皆為當地時間，曼谷比台灣慢 1 小時。', '電子機票已經發在群組。', '去程沒有統一集合：自己抓好到桃園機場的時間，掛行李的時間也要算進去（主辦 12/9 通知）。一般建議起飛前 2.5–3 小時到，也就是 19:30–20:00。', '回程 12/16 是泰國特別公休日，主辦會多留交通時間；從住宿出發的時間以主辦通知為準（原規劃 10:30）。'],
        links: [['CI837 班機動態', 'https://www.flightaware.com/live/flight/CAL837'], ['CI832 班機動態', 'https://www.flightaware.com/live/flight/CAL832']]},
      {id: 'bkk', title: '蘇凡納布機場 BKK', facts: [['從 Ratchada 搭車', '不塞車推估 40–60 分鐘；尖峰（07:00–09:30、16:00–19:00）可能加倍'], ['大眾運輸', 'MRT 轉機場快線約 35–50 分鐘（帶行李較辛苦）'], ['建議', '起飛前 3–4 小時從住宿出發'], ['計程車', '機場排班跳表車另加 50 泰銖機場費與過路費']], tips: ['要退稅的人再多抓 30 分鐘。', '回程 12/16 班機 14:05 起飛；這天是泰國特別公休日，出發時間以主辦通知為準（原規劃 10:30）。', '去程 12/12 凌晨 01:35 抵達，包車主辦已經訂好（3 台車，上車前確認車牌）。']}
    ]}
  ],

  info: [
    {id: 'before', title: '入境與出發前', cards: [
      {id: 'entry', title: '入境泰國', facts: [['簽證', '台灣護照免簽 30 天（2026/9/15 起由 60 天改為 30 天）'], ['護照', '效期 6 個月以上'], ['TDAC', '所有外國旅客必填、免費；抵達泰國前 3 天內線上填（這趟 12/12 抵達，12/9 起可以填），入境時出示系統確認信'], ['財力抽查', '入境時海關會隨機抽查；每人至少帶 2 萬泰銖或等值外幣現金（主辦 12/9 通知）']], warn: 'TDAC 只在官方網站 tdac.immigration.go.th 填寫，搜尋結果裡收費的都是代辦或仿冒網站。', links: [['TDAC 官方網站', 'https://tdac.immigration.go.th/arrival-card/#/home'], ['泰國觀光局入境說明', 'https://www.tattpe.org.tw/HowToGo.html']]},
      {id: 'weather', title: '天氣', sub: '主辦 12/9 通知', facts: [['氣溫', '很熱：白天大約 33–35°C，晚上也有 25–26°C 左右'], ['下雨', '可能會有陣雨，不會整天下；帶把傘，也可以拿來遮太陽'], ['沙美島', '海水約 28°C'], ['日出／日落', '約 06:30／17:50（曼谷與沙美島差不多）'], ['穿著', '短袖、透氣長褲或長裙；去寺廟要遮肩遮膝']], tips: ['記得多喝水、做好防曬；帽子、太陽眼鏡必備。', '白天熱、百貨與捷運冷氣強，帶一件薄外套。', '天黑得早：想看夕陽 17:15 前就要到位。'], warn: '出發前和當天請再看一次天氣預報。'},
      {id: 'power', title: '電壓與插座', paras: ['220V／50Hz。台灣兩扁腳插頭通常可以直接插，但電器本身要支援 220V（手機、筆電充電器一般都支援；吹風機、離子夾要看標示）。']}
    ]},
    {id: 'arrive', title: '落地曼谷流程', checklist: [
      {id: 'arr-1', text: '下機前：把 TDAC 確認信截圖存在手機（不要依賴網路），護照拿在手上'},
      {id: 'arr-2', text: '跟著 Immigration 指標走到入境審查，排外國護照櫃台；出示護照與 TDAC，可能被問住宿、回程機票與現金'},
      {id: 'arr-3', text: '領行李：看螢幕找 CI837 的行李轉盤，確認件數'},
      {id: 'arr-4', text: '海關：沒有要申報的東西走綠色通道'},
      {id: 'arr-5', text: '出關後在入境大廳（2 樓）可以換泰銖：沙美島幾乎都付現金，渡輪和有些店家只收泰銖，身上泰銖不夠的先換一些，其餘回曼谷再換'},
      {id: 'arr-6', text: '上網：開啟 eSIM，或在入境大廳電信櫃台買 SIM；確認連得上再離開'},
      {id: 'arr-7', text: '找淘泰朗的包車司機：全團分 3 台車，集合地點與車牌以群組通知為準；在大廳內等、不要跟攬客的人走'},
      {id: 'arr-8', text: '上車前：先確認車牌，再點人數、點行李件數，上廁所、買水'},
      {id: 'arr-9', text: '上車後：跟司機確認目的地是 Ban Phe 的碼頭，不是飯店（工具 › 給司機看 › Ban Phe 碼頭）；包船在哪個碼頭上船以主辦通知為準'}
    ]},
    {id: 'money', title: '錢與通訊', cards: [
      {id: 'cash', title: '匯率與現金', facts: [['匯率', '1 泰銖約 0.96–0.99 新台幣（2026 年 11 月初中價）'], ['心算', '泰銖價格幾乎等於台幣價格']], tips: ['入境時每人至少帶 2 萬泰銖或等值外幣現金，海關會隨機抽查（主辦 12/9 通知）。', '寺廟門票、渡船、雙條車、國家公園門票、夜市都收現金；渡輪和有些店家只收泰銖。', '市區換匯所匯率通常比機場好；Central Rama 9 就有。', '百貨、餐廳、MRT 可刷卡。']},
      {id: 'tip', title: '小費', paras: ['不是強制。餐廳帳單沒有服務費時留零錢或約一成；按摩每人 50–100 泰銖；行李員、司機 20–50 泰銖。']},
      {id: 'vat', title: 'VAT 退稅', facts: [['門檻', '同一家店、同一天滿 2,000 泰銖'], ['店內', '出示護照，索取 P.P.10 表單與稅務發票'], ['機場（未滿 20,000 泰銖）', '不用海關蓋章，過移民關後到 VAT Refund 辦公室領款'], ['機場（滿 20,000 泰銖）', '報到前先到海關檢查櫃台驗貨蓋章'], ['領款', '30,000 泰銖以內可領現金']], tips: ['購買後 60 天內離境才能退。', '要驗貨的商品不要先託運。'], links: [['機場官方說明', 'https://suvarnabhumi.airportthai.co.th/service/facility/detail/43']]}
    ]},
    {id: 'rules', title: '規定與禮儀', cards: [
      {id: 'temple', title: '寺廟服裝與禮儀', list: ['遮肩、遮膝：不穿無袖、短褲、短裙、破褲。', '泰國國喪期間，去寺廟這類地方建議穿素一點（主辦 12/9 通知）。', '12/14 早上和 12/15 有寺廟行程：出門就穿對，或帶件外套、長裙套著。12/14 只有早上有服裝規定。', '進殿脫鞋，穿好穿脫的鞋和襪子。', '不要用腳指向佛像，女性不碰觸僧侶。', '玉佛寺殿內不可拍照。']},
      {id: 'dinner', title: '12/15 晚餐服裝', sub: '主辦 12/9 通知', list: ['不能穿短褲、運動褲、海灘裝。', '不能穿夾腳拖。', '入場可能會查證件，記得帶護照。', '背包不要帶太大的。']},
      {id: 'alcohol', title: '酒類', facts: [['販售時段', '11:00–24:00（下午禁售已於 2026/5/29 取消）'], ['年齡', '20 歲以上']], tips: ['午夜後商店不賣酒。', '佛教節日與選舉日全國禁售；寺廟、公園內禁止飲酒。']},
      {id: 'vape', title: '電子菸與大麻', list: ['電子菸在泰國全面違法，攜帶入境、持有都會被罰，請不要帶。', '大麻自 2025 年 6 月起僅限醫療用途，購買需處方；公共場所吸食會被罰。', '任何大麻製品帶回台灣都是違法的，包含零食、飲料。'], warn: '買零食、飲料時留意包裝上的大麻葉圖案。'}
    ]},
    {id: 'emergency', title: '緊急聯絡', cards: [
      {id: 'numbers', title: '緊急電話', calls: true, facts: [['觀光警察（可說英文）', '1155'], ['救護車', '1669'], ['警察', '191'], ['消防', '199']], tips: ['遇到糾紛、被敲竹槓先打 1155。', '護照遺失：先到警局報案，再聯絡辦事處。']},
      {id: 'teco', title: '駐泰國台北經濟文化辦事處', facts: [['急難救助電話', '+66 81 666 4006'], ['總機電話', '+66 2 119 3555'], ['地址', '40/64 Vibhavadi-Rangsit 66, Laksi, Bangkok 10210'], ['外交部旅外急難專線', '台灣國內免付費 0800-085-095']], tips: ['急難救助電話限車禍、搶劫、被捕等緊急狀況使用。'], links: [['外交部領事事務局', 'https://www.boca.gov.tw/sp-foof-countrycp-03-24-dec45-03-1.html']]}
    ]},
    {id: 'thai', title: '常用泰語', wide: true, cards: [
      {id: 'phrases', title: '點一下，放大給對方看', flash: true, table: {head: ['中文', '泰文', '唸法'], rows: [
        ['你好', 'สวัสดี', 'sa-wat-dee（男生加 khrap，女生加 kha）'],
        ['謝謝', 'ขอบคุณ', 'khop-khun'],
        ['多少錢？', 'เท่าไหร่', 'thao-rai'],
        ['不要辣', 'ไม่เผ็ด', 'mai phet'],
        ['不要香菜', 'ไม่ใส่ผักชี', 'mai sai phak-chi'],
        ['結帳', 'เช็คบิล', 'chek-bin'],
        ['廁所在哪裡？', 'ห้องน้ำอยู่ที่ไหน', 'hong-nam yu thi-nai'],
        ['請跳表', 'เปิดมิเตอร์ด้วย', 'poet mi-toe duai'],
        ['請幫幫我', 'ช่วยด้วย', 'chuai duai'],
        ['請帶我去醫院', 'ไปโรงพยาบาล', 'pai rong-pha-ya-ban'],
        ['可以刷卡嗎？', 'จ่ายบัตรได้ไหม', 'jai bat dai mai'],
        ['去這裡', 'ไปที่นี่', 'pai thi-ni']]}}
    ]},
    {id: 'packing', title: '行李清單', checklist: [
      {id: 'pack-passport', text: '護照（效期 6 個月以上；上機捷或計程車前再確認一次）、TDAC 填寫完成畫面'},
      {id: 'pack-cash', text: '每人至少 2 萬泰銖或等值外幣現金（入境抽查；渡輪和有些店家只收泰銖），再帶一張感應信用卡（MRT 可直接刷）'},
      {id: 'pack-sim', text: '上網：eSIM 或 SIM 卡，出發前先開通測試'},
      {id: 'pack-insurance', text: '旅平險：出發前保好'},
      {id: 'pack-apps', text: '手機裝好 Grab、Bolt、Google 地圖（先下載曼谷與沙美島離線地圖）'},
      {id: 'pack-temple', text: '寺廟用（12/14 早上、12/15）：有袖上衣、過膝長褲或長裙，顏色素一點；或帶件外套、長裙套著'},
      {id: 'pack-dinner', text: '12/15 晚餐：不能穿短褲、運動褲、海灘裝、夾腳拖；包包帶小一點的'},
      {id: 'pack-beach', text: '海島用：泳衣、防曬、帽子、太陽眼鏡、拖鞋、防水袋'},
      {id: 'pack-umbrella', text: '雨傘：可能有陣雨，也可以遮太陽'},
      {id: 'pack-jacket', text: '薄外套（百貨、捷運、包車冷氣很強）'},
      {id: 'pack-meds', text: '個人藥品與常備藥：腸胃藥、止痛藥、暈船藥、防蚊液'},
      {id: 'pack-toiletries', text: '盥洗用品：兩間住宿在 Booking 都顯示免費提供，習慣用自己的再帶'},
      {id: 'pack-charger', text: '充電器、行動電源（放隨身行李，不可託運）'},
      {id: 'pack-novape', text: '不要帶電子菸'}
    ]}
  ]
};
