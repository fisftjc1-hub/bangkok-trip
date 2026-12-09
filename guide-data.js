// Guide content. Facts were first checked on 2026-11-12 and checked again on 2026-12-09; items marked 「再確認」 had conflicting or secondary sources.
// 2026-12-09: updated from the organiser's pre-departure briefing (briefing, day alerts, cash, vans, weather),
// then days, places and transport were rebuilt from the organiser's itinerary sheet (two screenshots; cells cut off in them are listed under each day's pending).
// Do not put booking confirmations, personal contacts or credentials in this public file.
window.GUIDE = {
  updated: '2026-12-09',
  disclaimer: '開放時間、票價、船班與法規以 2026/12/9 查到的公開資料整理，並依主辦 12/9 的行前通知更新；標示「再確認」者來源不一致或查不到官方資料。出發前與當天請以主辦通知、官方公告和訂房確認信為準。',
  trip: {name: '曼谷・沙美島', start: '2026-12-11', end: '2026-12-16', people: 15, route: '沙美島 1 晚 → 曼谷 3 晚', rate: 0.97, tdacOpen: '2026-12-09',
    flights: [
      {label: '去程', code: 'CI837', date: '12/11（五）', from: 'TPE', fromName: '桃園・第一航廈', to: 'BKK', toName: '曼谷・蘇凡納布', dep: '22:30', arr: '01:35', arrNote: '+1', text: '桃園 TPE 第一航廈 22:30 → 蘇凡納布 BKK 01:35（12/12）'},
      {label: '回程', code: 'CI832', date: '12/16（三）', from: 'BKK', fromName: '曼谷・蘇凡納布', to: 'TPE', toName: '桃園', dep: '14:05', arr: '18:40', text: '蘇凡納布 BKK 14:05 → 桃園 TPE 18:40'}
    ]},

  // Organiser's pre-departure briefing of 2026-12-09. Day-specific items live on each day (alertTitle / alerts).
  briefing: {date: '2026-12-09', source: '主辦 12/9 行前通知',
    head: [
      {when: '12/11（五）', title: '出發：20:00 前到桃園第一航廈', href: '#move/flights', lines: ['CI837，22:30 桃園第一航廈起飛；電子機票已經發在群組。', '行程表寫 20:00 在第一航廈的 Check-in 櫃台集合；12/9 通知說的是各自抓時間到機場，掛行李的時間也要算進去。20:00 前到就兩邊都符合。', '行程表：起飛前 3 小時也可以在機場捷運的台北車站或新北產業園區站領機票、託運行李。', '記得先填入境卡 TDAC。']},
      {when: '必帶', title: '護照、現金、雨傘', href: '#info/packing', lines: ['護照最重要：上機捷或計程車前再確認一次。', '每人至少 2 萬泰銖或等值外幣現金：入境時海關會隨機抽查，搭渡輪和有些店家也只收泰銖。', 'eSIM、旅平險、個人藥品、防曬，有需要的先準備。', '雨傘：可能會有陣雨（不會整天下），也可以拿來遮太陽。', '兩間住宿在 Booking 都顯示提供免費盥洗用品，習慣用自己的也可以帶。']}
    ],
    tail: [
      {when: '包車', title: '淘泰朗，分 3 台車，先確認車牌', href: '#move/van', lines: ['上車前先確認車牌再上車。', '這家車行有泰國公司登記，也在泰國陸運局的持照廂型車業者名單上。', '包車和包船都已經訂好。', '行程表：12/12 03:00 機場 → Ban Phe，07:00 包船上島；12/13 11:00 搭船、11:20 包車回曼谷。']},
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
        ['入住', '15:00 後（12/13；行程表排包車 15:00 到，先放行李）'],
        ['退房', '11:00 前（12/16；行程表寫 10:30 起出發去機場）'],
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
        ['入住', '15:00（12/12 早上約 08:00 就到，先辦入住或寄放行李）'],
        ['退房', '12:00（12/13 11:00 在 Na Dan 碼頭搭船，抓 10:30 前離開飯店）'],
        ['12/12 晚餐', '17:30–20:00 在 Baan Ploy Samed（行程表；Booking 把它列為飯店的附設餐廳）'],
        ['飯店手機', '+66 61 413 8457'],
        ['接駁船碼頭', 'Ban Phe 的 Ao Prao Pier（飯店集團自有碼頭，不是 Nuan Thip）'],
        ['去程船班', 'Ban Phe → 沙美島：11:00／13:30／16:00'],
        ['回程船班', 'Na Dan 碼頭 → Ao Prao Pier：10:00／12:30／15:00（提前 30 分鐘在大廳等）'],
        ['船資', '來回成人 340 泰銖、5–11 歲 170 泰銖；包快艇單程 7–18 人每艘 5,000 泰銖（飯店官網，2026/12/9 查）'],
        ['周邊', '便利商店與 ATM 約 850 m；Sai Kaew Beach 約 1.2 km；大廳前有島上計程車'],
        ['盥洗用品', 'Booking 頁面顯示免費提供（主辦 12/9 查詢）；習慣用自己的也可以帶']
      ],
      notes: [
        '這趟搭主辦訂的包船，不是飯店接駁船：12/12 07:00 Ban Phe → Na Dan 碼頭，12/13 11:00 Na Dan 碼頭 → Ban Phe（行程表）。飯店接駁船的時刻留在這裡當參考。', '從 Na Dan 碼頭到飯店約 1 km；行程表這段寫「走路?」，還沒確定。',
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
    {id: 'near-night', title: 'Ratchada 火車夜市', sub: 'Train Night Market Ratchada・MRT Thailand Cultural Centre 站 3 號出口', paras: ['在 Esplanade 百貨後面，距住宿約 1 km；出站走約 5 分鐘。每天 17:00–01:00（Time Out 報導）。', '2026/3/27 在原址重新開幕，規模比以前小。同一塊地之前的 The One Ratchada 已在 2025/5/5 結束營業，舊攻略寫的不要信。'], warn: '營業時間來自媒體報導（2026/12/9 查詢），去之前先看 Google 地圖最新評論。'}
  ],

  // Extra details for the places in itinerary.js (names and coordinates come from there).
  places: {
    banphe: {thai: 'ท่าเรืออ่าวพร้าว บ้านเพ ระยอง', name: 'Ban Phe・碼頭', short: 'Ban Phe 碼頭', query: 'Ao Prao Pier Ban Phe', noTransit: true, brief: '12/12 包車 06:30 到這裡，07:00 搭包船上島',
      driverNote: '行程表只寫「Ban Phe Pier」，沒有寫是哪一個碼頭。這裡的泰文是 Baan Ploy Sea 飯店接駁船用的 Ao Prao Pier；包船實際在哪裡上船，以包車司機和主辦為準。',
      facts: [['12/12', '06:30 包車抵達，07:00–07:30 搭包船到 Na Dan 碼頭（行程表）'], ['12/13', '11:20 搭船回到這裡，接著搭包車回曼谷（行程表）'], ['飯店接駁船（參考）', '11:00／13:30／16:00，來回成人 340 泰銖（飯店官網，2026/12/9 查）'], ['Ao Prao Pier 電話', '+66 38 651 134（每日 07:00–18:00）']],
      tips: ['12/12 從機場出發的包車是開到碼頭，不是開到飯店；跟司機確認目的地時，給他看的是碼頭。', 'Ban Phe 有好幾個碼頭。Ao Prao Pier 是飯店集團自己的碼頭，官網寫明只給集團住客使用；包船在哪一個碼頭上船，行程表沒有寫。', '地圖上的標記是 Ban Phe 碼頭區的概略位置，Ao Prao Pier 請用下面的「Ao Prao Pier 位置」連結。', '住 SEAQUEEN 的人如果沒有跟團搭包船，可以改搭 Nuan Thip 碼頭的公船到 Na Dan。'],
      links: [['Ao Prao Pier 位置', 'https://goo.gl/maps/q6UnTsFds2mRZZme7'], ['船班與票價', '#move/boat']], keywords: '碼頭 船 接駁 包船 Nuan Thip'},
    nadan: {thai: 'ท่าเรือหน้าด่าน เกาะเสม็ด', short: 'Na Dan 碼頭', noTransit: true, brief: '12/12 07:30 在這裡下船；12/13 11:00 在這裡上船',
      facts: [['12/12', '07:30 下船，到飯店辦入住或寄放行李（行程表）'], ['12/13', '11:00–11:20 搭船回 Ban Phe，船程 15–20 分鐘（行程表）'], ['到 Baan Ploy Sea', '約 1 km；行程表寫「走路?」，還沒確定。碼頭口有雙條車'], ['公船（參考）', '往 Ban Phe 約 08:00–18:00，末班時間各來源不一']],
      tips: ['碼頭附近可租機車（每日約 400 泰銖起）、搭雙條車。', '國家公園售票處在碼頭往 Sai Kaew 的路上。'], keywords: '碼頭 船 包船'},
    seaqueen: {name: 'SEAQUEEN The Pool（部分成員住宿）', query: 'SEAQUEEN The Pool Koh Samed', noTransit: true, brief: 'Na Dan 碼頭旁，14:00 起入住',
      paras: ['離碼頭直線約 150 m，下船後可先放行李。到 Baan Ploy Sea 直線約 0.8 km。'], links: [['住宿詳情', '#stay/seaqueen']]},
    baanploy: {name: 'Baan Ploy Sea（今晚住宿）', query: 'Baan Ploy Sea Koh Samet', noTransit: true, brief: '北岸 Ao Noi Na；早上先寄放行李，15:00 入住',
      paras: ['全團住宿。行程表排 07:30–08:00 從碼頭過來，辦入住或寄放行李；官方入住時間是 15:00，早到能不能先進房以飯店為準。', '17:30–20:00 的晚餐在 Baan Ploy Samed，Booking 把它列為這間飯店的附設餐廳。SEAQUEEN The Pool 在 Na Dan 碼頭旁，兩邊直線約 0.8 km。'], links: [['住宿詳情', '#stay/baanploy']]},
    saikaew: {thai: 'หาดทรายแก้ว', noTransit: true, brief: '島上最熱鬧的白沙灘；20:30 有火舞',
      paras: ['沙細水淺，餐廳、酒吧最集中。行程表：20:30 Sai Kaew 有火舞。離 Baan Ploy Sea 約 1.2 km。'],
      facts: [['國家公園門票', '外國成人 200 或 300 泰銖（來源不一），請備 300 泰銖現金']],
      tips: ['售票處可能不收卡。', '票根留著，進出海灘可能會查。', '晚上回飯店搭雙條車，上車前先講好價錢。'], keywords: '海灘 火舞 酒吧 門票'},
    aophai: {thai: 'อ่าวไผ่', noTransit: true, brief: '行程表沒排；Sai Kaew 南邊步行約 10 分鐘，稍微安靜', paras: ['一樣有海灘酒吧，人比 Sai Kaew 少；晚餐後想找安靜一點的地方可以來這裡。'], keywords: '海灘 酒吧 夕陽'},

    watpho: {thai: 'วัดโพธิ์ ท่าเตียน', query: 'Wat Pho Bangkok', brief: '12/14 早上第一站・300 泰銖・08:00 開',
      facts: [['開放', '08:00–19:30（官網，2026/12/9 查）'], ['門票', '300 泰銖；120 cm 以下兒童免費（官網）'], ['最近車站', 'MRT Sanam Chai 1 號出口，步行 5–10 分鐘'], ['服裝', '遮肩遮膝；官網寫不可穿短褲']],
      tips: ['必看 46 公尺長的金色臥佛；這裡也是泰式按摩的發源地，有興趣可以在寺內體驗（行程表），要現場排。', '售票處只收現金（多個旅遊網站的說法）。', '隔壁的大皇宮和玉佛寺 12/12–12/20 休館，不用繞過去。'], links: [['官方資訊', 'https://watpho.com/en/contact/plan']], keywords: '臥佛寺 門票 按摩 寺廟 大皇宮 玉佛寺'},
    watarun: {thai: 'วัดอรุณ', query: 'Wat Arun Bangkok', brief: '12/14 臥佛寺之後，從 Tha Tien 碼頭搭渡輪過河',
      facts: [['開放', '08:00–18:00，最後入場約 17:30（多數資料一致，沒有官方頁面可查；2026/12/9 查）'], ['門票', '200 泰銖，只收現金（多數資料一致）'], ['過河渡輪', 'Tha Tien 碼頭（N8）上船，現場付現金泰銖，幾分鐘就到對岸（行程表）。票價各來源寫 4–10 泰銖不等，請備零錢']],
      tips: ['遮肩遮膝，門口可借沙龍。', '塔上階梯很陡，穿好走的鞋。', '有一個網站寫 Tha Tien 碼頭曾因整修暫停（日期不明）；到現場如果沒開，照指標走到替代的碼頭。'], keywords: '鄭王廟 渡船 渡輪 門票 寺廟'},
    supanniga: {thai: 'ร้านสุพรรณิการ์ อีทติ้งรูม ท่าเตียน', query: 'Supanniga Eating Room Tha Tien', brief: '12/13 17:00–19:00 全團晚餐・已付訂金，都要到',
      facts: [['時間', '17:00–19:00（行程表）'], ['地址', '392/25-26 Maha Rat Rd（臥佛寺旁的河邊）'], ['電話', '+66 92 253 9251'], ['最近車站', 'MRT Sanam Chai，走路約 10 分鐘'], ['營業', '米其林頁面：週一至五 11:00–22:00、週六日 10:00–22:00（2026/12/9 查）']],
      tips: ['昭披耶河畔的米其林推薦餐廳；有付訂金，所以大家都要到（行程表）。', '頂樓可以看對岸的鄭王廟；12 月中日落約 17:50，17:00 入座剛好看夕陽。', '從住宿過來搭 MRT 約 50 分鐘（含走路，推估），16:00 前要出門。'],
      links: [['米其林頁面', 'https://guide.michelin.com/en/bangkok-region/bangkok/restaurant/supanniga-eating-room-tha-tian']], keywords: '餐廳 晚餐 訂位 泰菜 夕陽'},
    memorial: {thai: 'สะพานพระพุทธยอดฟ้า (สะพานพุทธ)', query: 'Memorial Bridge Bangkok', brief: '12/13 20:45 河畔煙火・免費',
      paras: ['行程表：20:45 有煙火節尾場，就在河畔，可以去拍照。', '活動是 Vijit Chao Phraya 2026（11/13–12/13）。多個活動頁面寫 12/13 20:45 在 Memorial Bridge 放大型煙火，河邊的公共區域免費看；12/13 是活動最後一天。'],
      facts: [['從 Supanniga', '沿河往南約 1 km，走路約 15 分鐘'], ['最近車站', 'MRT Sanam Chai']],
      warn: '煙火的時間和地點可能臨時調整（各活動頁面都這樣註明）。12/15 起是皇家火化儀式，活動有沒有受影響沒有查到公告（2026/12/9 查詢）；行程表裡有煙火資訊的連結，以那個為準。', keywords: '煙火 Vijit Chao Phraya 河畔 夜景'},
    iconsiam: {thai: 'ไอคอนสยาม', query: 'ICONSIAM', brief: '行程表：12/13 有時間才去・10:00–22:00',
      facts: [['營業', '10:00–22:00'], ['接駁船', 'Sathorn 碼頭（BTS Saphan Taksin）出發，約 8–12 泰銖，每 15–20 分鐘一班'], ['捷運', '金線 Charoen Nakhon 站有連通道']],
      tips: ['行程表寫 15:00–17:00 的緩衝時間有空可以去；但 17:00 要到 Supanniga，從住宿繞過去時間很緊（推估）。ICONSIAM 開到 22:00，想去的人也可以排在晚餐後。', '行程表的交通方式列了「Blue Flag」：推估是昭披耶河的藍旗觀光船（Chao Phraya Tourist Boat），沿河各碼頭上下船；班次和票價沒有查，以碼頭現場為準。', 'G 樓 SookSiam 是室內水上市場風格的小吃區。', '回 Ratchada 人多時直接叫車最省事。'], keywords: '百貨 購物 接駁船'},
    banthat: {thai: 'ถนนบรรทัดทอง', query: 'Banthat Thong Road Bangkok', brief: '12/14 午餐自理・行程表推薦的美食街',
      paras: ['行程表：午餐大家自行選擇。有朋友推薦 Samyan Porridge（只收現金，必點豬肉粥），那條街就是 Banthat Thong 美食街。', '要去的話從 Sanam Chai 站搭 MRT 藍線到 Sam Yan 站（4 站）。'],
      facts: [['粥店營業時間', '查到名字最接近的是 Jok Samyan（โจ๊กสามย่าน）：Time Out 寫 05:00–10:00、15:30–22:00，中午沒開；地址各來源不一（2026/12/9 查）。想吃先看 Google 地圖當天的營業時間'], ['吃完到 Siam', 'Banthat Thong 路北端是 BTS National Stadium，搭 1 站到 Siam；也可以直接叫車，約 2 km']],
      tips: ['地圖上的標記是 Banthat Thong 路的概略位置，不是特定店家。', '路邊攤和小店多半只收現金。'], keywords: '午餐 美食街 粥 Samyan Sam Yan'},
    paragon: {thai: 'สยามพารากอน', query: 'Siam Paragon', brief: 'BTS Siam 直通・10:00–22:00', facts: [['營業', '每日 10:00–22:00'], ['最近車站', 'BTS Siam 直通']], tips: ['行程表：下午逛 Siam Square、Siam Paragon、Siam Center，再走空橋到 CentralWorld；建議以 Siam 這一區為主。', '地下樓 Gourmet Market 適合買伴手禮；同店同日滿 2,000 泰銖可辦退稅。'], keywords: '百貨 購物 伴手禮 退稅 Siam Square Siam Center'},
    central: {thai: 'เซ็นทรัลเวิลด์', query: 'CentralWorld Bangkok', brief: '空橋連 Siam 與 Chit Lom・10:00–22:00', facts: [['營業', '10:00–22:00'], ['最近車站', 'BTS Chit Lom 或 Siam，走空橋'], ['按摩（行程表推薦）', "Let's Relax Spa（CentralWorld 2 樓）、KLINIQ Wellness Spa（CentralWorld 5 樓）、Treasure Spa（Siam Square One 6 樓）；樓層是行程表寫的"]],
      tips: ['行程表：CentralWorld 很大，先查好想逛的店再直接過去，不然容易一直迷路。', '晚餐後想續逛：CentralWorld 開到 22:00，有些按摩店開到 24:00，旁邊也有酒吧（行程表）。'], keywords: '百貨 購物 按摩 Spa'},
    bigc: {thai: 'บิ๊กซี ราชดำริ', query: 'Big C Ratchadamri', brief: '行程表沒排；在 CentralWorld 對面，想買伴手禮可以順路',
      facts: [['營業', '09:00 開門；關門時間有 23:00 和凌晨 02:00 兩種說法，沒有官方頁面可查（2026/12/9 查），晚上去請抓 22:00 前'], ['退稅', '同日滿 2,000 泰銖，憑護照到店內退稅櫃台開 P.P.10 表單'], ['最近車站', 'BTS Chit Lom']],
      tips: ['12/16 早上就要去機場，零食和伴手禮排在這天買比較從容。', '退稅櫃台樓層各來源不一，到場直接問。', '晚餐 19:00 在 Siam Square One，從這裡走空橋回去約 15 分鐘（推估）。'], keywords: '超市 伴手禮 零食 退稅'},
    somboon: {thai: 'สมบูรณ์โภชนา สาขาสยามสแควร์วัน ชั้น 4', query: 'Somboon Seafood Siam Square One', brief: '12/14 19:00–21:00 全團晚餐・已訂位',
      paras: ['建興酒家就是 Somboon Seafood（สมบูรณ์โภชนา）。行程表的說法：外國人來台灣要吃鼎泰豐，去泰國就要吃建興。'],
      facts: [['時間', '19:00–21:00，已訂位，沒有服裝規定（行程表）'], ['位置', 'Siam Square One 4 樓，BTS Siam 站旁'], ['營業', 'TableCheck 寫 11:00–22:00、最後點餐 21:00；Time Out 寫到 21:30（2026/12/9 查）']],
      tips: ['同一棟 6 樓有行程表推薦的 Treasure Spa。', '回住宿：BTS Siam 搭 4 站到 Asok，轉 MRT Sukhumvit 搭 2 站到 Phra Ram 9。'], keywords: '餐廳 晚餐 訂位 海鮮 Somboon 建興'},
    songwat: {thai: 'ถนนทรงวาด', query: 'Song Wat Road Bangkok', brief: '12/15 10:00–12:45 嵩越路和唐人街自由逛',
      paras: ['嵩越路（Song Wat）是唐人街南邊靠河的老街，老倉庫和老店屋裡開了不少咖啡店和小店；往北走幾條巷子就是唐人街的耀華力路。', '行程表：09:30–10:00 集合前往，10:00–12:45 在嵩越路和唐人街一帶自由逛。'],
      facts: [['搭捷運', 'MRT Phra Ram 9 搭藍線到 Wat Mangkon（9 站，約 20 分鐘），1 號出口走約 10 分鐘'], ['到金佛寺', '走路約 5–10 分鐘']],
      tips: ['各店營業時間不一樣，想去特定的店先查 Google 地圖。', '地圖上的標記是嵩越路的概略位置。'], keywords: '嵩越路 Song Wat 唐人街 中國城 耀華力 咖啡'},
    traimit: {thai: 'วัดไตรมิตรวิทยาราม (วัดหลวงพ่อทองคำ)', query: 'Wat Traimit Bangkok', brief: '12/15 12:45–13:30・要遮肩遮膝，門票 40 泰銖',
      facts: [['時間', '12:45–13:30（行程表）'], ['開放', '多數資料寫每天 08:00–17:00（沒有官方頁面可查；2026/12/9 查）'], ['門票', '金佛殿外國人 40 泰銖；樓上的展覽館另外約 100 泰銖（多數資料）'], ['最近車站', 'MRT Hua Lamphong，走路約 5 分鐘']],
      tips: ['服裝：肩膀和膝蓋都要遮住（行程表）；進殿要脫鞋。', '門票收現金，備小鈔。', '接著去 Terminal 21：MRT Hua Lamphong 搭 6 站到 Sukhumvit，出站就是。'], keywords: '金佛寺 寺廟 門票 服裝 Wat Traimit'},
    terminal: {thai: 'เทอร์มินอล 21 อโศก', query: 'Terminal 21 Asok', brief: '12/15 14:00–16:30 自由逛＆按摩・MRT Sukhumvit 直通', facts: [['時間', '14:00–16:30（行程表）'], ['營業', '10:00–22:00'], ['最近車站', 'MRT Sukhumvit／BTS Asok 直通'], ['到 Benjakitti 森林公園', '往南走約 10–15 分鐘；或 MRT Sukhumvit 搭 1 站到 Queen Sirikit']], tips: ['5 樓 Pier 21 美食街便宜又多選擇，先在櫃台儲值卡片；還沒吃午餐的可以在這裡吃。', '按摩的店家行程表沒有指定；人多要先預約或分批。'], keywords: '百貨 購物 美食街 按摩'},
    benjakitti: {thai: 'สวนป่าเบญจกิติ', query: 'Benchakitti Forest Park', brief: '12/15 16:30–18:30 逛逛看夕陽・免費',
      facts: [['時間', '16:30–18:30（行程表）；日落約 17:50'], ['開放', '多數資料寫每天 05:00–21:00，免費（2026/12/9 查）'], ['怎麼逛', '行程表：可以走 2 km 的 Skywalk（空中步道），或租單車騎']],
      tips: ['有一家租車業者的頁面寫只營業到 17:00；想騎車的話一到就先租。', '戶外沒什麼遮蔭，帶水和防蚊液。', '接著去 Lamaya：約 1–1.5 km，走路 15–20 分鐘或叫車（推估）。'], keywords: '公園 夕陽 Skywalk 單車 Benjakitti Benchakitti'},
    lamaya: {thai: 'โรงแรม Staybridge Suites Bangkok Sukhumvit ชั้น 30 สุขุมวิท ซอย 24', query: 'Lamaya Bangkok', brief: '12/15 18:30–21:00 全團晚餐・有服裝規定，帶護照',
      facts: [['時間', '18:30–21:00（行程表）'], ['位置', 'Staybridge Suites Bangkok Sukhumvit 30 樓，89/8 Soi Sukhumvit 24'], ['表演', '行程表：有火舞秀和 Live Band。場次各網站寫的不一樣（火舞 19:50／20:50／21:50，有的寫只有週五到週日；樂團 19:00 或 20:00 起），以餐廳為準'], ['最近車站', 'BTS Phrom Phong，沿 Soi 24 往南走約 10 分鐘']],
      tips: ['不能穿短褲、運動褲、海灘服，也不能穿夾腳拖（行程表）。', '入場可能會查證件，記得帶護照；背包不要帶太大的。', '這天從早上出門到晚餐都不回住宿：出門就穿長褲或過膝長裙、有袖上衣和不是夾腳拖的鞋，金佛寺和晚餐都符合。'], keywords: '餐廳 晚餐 服裝 護照 火舞 Rooftop 高空'},
    emsphere: {thai: 'เอ็มสเฟียร์', query: 'EmSphere Bangkok', brief: '12/15 晚餐後自由逛・BTS Phrom Phong', facts: [['營業', '週日至週四 10:00–22:00；週五、六 10:00–24:00'], ['最近車站', 'BTS Phrom Phong']], keywords: '百貨 購物'},
    emquartier: {thai: 'เอ็มควอเทียร์', query: 'EmQuartier Bangkok', brief: '12/15 晚餐後自由逛・BTS Phrom Phong 直通・到 22:00', facts: [['營業', '10:00–22:00'], ['最近車站', 'BTS Phrom Phong 直通']], keywords: '百貨 購物'},
    airport: {thai: 'สนามบินสุวรรณภูมิ ขาออก', short: '蘇凡納布機場', query: 'Suvarnabhumi Airport Departures', driveOnly: true, brief: '12/16 搭 14:05 的 CI832 回桃園',
      facts: [['班機', 'CI832 14:05 起飛，18:40 抵達桃園'], ['出發', '行程表寫 10:30 起從住宿出發（結束時間空白）；12/16 是泰國特別公休日，前一天會再確認，可能要更早'], ['車程', '不塞車推估 40–60 分鐘；尖峰（07:00–09:30、16:00–19:00）可能加倍']],
      tips: ['退稅商品合計滿 20,000 泰銖的人，報到前先到海關檢查櫃台驗貨。', '過移民關後到 VAT Refund 辦公室領款。'], links: [['退稅流程', '#info/vat'], ['機場交通', '#move/airport']], keywords: '機場 退稅 回程'}
  },

  days: [
    {id: 'd12', date: '2026-12-12', title: '沙美島', brief: '03:00 包車、07:00 包船上島，白天自由活動', sleep: 'baanploy', sun: '沙美島日落約 17:50',
      summary: '凌晨 01:35 抵達曼谷，03:00 搭包車到 Ban Phe，07:00 搭包船到沙美島的 Na Dan 碼頭，先到 Baan Ploy Sea 辦入住或寄放行李。白天自由活動，17:30 在 Baan Ploy Samed 晚餐，20:30 Sai Kaew Beach 有火舞。',
      steps: [
        {title: '抵達蘇凡納布機場 BKK', icon: '機', time: '01:35', paras: ['中華航空 CI837，12/11（五）22:30 從桃園第一航廈起飛。入境、領行李後大約 02:30–03:00 才出得了機場（推估）。'], links: [['落地流程清單', '#info/arrive']]},
        {title: '機場 → Ban Phe 碼頭（包車）', icon: '車', time: '03:00–06:30', driver: ['banphe'], paras: ['淘泰朗的包車從機場直接開到 Ban Phe 的碼頭，不會先到飯店；跟司機確認目的地時，給他看的是碼頭。', '全團分 3 台車，上車前先確認車牌（主辦 12/9 通知）。這段可以在車上補眠。']},
        {place: 'banphe'},
        {title: 'Ban Phe → Na Dan 碼頭（包船）', icon: '船', time: '07:00–07:30', paras: ['包船主辦已經訂好；行程表的交通方式寫的是「私人快艇」。行程表只寫 Ban Phe Pier，沒有寫是哪一個碼頭，跟著包車司機走。']},
        {place: 'nadan'},
        {title: 'Na Dan 碼頭 → 飯店', icon: '步', time: '07:30–08:00', paras: ['行程表這段寫「走路?」，還沒確定。到 Baan Ploy Sea 約 1 km，拖行李走約 15–20 分鐘（推估）；碼頭口有雙條車。', '到飯店辦入住或寄放行李。']},
        {place: 'baanploy'}, {place: 'seaqueen'},
        {title: '自由活動／浮潛', icon: '海', time: '白天', paras: ['行程表：白天自由活動，下午自由活動或浮潛；各種活動的資訊在行程表的「海島那天活動」分頁。']},
        {place: 'saikaew'}, {place: 'aophai'},
        {title: '晚餐：Baan Ploy Samed', icon: '食', time: '17:30–20:00', paras: ['行程表：17:30–20:00，菜單在行程表的連結。', 'Booking 把它列為 Baan Ploy Sea 的附設餐廳；Trip.com 寫營業時間 11:00–22:00（2026/12/9 查）。']},
        {title: '晚上自由活動', icon: '夜', time: '20:00–22:00', paras: ['行程表：20:30 Sai Kaew 火舞、繼續在 Baan Ploy Samed 用餐，或使用 Baan Ploy Sea 的飯店設施。', '飯店到 Sai Kaew Beach 約 1.2 km；晚上回程搭雙條車，上車前先講好價錢。']}
      ],
      tips: ['01:35 落地、03:00 上車，這天幾乎沒睡：車上和船上盡量補眠，飯店 15:00 才能正式入住。', '每人備 300 泰銖現金付國家公園門票。', '島上便利商店與 ATM 離飯店約 850 m，防曬、水、現金先帶好。', '島上移動靠雙條車：共乘到 Sai Kaew／Ao Phai 每人約 20–60 泰銖，沒有公告價，上車前先講好。'],
      pending: ['Na Dan 碼頭到飯店怎麼去（行程表寫「走路?」）', '包船在 Ban Phe 的哪一個碼頭上船']},
    {id: 'd13', date: '2026-12-13', title: '回曼谷・河岸晚餐', brief: '11:00 搭船、包車回曼谷；17:00 Supanniga 晚餐', sleep: 'ratchada', sun: '沙美島日出約 06:25・曼谷日落約 17:50',
      alertTitle: '回曼谷的路上會塞車',
      alerts: ['剛好碰到 Tomorrowland（全球前幾大的電音節）最後一天，回曼谷的路上會遇到封路，可能要繞路、塞車，就趁機在車上補眠。'],
      context: 'Tomorrowland Thailand 在 12/11–13 於春武里府 Bang Lamung 的 Wisdom Valley 舉行（芭達雅近郊），從羅勇回曼谷的公路會經過這一帶。春武里警方 11/30 公布的交通計畫是：相關道路禁止路邊停車、暫時封閉 Nong Mai Kaeo 交流道後接 36 號公路的迴轉道，並請走 36 號、331 號公路的車多留時間；沒有查到整條公路封閉的公告（2026/12/9 查詢）。',
      summary: '11:00 從 Na Dan 碼頭搭船回 Ban Phe，接著搭包車回曼谷，到 Ratchada Retreat 放行李。17:00 全團在 Supanniga Eating Room Tha Tien 晚餐（已付訂金，都要到），20:45 河畔有煙火。回曼谷的路上會遇到 Tomorrowland 的管制，可能塞車。',
      steps: [
        {title: '退房，到 Na Dan 碼頭', icon: '步', time: '11:00 前', driver: ['nadan'], paras: ['Baan Ploy Sea 12:00 前退房。11:00 開船，抓 10:30 前離開飯店（推估：到碼頭約 1 km）。']},
        {title: 'Na Dan 碼頭 → Ban Phe（搭船）', icon: '船', time: '11:00–11:20', paras: ['船程 15–20 分鐘（行程表）。']},
        {title: 'Ban Phe → 曼谷住宿（包車）', icon: '車', time: '11:20–15:00', driver: ['ratchada'], paras: ['行程表：包車車程 3 小時，到曼谷的住宿放行李。Ratchada Retreat 15:00 後才能入住。', '路上會經過 Tomorrowland 會場附近，可能繞路、塞車；上車前一樣先確認車牌。']},
        {title: '自由活動＆交通時間緩衝', icon: '休', time: '15:00–17:00', paras: ['行程表：如果有時間可以去 ICONSIAM 逛街。', '17:00 要到 Supanniga。從住宿搭 MRT 過去約 50 分鐘（走到 Phra Ram 9 站 10–12 分鐘、藍線直達 Sanam Chai 約 25 分鐘、再走約 10 分鐘，推估），16:00 前要出門；包車晚到的話這段空檔就沒有了。']},
        {place: 'supanniga'}, {place: 'memorial'}, {place: 'iconsiam'},
        {title: '回住宿', icon: '夜', driver: ['ratchada'], paras: ['MRT Sanam Chai 搭藍線直達 Phra Ram 9（11 站，約 25 分鐘），出站走 10–12 分鐘。MRT 約營運到 24:00，抓 23:00 前進站。']}
      ],
      tips: ['晚餐有付訂金，全員都要到（行程表）。', '餐廳在臥佛寺旁、離大皇宮很近：12/12 彩排時那一帶封過路，12/13 有沒有管制沒有查到公告（2026/12/9 查詢），搭 MRT 最不受影響。', '大皇宮和玉佛寺 12/12–12/20 休館，這趟沒有排。'],
      pending: ['包車如果晚到，是先回住宿放行李還是直接去晚餐']},
    {id: 'd14', date: '2026-12-14', title: '寺廟・Siam', brief: '早上臥佛寺、鄭王廟（遮肩遮膝），下午逛 Siam，19:00 建興酒家', sleep: 'ratchada', sun: '日落約 17:50',
      alertTitle: '早上參觀寺廟：遮肩遮膝',
      alerts: ['早上參觀寺廟：不能穿無袖、短褲、短裙，肩膀和膝蓋要遮住。', '剛好遇到泰國國喪期間，去寺廟這類地方建議穿素一點。', '只有早上有服裝規定，可以帶件外套或長裙套著；下午到晚餐都沒有服裝規定。'],
      summary: '早上從住宿搭 MRT 到臥佛寺，再從 Tha Tien 碼頭搭渡輪到對岸的鄭王廟。午餐自理，下午逛 Siam Square、Siam Paragon、Siam Center，走空橋到 CentralWorld。19:00 全團在建興酒家（Siam Square One 4 樓）晚餐，已訂位。',
      steps: [
        {title: '早餐', icon: '食', paras: ['行程表：路上可以在 7-11 買早餐（有泰式烤吐司這類）。', '行程表提到 OPENPOINT 在泰國也可以累積點數，怎麼用主辦會再說。']},
        {title: '住宿 → 臥佛寺', icon: '車', time: '約 08:00 起', paras: ['從住宿走到 MRT Phra Ram 9 站（10–12 分鐘），搭藍線直達 Sanam Chai（11 站，約 25 分鐘），出站走 5–10 分鐘就到臥佛寺。', 'MRT 可以直接刷感應信用卡進出站。']},
        {place: 'watpho'},
        {title: '臥佛寺 → 鄭王廟（渡輪）', icon: '船', paras: ['逛完臥佛寺走到 Tha Tien 碼頭（N8），搭渡輪過河，幾分鐘就到對面的鄭王廟。渡輪現場付現金泰銖。']},
        {place: 'watarun'},
        {title: '午餐自理、下午自由逛', icon: '食', time: '12:00–19:00', paras: ['行程表：午餐大家自行選擇；下午在 Siam Square、Siam Paragon、Siam Center，走空橋到 CentralWorld。', '從鄭王廟直接去 Siam：搭渡輪回 Tha Tien，走到 MRT Sanam Chai，搭 5 站到 Si Lom，轉 BTS Sala Daeng 搭 2 站到 Siam；或直接叫車（推估）。', '搭手扶梯請站好，不要靠在旁邊：泰國的手扶梯比較快，扶手也比較矮（行程表提醒）。']},
        {place: 'banthat'}, {place: 'paragon'}, {place: 'central'}, {place: 'bigc'}, {place: 'somboon'},
        {title: '晚餐後', icon: '夜', time: '21:00 起', driver: ['ratchada'], paras: ['行程表：想繼續逛的話 CentralWorld 開到 22:00，有些按摩店開到 24:00，也可以去旁邊的酒吧續攤。', '回住宿：BTS Siam 搭 4 站到 Asok，轉 MRT Sukhumvit 搭 2 站到 Phra Ram 9。BTS、MRT 約營運到 24:00，抓 23:00 前進站，不然就叫車。']}
      ],
      tips: ['大皇宮和玉佛寺 12/12–12/20 休館（媒體報導皇室事務局 12/8 公告），就在臥佛寺隔壁，不用繞過去；行程表也沒有排。', '寺廟門票和渡輪都收現金：臥佛寺 300、鄭王廟 200 泰銖，再帶一些零錢。', '只有早上有服裝規定：想換短褲、短裙的可以帶著，逛完寺廟再換。', '路上主動搭話說某個景點今天沒開、要帶你去別處的人不要理。'],
      pending: ['早上集合出門的時間（行程表的格子從 08:00 左右開始）']},
    {id: 'd15', date: '2026-12-15', title: '唐人街・Sukhumvit', brief: '09:30 集合；金佛寺和晚餐都有服裝規定，帶護照', sleep: 'ratchada', sun: '日落約 17:50',
      alertTitle: '寺廟和晚餐都有服裝規定',
      alerts: ['寺廟：一樣要遮住肩膀和膝蓋。', '晚餐餐廳：不能穿短褲、運動褲、海灘裝，也不能穿夾腳拖。', '入場可能會查證件，記得帶護照；背包也不要帶太大的。'],
      context: '12/15–19 是詩麗吉王太后的皇家火化儀式期間。彩排日大皇宮、Sanam Luang 一帶封閉了多條道路；儀式當天的管制範圍沒查到官方公告（2026/12/9 查詢）。這天的行程在唐人街和 Sukhumvit，不在 Sanam Luang 旁邊；搭 MRT 不受道路管制影響。',
      summary: '09:30–10:00 集合前往嵩越路（Song Wat），和唐人街一帶自由逛到 12:45，接著參觀金佛寺。下午到 Terminal 21 自由逛、按摩，16:30 到 Benjakitti 森林公園看夕陽，18:30 全團在 Lamaya Bangkok 晚餐（有火舞秀和 Live Band，有服裝規定）。之後 EmQuartier／EmSphere 自由逛，再回住宿。',
      steps: [
        {title: '集合前往嵩越路（Song Wat）', icon: '車', time: '09:30–10:00', paras: ['集合地點和交通方式行程表沒有寫，以主辦通知為準。', '搭捷運的話：MRT Phra Ram 9 搭藍線到 Wat Mangkon（9 站，約 20 分鐘），1 號出口走約 10 分鐘。']},
        {place: 'songwat'}, {place: 'traimit'},
        {title: '金佛寺 → Terminal 21', icon: '車', time: '13:30–14:00', paras: ['MRT Hua Lamphong（從金佛寺走約 5 分鐘）搭藍線 6 站到 Sukhumvit，出站就是 Terminal 21。']},
        {place: 'terminal'}, {place: 'benjakitti'}, {place: 'lamaya'},
        {title: '晚餐後：EmQuartier／EmSphere 自由逛', icon: '夜', time: '21:00 起', paras: ['從 Lamaya 沿 Soi 24 往北走約 10 分鐘到 BTS Phrom Phong，兩間百貨都在站旁。這天是週二，兩間都開到 22:00，晚餐 21:00 結束的話大約剩 1 小時。']},
        {place: 'emsphere'}, {place: 'emquartier'},
        {title: '回住宿', icon: '夜', driver: ['ratchada'], paras: ['BTS Phrom Phong 搭 1 站到 Asok，轉 MRT Sukhumvit 搭 2 站到 Phra Ram 9。BTS、MRT 約營運到 24:00，抓 23:00 前進站，不然就叫車。']}
      ],
      tips: ['整天不回住宿：出門就穿長褲或過膝長裙、有袖上衣和不是夾腳拖的鞋，金佛寺和晚餐都符合。', '護照整天帶在身上（晚餐入場可能查證件），收在貼身的小包裡；背包不要帶太大的。', '午餐可以在唐人街邊逛邊吃，或到 Terminal 21 的 5 樓 Pier 21 美食街。', '最後一晚：先把退稅單與護照整理好，隔天直接帶去機場。'],
      pending: ['集合地點、怎麼去 Song Wat']},
    {id: 'd16', date: '2026-12-16', title: '回程', brief: '早上自由活動，10:30 起往機場，14:05 起飛', sleep: null,
      alertTitle: '泰國特別公休日，提早去機場',
      alerts: ['這天剛好是泰國的特別公休日，去機場會多留一點交通時間。', '行程表寫 10:30 起從住宿出發；前一天會再確認隔天的移動，可能不能太晚。'],
      context: '12/16 是詩麗吉王太后皇家火化儀式當天（16:30 在大皇宮旁的 Sanam Luang），泰國內閣 11/10 核定為特別公休日，駐泰辦事處官網也把這天列為休假日；有報導說銀行也休息。百貨、捷運當天有沒有調整，沒有查到公告（2026/12/9 查詢）。',
      summary: '早上自由活動，也可以睡晚一點直接去機場。Ratchada Retreat 11:00 前退房，行程表寫 10:30 起從住宿出發往蘇凡納布機場，搭 14:05 的 CI832 回桃園。這天是泰國特別公休日，出發時間前一天會再確認。',
      steps: [
        {title: '早上自由活動', icon: '休', paras: ['行程表：早上自由活動，也可以睡晚一點直接去機場。', '百貨多半 10:00 才開門，出發前來不及逛；要買東西請排在前幾天。']},
        {title: '退房、前往機場', icon: '車', time: '10:30 起', driver: ['airport'], paras: ['Ratchada Retreat 11:00 前退房。行程表寫 10:30 起從住宿出發；這天是泰國特別公休日，前一天會再確認，可能要更早。', '怎麼去機場行程表沒有寫；搭包車的話一樣先確認車牌。']},
        {place: 'airport'},
        {title: 'CI832 起飛', icon: '機', time: '14:05', paras: ['中華航空 CI832，18:40 抵達桃園第一航廈。']}
      ],
      tips: ['前一晚先把行李收好，退稅單、護照、P.P.10 表單放隨身。', '要辦退稅的人，機場那邊多抓 30 分鐘；退稅商品不要在驗貨前就封箱託運。'],
      pending: ['從住宿出發的確切時間（前一天確認）', '去機場的交通方式']}
  ],

  quick: [
    {title: '緊急電話', text: '觀光警察 1155・救護 1669', action: 'sos'},
    {title: '給司機看', text: '泰文地址放大顯示', action: 'driver'},
    {title: '匯率換算', text: '泰銖 ↔ 台幣、多人分攤', action: 'money'},
    {title: '泰語放大', text: '常用句指給對方看', action: 'thai'},
    {title: '落地流程', text: '01:35 抵達，03:00 上包車', href: '#info/arrive'},
    {title: '回住宿', tonight: true},
    {title: '捷運怎麼搭', text: '從住宿到各商圈', href: '#move/routes'},
    {title: '沙美島船班', text: '包船 12/12 07:00・12/13 11:00', href: '#move/boat'},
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
    {id: 'todo-airport', text: '算好自己到桃園機場的時間：行程表寫 20:00 在第一航廈 Check-in 櫃台集合（CI837 22:30 起飛）'},
    {id: 'todo-apps', text: '手機先裝好 Grab、Bolt 並註冊（實用資訊 › 建議先下載的 App 有下載連結）；Google 地圖先下載曼谷和沙美島的離線地圖'},
    {id: 'todo-prep', text: 'eSIM、旅平險、個人藥品、防曬、雨傘'},
    {id: 'todo-clothes', text: '衣服：12/14 早上（臥佛寺、鄭王廟）和 12/15（金佛寺）要遮肩遮膝、穿素一點；12/15 晚餐（Lamaya）不能穿短褲、運動褲、海灘裝、夾腳拖'},
    {id: 'todo-drinks', until: '2026-12-10', text: '晚上的飲料還沒點的人：回群組看訊息點完（主辦提醒 12/9 當天要點完）'},
    {id: 'todo-line', text: '加入泰國行的 Line 群'}
  ],

  move: [
    {id: 'routes', title: '從住宿出發', wide: true, cards: [
      {id: 'mrt-table', title: '從 Ratchada Retreat 搭捷運', sub: '起點：MRT 藍線 Phra Ram 9（BL20），步行約 10–12 分鐘',
        line: {name: 'MRT 藍線・往 Lak Song 方向', color: '#1f4fa3', stops: [
          {name: 'Phra Ram 9', note: '住宿・Central Rama 9', key: true}, {name: 'Phetchaburi'}, {name: 'Sukhumvit', note: '轉 BTS Asok・Terminal 21', key: true}, {name: 'Queen Sirikit', note: 'Benjakitti 森林公園'}, {name: 'Khlong Toei'}, {name: 'Lumphini'},
          {name: 'Si Lom', note: '轉 BTS Sala Daeng', key: true}, {name: 'Sam Yan', note: 'Banthat Thong'}, {name: 'Hua Lamphong', note: '金佛寺', key: true}, {name: 'Wat Mangkon', note: '唐人街・Song Wat', key: true}, {name: 'Sam Yot'}, {name: 'Sanam Chai', note: '臥佛寺・Supanniga', key: true}]},
        table: {head: ['目的地', '怎麼搭', '時間', '票價'], rows: [
          ['Sanam Chai（12/13 Supanniga、12/14 臥佛寺）', '藍線往 Lak Song 方向直達，11 站，不用轉車', '約 25 分鐘', '約 42 泰銖'],
          ['Wat Mangkon（12/15 Song Wat、唐人街）', '藍線直達，9 站', '約 20 分鐘', '17–44 泰銖之間'],
          ['Hua Lamphong（12/15 金佛寺）', '藍線直達，8 站', '約 18 分鐘', '17–44 泰銖之間'],
          ['Sukhumvit／Asok（12/15 Terminal 21）', '藍線 2 站到 Sukhumvit', '約 5 分鐘', '約 20 泰銖'],
          ['Phrom Phong（12/15 Lamaya、EmSphere、EmQuartier）', 'MRT 到 Sukhumvit，轉 BTS Asok 往 Kheha 方向 1 站', '約 20 分鐘', 'MRT＋BTS 分開買'],
          ['Siam（12/14 Paragon、CentralWorld、建興酒家）', 'MRT 到 Sukhumvit，轉 BTS Asok 往 Khu Khot 方向 4 站', '約 25–30 分鐘', 'MRT＋BTS 分開買']]},
        warn: '行車時間以每站約 2 分鐘推估，不含走到車站與等車；實際請用 Google 地圖查。'}
    ]},
    {id: 'rail', title: '捷運 MRT／BTS', cards: [
      {id: 'mrt', title: 'MRT（地鐵）', facts: [['付款', '可直接刷感應信用卡（Visa／Mastercard／銀聯）進出站'], ['票價', '17–44 泰銖'], ['營運', '約 06:00–24:00']], tips: ['一人一卡，不能一張卡刷多人；進站、出站要刷同一張卡，不然會被收罰款票價。', '進站要過安檢門，大包包可能被要求打開。']},
      {id: 'bts', title: 'BTS（空鐵）', facts: [['付款', '不能刷信用卡（多數資料；有一篇說部分車站可以，以現場為準）；買單程票或 Rabbit 卡'], ['票價', '約 17–65 泰銖'], ['營運', '約 06:00–24:00']], tips: ['售票機多半只收硬幣或小鈔，人多時直接到櫃台買。', 'MRT 與 BTS 是不同系統，轉乘要出站重新買票。', '深夜回程抓 23:00 前進站。']}
    ]},
    {id: 'car', title: '叫車與包車', cards: [
      {id: 'grab', title: 'Grab／Bolt', paras: ['兩個 App 都能用。Bolt 通常便宜兩三成，Grab 車多、較穩定；尖峰與下雨會加價。'], tips: ['沒有包車的時段才需要自己叫車：15 人要分 4 台一般車，或叫 2–3 台大車（GrabVan／6 人座）。', '上車地點選好找的大門或 7-Eleven，司機比較不會迷路。', '路邊計程車請司機跳表（meter）；不跳表就換一台。']},
      {id: 'van', title: '包車：淘泰朗（全團分 3 台）', sub: '主辦 12/9 通知', paras: ['包車訂的是淘泰朗，全團分成 3 台車。上車前先確認車牌再上車。'], facts: [['車行', '淘泰朗；有泰國公司登記，也在泰國陸運局的持照廂型車業者名單上'], ['行程表上的包車', '12/12 03:00–06:30 機場 → Ban Phe 碼頭；12/13 11:20–15:00 Ban Phe → 曼谷住宿（車程 3 小時）。12/16 住宿 → 機場，行程表沒有寫交通方式'], ['曼谷 ↔ Ban Phe', '單程約 2.5–3.5 小時，尖峰更久']], tips: ['各車的車牌、司機與集合地點以群組通知為準。', '12/13 回曼谷會遇到 Tomorrowland 最後一天的封路，可能要繞路、塞車。', '12/16 是泰國特別公休日，去機場會多留交通時間。']}
    ]},
    {id: 'boat', title: '沙美島船班', cards: [
      {id: 'charter', title: '這趟搭的船：包船', sub: '主辦行程表',
        boards: [{title: 'CHARTER・這趟的包船', rows: [['07:00', 'Ban Phe → Na Dan 碼頭', '12/12（六）'], ['11:00', 'Na Dan 碼頭 → Ban Phe', '12/13（日）']]}],
        facts: [['12/12 去程', '07:00–07:30 Ban Phe Pier → Na Dan 碼頭'], ['12/13 回程', '11:00–11:20 Na Dan 碼頭 → Ban Phe Pier，船程 15–20 分鐘'], ['下船後', '12/12 到飯店約 1 km，行程表寫「走路?」；12/13 上岸後直接搭包車回曼谷']],
        tips: ['包船已經訂好（主辦 12/9 通知）。', '行程表只寫 Ban Phe Pier，沒有寫是哪一個碼頭；跟著包車司機走。', '12/13 抓 10:30 前離開飯店，11:00 前到 Na Dan 碼頭（推估）。']},
      {id: 'hotel-boat', title: 'Baan Ploy Sea 接駁船', sub: 'Ban Phe 的 Ao Prao Pier ↔ 沙美島',
        boards: [{title: 'DEPARTURES・Ban Phe → 沙美島', rows: [['11:00', '沙美島 Baan Ploy Sea', '首班'], ['13:30', '沙美島 Baan Ploy Sea', ''], ['16:00', '沙美島 Baan Ploy Sea', '末班']]}, {title: 'DEPARTURES・沙美島 Na Dan → Ban Phe', rows: [['10:00', 'Ao Prao Pier', '首班'], ['12:30', 'Ao Prao Pier', ''], ['15:00', 'Ao Prao Pier', '末班']]}],
        facts: [['去程', '11:00／13:30／16:00'], ['回程', '10:00／12:30／15:00（Na Dan 碼頭 → Ao Prao Pier）'], ['船資', '來回成人 340 泰銖、5–11 歲 170 泰銖'], ['包快艇', '單程每艘：1–6 人 2,500 泰銖；7–18 人 5,000 泰銖。Ao Prao Pier 開到 Na Dan 碼頭，飯店提供碼頭到飯店的接送'], ['碼頭電話', '+66 38 651 134'], ['碼頭停車', '住客每車每晚 100 泰銖']],
        tips: ['出發前 30 分鐘到碼頭報到。', '回程提前 30 分鐘在飯店大廳等。'], warn: '這趟搭的是主辦訂的包船，不是這班接駁船；這張卡留著當備案參考。時刻與價格在 2026/12/9 對過飯店官網。', links: [['官方船班', 'https://www.baanploysea.com/transportation/'], ['Ao Prao Pier 位置', 'https://goo.gl/maps/q6UnTsFds2mRZZme7']]},
      {id: 'public-boat', title: '公船與快艇', sub: 'Nuan Thip 碼頭 ↔ Na Dan 碼頭',
        facts: [['公船', '班次和票價各來源不一：11 月查到的是約每小時一班、單程 50 泰銖；2026/12/9 查線上訂票網站列的是 10:00／11:30／14:15／17:00、單程 170 泰銖。以碼頭現場為準'], ['末班', '16:00–18:00 之間，各來源不一，再確認'], ['快艇', '無固定班次，10 人分攤約每人 250 泰銖']],
        tips: ['公船是船滿才開，時刻只能參考。', 'SEAQUEEN The Pool 離 Na Dan 碼頭近，搭公船最順。']},
      {id: 'island', title: '島上交通與門票', facts: [['雙條車', '共乘到 Sai Kaew／Ao Phai 每人約 20–60 泰銖；包車到南部海灘 200–600 泰銖'], ['租機車', 'Na Dan 碼頭附近每日約 400 泰銖起'], ['國家公園門票', '外國成人 200 或 300 泰銖，請備 300 泰銖現金']], tips: ['雙條車沒有公告價，上車前先講好。', '島上路陡且多沙，不熟機車不要騎。']}
    ]},
    {id: 'airport', title: '機場', cards: [
      {id: 'flights', title: '班機', sub: '中華航空・桃園 TPE 第一航廈 ↔ 蘇凡納布 BKK',
        boards: [{title: 'FLIGHTS・中華航空', rows: [['22:30', 'CI837 → 曼谷 BKK', '12/11 桃園 T1'], ['14:05', 'CI832 → 桃園 TPE', '12/16 BKK']]}],
        facts: [['去程 CI837', '12/11（五）22:30 桃園起飛 → 12/12（六）01:35 抵達曼谷'], ['回程 CI832', '12/16（三）14:05 曼谷起飛 → 18:40 抵達桃園']],
        tips: ['時間皆為當地時間，曼谷比台灣慢 1 小時。', '班表在 2026/12/9 對過：CI837 22:30／01:35（Trip.com）、CI832 14:05／18:40（Trip.com、FlightStats），都是當週每天的表定時間；出發當天再看一次班機動態。', '電子機票已經發在群組。', '去程：行程表寫 20:00 在桃園機場第一航廈的 Check-in 櫃台集合；12/9 通知說的是各自抓時間到機場，掛行李的時間也要算進去。20:00 前到就兩邊都符合。', '行程表：起飛前 3 小時也可以在機場捷運的台北車站或新北產業園區站領機票、託運行李。', '回程：行程表寫 10:30 起從住宿出發。12/16 是泰國特別公休日，前一天會再確認，可能要更早。'],
        links: [['CI837 班機動態', 'https://www.flightaware.com/live/flight/CAL837'], ['CI832 班機動態', 'https://www.flightaware.com/live/flight/CAL832']]},
      {id: 'bkk', title: '蘇凡納布機場 BKK', facts: [['從 Ratchada 搭車', '不塞車推估 40–60 分鐘；尖峰（07:00–09:30、16:00–19:00）可能加倍'], ['大眾運輸', 'MRT 轉機場快線約 35–50 分鐘（帶行李較辛苦）'], ['建議', '起飛前 3–4 小時從住宿出發'], ['計程車', '機場排班跳表車另加 50 泰銖機場費與過路費']], tips: ['要退稅的人再多抓 30 分鐘。', '回程 12/16 班機 14:05 起飛；行程表寫 10:30 起從住宿出發，這天是泰國特別公休日，前一天會再確認。', '去程 12/12 凌晨 01:35 抵達，03:00 搭包車去 Ban Phe（3 台車，上車前確認車牌）。']}
    ]}
  ],

  info: [
    {id: 'before', title: '入境與出發前', cards: [
      {id: 'entry', title: '入境泰國', facts: [['簽證', '台灣護照免簽 30 天（2026/9/15 起由 60 天改為 30 天）'], ['護照', '效期 6 個月以上'], ['TDAC', '所有外國旅客必填、免費；抵達泰國前 3 天內線上填（這趟 12/12 抵達，12/9 起可以填），入境時出示系統確認信'], ['財力抽查', '入境時海關會隨機抽查；每人至少帶 2 萬泰銖或等值外幣現金（主辦 12/9 通知）']], warn: 'TDAC 只在官方網站 tdac.immigration.go.th 填寫，搜尋結果裡收費的都是代辦或仿冒網站。', links: [['TDAC 官方網站', 'https://tdac.immigration.go.th/arrival-card/#/home'], ['泰國觀光局入境說明', 'https://www.tattpe.org.tw/HowToGo.html']]},
      {id: 'weather', title: '天氣', sub: '主辦 12/9 通知', facts: [['氣溫', '很熱：白天大約 33–35°C，晚上也有 25–26°C 左右'], ['下雨', '可能會有陣雨，不會整天下；帶把傘，也可以拿來遮太陽'], ['沙美島', '海水約 28°C'], ['日出／日落', '約 06:30／17:50（曼谷與沙美島差不多）'], ['預報（12/9 查）', '沙美島 12/12 傍晚可能有雷陣雨、12/13 下午可能有小雨，之後轉晴；曼谷 12/15 晚上可能有陣雨。各家預報不太一致'], ['穿著', '短袖、透氣長褲或長裙；去寺廟要遮肩遮膝']], tips: ['記得多喝水、做好防曬；帽子、太陽眼鏡必備。', '白天熱、百貨與捷運冷氣強，帶一件薄外套。', '天黑得早：想看夕陽 17:15 前就要到位。'], warn: '出發前和當天請再看一次天氣預報。'},
      {id: 'apps', title: '建議先下載的 App', sub: '出發前在有 Wi-Fi 的地方先裝好、登入',
        apps: [
          {name: 'Grab', use: '叫車（行程表的交通方式有列）。先註冊、綁好信用卡', ios: 'https://apps.apple.com/tw/app/id647268330', android: 'https://play.google.com/store/apps/details?id=com.grabtaxi.passenger'},
          {name: 'Bolt', use: '叫車，通常比 Grab 便宜（行程表的交通方式有列）', ios: 'https://apps.apple.com/tw/app/id675033630', android: 'https://play.google.com/store/apps/details?id=ee.mtakso.client'},
          {name: '中華航空', use: '線上報到、看班機動態（CI837／CI832）', ios: 'https://apps.apple.com/tw/app/id1093021450', android: 'https://play.google.com/store/apps/details?id=com.chinaairlines.mobile30'},
          {name: 'OPENPOINT（選用）', use: '行程表提到在泰國的 7-11 也可以累積點數；怎麼用主辦會再說', ios: 'https://apps.apple.com/tw/app/id1014238801', android: 'https://play.google.com/store/apps/details?id=tw.net.pic.m.openpoint'}
        ],
        tips: ['Grab 和 Bolt 註冊要收簡訊驗證碼，在台灣先註冊好；到泰國如果把台灣的 SIM 卡換掉，就收不到驗證簡訊。', 'Google 地圖先下載曼谷和沙美島的離線地圖，Google 翻譯先下載泰文離線語言包。', '入境卡 TDAC 不用裝 App，直接在官方網站填（見上面的「入境泰國」）。', '商店連結在 2026/12/9 逐一查過 App Store 和 Google Play 的頁面，名稱和開發者都對得上。']},
      {id: 'power', title: '電壓與插座', paras: ['220V／50Hz。台灣兩扁腳插頭通常可以直接插，但電器本身要支援 220V（手機、筆電充電器一般都支援；吹風機、離子夾要看標示）。']}
    ]},
    {id: 'arrive', title: '落地曼谷流程', checklist: [
      {id: 'arr-1', text: '下機前：把 TDAC 確認信截圖存在手機（不要依賴網路），護照拿在手上'},
      {id: 'arr-2', text: '跟著 Immigration 指標走到入境審查，排外國護照櫃台；出示護照與 TDAC，可能被問住宿、回程機票與現金'},
      {id: 'arr-3', text: '領行李：看螢幕找 CI837 的行李轉盤，確認件數'},
      {id: 'arr-4', text: '海關：沒有要申報的東西走綠色通道'},
      {id: 'arr-5', text: '出關後在入境大廳（2 樓）可以換泰銖：沙美島幾乎都付現金，渡輪和有些店家只收泰銖，身上泰銖不夠的先換一些，其餘回曼谷再換'},
      {id: 'arr-6', text: '上網：開啟 eSIM，或在入境大廳電信櫃台買 SIM；確認連得上再離開'},
      {id: 'arr-7', text: '找淘泰朗的包車司機：行程表排 03:00 出發，全團分 3 台車，集合地點與車牌以群組通知為準；在大廳內等、不要跟攬客的人走'},
      {id: 'arr-8', text: '上車前：先確認車牌，再點人數、點行李件數，上廁所、買水'},
      {id: 'arr-9', text: '上車後：跟司機確認目的地是 Ban Phe 的碼頭，不是飯店（工具 › 給司機看 › Ban Phe 碼頭）；包船 07:00 開，行程表沒有寫是哪一個碼頭，以司機和主辦為準'}
    ]},
    {id: 'money', title: '錢與通訊', cards: [
      {id: 'cash', title: '匯率與現金', facts: [['匯率', '1 泰銖約 0.97 新台幣（2026/12/7 中價；近 30 天在 0.967–0.982 之間）'], ['心算', '泰銖價格幾乎等於台幣價格']], tips: ['入境時每人至少帶 2 萬泰銖或等值外幣現金，海關會隨機抽查（主辦 12/9 通知）。', '寺廟門票、渡船、雙條車、國家公園門票、夜市都收現金；渡輪和有些店家只收泰銖。', '市區換匯所匯率通常比機場好；Central Rama 9 就有。', '百貨、餐廳、MRT 可刷卡。']},
      {id: 'tip', title: '小費', paras: ['不是強制。餐廳帳單沒有服務費時留零錢或約一成；按摩每人 50–100 泰銖；行李員、司機 20–50 泰銖。']},
      {id: 'vat', title: 'VAT 退稅', facts: [['門檻', '同一家店、同一天滿 2,000 泰銖'], ['店內', '出示護照，索取 P.P.10 表單與稅務發票'], ['機場（未滿 20,000 泰銖）', '不用海關蓋章，過移民關後到 VAT Refund 辦公室領款'], ['機場（滿 20,000 泰銖）', '報到前先到海關檢查櫃台驗貨蓋章'], ['高價品', '單件 40,000 泰銖以上的珠寶、金飾、手錶、手機、筆電、包包等，過移民關後還要在退稅辦公室再驗一次，要放隨身'], ['領款', '退稅額 30,000 泰銖以內可領現金，超過只能退到信用卡']], tips: ['以上是機場官網的說明（2026/12/9 查）。', '購買後 60 天內離境才能退。', '要驗貨的商品不要先託運。'], links: [['機場官方說明', 'https://suvarnabhumi.airportthai.co.th/service/facility/detail/43']]}
    ]},
    {id: 'rules', title: '規定與禮儀', cards: [
      {id: 'temple', title: '寺廟服裝與禮儀', list: ['遮肩、遮膝：不穿無袖、短褲、短裙、破褲。', '泰國國喪期間，去寺廟這類地方建議穿素一點（主辦 12/9 通知）。', '12/14 早上去臥佛寺、鄭王廟，12/15 中午去金佛寺：出門就穿對，或帶件外套、長裙套著。12/14 只有早上有服裝規定。', '進殿脫鞋，穿好穿脫的鞋和襪子。', '不要用腳指向佛像，女性不碰觸僧侶。', '大皇宮和玉佛寺 12/12–12/20 休館，這趟沒有排。']},
      {id: 'dinner', title: '12/15 晚餐服裝', sub: 'Lamaya Bangkok・主辦 12/9 通知', list: ['餐廳是 Lamaya Bangkok（Sukhumvit Soi 24，18:30–21:00）。', '不能穿短褲、運動褲、海灘裝。', '不能穿夾腳拖。', '入場可能會查證件，記得帶護照。', '背包不要帶太大的。']},
      {id: 'alcohol', title: '酒類', facts: [['販售時段', '11:00–24:00（以前下午 14:00–17:00 的禁售已取消）'], ['年齡', '20 歲以上']], tips: ['午夜後商店不賣酒。', '12/15–19 皇家火化儀式期間會不會另外禁售，沒有查到官方公告（2026/12/9 查詢）；那幾天買不到不要意外。', '佛教節日與選舉日全國禁售；寺廟、公園內禁止飲酒。']},
      {id: 'vape', title: '電子菸與大麻', list: ['電子菸在泰國全面違法，攜帶入境、持有都會被罰，請不要帶。', '大麻自 2025 年 6 月起僅限醫療用途，購買需處方；公共場所吸食會被罰。', '任何大麻製品帶回台灣都是違法的，包含零食、飲料。'], warn: '買零食、飲料時留意包裝上的大麻葉圖案。'}
    ]},
    {id: 'emergency', title: '緊急聯絡', cards: [
      {id: 'numbers', title: '緊急電話', calls: true, facts: [['觀光警察（可說英文）', '1155'], ['救護車', '1669'], ['警察', '191'], ['消防', '199']], tips: ['遇到糾紛、被敲竹槓先打 1155。', '護照遺失：先到警局報案，再聯絡辦事處。']},
      {id: 'teco', title: '駐泰國台北經濟文化辦事處', facts: [['急難救助電話', '+66 81 666 4006'], ['總機電話', '+66 2 119 3555'], ['地址', '40/64 Vibhavadi-Rangsit 66, Laksi, Bangkok 10210'], ['外交部旅外急難專線', '台灣國內免付費 0800-085-095']], tips: ['急難救助電話限車禍、搶劫、被捕等緊急狀況使用。', '12/16 是泰國特別公休日，辦事處不上班（辦事處官網）。', '電話與地址在 2026/12/9 對過外交部領事事務局網頁。'], links: [['外交部領事事務局', 'https://www.boca.gov.tw/sp-foof-countrycp-03-24-dec45-03-1.html']]}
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
      {id: 'pack-apps', text: '手機裝好 Grab、Bolt（下載連結在「入境與出發前 › 建議先下載的 App」）；Google 地圖先下載曼谷與沙美島離線地圖'},
      {id: 'pack-temple', text: '寺廟用（12/14 早上臥佛寺、鄭王廟；12/15 金佛寺）：有袖上衣、過膝長褲或長裙，顏色素一點；或帶件外套、長裙套著'},
      {id: 'pack-dinner', text: '12/15 晚餐（Lamaya）：不能穿短褲、運動褲、海灘裝、夾腳拖，要帶一雙不是夾腳拖的鞋；包包帶小一點的'},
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
