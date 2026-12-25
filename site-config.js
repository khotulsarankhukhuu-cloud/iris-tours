/**
 * ============================================================================
 *  IRIS TOURS MONGOLIA — SINGLE SITE CONFIGURATION FILE
 * ============================================================================
 *  Edit destinations, tour itineraries, team members, contact details,
 *  and website headlines right here in this one file. Save and refresh your
 *  browser to see your changes immediately.
 *
 *  QUICK TIPS FOR EDITING:
 *  - Keep quotes ('...') around text and commas (,) after each item.
 *  - For fields with { en: '...', ja: '...', mn: '...' }, you can update each
 *    language separately, OR replace the whole { ... } with a single string
 *    like 'My New Title' and it will work across all languages automatically.
 *  - Image paths point to files inside the "images/" or "assets/" folders.
 * ============================================================================
 */

window.IRIS_SITE_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. BUSINESS, BRAND & CONTACT INFORMATION
   * -------------------------------------------------------------------------- */
  business: {
    brandName: 'IRIS TOURS',
    logoPath: 'assets/aistudio/iris_logo-01_a187886a.png',
    operatorTag: {
      en: 'Iris Tours LLC · Licensed Tour Operator (Est. 2000)',
      ja: 'アイリスツアーズ（IRIS TOURS Co., Ltd）· 2000年11月設立',
      mn: 'Айрис Турс ХХК (IRIS TOURS) · 2000 онд байгуулагдсан'
    },
    email: 'info@iristours.mn',
    secondaryEmail: 'ninjind@gmail.com',
    // Deployed Google Apps Script Web App URL (logs to Google Sheet & emails all 3 addresses)
    inquiryWebhookUrl: 'https://script.google.com/macros/s/AKfycbwIsfKgkidlndqBWOqGhjdED52JzqR_kI8V_vzfFOZvSQ5pyofPa_t1zgAPjZ89jNAa/exec',
    // All emails notified by Apps Script & used by the direct mailto fallback
    notificationEmails: [
      'info@iristours.mn',
      'ninjind@gmail.com',
      'khotul.sarankhukhuu@gmail.com'
    ],
    phone: '+976 11 315755 / +976 99117041 / +976 91917041',
    messaging: 'Line: Ninjin Iris · WeChat: +97699117041 · Viber: gninjin',
    messagingChannels: [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        handle: '+976 99117041',
        action: 'link',
        url: 'https://wa.me/97699117041'
      },
      {
        id: 'viber',
        label: 'Viber',
        handle: 'gninjin',
        action: 'link',
        url: 'viber://chat?number=%2B97699117041'
      },
      {
        id: 'line',
        label: 'Line',
        handle: 'Ninjin Iris',
        action: 'copy',
        // Optional: paste your official Line invite URL (e.g. https://line.me/ti/p/...) to open directly
        url: ''
      },
      {
        id: 'wechat',
        label: 'WeChat',
        handle: '+97699117041',
        action: 'copy',
        url: ''
      },
      {
        id: 'facebook',
        label: 'Facebook',
        handle: '@iristoursmongolia',
        action: 'link',
        url: 'https://www.facebook.com/iristoursmongolia'
      }
    ],
    facebookUrl: 'https://www.facebook.com/iristoursmongolia',
    websiteUrl: 'http://www.iristours.mn',
    touristPolicePhone: '+976 7010-8643',
    officeAddress: {
      en: 'Flower Hotel West Wing 100A, Zaluuchuud Street-1, Bayanzurkh District-18, Central Post Office-655/13, Ulaanbaatar 15160, Mongolia',
      ja: 'モンゴル国ウランバートル市 バヤンズルフ区18ホロー ザルーチュード通り1 フラワーホテル西棟100A (Central Post Office-655/13, Ulaanbaatar 15160)',
      mn: 'Монгол Улс, Улаанбаатар хот 15160, Баянзүрх дүүрэг 18-р хороо, Залуучуудын гудамж-1, Флавер зочид буудал баруун жигүүр 100A (Ш/Х 655/13)'
    },
    clipboardAddress: 'Central Post Office-655/13, Ulaanbaatar 15160, Flower Hotel West Wing 100A, Zaluuchuud street-1, Bayanzurkh district-18, Ulaanbaatar, MONGOLIA',
    officeCoords: {
      lat: 47.9246,
      lng: 106.9378
    },
    hours: {
      en: 'Monday – Friday: 09:00 – 18:00 · Saturday: 09:00 – 15:00 (Closed Sun & Holidays)',
      ja: '月〜金: 09:00〜18:00 · 土: 09:00〜15:00（日曜・祝日休業）',
      mn: 'Даваа – Баасан: 09:00 – 18:00 · Бямба: 09:00 – 15:00 (Ням, баярын өдөр амарна)'
    },
    specs: {
      registration: 'License ITO/1263',
      languages: 'Japanese (日本語), English, Mongolian',
      fleet: 'Jeep Safaris & Dedicated Tour Transport',
      safety: '24/7 Emergency Mobile (+976 99117041 / 91917041)'
    },
    footerCities: ['Ulaanbaatar', 'Gobi', 'Khuvsgul', 'Altai']
  },

  /* --------------------------------------------------------------------------
   * 2. CURRENCY CONVERTER & LOCAL STEPPE BENCHMARKS
   * -------------------------------------------------------------------------- */
  pricing: {
    // Exchange rates from 1 unit of foreign currency to Mongolian Tugrik (MNT ₮)
    mntExchangeRates: {
      USD: 3450,
      EUR: 3750,
      GBP: 4420,
      CNY: 485,
      JPY: 23,
      KRW: 2.55
    },
    // Steppe Price Benchmarks shown inside the Currency Converter card
    benchmarks: {
      buuz: '12,000 ₮ (~$3.50)',
      horse: '35,000 ₮ (~$10.00)',
      cashmere: '140,000 ₮ (~$40.00)'
    }
  },

  /* --------------------------------------------------------------------------
   * 3. HERO PANORAMIC SLIDESHOW
   * -------------------------------------------------------------------------- */
  heroSlides: [
    {
      id: 'orkhon-steppe',
      image: 'images/hero_mongolia_steppe_ger_1793030051006.jpg',
      coords: '47.197° N, 102.842° E',
      region: { en: 'Orkhon Valley', ja: 'オルホン渓谷', mn: 'Орхоны хөндий' },
      title: {
        en: 'Orkhon Valley UNESCO World Heritage',
        ja: 'オルホン渓谷（ユネスコ世界文化遺産）',
        mn: 'Орхоны хөндий (ЮНЕСКО-гийн Дэлхийн өв)'
      },
      caption: {
        en: 'Where nomadic life remains unbroken after three millennia.',
        ja: '三千年もの間、自然と調和してきた遊牧の暮らし。',
        mn: 'Гурван мянган жилийн турш тасралтгүй үргэлжилсэн нүүдлийн амьдрал.'
      },
      alt: 'Traditional white felt ger yurt nestled along a meandering river in the green Mongolian steppe'
    },
    {
      id: 'gobi-cliffs',
      image: 'images/dest_gobi_flaming_cliffs_1793030051725.jpg',
      coords: '44.148° N, 103.715° E',
      region: { en: 'South Gobi', ja: '南ゴビ砂漠', mn: 'Өмнөговь' },
      title: {
        en: 'Bayanzag Flaming Cliffs & Singing Dunes',
        ja: 'バヤンザグの炎の崖と鳴砂の大砂丘',
        mn: 'Баянзагийн улаан цав ба Хонгорын элс'
      },
      caption: {
        en: 'Red sandstone canyons illuminated at dusk alongside Bactrian camel trails and towering dunes.',
        ja: '夕陽に燃える赤色砂岩の断崖と、悠久の時を刻むフタコブラクダの道。',
        mn: 'Нар жаргах үеийн улаан хадан цохио, тэмээн жингийн зам, дуут манхан.'
      },
      alt: 'Bayanzag Flaming Cliffs and Gobi Desert dunes glowing at sunset'
    },
    {
      id: 'khuvsgul-lake',
      image: 'images/dest_khuvsgul_lake_1793030053547.jpg',
      coords: '51.100° N, 100.500° E',
      region: { en: 'Northern Taiga', ja: '北部タイガ', mn: 'Хөвсгөлийн хөвч' },
      title: {
        en: 'Lake Khuvsgul & Reindeer Herders',
        ja: '青い真珠・フブスグル湖とツァータンの森',
        mn: 'Хөвсгөл нуур ба цаатан зон олны өлгий'
      },
      caption: {
        en: 'Crystal alpine waters bordered by Siberian larch forests and high-altitude taiga trails.',
        ja: '透明度20mを誇る古代湖と、トナカイと共に暮らすツァータン族の聖域。',
        mn: 'Тунгалаг цэнхэр мандал, шинэсэн хөвч тайга, цаа бугын жим.'
      },
      alt: 'Crystal clear waters of Lake Khuvsgul surrounded by Siberian larch forest and snow-dusted peaks'
    },
    {
      id: 'altai-eagles',
      image: 'images/culture_eagle_hunter_altai_1793030054485.jpg',
      coords: '49.146° N, 87.818° E',
      region: { en: 'Western Altai', ja: '西アルタイ山脈', mn: 'Баруун Алтай' },
      title: {
        en: 'Altai Tavan Bogd & Eagle Falconers',
        ja: 'アルタイ最高峰と騎馬イヌワシ鷹匠',
        mn: 'Алтай Таван Богд ба бүргэдчид'
      },
      caption: {
        en: 'Glacial 4,000m mountain passes and a 4,000-year living tradition of Kazakh golden eagle hunting.',
        ja: '4,000m級の氷河峰と、4,000年受け継がれるカザフ族の伝統的な鷹狩り。',
        mn: 'Мөнх цаст 4000м оргилууд ба 4000 жилийн түүхтэй бүргэдийн ангийн өв соёл.'
      },
      alt: 'Kazakh eagle hunter on horseback holding a golden eagle in the rugged Altai mountains'
    },
    {
      id: 'ger-hearth',
      image: 'images/culture_ger_interior_nomad_1793030054349.jpg',
      coords: '47.986° N, 107.458° E',
      region: { en: 'Living Heritage', ja: '遊牧の暮らし', mn: 'Нүүдлийн соёл' },
      title: {
        en: 'Inside the Nomadic Felt Ger',
        ja: '手彫りの柱と温かいおもてなしのゲル',
        mn: 'Монгол гэрийн дулаан илч ба зочломтгой ёс'
      },
      caption: {
        en: 'Carved wooden pillars, warm hearth stoves, and steaming bowls of salted milk tea.',
        ja: '色彩豊かな伝統装飾と暖炉の温もり、旅人を迎える熱いスーテイ・ツァイ。',
        mn: 'Сийлбэртэй модон багана, гал голомт, халуун сүүтэй цайны зочлол.'
      },
      alt: 'Authentic warm interior of a traditional Mongolian ger with carved wooden pillars and central stove'
    }
  ],

  /* --------------------------------------------------------------------------
   * 4. TOUR DESTINATIONS (5 REGIONS)
   *    Allowed region keys for filters:
   *    'Gobi', 'Khuvsgul', 'Altai', 'Central Steppe', 'Capital & East'
   * -------------------------------------------------------------------------- */
  destinations: [
    {
      id: 'gobi-desert',
      name: 'Bayanzag & The Great Gobi',
      mongolianName: 'Баянзаг · Өмнөговь',
      japaneseName: 'バヤンザグと大ゴビ砂漠',
      region: 'Gobi',
      tagline: {
        en: 'Cradle of dinosaur fossils, singing sand dunes, and camel caravans',
        ja: '恐竜化石の聖地、鳴砂のバヤンザグとフタコブラクダのキャラバン',
        mn: 'Үлэг гүрвэлийн олдворт өлгий нутаг, дуут манхан, тэмээн жингийн зам'
      },
      description: {
        en: 'The Gobi is the fifth largest desert in the world, renowned for the fiery red sandstone cliffs of Bayanzag where Roy Chapman Andrews first discovered fossilized dinosaur eggs in the 1920s. Beyond the cliffs lie the soaring 300-meter Khongoryn Els singing sand dunes and the icy gorge of Yolyn Am.',
        ja: '世界第5位の広さを誇るゴビ砂漠。1920年代にロイ・チャップマン・アンドリュースが世界で初めて恐竜の卵の化石を発見したバヤンザグの赤い断崖（炎の崖）で知られます。300mに及ぶホンゴル砂丘の「歌う砂」や、真夏でも氷が残るヨリーン・アム峡谷が広がります。',
        mn: 'Дэлхийн тав дахь том цөл болох Говь нутаг нь 1920 онд Рой Чэпмэн Эндрюс үлэг гүрвэлийн өндөг анх олсон Баянзагийн улаан цаваараа дэлхийд алдартай. Түүнчлэн 300 метрийн өндөр Хонгорын дуут элс, зун ч мөстэй байдаг Ёлын амын хавцал энд оршино.'
      },
      image: 'images/dest_gobi_flaming_cliffs_1793030051725.jpg',
      highlights: {
        en: [
          'Sunset glow over Bayanzag Flaming Cliffs',
          'Climbing the Khongoryn Els Singing Sand Dunes',
          'Spotting bearded vultures in Yolyn Am Ice Canyon',
          'Two-humped Bactrian camel trekking with nomadic herders'
        ],
        ja: [
          'バヤンザグ（炎の崖）の夕暮れ時の赤熱した絶景',
          'ホンゴル砂丘（歌う砂丘）の稜線登頂と砂鳴り体験',
          'ヨリーン・アム氷峡谷でのヒゲワシ探索トレッキング',
          '遊牧民と巡る伝統のフタコブラクダ・トレッキング'
        ],
        mn: [
          'Баянзагийн улаан цавын нар жаргах үеийн үзэсгэлэн',
          'Хонгорын элсэн манхны дуут оргил руу авирах',
          'Ёлын амын сэрүүн хавцал, ооч сахалт тас шувууг харах',
          'Малчин айлын хоёр бөхт тэмээгээр жин тээх аялал'
        ]
      },
      bestSeason: { en: 'May to October', ja: '5月〜10月', mn: '5-р сараас 10-р сар' },
      terrain: {
        en: 'Red sandstone, sand dunes, gravel canyons, oasis steppes',
        ja: '赤色砂岩、大砂丘、岩石峡谷、オアシス草原',
        mn: 'Улаан цав, элсэн манхан, хад асга бүхий хавцал, говийн баянбүрд'
      },
      coordinates: { lat: 44.148, lng: 103.715 },
      travelDistanceKm: 650
    },
    {
      id: 'khuvsgul-lake',
      name: 'Khuvsgul Lake & Darkhad Taiga',
      mongolianName: 'Хөвсгөл Нуур · Дархад',
      japaneseName: 'フブスグル湖とダルハド・タイガ',
      region: 'Khuvsgul',
      tagline: {
        en: 'The crystal-clear Blue Pearl of Mongolia cradled in Siberian larch forests',
        ja: 'シベリアカラマツの森に抱かれたモンゴルの「青い真珠」',
        mn: 'Хөвч тайгаар хүрээлэгдсэн Монголын цэнгэг тунгалаг Хөх сувд'
      },
      description: {
        en: 'Containing 70% of Mongolia’s fresh water and nearly 1% of the world’s surface fresh water, Lake Khuvsgul is one of the oldest and purest alpine lakes on Earth. The surrounding deep taiga mountains are the ancestral homeland of the Tsaatan (Dukha) nomadic reindeer herders who migrate across the boreal forests.',
        ja: 'モンゴルの淡水の70％、世界の地表淡水の約1％をたたえるフブスグル湖は、世界で最も古く清らかな古代湖の一つです。湖を取り囲むタイガ山脈は、トナカイと共に森を移動しながら暮らすツァータン族（トゥハ族）の古くからの故郷です。',
        mn: 'Монгол орны цэвэр усны 70 хувь, дэлхийн гадаргын цэвэр усны 1 хувийг агуулдаг Хөвсгөл нуур нь дэлхийн хамгийн эртний, цэнгэг нууруудын нэг юм. Эргэн тойрны хөвч тайга нь цаа буга малладаг цаатан зон олны уугуул нутаг билээ.'
      },
      image: 'images/dest_khuvsgul_lake_1793030053547.jpg',
      highlights: {
        en: [
          'Pristine crystal-clear turquoise waters with 20m visibility',
          'Meeting Tsaatan nomadic reindeer herder families in the high taiga',
          'Kayaking, horse riding along rocky coves, and alpine wildflowers',
          'Khoridol Saridag mountain ridge trekking'
        ],
        ja: [
          '透明度20メートルを誇るエメラルドグリーンの湖水',
          '深きタイガの森でトナカイと暮らすツァータン族との出会い',
          '湖畔の乗馬トレッキングと原生林のカヤック体験',
          'ホリドル・サリダг山脈の尾根を望むトレイル'
        ],
        mn: [
          '20 метрийн гүн хүртэл нэвт харагдах тунгалаг хөх ус',
          'Өндөр уулын хөвч тайгад цаатан айлд зочлох',
          'Нуурын эрэг дагуу мориор аялах, завьтай аялал',
          'Хоридол сарьдаг уулын сүрлэг нуруугаар аялах'
        ]
      },
      bestSeason: {
        en: 'June to September (Ice Festival in March)',
        ja: '6月〜9月（3月は氷上フェスティバル）',
        mn: '6-р сараас 9-р сар (3-р сард Мөсний баяр)'
      },
      terrain: {
        en: 'Alpine lake, Siberian larch taiga, dolomite cliffs, boreal wetlands',
        ja: '高山古代湖、シベリアカラマツ原生林、岩壁、湿原',
        mn: 'Уулын тунгалаг нуур, шинэсэн хөвч тайга, доломит хадан цохио'
      },
      coordinates: { lat: 51.100, lng: 100.500 },
      travelDistanceKm: 820
    },
    {
      id: 'altai-mountains',
      name: 'Altai Tavan Bogd & Kazakh Eagle Hunters',
      mongolianName: 'Алтай Таван Богд · Баян-Өлгий',
      japaneseName: 'アルタイ・タヴァン・ボグドとイヌワシ鷹匠',
      region: 'Altai',
      tagline: {
        en: 'Glacial peaks, ancient petroglyphs, and 4,000-year falconry traditions',
        ja: '4,000m峰の氷河と4,000年受け継がれる騎馬イヌワシ狩猟文化',
        mn: 'Мөнх цаст оргилууд, эртний хадны сүг зураг, 4000 жилийн бүргэдийн ан'
      },
      description: {
        en: 'Western Mongolia is crowned by the snow-capped Altai Tavan Bogd peaks, reaching 4,374m at Khüiten Peak. Here in Bayan-Ölgii, Kazakh nomads maintain the UNESCO-recognized tradition of hunting on horseback with trained golden eagles across raw mountain passes and glacial valleys.',
        ja: 'モンゴル最高峰のフィティン峰（4,374m）を擁する西アルタイの秘境。バヤン・ウルギー県では、カザフ族の遊牧民がユネスコ無形文化遺産にも登録された「騎馬イヌワシ狩猟」の伝統を今なお受け継ぎ、氷河谷を駆け抜けます。',
        mn: 'Баруун Монголын Алтай Таван Богдын мөнх цаст ноён оргил Хүйтэн (4374м) сүндэрлэдэг. Баян-Өлгий аймагт казах түмэн морин дээрээс сургасан бүргэдээр ан хийх ЮНЕСКО-д бүртгэгдсэн эртний соёлоо хадгалан амьдарч байна.'
      },
      image: 'images/culture_eagle_hunter_altai_1793030054485.jpg',
      highlights: {
        en: [
          'Meeting authentic Berkutchi Kazakh golden eagle masters',
          'Hiking beside the massive Potanin Glacier and Mount Khüiten',
          'UNESCO Petroglyphic Complexes of the Mongolian Altai',
          'Staying in distinctive Kazakh yurts with intricate hand-embroidered tuskiiz'
        ],
        ja: [
          '本物のベルクッチ（カザフ族イヌワシ鷹匠）の達人と交流',
          'モンゴル最長19kmのポタニン氷河ハイキング',
          'ユネスコ世界遺産アルタイの岩絵群の鑑賞',
          '鮮やかな手刺繍トゥスキーズで彩られたカザフユルタ宿泊'
        ],
        mn: [
          'Эртний уламжлалт бүргэдчин казах анчидтай уулзах',
          'Монголын хамгийн урт Потанины мөсөн гол ба Хүйтэний оргил',
          'ЮНЕСКО-д бүртгэгдсэн Цагаан голын эртний хадны сүг зураг',
          'Гар хатгамал бүхий казан хээтэй өвөрмөц эсгий гэрт хоноглох'
        ]
      },
      bestSeason: {
        en: 'July to October (Golden Eagle Festival in Oct)',
        ja: '7月〜10月（10月上旬はイヌワシ祭り）',
        mn: '7-р сараас 10-р сар (10-р сард Бүргэдийн баяр)'
      },
      terrain: {
        en: 'Glaciated mountain massifs, high-altitude alpine tundra, rocky gorges',
        ja: '氷河山塊、高山ツンドラ、岩山渓谷',
        mn: 'Мөнх цэвдэгт цаст уулс, өндөр уулын тундр, хад асгат хавцал'
      },
      coordinates: { lat: 49.146, lng: 87.818 },
      travelDistanceKm: 1650
    },
    {
      id: 'orkhon-karakorum',
      name: 'Orkhon Valley & Ancient Karakorum',
      mongolianName: 'Орхоны Хөндий · Хархорин',
      japaneseName: 'オルホン渓谷と古代帝国カラコルム',
      region: 'Central Steppe',
      tagline: {
        en: 'The imperial heartland of Genghis Khan’s empire & UNESCO cultural basin',
        ja: 'チンギス・ハーンの大帝国中枢とユネスコ世界文化遺産の緑なす草原',
        mn: 'Эзэн Чингис хааны эзэнт гүрний нийслэл ба ЮНЕСКО-гийн соёлын өв'
      },
      description: {
        en: 'The cradle of nomadic civilization for over two millennia. In 1220, Genghis Khan decreed Karakorum as the capital of the Mongol Empire. Today, the majestic whitewashed walls and 108 stupas of Erdene Zuu Monastery stand on its grounds, surrounded by volcanic canyons and the roaring Orkhon Waterfall.',
        ja: '二千年にわたり遊牧文明の首都であり続けた聖地。1220年にチンギス・ハーンによって帝国首都と定められたカラコルム。現在は108の仏塔が並ぶエルデネ・ゾー寺院や、玄武岩の溶岩峡谷を落ちるオルホン滝が迎えます。',
        mn: 'Хоёр мянга гаруй жилийн турш нүүдэлчдийн төрт улсын өлгий байсан түүхт нутаг. 1220 онд Чингис хаан Их Монгол Улсын нийслэл Хархорум хотыг энд байгуулсан бөгөөд 108 суварга бүхий Эрдэнэ зуу хийд, Орхоны хүрхрээ сүндэрлэж байна.'
      },
      image: 'images/hero_mongolia_steppe_ger_1793030051006.jpg',
      highlights: {
        en: [
          'Erdene Zuu Monastery, the first Buddhist monastery in Mongolia (1586)',
          'Orkhon Waterfall (Ulaan Tsutgalan) plunging 20 meters into volcanic basalt',
          'Tsenkher natural geothermal hot springs under starry skies',
          'Horse riding through the endless emerald Orkhon river meadows'
        ],
        ja: [
          '1586年創建、モンゴル最古のチベット仏教寺院エルデネ・ゾー',
          '玄武岩の断崖から落ちる落差20メートルのオルホンの滝',
          '満天の星空の下で癒されるツェンヘルの天然露天温泉',
          'どこまでも続くエメラルド色のオルホン川流域での爽快乗馬'
        ],
        mn: [
          'Монголын анхны буддын шашны хийд Эрдэнэ зуу (1586 он)',
          'Галт уулын хүрмэн хадан дээгүүр 20 метр буух Улаан цутгалан',
          'Одон орон дор алжаал тайлах Цэнхэрийн халуун рашаан',
          'Орхон голын хөндийн ногоон бэлчээрээр мориор давхих'
        ]
      },
      bestSeason: { en: 'May to September', ja: '5月〜9月', mn: '5-р сараас 9-р сар' },
      terrain: {
        en: 'River meadows, basalt volcanic canyons, rolling steppe hills',
        ja: '河川草地、玄武岩溶岩峡谷、起伏ある草原丘陵',
        mn: 'Голын нуга хөндий, галт уулын хүрмэн чулуут хавцал, ногоон толгод'
      },
      coordinates: { lat: 47.197, lng: 102.842 },
      travelDistanceKm: 380
    },
    {
      id: 'terelj-ulaanbaatar',
      name: 'Gorkhi-Terelj & Chinggis Khaan Complex',
      mongolianName: 'Горхи Тэрэлж · Цонжин Болдог',
      japaneseName: 'テレルジ国立公園と巨大チンギス騎馬像',
      region: 'Capital & East',
      tagline: {
        en: 'Granite spires, meditation temples, and the colossal 40m equestrian statue',
        ja: '奇岩亀石、山上の瞑想寺院、そして世界最大の40mステンレスチンギス像',
        mn: 'Байгалийн өвөрмөц хадан тогтоц, бясалгалын сүм, 40 метр морьт хөшөө'
      },
      description: {
        en: 'Located just east of Ulaanbaatar, Gorkhi-Terelj National Park features dramatic granite rock formations such as Turtle Rock, pine forests, and alpine rivers. Nearby stands the 40-meter stainless steel statue of Chinggis Khaan on horseback at Tsonjin Boldog, where legend says he found the golden whip.',
        ja: 'ウランバートルから東へ車で約1時間半。亀石をはじめとする花崗岩の奇岩群と松林が美しいテレルジ国立公園。近郊のツォンジン・ボルドグには、チンギス・ハーンが黄金の鞭を拾った伝説の地に高さ40mの巨大な銀色騎馬像が威容を誇ります。',
        mn: 'Улаанбаатар хотоос зүүн тийш ойрхон байрлах Горхи-Тэрэлжийн байгалийн цогцолборт газар нь Мэлхий хад, нарс модон ой, уулын голуудаар хүрээлэгдсэн. Түүний дэргэд эзэн Чингис хаан алтан ташуур олсон Цонжин болдогт 40 метрийн өндөр морьт хөшөө сүндэрлэдэг.'
      },
      image: 'images/culture_ger_interior_nomad_1793030054349.jpg',
      highlights: {
        en: [
          'Walking inside the 40-meter stainless steel Chinggis Khaan Equestrian Statue',
          'Climbing to the cliffside Ariyabal Meditation Temple',
          'Kayaking on the Tuul River and horseback riding to Turtle Rock',
          'Visiting traditional nomadic families for fresh dairy and suutei tsai'
        ],
        ja: [
          '馬の頭部まで登れる高さ40mのチンギス・ハーン巨大騎馬像',
          '山腹の静寂に佇むアリヤバル瞑想寺院の参詣',
          '奇岩「亀石」周辺での乗馬やトゥール川沿いの散策',
          '現役の遊牧民ゲルを訪ねて手作りのスーテイ・ツァイ（乳茶）を堪能'
        ],
        mn: [
          '40 метр өндөр Чингис хааны морьт хөшөөний дотор лифтээр гарах',
          'Уулын энгэрт байрлах Аръяабалын бясалгалын сүмд зочлох',
          'Мэлхий хадны дэргэд морь унах, Туул голын хөвөөгөөр зугаалах',
          'Малчин айлд зочлон шинэ өрөм, сүүтэй цай амтлах'
        ]
      },
      bestSeason: {
        en: 'Year-round (stunning winter snowscapes)',
        ja: '通年（冬の雪景色も絶景）',
        mn: 'Жилийн дөрвөн улиралд'
      },
      terrain: {
        en: 'Weathered granite formations, forested valleys, meandering rivers',
        ja: '風化花崗岩奇岩、森林渓谷、清流',
        mn: 'Байгалийн өвөрмөц боржин хад, ойт хөндий, мушгирсан голууд'
      },
      coordinates: { lat: 47.986, lng: 107.458 },
      travelDistanceKm: 70
    }
  ],

  /* --------------------------------------------------------------------------
   * 5. EXPEDITIONS & DAY-BY-DAY ITINERARIES
   *    Change "durationDays", "stops", or "included" here — the tour card and
   *    booking modal dropdown update automatically.
   * -------------------------------------------------------------------------- */
  expeditions: [
    {
      id: 'exp-gobi-classic',
      title: {
        en: 'Gobi Overland & Singing Dunes Expedition',
        ja: 'ゴビ砂漠大横断と鳴砂のホンゴル砂丘 7日間',
        mn: 'Их говийн дуут манхан, Баянзаг тойрон аялал 7 хоног'
      },
      durationDays: 7,
      region: { en: 'Gobi Desert', ja: '南ゴビ砂漠', mn: 'Өмнөговь аймаг' },
      style: { en: 'Off-Road 4x4', ja: '4WDオフロード車', mn: '4x4 Бартаат зам' },
      difficulty: { en: 'Moderate', ja: '中級', mn: 'Дунд зэрэг' },
      highlightSummary: {
        en: 'Vast sand dunes, canyon ice fields, dinosaur fossil cliffs, and starry Gobi nights in traditional felt gers.',
        ja: '見渡す限りの大砂丘、真夏の氷峡谷、恐竜化石の赤崖、そして満天の星空の下で過ごすゲルの夜。',
        mn: 'Их элсэн манхан, мөст хавцал, үлэг гүрвэлийн улаан цав, одот тэнгэр доорх эсгий гэрийн тухтай үдшүүд.'
      },
      vehicle: {
        en: 'Toyota Land Cruiser 4WD or Classic Russian UAZ Furgon',
        ja: 'トヨタ ランドクルーザー 4WD または名車ロシア製UAZワゴニア',
        mn: 'Toyota Land Cruiser 4WD эсвэл Оросын UAZ Фургон'
      },
      included: {
        en: ['All meals & bottled water', 'English-speaking expedition guide', 'National park permits', 'Bactrian camel ride', '4WD vehicle & off-road driver', 'Tourist ger camp accommodations'],
        ja: ['全日程の食事と飲料水', '専任ガイド（日本語/英語）', '各国立公園入場料', 'フタコブラクダ騎乗体験', '専用4WD車と熟練ドライバー', 'ツーリストゲル宿泊（薪ストーブ付）'],
        mn: ['Бүх өдрийн халуун хоол ба цэвэр ус', 'Мэргэжлийн аяллын хөтөч', 'Дархан цаазат газрын тасалбарууд', 'Хоёр бөхт тэмээ унах', '4WD тэрэг ба туршлагатай жолооч', 'Жуулчны тав тухтай гэр бааз']
      },
      stops: [
        {
          day: 1,
          title: { en: 'Ulaanbaatar to Baga Gazriin Chuluu', ja: 'ウランバートル発 〜 バガ・ガズリーン・チョローへ', mn: 'Улаанбаатараас Бага газрын чулуу руу' },
          description: {
            en: 'Traverse into the Middle Gobi and explore granite rock labyrinth with spring caves.',
            ja: '中ゴビの広大なステップを南下し、花崗岩の迷宮と聖なる湧水洞窟を探索します。',
            mn: 'Дундговийн тал нутгаар аялан байгалийн өвөрмөц боржин хадан цохио бүхий Бага газрын чулууг үзнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 2,
          title: { en: 'Tsagaan Suvarga White Stupa Cliffs', ja: '白い仏塔・ツァガーン・スヴァルガ断崖へ', mn: 'Цагаан суваргын шавар цав' },
          description: {
            en: 'Marvel at 60m multi-colored limestone escarpments carved by ancient seabeds.',
            ja: '太古の海底が隆起してできた高さ60mの七色に輝く巨大泥岩断崖の壮大な景観に息を呑みます。',
            mn: 'Эртний далайн ёроол бүхий байгалийн олон өнгөт шавар ханан халилыг тольдоно.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 3,
          title: { en: 'Yolyn Am (Vulture Gorge)', ja: 'ヨリーン・アム（鷲の谷・氷峡谷）ハイキング', mn: 'Ёлын ам хавцлын аялал' },
          description: {
            en: 'Trek inside a shaded canyon so narrow and high that winter river ice lingers into midsummer.',
            ja: '真夏でも渓谷の底に厚い氷が残る神秘の峡谷をハイキング。野生の羊アルガリや猛禽類を探します。',
            mn: 'Зуны халуунд ч мөс нь хайлдаггүй гүн хавцлаар явган аялж, уулын сүрлэг амьтдыг харна.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 4,
          title: { en: 'Khongoryn Els Singing Dunes', ja: 'ホンゴル砂丘（歌う砂丘）とラクダ騎乗', mn: 'Хонгорын дуут элсэн манхан' },
          description: {
            en: 'Reach the dramatic 180km dune belt. Ride two-humped camels and hike up the singing ridge for sunset.',
            ja: '長さ180kmにおよぶ大砂丘群へ。ラクダの背に揺られ、夕暮れには砂丘の頂上へ登り風が鳴らす音を体感します。',
            mn: '180 км үргэлжлэх элсэн манханд тэмээ унаж, оройн наранд дуут элсний оргил руу алхана.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 5,
          title: { en: 'Bayanzag Flaming Cliffs', ja: 'バヤンザグ（恐竜化石の赤崖）探索', mn: 'Баянзагийн үлэг гүрвэлийн өлгий нутаг' },
          description: {
            en: 'Walk through red saxophone forests and discover the paleontological grounds of Roy Chapman Andrews.',
            ja: 'サクスオウルの低木林を抜け、世界的な古生物学の聖地で燃えるような夕陽に照らされた赤崖を歩きます。',
            mn: 'Загийн ой дундуур явж, дэлхийд анх үлэг гүрвэлийн өндөг олдсон түүхт улаан цавыг үзнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 6,
          title: { en: 'Ongi Monastery Ruins', ja: 'オンギ寺院跡とオアシス川畔', mn: 'Онгийн хийдийн туурь' },
          description: {
            en: 'Follow the Ongi River to 17th-century monastery ruins that once housed 1,000 lamas in the steppe.',
            ja: 'かつて1,000人もの僧侶が修行したオンギ川沿いの17世紀チベット寺院の遺跡を訪ねます。',
            mn: 'Онги голын хөвөөнд байрлах 1000 гаруй лам хувраг сууж асан эртний хийдийн туурийг үзнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 7,
          title: { en: 'Return to Ulaanbaatar', ja: 'ウランバートル帰着・伝統舞踊鑑賞', mn: 'Улаанбаатарт буцах аялал' },
          description: {
            en: 'Scenic drive back across open steppes with farewell dinner and folk concert in UB.',
            ja: 'ステップを疾走して首都へ帰着。夜は伝統民族音楽コンサートと送別ディナーを楽しみます。',
            mn: 'Уудам тал нутгаар нийслэл рүү буцаж, үдшийн морин хуурын концерт болон зоогт оролцоно.'
          },
          stay: { en: 'Hotel', ja: 'ホテル宿泊', mn: 'Зочид буудал' }
        }
      ]
    },
    {
      id: 'exp-khuvsgul-taiga',
      title: {
        en: 'Khuvsgul Blue Pearl & Reindeer Herders',
        ja: 'フブスグル湖とトナカイ遊牧民ツァータン 9日間',
        mn: 'Хөвсгөлийн хөх сувд ба Цаатан түмний аялал 9 хоног'
      },
      durationDays: 9,
      region: { en: 'Northern Khuvsgul', ja: '北部フブスグル県', mn: 'Хөвсгөл аймаг' },
      style: { en: 'Nomadic Living', ja: '遊牧民ホームステイ', mn: 'Нүүдэлчдийн амьдрал' },
      difficulty: { en: 'Challenging', ja: '上級（乗馬有）', mn: 'Ахисан түвшин' },
      highlightSummary: {
        en: 'Journey to the high Siberian taiga to live with the Tsaatan reindeer nomads and boat on Lake Khuvsgul.',
        ja: 'フブスグル湖のクルーズと、シベリアタイガの最深部に暮らすトナカイ遊牧民ツァータン族との共同生活。',
        mn: 'Хөвсгөл нуурт завин аялал хийж, тайгын гүнд цаатан ардын амьдралтай танилцах хосгүй хөтөлбөр.'
      },
      vehicle: {
        en: 'Domestic Flight to Murun + Modified 4WD Steppe Cruiser + Horseback',
        ja: '国内線フライト（UB〜ムルン）+ 専用4WD車 + 乗馬',
        mn: 'Орон нутгийн нислэг + 4WD тэрэг + Уналгын морьд'
      },
      included: {
        en: ['Domestic return flights UB-Murun-UB', 'Horses & pack saddles for taiga', 'Tsaatan family homestay fees', 'Motorboat tour on Lake Khuvsgul', 'All wilderness meals by camp cook', 'Experienced local tracker'],
        ja: ['国内線往復航空券（UB〜ムルン間）', 'タイガ越え用馬・鞍一式', 'ツァータン族ホームステイ謝金', 'フブスグル湖ボートツアー代', '専属コックによる全野外食事', '現地タイガ先導マスタートラッカー'],
        mn: ['Улаанбаатар-Мөрөн-Улаанбаатар онгоцны тийз', 'Тайгын морьд, тоног хэрэгсэл', 'Цаатан өрхөд зочлох зардал', 'Хөвсгөл нуурын моторт завин аялал', 'Бүх өдрийн халуун хоол', 'Нутгийн туршлагатай газарчин']
      },
      stops: [
        {
          day: 1,
          title: { en: 'Fly to Murun & Lake Khuvsgul', ja: '国内線でムルンへ・フブスグル湖南端ハトガル村へ', mn: 'Мөрөн рүү нисэх ба Хатгал тосгонд хүрэх' },
          description: {
            en: 'Short domestic flight to northern hub Murun, drive to Hatgal village at the southern shore of Khuvsgul.',
            ja: '北部の中心都市ムルンへひと飛び。湖畔のハトガル村へ移動し、ツーリストゲルで静かな湖畔の夜を迎えます。',
            mn: 'Хөвсгөлийн төв Мөрөн хот руу нисч, нуурын өмнөд эрэг Хатгал суманд хүрч амарна.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 2,
          title: { en: 'Khuvsgul Shoreline & Horse Trek', ja: '湖畔の清流乗馬トレッキング', mn: 'Хөвсгөл нуурын эргээр мориор аялах' },
          description: {
            en: 'Ride gentle Mongolian horses along pebble beaches and pine-scented hills overlooking turquoise water.',
            ja: '針葉樹の香り漂う湖畔の丘を穏やかなモンゴル馬でトレッキング。エメラルドの水面を一望します。',
            mn: 'Нарсан ойтой толгодоор номхон морьдоор аялан тунгалаг нуурын байгалийг үзнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 3,
          title: { en: 'Drive to Darkhad Depression', ja: '300の湖が点在するダルハド盆地へ越境', mn: 'Дархадын хотгор руу 4WD-ээр хөдлөх' },
          description: {
            en: 'Cross dramatic 56-cairn Ulaan Uul mountain pass into the vast Darkhad valley of 300 lakes.',
            ja: '56のオボーが並ぶ標高2,000m超の峠を越え、手つかずの大湿原ダルハド盆地へ入ります。',
            mn: '56 овоот Улаан-Уулын давааг даван 300 нуурын өлгий Дархадын их хотгорт хүрнэ.'
          },
          stay: { en: 'Authentic Nomad Homestay', ja: '遊牧民家庭ホームステイ', mn: 'Малчин өрхөд хоноглох' }
        },
        {
          day: 4,
          title: { en: 'Horseback Ascent into High Taiga', ja: '馬の背で原生林タイガの深部へ登攀', mn: 'Мориор тайгын гүн рүү авирах' },
          description: {
            en: 'Ride through dense Siberian larch forests and mossy bogs into the summer/autumn camp of the Tsaatan.',
            ja: '湿地と針葉樹の密林を馬で進み、文明から隔絶されたツァータン族のオルツ（円錐形テント）村を目指します。',
            mn: 'Хөвд, намагтай тайгын замаар мориор явж цаатан түмний уулын урц бүхий нутагт очно.'
          },
          stay: { en: 'Tent Wilderness', ja: 'タイガ大自然キャンプ', mn: 'Тайгын майханд хоноглох' }
        },
        {
          day: 5,
          title: { en: 'Living with the Tsaatan Reindeer Nomads', ja: 'トナカイ遊牧民ツァータン族との一日', mn: 'Цаатан айлын аж амьдралтай танилцах' },
          description: {
            en: 'Participate in milking reindeer, learn bone carving, and listen to ancient shamanic traditions.',
            ja: 'トナカイの搾乳体験、角彫刻の職人技を学び、タイガに古くから伝わるシャーマニズムの教えを伺います。',
            mn: 'Цаа буга саах, эвэр сийлбэр сонирхох, бөөгийн эртний ёс заншлыг сонсож танилцана.'
          },
          stay: { en: 'Authentic Nomad Homestay', ja: 'ツァータン族オルツ宿泊', mn: 'Цаатны урцанд хоноглох' }
        },
        {
          day: 6,
          title: { en: 'Taiga Descent to Tsagaan Nuur', ja: 'タイガを下山しツァガーン・ヌール湖へ', mn: 'Тайгаас бууж Цагаан нуурт хүрэх' },
          description: {
            en: 'Descend through alpine passes back to the Darkhad lakeside settlement.',
            ja: '山道を下り、ダルハドの白き湖ツァガーン・ヌールの集落へ戻り安らぎます。',
            mn: 'Өндөр уулын даваагаар буцан уруудаж Цагааннуурын сууринд ирнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 7,
          title: { en: 'Lake Khuvsgul East Coast', ja: 'フブスグル湖ボートクルーズと願掛け岩', mn: 'Хөвсгөл нуурын зүүн эрэг ба завин аялал' },
          description: {
            en: 'Boat cruise across the lake to Wish Rock and serene wooded bays.',
            ja: 'フブスグル湖を横断するスピードボートクルーズで神秘の願掛け岩を訪ねます。',
            mn: 'Хүслийн хад хүртэл нуураар завиар хөвж, тунгалаг булан тохойгоор аялна.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 8,
          title: { en: 'Murun Deer Stones (Bronze Age)', ja: '3,000年前の青銅器時代・鹿石群の見学', mn: 'Уушигийн өврийн буган хөшөө' },
          description: {
            en: 'Visit Uushigiin Uvur Bronze Age deer stones dating back 3,000 years.',
            ja: '青銅器時代に刻まれた精緻なトナカイや天界の鳥が描かれた14基の鹿石を見学します。',
            mn: 'Хүрэл зэвсгийн үеийн 3000 жилийн настай буган хөшөөний дурсгалыг үзэж сонирхоно.'
          },
          stay: { en: 'Hotel', ja: 'ムルン市内ホテル宿泊', mn: 'Зочид буудал' }
        },
        {
          day: 9,
          title: { en: 'Flight back to Ulaanbaatar', ja: 'ウランバートルへ帰還・カシミヤ市場', mn: 'Улаанбаатар хот руу нисэх' },
          description: {
            en: 'Morning flight to UB, souvenir cashmere shopping and farewell celebration.',
            ja: '午前便でウランバートルへ。モンゴル特産カシミヤのショッピングとお別れの宴。',
            mn: 'Өглөөний нислэгээр нийслэлд ирж, ноолуурын дэлгүүрээр орон үдшийн хүлээн авалтад орно.'
          },
          stay: { en: 'Hotel', ja: 'ホテル宿泊', mn: 'Зочид буудал' }
        }
      ]
    },
    {
      id: 'exp-altai-eagle',
      title: {
        en: 'Western Altai & Golden Eagle Masters',
        ja: '西アルタイとイヌワシ鷹匠の里 8日間',
        mn: 'Баруун Алтай ба Ирвэст оргил, Бүргэдчний аялал 8 хоног'
      },
      durationDays: 8,
      region: { en: 'Western Altai', ja: '西アルタイ・バヤンウルギー', mn: 'Баян-Өлгий аймаг' },
      style: { en: 'High Adventure', ja: '本格秘境アドベンチャー', mn: 'Адал явдалт' },
      difficulty: { en: 'Moderate', ja: '中級', mn: 'Дунд зэрэг' },
      highlightSummary: {
        en: 'Witness the ancient art of falconry on horseback in the rugged snow-capped Altai Mountains of Bayan-Ölgii.',
        ja: '万年雪を抱くアルタイ山脈で、馬を駆り巨大なイヌワシと共に獲物を追う伝統の鷹狩り文化を体験。',
        mn: 'Мөнх цаст Алтайн нуруунд морин дээрээс бүргэдээр ан хийх эртний гайхамшигт соёлыг дэргэдээс нь үзэх аялал.'
      },
      vehicle: {
        en: 'Domestic flight UB-Ölgii-UB + Rugged 4WD Land Cruiser',
        ja: '国内線フライト（UB〜ウルギー）+ 本格4WDランドクルーザー',
        mn: 'Улаанбаатар-Өлгий-Улаанбаатар онгоц + Бартаат 4WD тэрэг'
      },
      included: {
        en: ['Domestic return flights UB-Ölgii-UB', 'Horseback eagle demonstration session', 'Kazakh family homestay & feast', 'Glacier national park fees', 'English/Kazakh translator guide', 'Private ger/yurt lodgings'],
        ja: ['国内線往復航空券（UB〜ウルギー間）', 'イヌワシ鷹狩りデモンストレーション料', 'カザフ家庭ホームステイ＆祝宴料理', '氷河国立公園入域許可料', 'カザフ語・英語専任ガイド', '伝統ユルタ宿泊料'],
        mn: ['Улаанбаатар-Өлгий-Улаанбаатар нислэгийн тийз', 'Бүргэдийн үзүүлбэр, бэлтгэл сургуулилалт', 'Казах айлд хоноглох ба үндэсний зоог', 'Мөсөн голын дархан цаазат газрын зөвшөөрөл', 'Хөтөч орчуулагч', 'Эсгий гэрийн байршил']
      },
      stops: [
        {
          day: 1,
          title: { en: 'Fly to Ölgii (Western Frontier)', ja: 'モンゴル最西部・イスラム文化薫るウルギーへ', mn: 'Өлгий хот руу нисэх' },
          description: {
            en: 'Arrive in Muslim Kazakh enclave, visit local craft bazaar with felt tapestries.',
            ja: 'イスラム文化が息づくカザフ族の街へ。手刺繍絨毯が並ぶバザールを見学します。',
            mn: 'Казах түмний төв Өлгий хотод ирж, гар хатгамлын зах болон соёлын төвөөр зочилно.'
          },
          stay: { en: 'Hotel', ja: 'ホテル宿泊', mn: 'Зочид буудал' }
        },
        {
          day: 2,
          title: { en: 'Drive to Altai Tavan Bogd Gate', ja: 'アルタイ・タヴァン・ボグド国立公園ゲートへ', mn: 'Алтай Таван Богдын үүдэнд очих' },
          description: {
            en: 'Traverse rocky river beds along the white foaming Khovd River to the foot of glaciated giants.',
            ja: 'ホブド川の清流に沿って悪路を進み、雪峰そびえる国立公園の山麓キャンプへ。',
            mn: 'Ховд голын дагуу чулуурхаг замаар явж цаст оргилуудын бэлд хүрнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ベースゲルキャンプ宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 3,
          title: { en: 'Potanin Glacier & Mount Khüiten', ja: 'ポタニン氷河と最高峰フィティン峰', mn: 'Потанины мөсөн гол ба Хүйтэний оргил' },
          description: {
            en: 'Hike to the 19km-long Potanin Glacier, the longest in Mongolia, surrounded by 4,000m snow peaks.',
            ja: '全長19kmの巨大なポタニン氷河へハイキング。銀世界の大パノラマが眼前に広がります。',
            mn: 'Монголын хамгийн том мөсөн гол Потанины дэргэдүүр алхаж 4000м цаст оргилуудыг үзнэ.'
          },
          stay: { en: 'Tent Wilderness', ja: '氷河前衛キャンプ', mn: 'Өндөр уулын майханд хоноглох' }
        },
        {
          day: 4,
          title: { en: 'Ancient Petroglyphs of Tsagaan Gol', ja: 'ツァガーン川の太古の岩絵群（世界遺産）', mn: 'Цагаан голын хадны сүг зураг' },
          description: {
            en: 'Examine thousands of Bronze and Iron Age petroglyphs carved into smooth polished rock walls.',
            ja: 'ユネスコ世界遺産の岩壁に刻まれた青銅器時代〜鉄器時代の狩猟図や野生動物の彫刻を鑑賞。',
            mn: 'Мянга мянган жилийн турш чулуунд сийлэгдсэн хадны сүг зургийг нарийвчлан сонирхоно.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 5,
          title: { en: 'Kazakh Eagle Hunter Family Homestay', ja: 'イヌワシ鷹匠の家庭にホームステイ', mn: 'Бүргэдчин айлд хоноглох' },
          description: {
            en: 'Stay in a master hunter’s felt yurt. Hold a 6kg golden eagle and hear hunting lore.',
            ja: '熟練の鷹匠宅に滞在。重さ6kgの勇壮なイヌワシを腕に乗せ、世代を超えて語り継がれる狩猟譚を聞きます。',
            mn: 'Бүргэдчин айлын гэрт зочилж, 6 кг жинтэй хүчирхэг бүргэдийг гартаа суулган зураг татуулна.'
          },
          stay: { en: 'Authentic Nomad Homestay', ja: 'カザフユルタホームステイ', mn: 'Казах эсгий гэрт хоноглох' }
        },
        {
          day: 6,
          title: { en: 'Horseback Falconry Training', ja: '馬を駆る鷹匠の訓練と技の実演', mn: 'Морин дээрээс бүргэдийн дасгал үзэх' },
          description: {
            en: 'Ride out to mountain slopes to witness how eagles respond to the hunter’s call and lure.',
            ja: '馬に乗って山腹へ繰り出し、鷹匠の鋭い掛け声とルアー（疑似餌）に即座に急降下するイヌワシの勇姿を目撃。',
            mn: 'Уулын энгэрээр мориор гарч, анчны дуудлагаар бүргэд хэрхэн довтлон ирж буухыг үзнэ.'
          },
          stay: { en: 'Authentic Nomad Homestay', ja: 'カザフユルタホームステイ', mn: 'Казах эсгий гэрт хоноглох' }
        },
        {
          day: 7,
          title: { en: 'Tolbo Lake & Kazakh Feast', ja: 'トルボ湖の絶景と伝統料理ベシュバルマクの祝宴', mn: 'Толбо нуур ба үндэсний Бешбармак зоог' },
          description: {
            en: 'Crystal-clear alpine lake Tolbo, followed by traditional Beshbarmak feast with Dombra music.',
            ja: '鏡のようなトルボ湖畔を散策し、夜は伝統楽器ドンブラの音色と共に郷土料理ベシュバルマクを囲みます。',
            mn: 'Өндөр уулын Толбо нуурыг тольдон, үдэш нь домбор хөгжмийн аялгуу дор Бешбармак зоог барина.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 8,
          title: { en: 'Fly back to Ulaanbaatar', ja: 'ウルギーからウランバートルへ帰着', mn: 'Улаанбаатар хот руу нисэх' },
          description: {
            en: 'Return flight to the capital with memories of the Altai horizons.',
            ja: '雄大なアルタイ山脈の思い出を胸に国内線で首都ウランバートルへ戻ります。',
            mn: 'Алтайн сүрлэг уулсын дурсамжаа тээн нийслэл хотдоо буцаж ирнэ.'
          },
          stay: { en: 'Hotel', ja: 'ホテル宿泊', mn: 'Зочид буудал' }
        }
      ]
    },
    {
      id: 'exp-steppe-karakorum',
      title: {
        en: 'Imperial Steppe, Orkhon & Karakorum',
        ja: '大草原オルホン渓谷と古都カラコルム 5日間',
        mn: 'Их Монголын эзэнт гүрэн, Орхоны хөндий 5 хоног'
      },
      durationDays: 5,
      region: { en: 'Central Steppe', ja: '中央草原オルホン', mn: 'Төв нутаг · Өвөрхангай' },
      style: { en: 'Family & Culture', ja: '文化・歴史探訪', mn: 'Түүх соёл · Гэр бүлийн' },
      difficulty: { en: 'Easy', ja: '初級（どなたでも）', mn: 'Хялбар' },
      highlightSummary: {
        en: 'The essential Mongolian journey: Genghis Khan’s capital, 108 Buddhist stupas, volcanic waterfalls, and hot springs.',
        ja: 'モンゴルの歴史の精髄に触れる王道ルート。帝国首都、108の白塔、玄武岩の滝、星空の天然温泉。',
        mn: 'Монгол орны хамгийн сонгодог маршрут: Их хааны нийслэл, 108 суварга, хүрхрээ ба байгалийн халуун рашаан.'
      },
      vehicle: {
        en: 'Comfortable Modern 4WD Minivan or SUV',
        ja: '快適な最新型4WDミニバンまたはSUV',
        mn: 'Тав тухтай 4WD микроавтобус эсвэл жийп'
      },
      included: {
        en: ['All meals and tea breaks', 'Museum & monastery entries', 'Hot spring bath passes', 'Horse ride in Orkhon', 'Expert historical guide', 'Deluxe tourist ger camps with private stoves'],
        ja: ['全食事とティータイム', '全博物館・寺院拝観料', 'ツェンヘル温泉入浴パス', 'オルホン川乗馬体験', '歴史専任日本語/英語ガイド', '暖炉完備デラックスゲル宿泊'],
        mn: ['Бүх өдрийн хоол, цайны завсарлага', 'Музей, хийдийн тасалбар', 'Цэнхэрийн рашаанд орох эрх', 'Орхоны хөндийд морь унах', 'Мэргэжлийн түүхийн хөтөч', 'Галлагаатай жуулчны гэр бааз']
      },
      stops: [
        {
          day: 1,
          title: { en: 'Ulaanbaatar to Elsen Tasarkhai (Semi-Gobi)', ja: 'ウランバートル発 〜 ミニゴビ（砂丘と岩山）へ', mn: 'Улаанбаатараас Элсэн тасархай руу' },
          description: {
            en: 'Drive to the scenic sand dunes nestled against rocky Khogno Khan mountain. Camel ride.',
            ja: '奇岩ホグノ・ハーン山の麓に広がる美しい砂丘へ。フタコブラクダに揺られて散策します。',
            mn: 'Хөгнө хаан уулын бэл дэх элсэн манханд очиж тэмээ унан зугаална.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 2,
          title: { en: 'Ancient Capital Karakorum & Erdene Zuu', ja: '古都カラコルムとエルデネ・ゾー寺院の108仏塔', mn: 'Эртний нийслэл Хархорум ба Эрдэнэ зуу хийд' },
          description: {
            en: 'Explore the 16th-century monastery and museum displaying 13th-century imperial artifacts.',
            ja: '16世紀創建のエルデネ・ゾー寺院と13世紀モンゴル帝国の栄華を伝える博物館を見学します。',
            mn: '16-р зууны түүхт Эрдэнэ зуу хийд болон эзэнт гүрний олдворуудыг хадгалсан музейг үзнэ.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 3,
          title: { en: 'Orkhon Valley & Volcanic Waterfall', ja: '世界遺産オルホン渓谷とウラーン・ツトガラン滝', mn: 'Орхоны хөндий ба Улаан цутгалан хүрхрээ' },
          description: {
            en: 'Drive through UNESCO cultural landscape to Ulaan Tsutgalan waterfall cascading over basalt.',
            ja: 'ユネスコ世界文化遺産の緑豊かな渓谷を抜け、玄武岩から轟音と共に流れ落ちる滝へ。',
            mn: 'ЮНЕСКО-гийн соёлын өв болсон үзэсгэлэнт хөндийгөөр явж галт уулын хадан хүрхрээг тольдоно.'
          },
          stay: { en: 'Tourist Ger Camp', ja: 'ツーリストゲル宿泊', mn: 'Жуулчны гэр бааз' }
        },
        {
          day: 4,
          title: { en: 'Tsenkher Natural Geothermal Hot Springs', ja: 'ツェンヘル天然露天温泉で癒しのひととき', mn: 'Цэнхэрийн халуун рашаанд алжаал тайлах' },
          description: {
            en: 'Relax in open-air sulfur mineral hot pools surrounded by lush larch-covered hills.',
            ja: '森に囲まれた天然硫黄温泉の露天風呂で旅の疲れを癒し、満天の星空を眺めます。',
            mn: 'Ойт уулын дундах хүхэрт халуун рашааны задгай саунд сууж одот тэнгэрийг тольдоно.'
          },
          stay: { en: 'Tourist Ger Camp', ja: '温泉リゾートゲル宿泊', mn: 'Рашаан сувиллын гэр бааз' }
        },
        {
          day: 5,
          title: { en: 'Return via Khustai National Park', ja: 'フスタイ国立公園（野生馬タヒ）を経て帰着', mn: 'Хустайн нуруугаар дайрч Улаанбаатарт буцах' },
          description: {
            en: 'Search for wild Przewalski horses (Takhi) roaming freely in Khustai before arriving in UB.',
            ja: '世界で唯一の野生馬タヒ（プルツェワルスキー馬）を探し、夕方にウランバートルへ帰着。',
            mn: 'Дэлхийн цорын ганц зэрлэг адуу Тахийг байгаль дээр нь үзээд Улаанбаатар хотод ирнэ.'
          },
          stay: { en: 'Hotel', ja: 'ホテル宿泊', mn: 'Зочид буудал' }
        }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 6. CUSTOM ROUTE PLANNER OPTIONS
   * -------------------------------------------------------------------------- */
  planner: {
    regions: [
      {
        id: 'Gobi',
        distanceKm: 650,
        label: { en: 'Gobi Desert & Flaming Cliffs', ja: 'ゴビ砂漠とバヤンザグ', mn: 'Их говь ба Баянзаг' }
      },
      {
        id: 'Central Steppe',
        distanceKm: 380,
        label: { en: 'Orkhon Valley & Karakorum', ja: 'オルホン渓谷と古都カラコルム', mn: 'Орхоны хөндий ба Хархорин' }
      },
      {
        id: 'Khuvsgul',
        distanceKm: 820,
        label: { en: 'Lake Khuvsgul & Northern Taiga', ja: 'フブスグル湖と北部タイガ', mn: 'Хөвсгөл нуур ба Хөвч тайга' }
      },
      {
        id: 'Altai',
        distanceKm: 1650,
        label: { en: 'Altai Mountains & Eagle Hunters', ja: 'アルタイ山脈とイヌワシ鷹匠', mn: 'Алтайн нуруу ба Бүргэдчин түмэн' }
      },
      {
        id: 'Terelj',
        distanceKm: 70,
        label: { en: 'Terelj & Chinggis Statue', ja: 'テレルジと巨大チンギス騎馬像', mn: 'Тэрэлж ба Чингис хааны хөшөө' }
      }
    ],
    styles: [
      {
        id: '4x4',
        label: { en: '4x4 Overland', ja: '4WDオーバーランド', mn: '4x4 Бартаат зам' },
        sub: { en: 'Standard Ger Camps', ja: '標準ゲルキャンプ', mn: 'Стандарт гэр бааз' }
      },
      {
        id: 'homestay',
        label: { en: 'Nomad Immersion', ja: '遊牧民ホームステイ', mn: 'Нүүдэлчин айлд суух' },
        sub: { en: 'Family Homestay', ja: '遊牧民家庭に宿泊', mn: 'Малчин өрхтэй амьдрах' }
      },
      {
        id: 'horse',
        label: { en: 'Horse Trekking', ja: '乗馬トレッキング', mn: 'Морин аялал' },
        sub: { en: 'Wilderness & Tents', ja: '大自然テント泊', mn: 'Хээр майханд хоноглох' }
      },
      {
        id: 'glamping',
        label: { en: 'Deluxe Glamping', ja: '高級グランピング', mn: 'Люкс гэр бааз' },
        sub: { en: 'Luxury En-suite Ger', ja: '専用バスルーム付ゲル', mn: 'Ариун цэврийн өрөөтэй' }
      }
    ],
    months: [
      { id: 'June', label: { en: 'June (Lush Wildflowers & Warm Sun)', ja: '6月（高山植物と新緑、快適な気候）', mn: '6-р сар (Ургамал цэцэглэх, налгар зун)' } },
      { id: 'July', label: { en: 'July (Naadam Season & High Summer)', ja: '7月（ナーダム祭典シーズン・ベストシーズン）', mn: '7-р сар (Үндэсний Их Баяр Наадам)' } },
      { id: 'August', label: { en: 'August (Golden Grass & Camel Trekking)', ja: '8月（黄金の大地・ラクダ＆乗馬）', mn: '8-р сар (Айраг цагаа дэлгэрэх үе)' } },
      { id: 'September', label: { en: 'September (Crisp Autumn Air & Larches)', ja: '9月（カラマツの黄葉と爽快な秋空）', mn: '9-р сар (Шар намар, сэрүүн тунгалаг)' } },
      { id: 'October', label: { en: 'October (Golden Eagle Festival)', ja: '10月（西アルタイのイヌワシ祭り）', mn: '10-р сар (Бүргэдийн баяр)' } },
      { id: 'March', label: { en: 'March (Winter Ice & Thousand Camels)', ja: '3月（フブスグル湖氷上祭り・ラクダ祭り）', mn: '3-р сар (Мөсний баяр ба Түмэн тэмээ)' } }
    ]
  },

  /* --------------------------------------------------------------------------
   * 7. NOMADIC CULTURE GUIDE, FESTIVALS & VISA TABLE
   * -------------------------------------------------------------------------- */
  culture: {
    etiquetteRules: [
      {
        rule: { en: 'Never Step on the Threshold', ja: '敷居を決して踏まない', mn: 'Босгон дээр бүү гишгэ' },
        mongolian: 'Босгон дээр бүү гишгэ',
        explanation: {
          en: 'The threshold (Bosgo) represents the neck and spirit of the yurt. Stepping on it is considered disrespectful to the home and family. Always step cleanly over it with your right foot.',
          ja: 'ゲルの敷居（ボスゴ）は家の主人の首と家の魂を象徴します。敷居を踏むことは家族に対する不敬とされます。必ず右足からきれいにまたいで入ります。',
          mn: 'Босго нь гэрийн эзний хүзүү, гэрийн хийморь лундааг илтгэдэг тул дээр нь гишгэхийг цээрлэдэг. Баруун хөлөөрөө алхан орно.'
        },
        importance: { en: 'Essential', ja: '最重要の作法', mn: 'Эрхэм нандин' }
      },
      {
        rule: { en: 'Enter & Walk in a Clockwise Direction', ja: 'ゲル内は時計回りに移動する', mn: 'Нар зөв тойрох' },
        mongolian: 'Нар зөв тойрох',
        explanation: {
          en: 'Following the sun’s celestial movement (Nar Zov) brings harmony. Upon entering, walk to the left towards the west/guest side in a clockwise path around the central hearth.',
          ja: '太陽の運行に倣う「太陽巡り（ナルズブ）」は調和と幸福をもたらします。入口を入ったら左手（客席側）へ時計回りに進みます。',
          mn: 'Нарны эргэлтийн дагуу буюу нар зөв тойрон явах нь гэрийн жаргал золбоог авчирна. Ороод зүүн гар талаараа нар зөв тойрно.'
        },
        importance: { en: 'Cultural', ja: '伝統文化', mn: 'Ёс жаяг' }
      },
      {
        rule: { en: 'Respect the Two Central Pillars (Bagana)', ja: '中央の2本の柱（バガナ）を侵さない', mn: 'Багана түшихгүй, хоорондоо явахгүй' },
        mongolian: 'Багана түшихгүй',
        explanation: {
          en: 'The two central wooden pillars support the crown (Toono) and symbolize the pillar of the family and cosmic connection between Father Heaven and Mother Earth. Never walk between or lean on them.',
          ja: '天窓（トーノ）を支える2本の柱は、天なる父と地なる母、そして家族の団結の象徴です。柱の間を通り抜けたり、柱によりかかってはいけません。',
          mn: 'Хоёр багана нь эцэг тэнгэр, эх газрыг холбох багана бөгөөд хоймор дахь шүтээний хүндэтгэл тул хоорондоо явах, түшихийг цээрлэнэ.'
        },
        importance: { en: 'Sacred', ja: '神聖な掟', mn: 'Ариун нандин' }
      },
      {
        rule: { en: 'Accept Tea & Dairy with Right Hand', ja: 'お茶や乳製品は右手で受け取る', mn: 'Баруун гараараа хүндэтгэн авах' },
        mongolian: 'Баруун гараараа авах',
        explanation: {
          en: 'When offered a bowl of Suutei Tsai (salted milk tea) or Aaruul (curd), always receive it with your right hand, while your left hand gently supports your right elbow as a gesture of deep honor.',
          ja: '差し出されたスーテイ・ツァイ（塩入り乳茶）やアールル（乾燥チーズ）は、必ず右手で受け取り、左手を右肘にそっと添えて深い敬意を示します。',
          mn: 'Сүүтэй цай, цагаан идээ барихад баруун гараараа авч, зүүн гараараа тохойгоо түшин хүндэтгэл үзүүлнэ.'
        },
        importance: { en: 'Hospitality', ja: 'もてなしの心', mn: 'Зочломтгой ёс' }
      },
      {
        rule: { en: 'Keep Feet Tucked & Never Point Soles at Hearth', ja: '足を投げ出して火の神に向けない', mn: 'Хөлөө гал руу жийхгүй байх' },
        mongolian: 'Хөлөө гал руу жийхгүй',
        explanation: {
          en: 'The hearth is sacred and represents life and lineage. Never throw trash or water into the fire, and never stretch your legs so that the soles of your feet or shoes point towards the stove.',
          ja: '中央の暖炉は家系の命と火の神が宿る聖域です。ゴミや水を火に投げ入れたり、足の裏を暖炉に向けて投げ出して座ることは固く禁じられています。',
          mn: 'Гэрийн голомт нь удам судар, амьдралын эх ундарга тул гал руу хог хаяхгүй, хөлөө голомт руу жийж суухыг цээрлэнэ.'
        },
        importance: { en: 'Sacred', ja: '火の神への礼', mn: 'Голомтын ёс' }
      }
    ],
    gerAnatomy: [
      {
        part: 'Toono (Тооно)',
        name: { en: 'The Sacred Crown Ring', ja: '天窓・聖なる太陽の冠', mn: 'Тооно · Наран мандал' },
        desc: {
          en: 'The circular wooden skylight at the apex. Symbolizes the cosmic sky and sun. Smoke escapes here and sunlight tracks the hours of the day across the ger.',
          ja: 'ゲルの頂点にある円形の天窓。宇宙と天空の象徴。煙を逃がし、ゲル内に差し込む太陽光が日時計の役割を果たします。',
          mn: 'Гэрийн оройд байрлах дугуй тооно. Мөнх тэнгэрийн бэлгэдэл бөгөөд утаа гаргаж, наран цагийн хуваарилалтыг тодорхойлдог.'
        },
        symbolism: { en: 'Connection to Father Sky (Tengri)', ja: '天なる父（テングリ）との絆', mn: 'Мөнх тэнгэрийн шүтлэг' }
      },
      {
        part: 'Bagana (Багана)',
        name: { en: 'The Two Central Pillars', ja: '2本の中央柱', mn: 'Хоёр багана' },
        desc: {
          en: 'Two carved wooden columns holding up the Toono. They represent the bond between the family, ancestors, and heaven. It is strictly forbidden to walk between or lean on them.',
          ja: '天窓を支える2本の彫刻木柱。天と地、家族の調和を象徴し、柱の間を通り抜けたり寄りかかることは禁忌です。',
          mn: 'Тооно тулсан хоёр сийлбэртэй багана. Гэрийн ноён нуруу, эв нэгдлийг илтгэх тул хоорондоо явахыг цээрлэнэ.'
        },
        symbolism: { en: 'Pillars of the Household', ja: '一家の屋台骨・祖先の霊', mn: 'Өрх гэрийн түшиг тулгуур' }
      },
      {
        part: 'Uni (Унь)',
        name: { en: 'The Radiating Roof Poles', ja: '放射状の屋根垂木', mn: 'Гэрийн унь' },
        desc: {
          en: '80 to 120 painted wooden poles extending outward from the Toono to the wall lattice, like the golden rays of the steppe sun.',
          ja: '天窓から壁の格子へ放射状に伸びる80〜120本の垂木。草原の太陽光線を模した伝統的な朱色文様が施されます。',
          mn: 'Тоононоос хана руу тулсан 80-120 унь. Талын нарны алтан цацрагийг бэлгэдэн улаан, шаргал өнгөөр хээлдэг.'
        },
        symbolism: { en: 'Rays of the Eternal Sun', ja: '照り輝く太陽の光線', mn: 'Нарны алтан цацраг' }
      },
      {
        part: 'Khana (Хана)',
        name: { en: 'Expandable Lattice Walls', ja: '伸縮する格子の壁', mn: 'Гэрийн хана' },
        desc: {
          en: 'Flexible wooden trellis walls tied with camel-leather thongs. A standard ger has 4 to 6 khana sections and can be dismantled in 45 minutes.',
          ja: 'ラクダ革の紐で結ばれた折りたたみ式の柳の格子壁。45分で分解して移動できる遊牧生活の知恵の結晶です。',
          mn: 'Тэмээний сураар үдсэн уян хатан сараалжин хана. 45 минутанд буулгаж нүүдэллэхэд зохицсон байгалийн ухаан.'
        },
        symbolism: { en: 'Portability & Harmony with Nature', ja: '大自然と調和する可動性', mn: 'Нүүдлийн ухаан ба бат бөх байдал' }
      },
      {
        part: 'Bosgo (Босго)',
        name: { en: 'The Sacred Threshold', ja: '聖なる敷居', mn: 'Гэрийн босго' },
        desc: {
          en: 'The wooden doorframe base. Stepping on the threshold is believed to step on the neck of the master of the house. Always step cleanly over it with your right foot.',
          ja: '木製の扉枠の基部。敷居を踏むことは主人の首を踏むに等しいとされ、必ず右足でまたいで入室します。',
          mn: 'Хаалганы доод модон босго. Гэрийн эзний хийморь тул дээр нь гишгэхийг хатуу цээрлэж, баруун хөлөөр алхана.'
        },
        symbolism: { en: 'Sanctity of the Home', ja: '家の聖域と尊厳', mn: 'Гэрийн хийморь лундаа' }
      }
    ],
    nomadicFoods: [
      {
        name: 'Suutei Tsai (Сүүтэй цай)',
        trans: { en: 'Salted Milk Tea', ja: '塩入りミルクティー', mn: 'Сүүтэй цай' },
        desc: {
          en: 'Green brick tea boiled with cow, goat, or camel milk, a pinch of mineral salt, and butter. The staple morning welcome drink offered to every guest.',
          ja: '固形緑茶を牛やヤギのミルク、岩塩、バターと共に煮出した朝の活力源。ゲルを訪れる全ての客人に最初に振る舞われます。',
          mn: 'Монгол цайг үнээ, ямаа, тэмээний сүү, жамц давс, шар тосоор самарч чанасан өглөө бүрийн эрч хүч өгөх идээ.'
        },
        ritual: {
          en: 'Receive with right hand, left supporting right elbow',
          ja: '右手で受け取り、左手で右肘をそっと支える',
          mn: 'Баруун гараараа авч, зүүн гараар тохойгоо түших'
        }
      },
      {
        name: 'Khorkhog (Хорхог)',
        trans: { en: 'Steamed Stone Barbecue', ja: '伝統の石焼きバーベキュー', mn: 'Хорхог' },
        desc: {
          en: 'Tender mutton or goat layered with root vegetables, salt, and fist-sized river stones heated in an open fire until glowing red, then sealed inside a pressure vessel.',
          ja: '焚き火で真っ赤に熱した川の小石を羊肉や根菜と共に密閉容器に重ね、蒸気圧でジューシーに蒸し上げる祝宴のご馳走。',
          mn: 'Түүдэг галд улайсгасан голын гөлгөр чулууг хонь, ямааны мах, төмс луувантай давхарлан битүү жигнэж болгодог хүндэтгэлийн зоог.'
        },
        ritual: {
          en: 'Guests hold hot stones between hands for health & vitality',
          ja: '熱い石を手から手へ移して健康と活力を祈る',
          mn: 'Халуун чулууг гар дамжуулан атгаж ядаргаа тайлах'
        }
      },
      {
        name: 'Buuz (Бууз)',
        trans: { en: 'Steamed Mutton Dumplings', ja: '蒸し羊肉包子（ボーズ）', mn: 'Бууз' },
        desc: {
          en: 'Hearty hand-pinched pastry parcels filled with seasoned minced mutton, onion, and wild herbs. Traditional centerpiece of Lunar New Year (Tsagaan Sar).',
          ja: '粗挽き羊肉と玉ねぎを薄い小麦粉の皮で包んだ蒸し餃子。旧正月（ツァガーン・サル）やお祝いに欠かせない国民食。',
          mn: 'Хонины амталсан мах, сонгиноор амтлан гараар чимхэж жигнэсэн монгол түмний дуртай үндэсний зоог.'
        },
        ritual: {
          en: 'Bite small hole first to sip steaming flavorful broth',
          ja: '最初に端に小さな穴を開けて肉汁スープをすする',
          mn: 'Эхлээд хажуугаас нь жижиг цоолж халуун шөлийг оочих'
        }
      },
      {
        name: 'Airag (Айраг)',
        trans: { en: 'Fermented Mare’s Milk', ja: '馬乳酒（アイラグ）', mn: 'Айраг' },
        desc: {
          en: 'Wild fermented mare’s milk aerated thousands of times in a raw horse-hide churn. Tangy, slightly fizzy, and packed with vitamins.',
          ja: '夏に絞った新鮮な馬乳を牛革袋で数千回撹拌して発酵させた、微炭酸で爽やかな草原の天然スーパーフード。',
          mn: 'Зуны дэлгэр цагт гүүний саам авч, ширэн хөхүүрт олон мянган удаа бүлж исгэсэн уламжлалт ундаа.'
        },
        ritual: {
          en: 'Always accept bowl with both hands and sip before setting down',
          ja: '器を満たされたら必ず両手で持ち、一口味わってから卓に置く',
          mn: 'Аягатай айргийг хоёр гараар тосон авч, заавал амсаж хүндэтгэнэ'
        }
      }
    ]
  },

  festivals: [
    {
      title: { en: 'Naadam National Festival', ja: '国家祭典ナーダム（ウランバートル）', mn: 'Үндэсний Их Баяр Наадам' },
      date: { en: 'July 11–15', ja: '7月11日〜15日', mn: '7-р сарын 11-15' },
      desc: {
        en: 'Three manly sports: Wrestling, 30km horse racing, archery across nationwide stadiums.',
        ja: '男の三競技：モンゴル相撲、30km大草原競馬、伝統弓術の祭典。',
        mn: 'Эрийн гурван наадам: Хүчит бөхийн барилдаан, хурдан морьдын уралдаан, сурын харваа.'
      }
    },
    {
      title: { en: 'Golden Eagle Festival (Bayan-Ölgii)', ja: '西アルタイ・イヌワシ祭り（バヤンウルギー）', mn: 'Бүргэдийн баяр (Баян-Өлгий)' },
      date: { en: 'First Weekend of Oct', ja: '10月第1週末', mn: '10-р сарын эхний 7 хоног' },
      desc: {
        en: 'Kazakh falconers in full regalia competing in speed, precision, and eagle agility.',
        ja: '正装したカザフ鷹匠たちが駿馬に乗り、イヌワシの俊敏さと狩猟技を競い合う世界的祭典。',
        mn: 'Казах түмний морин дээрээс бүргэдээр ан хийх уламжлалт ур чадварын тэмцээн.'
      }
    }
  ],

  visaCountries: [
    { country: 'United States', code: 'US', statusEn: 'Visa-Free (Up to 90 Days)', statusJa: 'ビザ免除（最大90日間滞在可）', statusMn: 'Визгүй (90 хүртэл хоног)', flag: '🇺🇸' },
    { country: 'Japan (日本)', code: 'JP', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇯🇵' },
    { country: 'Germany / EU (ドイツ/EU)', code: 'DE', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇪🇺' },
    { country: 'United Kingdom (イギリス)', code: 'GB', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇬🇧' },
    { country: 'South Korea (韓国)', code: 'KR', statusEn: 'Visa-Free (Up to 90 Days)', statusJa: 'ビザ免除（最大90日間滞在可）', statusMn: 'Визгүй (90 хүртэл хоног)', flag: '🇰🇷' },
    { country: 'Australia (豪州)', code: 'AU', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇦🇺' },
    { country: 'Canada (カナダ)', code: 'CA', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇨🇦' },
    { country: 'France (フランス)', code: 'FR', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇫🇷' },
    { country: 'Singapore (シンガポール)', code: 'SG', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇸🇬' },
    { country: 'Hong Kong (香港)', code: 'HK', statusEn: 'Visa-Free (Up to 14 Days)', statusJa: 'ビザ免除（最大14日間滞在可）', statusMn: 'Визгүй (14 хүртэл хоног)', flag: '🇭🇰' },
    { country: 'Switzerland (スイス)', code: 'CH', statusEn: 'Visa-Free (Up to 30 Days)', statusJa: 'ビザ免除（最大30日間滞在可）', statusMn: 'Визгүй (30 хүртэл хоног)', flag: '🇨🇭' },
    { country: 'India (インド)', code: 'IN', statusEn: 'Instant e-Visa (evisa.gov.mn)', statusJa: '即時オンラインe-Visa対象', statusMn: 'Цахим виз мэдүүлэх (evisa.gov.mn)', flag: '🇮🇳' },
    { country: 'China (中国)', code: 'CN', statusEn: 'Visa Required (Consulate or e-Visa)', statusJa: '要ビザ申請（領事館またはe-Visa）', statusMn: 'Виз шаардлагатай (e-Visa)', flag: '🇨🇳' },
    { country: 'Brazil (ブラジル)', code: 'BR', statusEn: 'Visa-Free (Up to 90 Days)', statusJa: 'ビザ免除（最大90日間滞在可）', statusMn: 'Визгүй (90 хүртэл хоног)', flag: '🇧🇷' }
  ],

  /* --------------------------------------------------------------------------
   * 8. ABOUT US — ACHIEVEMENTS & TEAM MEMBERS
   * -------------------------------------------------------------------------- */
  achievements: [
    {
      icon: 'compass',
      metric: 'Since 2000',
      label: { en: 'Established Nov 2000', ja: '2000年11月創業の実績', mn: '2000 оны 11-р сараас' },
      desc: {
        en: 'Over two decades operating inbound & outbound Mongolian expeditions from our Ulaanbaatar office.',
        ja: '2000年11月設立。ウランバートルを拠点に長年モンゴル国内外のツアーを手配してきた実績。',
        mn: '2000 онд байгуулагдсан бөгөөд Улаанбаатараас Монгол орны бүх чиглэлд аялал зохион байгуулдаг.'
      }
    },
    {
      icon: 'award',
      metric: 'ITO/1263',
      label: { en: 'Licensed Tour Operator', ja: '公式旅行ライセンス', mn: 'Албан ёсны аяллын тусгай зөвшөөрөл' },
      desc: {
        en: 'Registered Mongolian tour operator (License ITO/1263) with full ticketing authority.',
        ja: 'モンゴル国正規登録旅行会社（旅行ライセンス ITO/1263）。航空券手配にも対応。',
        mn: 'Аялал жуулчлалын ITO/1263 тусгай зөвшөөрөлтэй оператор.'
      }
    },
    {
      icon: 'users',
      metric: '15 Specialists',
      label: { en: 'Dedicated Core & Field Team', ja: '専任スタッフ＆シーズン隊体制', mn: 'Үндсэн болон улирлын баг' },
      desc: {
        en: '5 full-time travel coordinators supported by 10 seasonal guides, interpreters, and field drivers.',
        ja: '正社員5名に加え、観光シーズンには経験豊富な契約スタッフ・ガイド・ドライバー10名が稼働。',
        mn: 'Үндсэн 5 ажилтан болон аяллын улиралд ажилладаг 10 мэргэшсэн хөтөч, орчуулагч, жолоочтой.'
      }
    },
    {
      icon: 'globe',
      metric: 'FIT · SIT · MICE',
      label: { en: 'Full-Spectrum Mongolia Travel', ja: 'FIT・SIT・MICE・航空券手配', mn: 'Бүх төрлийн аялал ба тийз захиалга' },
      desc: {
        en: 'Private custom trips, special interest tours, corporate MICE groups, and domestic/international flights.',
        ja: '個人旅行（FIT）、目的別ツアー（SIT）、企業視察・団体（MICE）、航空券予約まで一貫サポート。',
        mn: 'Хувь хүн, тусгай сонирхлын аялал, байгууллагын MICE болон нислэгийн тийз захиалга.'
      }
    },
    {
      icon: 'shieldCheck',
      metric: '日本語対応',
      label: { en: 'Japanese & Local Support', ja: '日本語ガイド＆24時間現地サポート', mn: 'Япон, англи хэлтэй хөтөч' },
      desc: {
        en: 'Japanese-speaking guides, interpreters, and dedicated emergency mobile lines throughout your journey.',
        ja: '日本語対応スタッフ・現地ガイドが同行し、万一の際も緊急連絡窓口が迅速に対応します。',
        mn: 'Япон, англи хэлтэй мэргэжлийн хөтөч орчуулагчид болон 24/7 шуурхай дэмжлэг.'
      }
    },
    {
      icon: 'heartHandshake',
      metric: 'Tailor-Made',
      label: { en: 'Authentic Steppe Immersion', ja: '一生の思い出を創るオリジナル旅', mn: 'Таны хүсэлд нийцсэн аялал' },
      desc: {
        en: 'Jeep safaris, horseback and camel treks, ger family stays, campfires, and stargazing customized to you.',
        ja: 'ジープサファリ、乗馬・ラクダ体験、ゲル宿泊、キャンプファイヤーと星空観察を自由に組み合わせ。',
        mn: 'Жийп аялал, морь ба тэмээ унах, малчин айлын гэр, галын наадам, од эрхэс ажиглах хөтөлбөр.'
      }
    }
  ],

  staff: [
    {
      id: 'staff-1',
      name: 'Bat-Erdene Bold',
      nativeName: 'Б. Бат-Эрдэнэ (Баатар)',
      role: {
        en: 'Co-Founder & Chief Expedition Leader',
        ja: '共同創業者・チーフ遠征ディレクター',
        mn: 'Хамтран үүсгэн байгуулагч · Ерөнхий аяллын ахлагч'
      },
      experience: {
        en: '18+ Years Off-Road Desert & Mountain Navigation',
        ja: 'オフロード砂漠・山岳ナビゲーション歴18年',
        mn: 'Бартаат замын 18 гаруй жилийн аяллын туршлага'
      },
      languages: ['English', 'Mongolian', 'Russian'],
      bio: {
        en: 'Born in South Gobi, Bat-Erdene has led over 400 remote overland expeditions through uncharted dunes and frozen mountain passes with an unblemished safety record.',
        ja: '南ゴビ出身。400回以上のオフロード秘境遠征を率い、道なき砂丘や雪山を熟知するモンゴル屈指のエキスパート。',
        mn: 'Өмнөговь аймагт төрсөн. 400 гаруй удаагийн бартаат замын аяллыг осол эрсдэлгүй удирдан зохион байгуулсан туршлагатай.'
      },
      initials: 'BE',
      color: '#0066b2'
    },
    {
      id: 'staff-2',
      name: 'Sarangerel Purev',
      nativeName: 'П. Сарангэрэл (Саран)',
      role: {
        en: 'Senior Cultural Historian & Lead Guide',
        ja: '主席文化人類学ガイド・学術コーディネーター',
        mn: 'Ахлах соёл судлаач · Ерөнхий хөтөч'
      },
      experience: {
        en: 'M.A. in Nomadic Ethnography, National University of Mongolia',
        ja: 'モンゴル国立大学大学院 遊牧民族学修士',
        mn: 'МУИС-ийн Угсаатны зүйн магистр'
      },
      languages: ['English', 'Japanese', 'Mongolian'],
      bio: {
        en: 'Passionate about ancient Petroglyphs, Tibetan Buddhism, and nomadic oral epics. Sarangerel translates the spiritual heart of Mongolia for guests from around the world.',
        ja: '岩絵群や遊牧民の民間伝承、チベット仏教を専門とし、日本語・英語で深みのある歴史解説をお届けします。',
        mn: 'Хадны сүг зураг, нүүдэлчдийн аман зохиол, буддын шашны өв соёлыг гадаадын зочдод гүн гүнзгий тайлбарлан таниулдаг.'
      },
      initials: 'SP',
      color: '#e52421'
    },
    {
      id: 'staff-3',
      name: 'Talgat Kairat',
      nativeName: 'Талгат Кайрат (Бүргэдчин)',
      role: {
        en: 'Western Altai & Eagle Hunter Operations Director',
        ja: '西アルタイ＆鷹匠遠征オペレーション統括',
        mn: 'Баруун Алтай, Бүргэдчин бүсийн аяллын захирал'
      },
      experience: {
        en: 'Native Bayan-Ölgii Kazakh Expeditionist (12 Years)',
        ja: 'バヤン・ウルギー出身 カザフ遊牧歴12年',
        mn: 'Баян-Өлгий нутгийн уугуул, 12 жилийн туршлагатай'
      },
      languages: ['Kazakh', 'Mongolian', 'English', 'Russian'],
      bio: {
        en: 'Raised in a generational eagle hunting family in Sagsai. Talgat bridges travelers directly into authentic yurt life with Kazakh falconers and high-altitude Potanin Glacier treks.',
        ja: '代々イヌワシ狩猟を営む家系に育ち、本物の鷹匠コミュニティやポタニン氷河トレッキングへの安心な橋渡しを行います。',
        mn: 'Бүргэдээр ан хийдэг малчин гэр бүлд өссөн. Баруун Алтайн өндөр уулын мөсөн гол, казак түмний өвөрмөц ахуйг танилцуулдаг.'
      },
      initials: 'TK',
      color: '#009a44'
    },
    {
      id: 'staff-4',
      name: 'Elena / Munkh-Od Enkhbat',
      nativeName: 'Э. Мөнх-Од (Одко)',
      role: {
        en: 'International Guest Liaison & 24/7 Safety Coordinator',
        ja: '国際ゲスト対応・24時間セーフティコーディネーター',
        mn: 'Гадаад харилцааны менежер · Аюулгүй ажиллагааны зохицуулагч'
      },
      experience: {
        en: 'Wilderness First Responder (WFR) Certified',
        ja: '野外救急救護員（WFR）国際認定',
        mn: 'Олон улсын анхны тусламжийн WFR зэрэгтэй'
      },
      languages: ['English', 'Mongolian', 'Korean'],
      bio: {
        en: 'Coordinates custom travel logistics, flight connections, dietary requirements, and satellite communication check-ins from our central operations hub in Ulaanbaatar.',
        ja: 'ウランバートル本社にて、衛星通信チェックイン、専用フライト手配、食事アレルギー配慮など旅の安全と快適性を24時間バックアップ。',
        mn: 'Улаанбаатар дахь төв оффисоос сансрын холбоо, аяллын маршрутын нарийн төлөвлөлт, нислэгийн зохицуулалтыг хариуцдаг.'
      },
      initials: 'ME',
      color: '#4f46e5'
    }
  ],

  /* --------------------------------------------------------------------------
   * 8b. CUSTOMER REVIEWS / TESTIMONIALS (EDIT, ADD OR REMOVE FREELY)
   * -------------------------------------------------------------------------- */
  reviews: [
    {
      id: 'ichiro-tanaka',
      initials: 'IT',
      color: '#0066b2',
      name: {
        en: 'Ichiro Tanaka - Tokyo',
        ja: '田中一郎さん (Ichiro Tanaka) - 東京',
        mn: 'Танака Ичиро (Ichiro Tanaka) - Токио'
      },
      title: {
        en: 'An Excellent Experience!',
        ja: '素晴らしい体験でした！',
        mn: 'Гайхалтай аялал байлаа!'
      },
      quote: {
        en: 'I traveled to Bayan-Ölgii with an Iris Tours package. The local guide was extremely friendly and customized the itinerary according to our requests. Thanks to their efforts, we were able to create unforgettable memories. I would definitely choose Iris Tours again for my next trip!',
        ja: 'アイリスツアーズのツアーでバヤンウルギーに行きました。現地ガイドの方がとても親切で、私たちの要望に応じたアレンジをしてくれました。おかげで、忘れられない思い出を作ることができました。次の旅行もアイリスツアーズにお願いしたいです！',
        mn: 'Би Айрис Турс компанийн аяллаар Баян-Өлгийд очсон. Орон нутгийн хөтөч маш эелдэг, бидний хүсэлтийн дагуу аяллыг зохион байгуулж өгсөн. Үүний ачаар бид мартагдашгүй дурсамж бүтээж чадсан. Дараагийн аяллаа ч мөн Айрис Турс компанид даатгахыг хүсэж байна!'
      }
    },
    {
      id: 'hanako-sato',
      initials: 'HS',
      color: '#0284c7',
      name: {
        en: 'Hanako Sato - Osaka',
        ja: '佐藤花子さん (Hanako Sato) - 大阪',
        mn: 'Сато Ханако (Hanako Sato) - Осака'
      },
      title: {
        en: 'The Perfect Family Vacation!',
        ja: '家族旅行が最高でした！',
        mn: 'Гэр бүлийн аялал үнэхээр гайхалтай байсан!'
      },
      quote: {
        en: 'We joined an Iris Tours family tour, and it was a wonderful experience. The children especially enjoyed the wide variety of activities available. The staff were incredibly kind and helpful, allowing us to relax and enjoy our trip with complete peace of mind. We sincerely appreciate all their support.',
        ja: 'アイリスツアーズの家族向けツアーを利用しました。子供たちも大喜びで、特にアクティビティが充実していて楽しかったです。スタッフの皆さんもとても親切で、安心して旅行を楽しむことができました。心から感謝しています。',
        mn: 'Бид Айрис Турсын гэр бүлд зориулсан аялалд хамрагдсан. Хүүхдүүд маань ч маш их баярласан бөгөөд ялангуяа төрөл бүрийн үйл ажиллагаанууд үнэхээр сонирхолтой байсан. Ажилтнууд нь маш найрсаг байсан тул бид аяллаа санаа зовох зүйлгүйгээр тав тухтай өнгөрүүлсэн. Чин сэтгэлээсээ талархаж байна.'
      }
    },
    {
      id: 'hideo-yamamoto',
      initials: 'HY',
      color: '#0f766e',
      name: {
        en: 'Hideo Yamamoto - Nagoya',
        ja: '山本英夫さん (Hideo Yamamoto) - 名古屋',
        mn: 'Ямамото Хидэо (Hideo Yamamoto) - Нагоя'
      },
      title: {
        en: 'A Dreamlike Honeymoon on the Great Steppe',
        ja: '夢のような大草原のハネムーン',
        mn: 'Мөрөөдлийн мэт хээр талын бал сар'
      },
      quote: {
        en: 'We chose Iris Tours for our honeymoon, and it was the perfect decision. They prepared a special itinerary just for us, and we enjoyed what felt like a dream vacation. Every detail was carefully planned, and the level of service was exceptional. I would highly recommend Iris Tours to my friends.',
        ja: '新婚旅行でアイリスツアーズを選びました。特別なプランを用意していただき、まさに夢のような時間を過ごすことができました。細かいところまで気配りが行き届いていて、本当に素晴らしかったです。友人にもぜひおすすめしたいです。',
        mn: 'Шинэ гэрлэсэн хосын аялалдаа бид Айрис Турс компанийг сонгосон. Бидэнд зориулсан онцгой хөтөлбөр бэлдэж өгсөн бөгөөд үнэхээр мөрөөдлийн мэт сайхан цагийг өнгөрүүлсэн. Нарийн ширийн зүйлсэд хүртэл анхаарал тавьсан нь үнэхээр сэтгэл хөдөлгөм байлаа. Найз нөхдөдөө заавал санал болгоно.'
      }
    },
    {
      id: 'mayumi-suzuki',
      initials: 'MS',
      color: '#1d4ed8',
      name: {
        en: 'Mayumi Suzuki - Fukuoka',
        ja: '鈴木真由美さん (Mayumi Suzuki) - 福岡',
        mn: 'Сүзүки Маюми (Mayumi Suzuki) - Фүкүока'
      },
      title: {
        en: 'A Smooth and Efficient Business Trip',
        ja: 'ビジネス旅行がスムーズに',
        mn: 'Бизнес аялал маш үр дүнтэй, саадгүй болсон'
      },
      quote: {
        en: 'I used Iris Tours for a business trip, and everything was organized perfectly, from scheduling adjustments to hotel arrangements. Thanks to their professional service, I was able to focus entirely on my work. I would gladly use their services again for future business travel.',
        ja: '仕事での出張にアイリスツアーズのビジネスツアーを利用しました。スケジュールの調整や宿泊先の手配など、全てがスムーズに進み、仕事に集中することができました。次回の出張もぜひ利用したいです。',
        mn: 'Ажлын томилолтоор Айрис Турсын бизнес аяллын үйлчилгээг ашигласан. Хуваарь зохицуулах, буудал захиалах зэрэг бүх зүйл маш сайн зохион байгуулагдсан тул би ажилдаа бүрэн төвлөрч чадсан. Дараагийн томилолтоороо ч дахин ашиглахыг хүсэж байна.'
      }
    },
    {
      id: 'daisuke-nakamura',
      initials: 'DN',
      color: '#0369a1',
      name: {
        en: 'Daisuke Nakamura - Kyoto',
        ja: '中村大輔さん (Daisuke Nakamura) - 京都',
        mn: 'Накамура Дайсүкэ (Daisuke Nakamura) - Киото'
      },
      title: {
        en: 'An Adventurous Journey with Friends',
        ja: '友人との冒険旅行',
        mn: 'Найзуудтайгаа адал явдалт аялал'
      },
      quote: {
        en: 'I traveled abroad with my friends using Iris Tours. They suggested an exciting and adventurous itinerary, and their support throughout the trip was outstanding. It became an unforgettable adventure that we will cherish for years to come. Thank you, Iris Tours!',
        ja: '友人と一緒に海外旅行に行く際に、アイリスツアーズを利用しました。冒険心あふれるプランを提案していただき、現地でのサポートも完璧でした。忘れられない冒険旅行になりました。ありがとう！',
        mn: 'Найзуудтайгаа хамт гадаад аялал хийхдээ Айрис Турсын үйлчилгээг сонгосон. Тэд бидэнд адал явдал дүүрэн хөтөлбөр санал болгож, очсон газарт маань төгс дэмжлэг үзүүлсэн. Үнэхээр мартагдашгүй аялал болсон. Баярлалаа!'
      }
    },
    {
      id: 'sachiko-kimura',
      initials: 'SK',
      color: '#15803d',
      name: {
        en: 'Sachiko Kimura - Sapporo',
        ja: '木村幸子さん (Sachiko Kimura) - 札幌',
        mn: 'Кимүра Сачико (Sachiko Kimura) - Саппоро'
      },
      title: {
        en: 'A Comfortable Tour for Senior Travelers',
        ja: '快適な高齢者向けツアー',
        mn: 'Ахмад настнуудад тохирсон тав тухтай аялал'
      },
      quote: {
        en: "I joined a tour designed specifically for senior travelers. The itinerary was thoughtfully planned to minimize physical strain, allowing us to enjoy the trip comfortably. I am very grateful for the staff's care and attention. I look forward to traveling with Iris Tours again.",
        ja: '高齢者向けのツアーをお願いしました。身体の負担を考慮したプランで、とても快適に旅行を楽しむことができました。スタッフの皆さんの心配りに感謝しています。また利用させていただきます。',
        mn: 'Бид ахмад настнуудад зориулсан аялал захиалсан. Биеийн ачааллыг харгалзан боловсруулсан хөтөлбөрийн ачаар аяллаа маш тав тухтай өнгөрүүлсэн. Ажилтнуудын халамжтай үйлчилгээ, анхааралд маш их талархаж байна. Цаашид дахин үйлчлүүлэх болно.'
      }
    },
    {
      id: 'kenta-takahashi',
      initials: 'KT',
      color: '#4f46e5',
      name: {
        en: 'Kenta Takahashi - Hiroshima',
        ja: '高橋健太さん (Kenta Takahashi) - 広島',
        mn: 'Такахаши Кэнта (Kenta Takahashi) - Хирошима'
      },
      title: {
        en: 'A Unique Experience with a Customized Tour',
        ja: 'カスタムツアーでの特別な体験',
        mn: 'Захиалгат аяллаар онцгой туршлага хуримтлуулсан'
      },
      quote: {
        en: "We wanted a truly personalized travel experience, so we chose Iris Tours' custom tour service. They fulfilled every one of our requests and delivered a trip that exceeded our expectations. Thanks to Iris Tours, we enjoyed a truly special and memorable journey.",
        ja: '自分たちだけの特別なツアーを作りたくて、アイリスツアーズのカスタムツアーを利用しました。私たちのリクエストに全て応えていただき、期待以上の旅行ができました。アイリスツアーズのおかげです。',
        mn: 'Бид зөвхөн өөрсдөдөө зориулсан онцгой аялал хийхийг хүссэн тул Айрис Турсын захиалгат аяллын үйлчилгээг ашигласан. Бидний бүх хүсэлтийг биелүүлж, хүлээлтээс давсан гайхалтай аяллыг бүтээж өгсөн. Энэ бүхэнд Айрис Турсын хамт олонд талархаж байна.'
      }
    }
  ],

  /* --------------------------------------------------------------------------
   * 8c. FREQUENTLY ASKED QUESTIONS (EDIT, ADD OR REMOVE FREELY)
   * -------------------------------------------------------------------------- */
  faqs: [
    {
      id: 'booking',
      category: {
        en: 'Booking & Reservations',
        ja: '予約に関する質問',
        mn: 'Захиалгын талаарх асуултууд'
      },
      items: [
        {
          id: 'how-to-book',
          question: {
            en: 'How can I make a reservation?',
            ja: '予約方法を教えてください。',
            mn: 'Хэрхэн аялал захиалах вэ?'
          },
          answer: {
            en: 'You can book online directly through our website. Select your preferred tour from the Expeditions section, fill in the required details, and complete your inquiry. We also accept reservations by phone and email.',
            ja: '当社のウェブサイトでオンライン予約が可能です。「ツアー」ページから希望するツアーを選び、必要事項を入力して手続きを完了してください。また、電話やメールでも予約を受け付けています。',
            mn: 'Манай вебсайтаар онлайнаар захиалга өгөх боломжтой. «Аяллын хөтөлбөр» хэсгээс хүссэн аяллаа сонгон шаардлагатай мэдээллээ бөглөж илгээгээрэй. Мөн утас болон имэйлээр захиалга авч байна.'
          }
        },
        {
          id: 'cancellation',
          question: {
            en: 'Can I cancel my reservation? What is the cancellation policy?',
            ja: '予約のキャンセルはできますか？キャンセルポリシーは？',
            mn: 'Захиалгаа цуцалж болох уу? Цуцлах журам ямар байдаг вэ?'
          },
          answer: {
            en: 'Reservations can be canceled, though cancellation fees may apply depending on timing. Please check the confirmation email sent when you book for full details of our cancellation policy.',
            ja: '予約のキャンセルは可能ですが、キャンセル料が発生する場合があります。キャンセルポリシーについては、予約時にお送りする確認メールに詳細を記載していますので、ご確認ください。',
            mn: 'Захиалгаа цуцлах боломжтой боловч цуцлалтын шимтгэл тооцогдож болно. Цуцлалтын нөхцөлийн дэлгэрэнгүй мэдээллийг захиалгын баталгаажуулах имэйлээс шалгана уу.'
          }
        }
      ]
    },
    {
      id: 'tours',
      category: {
        en: 'Tours & Travel Support',
        ja: 'ツアーに関する質問',
        mn: 'Аяллын талаарх асуултууд'
      },
      items: [
        {
          id: 'change-date',
          question: {
            en: 'How can I change my departure date?',
            ja: '旅行の出発日を変更したいのですが、どうすればいいですか？',
            mn: 'Аяллын эхлэх огноогоо өөрчлөхийг хүсвэл яах вэ?'
          },
          answer: {
            en: 'Please contact us as early as possible if you need to change your departure date. Changes may be possible depending on availability, and change fees may apply. Contact our team for details.',
            ja: '出発日を変更する場合は、できるだけ早くご連絡ください。空き状況によって変更が可能な場合もございます。変更手数料が発生することがありますので、詳しくは当社までお問い合わせください。',
            mn: 'Аяллын огноогоо өөрчлөх бол аль болох эрт бидэнтэй холбогдоорой. Сул орон зайн боломжоос хамаарч өөрчлөх боломжтой бөгөөд өөрчлөлтийн шимтгэл гарч болзошгүй тул дэлгэрэнгүй мэдээллийг биднээс лавлана уу.'
          }
        },
        {
          id: 'emergencies',
          question: {
            en: 'I am worried about unexpected issues during the trip. How are they handled?',
            ja: '旅行中のトラブルが心配です。どう対処すれば良いですか？',
            mn: 'Аяллын үеэр гэнэтийн асуудал гарвал яаж шийдэх вэ?'
          },
          answer: {
            en: 'In the event of any issue or emergency during your tour, our local emergency contacts and support staff will assist you promptly. We also recommend purchasing travel insurance before departure.',
            ja: '旅行中のトラブルや緊急事態には、現地の緊急連絡先やサポートスタッフが対応いたします。また、旅行保険の加入をお勧めしております。',
            mn: 'Аяллын үеэр ямар нэг асуудал эсвэл яаралтай нөхцөл байдал үүссэн тохиолдолд манай орон нутгийн шуурхай холбоо барих баг болон туслах ажилтнууд түргэн шуурхай тусална. Мөн аяллын даатгалд хамрагдахыг зөвлөж байна.'
          }
        }
      ]
    },
    {
      id: 'payment',
      category: {
        en: 'Payment',
        ja: '支払いに関する質問',
        mn: 'Төлбөрийн асуултууд'
      },
      items: [
        {
          id: 'payment-methods',
          question: {
            en: 'What payment methods are available?',
            ja: '支払い方法は何がありますか？',
            mn: 'Ямар хэлбэрээр төлбөр төлж болох вэ?'
          },
          answer: {
            en: 'We accept payment by credit card and bank transfer.',
            ja: '支払いはクレジットカード、銀行振込で対応しています。',
            mn: 'Бид кредит карт болон банкны шилжүүлгээр төлбөр хүлээн авч байна.'
          }
        }
      ]
    },
    {
      id: 'tour-details',
      category: {
        en: 'Tour Details & Inclusions',
        ja: 'ツアー内容に関する質問',
        mn: 'Аяллын агуулга ба үйлчилгээ'
      },
      items: [
        {
          id: 'inclusions',
          question: {
            en: 'What is included in each tour package?',
            ja: 'ツアーに含まれる料金の詳細を知りたいのですが。',
            mn: 'Аялалд ямар үйлчилгээнүүд багтдаг вэ?'
          },
          answer: {
            en: 'Each tour package typically includes accommodations, transportation, meals (depending on the itinerary), and admission fees for sightseeing destinations.',
            ja: '各ツアーの料金には、宿泊費、交通費、食事代（スケジュールによる）、観光地の入場料などが含まれています。',
            mn: 'Аялал бүрт байрлах газар, тээвэр, хоол (хөтөлбөрийн дагуу), үзэсгэлэнт газруудын нэвтрэх хураамж зэрэг үйлчилгээнүүд багтсан байдаг.'
          }
        },
        {
          id: 'child-rates',
          question: {
            en: 'Are there special rates for children?',
            ja: '子供料金の設定はありますか？',
            mn: 'Хүүхдэд зориулсан тусгай нөхцөл байдаг уу?'
          },
          answer: {
            en: 'Yes, special child rates are available on selected tours. Please let us know the ages of any children traveling when you inquire.',
            ja: '子供料金の設定があるツアーもございます。',
            mn: 'Тийм ээ, зарим аялалд хүүхдэд зориулсан тусгай нөхцөл үйлчилдэг. Лавлахдаа хүүхдүүдийн насыг дурдана уу.'
          }
        }
      ]
    },
    {
      id: 'other',
      category: {
        en: 'Other Questions',
        ja: 'その他の質問',
        mn: 'Бусад асуултууд'
      },
      items: [
        {
          id: 'insurance',
          question: {
            en: 'Do I need travel insurance?',
            ja: '旅行保険は必要ですか？',
            mn: 'Аяллын даатгал шаардлагатай юу?'
          },
          answer: {
            en: 'We strongly recommend purchasing appropriate travel insurance to cover unexpected events such as accidents, illness, or trip cancellations.',
            ja: '旅行保険の加入は強くお勧めしております。事故や病気、旅行中のキャンセル等に備えるためにも、適切な保険に加入することを推奨しています。',
            mn: 'Осол гэмтэл, өвчин эмгэг, аялал цуцлагдах зэрэг гэнэтийн эрсдэлээс сэргийлэх зорилгоор тохирох аяллын даатгалд заавал хамрагдахыг бид чандлан зөвлөж байна.'
          }
        },
        {
          id: 'language-support',
          question: {
            en: 'Is language support available on site?',
            ja: '現地での言語サポートはありますか？',
            mn: 'Аяллын үеэр хэлний дэмжлэг үзүүлэх үү?'
          },
          answer: {
            en: 'Yes, we provide on-site language support. Our tour guides speak Japanese so you can travel without language worries, and we also share local emergency contact details for complete peace of mind.',
            ja: '現地での言語サポートを提供しています。ツアーガイドが日本語を話すため、言語の心配はありません。現地の緊急連絡先もご案内していますので、ご安心ください。',
            mn: 'Тийм ээ, бид газар дээр нь хэлний дэмжлэг үзүүлдэг. Манай хөтөч нар япон, англи хэлээр ярьдаг тул хэлний бэрхшээлгүйгээр аялах боломжтой бөгөөд орон нутгийн яаралтай тусламжийн дугааруудыг урьдчилан өгдөг тул санаа амар аялаарай.'
          }
        }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 9. HEADLINES, NAVIGATION & GENERAL PAGE COPY (EN / JA / MN)
   * -------------------------------------------------------------------------- */
  copy: {
    en: {
      nav: {
        destinations: 'Destinations',
        expeditions: 'Expeditions',
        planner: 'Trip Planner',
        culture: 'Nomadic Culture',
        aboutUs: 'About Us',
        bookExpedition: 'Book Expedition'
      },
      hero: {
        kicker: 'Land of the Eternal Blue Sky',
        subkicker: 'Мөнх хөх тэнгэрийн орон',
        headline: 'Journey into the Last Untamed Frontier on Earth.',
        description: 'Experience vast sand dunes of the Great Gobi, glacial peaks of the Altai eagle hunters, and sacred larch forests of Lake Khuvsgul. Travel freely where hospitality is ancient law and horizons know no fences.',
        planCta: 'Plan Your Expedition',
        exploreCta: 'Explore 5 Regions',
        soundscapePlaying: 'Steppe Soundscape Playing',
        soundscapeListen: 'Listen to Steppe Soundscape',
        soundscapeNote: 'Synthesized natural steppe winds & Morin Khuur resonant drone',
        metric1Val: '260+',
        metric1Label: 'Sunny Blue Sky Days per Year',
        metric2Val: '1.56M km²',
        metric2Label: 'Untamed Territory (18th Largest on Earth)',
        metric3Val: '3,000+ Years',
        metric3Label: 'Continuous Living Nomadic Heritage',
        metric4Val: '0 Fences',
        metric4Label: 'Freedom of Roaming Across Open Steppe',
        captionTitle: 'Orkhon Valley UNESCO World Heritage',
        captionDesc: 'Where nomadic life remains unbroken after three millennia.'
      },
      destinations: {
        kicker: '01. Iconic Regions & Biomes',
        heading: 'Five Extraordinary Landscapes',
        subtitle: 'From the singing dunes of the southern Gobi to the glaciated 4,000-meter Altai peaks and the sacred alpine taiga of Khuvsgul.',
        filterAll: 'All Regions',
        filterGobi: 'Gobi',
        filterKhuvsgul: 'Khuvsgul',
        filterAltai: 'Altai',
        filterCentral: 'Central Steppe',
        filterCapital: 'Capital & East',
        fromUb: 'km from UB',
        guideButton: 'Full Guide & GPS',
        bookTripButton: 'Book Trip',
        bestSeasonLabel: 'Best Season',
        terrainLabel: 'Terrain'
      },
      expeditions: {
        kicker: '02. Curated Expeditions',
        heading: 'Handcrafted Mongolian Itineraries',
        subtitle: 'All expeditions include experienced local steppe drivers, English-speaking guides, private heated ger camp lodgings, and all national park permits.',
        days: 'Days',
        difficulty: 'Difficulty',
        vehicle: 'Expedition Vehicle:',
        duration: 'Duration:',
        smallGroup: 'Small Group: 2 to 6 travelers maximum',
        includedHeading: 'Included in Expedition',
        inquireButton: 'Inquire & Customize This Expedition',
        dayByDayHeading: 'Day-by-Day Route & Lodgings',
        dayByDayHint: 'Click any day to view details',
        stay: 'Stay:',
        amenityNote: 'Includes traditional warm evening meal, filtered water, and private stove fuel.'
      },
      planner: {
        kicker: '03. Custom Expedition Engine',
        heading: 'Build Your Mongolian Route',
        subtitle: 'Select your timeframe, regions of interest, and preferred comfort level. Our expedition algorithm computes realistic off-road drive times and vehicle specs.',
        durationLabel: '1. Expedition Duration',
        miniSteppe: '4 Days (Mini Steppe)',
        classicOverland: '10 Days (Classic Overland)',
        transMongolia: '21 Days (Trans-Mongolia)',
        regionsLabel: '2. Select Regions to Traverse',
        regionsHint: 'Select 1 or more',
        styleLabel: '3. Travel Style & Accommodation',
        seasonLabel: '4. Season & Timing',
        simOutput: 'Route Simulation Output',
        customPlanTitle: 'Custom Expedition Plan',
        estDistance: 'Est. Distance',
        overlandTracks: 'Overland steppe & tracks',
        avgDriving: 'Avg. Driving',
        photoStops: 'Plenty of photo stops',
        recommendedVehicle: 'Recommended Vehicle',
        seasonGear: 'Season & Gear Advisory',
        requestQuoteCta: 'Request Custom Route & Dates'
      },
      culture: {
        kicker: '04. Sacred Hospitality & Customs',
        heading: 'Nomadic Living & The Ger Code',
        subtitle: 'In the open steppe where travelers are few and winters are harsh, hospitality is not merely a courtesy—it is a sacred moral imperative.',
        photoCaptionTitle: 'The Sacred Hearth:',
        photoCaptionDesc: 'The south-facing door ensures the morning sun shines directly into the central altar.',
        introHeading: 'A Home Without Corners, Open to Any Traveler',
        introP1: 'When traveling across the steppe, you will find that nomadic gers are never locked. Traditionally, if the owners are out herding livestock, a traveler may enter, boil tea on the hearth, eat dried curd, and rest before moving on.',
        introP2: 'However, entering a ger requires mindful respect for centuries-old customs designed to preserve the blessing (Khisig) of the family.',
        tabRules: '5 Golden Rules of Etiquette',
        tabAnatomy: 'Anatomy of a Ger',
        tabCuisine: 'Steppe Culinary Traditions',
        nomadCustom: 'Nomad Custom:'
      },
      toolkit: {
        kicker: '05. Practical Field Toolkit',
        heading: 'Traveler Essentials & Steppe Intelligence',
        subtitle: 'Currency conversion, visa entry status, and festival calendars for expedition planning.',
        currencyTitle: 'Mongolian Tugrik (MNT ₮) Converter',
        youHave: 'You Have',
        equalsInMnt: 'Equals in Mongolian ₮',
        priceBenchmarks: 'Steppe Price Benchmarks:',
        buuzPrice: 'Plate of warm Buuz dumplings (5 pcs):',
        horsePrice: '1 Hour Horseback Riding with herder:',
        cashmerePrice: 'Traditional Cashmere Scarf:',
        visaTitle: 'Visa & Entry Status',
        visaUpdated: 'Updated 2026',
        visaPlaceholder: 'Type your country (e.g. United States, Japan)...',
        visaOfficial: 'Official e-Visa portal: evisa.gov.mn',
        visaPassport: 'Passport validity: 6+ months',
        festivalsTitle: 'Iconic Annual Festivals'
      },
      booking: {
        kicker: 'Expedition Inquiry & Reservation',
        title: 'Reserve Your Mongolian Odyssey',
        subtitle: 'No deposit charged today. Our Ulaanbaatar expedition director will review your route within 24 hours.',
        selectLabel: 'Select Expedition or Region',
        dateLabel: 'Target Departure Date',
        travelersLabel: 'Number of Travelers',
        lodgingLabel: 'Preferred Accommodation',
        contactLabel: 'Lead Traveler Contact',
        fullNamePlaceholder: 'Full Name *',
        emailPlaceholder: 'Email Address *',
        phonePlaceholder: 'WhatsApp or Mobile Phone (+country code)',
        notesPlaceholder: 'Special requests, dietary requirements, horse riding experience...',
        quoteLabel: 'Inquiry Summary',
        quoteIncludes: 'Includes 4x4, driver, guide, meals & camps',
        submitButton: 'Submit Expedition Inquiry',
        cancelButton: 'Cancel',
        confirmedTitle: 'Inquiry Received! Баярлалаа!',
        confirmedSubtitle: 'We have logged your request and our Ulaanbaatar team will contact you.',
        refLabel: 'BOOKING REFERENCE',
        whatNext: 'What Happens Next:',
        returnButton: 'Return to Site'
      },
      footer: {
        brandDesc: 'Iris Tours LLC — Licensed Mongolian tour operator since 2000. Crafting unforgettable journeys across the steppes, Gobi Desert, Lake Khuvsgul, and Altai Mountains.',
        office: 'Ulaanbaatar Office: Flower Hotel West Wing 100A, Zaluuchuud Street-1, Bayanzurkh District-18, Mongolia',
        regionsHeading: 'Expedition Regions',
        resourcesHeading: 'Traveler Field Resources',
        emergencyHeading: 'Mongolia Emergency Support',
        touristPolice: 'Tourist Police (English):',
        medical: 'Emergency Medical Ambulance: 103',
        policeFire: 'Police: 102 · Fire Rescue: 101',
        partnerNote: 'Licensed Tour Operator (ITO/1263).',
        rights: 'Iris Tours LLC. All rights reserved.'
      },
      about: {
        kicker: 'Our Story & Company Overview',
        heading: 'About Iris Tours LLC (IRIS TOURS Co., Ltd)',
        subtitle: 'Established in November 2000 in Ulaanbaatar, we create lifelong memories across Mongolia’s vast steppes, majestic mountains, and living nomadic culture.',
        storyTitle: 'Unforgettable Memories in Mongolia Since 2000',
        storyText1: 'Founded in November 2000 (License ITO/1263), Iris Tours LLC is an experienced Ulaanbaatar-based tour operator specializing in inbound and outbound travel, FIT, SIT, MICE, flight reservations, dedicated transport, and multilingual guides and interpreters.',
        storyText2: 'From jeep safaris and wildlife watching across the open steppe to camel rides in the Gobi, horseback treks, ger stays with nomadic families, campfires under brilliant starry skies, and Ulaanbaatar cultural sightseeing, our team tailors every journey to your exact wishes.',
        pillar1Title: 'Japanese-Speaking Guides & Personal Support',
        pillar1Desc: 'Our 5 full-time specialists and 10 seasonal field staff offer dedicated support in Japanese, English, and Mongolian from arrival to departure.',
        pillar2Title: 'Customizable Tours & Cultural Immersion',
        pillar2Desc: 'Whether traveling with family, for business, or seeking high adventure, we craft custom itineraries centered on authentic hospitality, folk music, and starry nights.',
        exhibitionKicker: 'Upcoming Exhibition · Amsterdam, Jan 2–3, 2027',
        achievementsHeading: 'Company Credentials & Highlights',
        achievementsSubtitle: 'Operating with official licensing since 2000.',
        teamHeading: 'Leadership & Senior Field Team',
        teamSubtitle: 'Meet the coordinators, cultural guides, and expedition leaders supporting your Mongolian journey.',
        contactHeading: 'How to Contact Us',
        contactSubtitle: 'Contact our Ulaanbaatar office anytime by phone, email, Line, WeChat, Viber, or the inquiry form below (Japanese, English & Mongolian available).',
        officeTitle: 'Ulaanbaatar Office (Flower Hotel West Wing 100A)',
        phoneTitle: 'Office Phone & 24/7 Emergency Mobile',
        emailTitle: 'Email & Direct Messaging',
        quickChatTitle: 'Quick Chat & Direct Messaging',
        hoursTitle: 'Business Hours',
        sendMessageTitle: 'Send Us an Inquiry',
        formName: 'Your Full Name',
        formEmail: 'Your Email Address',
        formInquiryType: 'Inquiry Subject',
        formMessage: 'How can we help plan your trip to Mongolia?',
        formSubmit: 'Send Message to IRIS TOURS',
        formSending: 'Sending Inquiry...',
        formSuccess: 'Thank you! Your message has been received. Our Ulaanbaatar team will reply promptly.',
        formPendingSetup: 'Online form delivery is almost ready. Click below to send this exact message directly by email to our team.',
        formError: 'We could not send your message automatically right now. Please click below to send it directly by email.',
        formMailtoBtn: 'Send via Email App',
        copyIdCopied: 'Copied!',
        copyAddressBtn: 'Copy Office Address',
        copiedAddress: 'Address copied to clipboard!'
      },
      reviews: {
        kicker: 'Customer Reviews & Guest Stories',
        heading: 'Voices From Our Travelers',
        subtitle: 'Stories shared by families, couples, business travelers, seniors, and explorers who journeyed across Mongolia with Iris Tours.'
      },
      faq: {
        kicker: 'Frequently Asked Questions',
        heading: 'Common Questions About Your Trip',
        subtitle: 'Answers about booking, cancellations, schedule changes, payments, inclusions, insurance, and on-site language support.'
      }
    },

    ja: {
      nav: {
        destinations: '観光地・名所',
        expeditions: '遠征・ツアー',
        planner: '旅程プランナー',
        culture: '遊牧文化とゲル',
        aboutUs: '私たちについて',
        bookExpedition: 'ツアーを予約する'
      },
      hero: {
        kicker: '永遠の青空が広がる国・モンゴル',
        subkicker: 'Land of the Eternal Blue Sky',
        headline: '地球上に残された、最後の秘境へ。',
        description: '大ゴビ砂漠の歌う砂丘、アルタイ山脈のイヌワシ狩猟民、そして「青い真珠」フブスグル湖の原生林。柵のない大草原と温かい遊牧民の歓待があなたを迎えます。',
        planCta: 'ツアー日程を作成する',
        exploreCta: '5つの絶景地域を見る',
        soundscapePlaying: '大草原の環境音 再生中',
        soundscapeListen: '大草原の風と馬頭琴の音を聴く',
        soundscapeNote: 'Web Audioによる草原の風音とホーミー・倍音ドローン',
        metric1Val: '260日+',
        metric1Label: '年間快晴日数（青空の国）',
        metric2Val: '156万km²',
        metric2Label: '広大な大自然（日本の約4倍）',
        metric3Val: '3,000年以上',
        metric3Label: '今も受け継がれる生きた遊牧文化',
        metric4Val: '0の柵',
        metric4Label: '見渡す限り自由な地平線と草原',
        captionTitle: 'オルホン渓谷（ユネスコ世界文化遺産）',
        captionDesc: '三千年もの間、自然と調和してきた遊牧の暮らし。'
      },
      destinations: {
        kicker: '01. 5つの代表的ランドスケープ',
        heading: 'モンゴルが誇る5つの絶景',
        subtitle: '南部のゴビ砂漠から西部の氷河抱くアルタイ山脈、北部のフブスグル湖タイガ林まで。',
        filterAll: 'すべての地域',
        filterGobi: 'ゴビ砂漠',
        filterKhuvsgul: 'フブスグル湖',
        filterAltai: 'アルタイ山脈',
        filterCentral: '中央草原オルホン',
        filterCapital: 'ウランバートル近郊',
        fromUb: 'km（UB発）',
        guideButton: '地域ガイド・GPS座標',
        bookTripButton: 'この地域を予約',
        bestSeasonLabel: 'おすすめの季節',
        terrainLabel: '地形'
      },
      expeditions: {
        kicker: '02. 厳選遠征ツアー',
        heading: '専門ガイドと巡る安心のツアー',
        subtitle: '全ツアーに熟練の悪路ドライバー、日本語または英語ガイド、暖炉付きツーリストゲル、国立公園入場料が含まれます。',
        days: '日間',
        difficulty: '難易度',
        vehicle: '使用車両:',
        duration: '期間:',
        smallGroup: '少人数制: 2名〜最大6名様限定',
        includedHeading: 'ツアーに含まれるもの',
        inquireButton: 'このプランの空き状況・カスタマイズを相談',
        dayByDayHeading: '日別行程と宿泊施設',
        dayByDayHint: '各日程をクリックすると詳細を表示します',
        stay: '宿泊:',
        amenityNote: '温かい夕食、清潔な飲料水、夜間の薪ストーブ燃料を含みます。'
      },
      planner: {
        kicker: '03. カスタムルート設計エンジン',
        heading: 'あなただけのモンゴル旅程を作成',
        subtitle: '希望の日数、訪問したい地域、旅行スタイルを選択してください。オフロードの走行時間と推奨車種をリアルタイムで算出します。',
        durationLabel: '1. 旅行日数を選択',
        miniSteppe: '4日間（ショート草原）',
        classicOverland: '10日間（王道オーバーランド）',
        transMongolia: '21日間（モンゴル大横断）',
        regionsLabel: '2. 訪問したい地域を選択',
        regionsHint: '複数選択可能',
        styleLabel: '3. 宿泊と旅のスタイル',
        seasonLabel: '4. 渡航時期・季節',
        simOutput: 'ルート算出シミュレーション結果',
        customPlanTitle: 'オーダーメイド遠征プラン',
        estDistance: '推定走行距離',
        overlandTracks: '草原オフロード道',
        avgDriving: '1日平均移動',
        photoStops: '写真撮影・休憩多数',
        recommendedVehicle: '推奨車種',
        seasonGear: '気候・持ち物アドバイス',
        requestQuoteCta: '希望ルート・日程を問い合わせる'
      },
      culture: {
        kicker: '04. 神聖なもてなしとマナー',
        heading: '遊牧民の暮らしとゲルの作法',
        subtitle: '過酷な自然と共に生きる大草原において、旅人をもてなすことは義務であり古からの神聖な道徳です。',
        photoCaptionTitle: 'ゲルの暖炉と中心軸:',
        photoCaptionDesc: '南向きの扉から朝の陽光が差し込み、聖なる火と天の窓を結びます。',
        introHeading: '角のない円い家、旅人をいつでも歓迎する場所',
        introP1: '草原を旅していると、遊牧民のゲルには鍵がかかっていないことに気づきます。主人が放牧に出ていても、旅人は中に入って火を起こし、お茶を沸かして休むことができます。',
        introP2: 'ただし、ゲルに入る際には、家族の福徳（ヒシグ）を守るための伝統的な作法を守る必要があります。',
        tabRules: 'ゲルの5つの掟（エチケット）',
        tabAnatomy: 'ゲルの構造と名称',
        tabCuisine: '遊牧民の伝統食',
        nomadCustom: '遊牧の作法:'
      },
      toolkit: {
        kicker: '05. 実用トラベルツール',
        heading: '旅に必要な現地情報とツール',
        subtitle: 'モンゴル・トゥグルグ（MNT）為替計算、ビザ案内、年間祭礼カレンダー。',
        currencyTitle: 'トゥグルグ（MNT ₮）両替シミュレーター',
        youHave: '所持通貨',
        equalsInMnt: 'モンゴル・トゥグルグ（₮）換算',
        priceBenchmarks: '現地の物価目安:',
        buuzPrice: 'ボーズ（蒸し羊肉まん）5個一皿:',
        horsePrice: '遊牧民との乗馬体験（1時間）:',
        cashmerePrice: '高級モンゴルカシミヤマフラー:',
        visaTitle: 'ビザ・入国要件チェッカー',
        visaUpdated: '2026年最新情報',
        visaPlaceholder: '国名を入力（例: Japan, 日本, United States）...',
        visaOfficial: '公式電子ビザ申請: evisa.gov.mn',
        visaPassport: 'パスポート残存期間: 6ヶ月以上必要',
        festivalsTitle: 'モンゴルの三大祭りと年中行事'
      },
      booking: {
        kicker: '遠征ツアー予約・お問い合わせフォーム',
        title: 'モンゴル大自然への旅を予約',
        subtitle: '本日のお支払いは不要です。ウランバートルの専任ツアーディレクターが24時間以内にご提案いたします。',
        selectLabel: 'ツアーまたは希望地域を選択',
        dateLabel: '出発希望日',
        travelersLabel: '参加人数',
        lodgingLabel: '希望する宿泊形態',
        contactLabel: '代表者様のご連絡先',
        fullNamePlaceholder: 'お名前（ローマ字または漢字）*',
        emailPlaceholder: 'メールアドレス *',
        phonePlaceholder: '電話番号またはLINE/WhatsApp（国番号含む）',
        notesPlaceholder: '食事制限、乗馬経験、空港送迎、特別なご希望など...',
        quoteLabel: 'お問い合わせ内容の確認',
        quoteIncludes: '4WD専用車、熟練ドライバー、ガイド、食事、ゲル宿泊込み',
        submitButton: 'ツアー予約・問合せを送信',
        cancelButton: 'キャンセル',
        confirmedTitle: 'お問い合わせを受け付けました！Баярлалаа！',
        confirmedSubtitle: '内容を確認のうえ、担当者よりメールにて詳細日程をご案内いたします。',
        refLabel: 'お問い合わせ番号',
        whatNext: '今後の流れ:',
        returnButton: 'サイトへ戻る'
      },
      footer: {
        brandDesc: '2000年11月設立・アイリスツアーズ（Iris Tours LLC）。ゴビ砂漠、フブスグル湖、アルタイ山脈まで、一生の思い出をモンゴルでお届けします。',
        office: 'ウランバートル本社: Flower Hotel West Wing 100A, Zaluuchuud street-1, Bayanzurkh district-18, Ulaanbaatar 15160, Mongolia',
        regionsHeading: '探索地域',
        resourcesHeading: '旅行者向けツール',
        emergencyHeading: '緊急連絡先（モンゴル国内）',
        touristPolice: '外国人ツーリスト警察（英語）:',
        medical: '救急医療（救急車）: 103',
        policeFire: '警察: 102 · 消防: 101',
        partnerNote: '旅行ライセンス ITO/1263',
        rights: 'Iris Tours LLC. All rights reserved.'
      },
      about: {
        kicker: '会社情報・一生の思い出をモンゴルで',
        heading: 'アイリスツアーズ（IRIS TOURS Co., Ltd）について',
        subtitle: '2000年11月設立。広大な草原、壮大な山々、遊牧民の温かいもてなしに触れる、一生の思い出に残るモンゴルの旅をご案内します。',
        storyTitle: '一生の思い出をモンゴルで — 2000年創業の安心実績',
        storyText1: 'アイリスツアーズ（IRIS TOURS Co., Ltd / 旅行ライセンス ITO/1263）は、2000年11月にウランバートルで設立されたモンゴルツアーオペレーターです。インバウンド＆アウトバウンド旅行、FIT（個人旅行）、SIT（特別企画）、MICE（団体・視察）、航空券予約手配、通訳・日本語ツアーガイド手配、専用車両手配まで一貫して行っています。',
        storyText2: '広大な草原を駆けるジープサファリや乗馬・ラクダトレッキング、ゲルでの宿泊体験、伝統料理や民族音楽・舞踊の鑑賞、そして満天の星空の下でのキャンプファイヤーまで。お客様一人一人のご希望に合わせたカスタマイズツアーで、理想の旅を実現します。',
        pillar1Title: '日本語対応＆専任スタッフによるきめ細かなサポート',
        pillar1Desc: '正社員5名・観光シーズン契約スタッフ10名の体制で、日本語が話せる経験豊富なガイドと緊急連絡窓口が安心して旅を楽しめるよう支えます。',
        pillar2Title: 'ご希望に合わせたカスタマイズツアー',
        pillar2Desc: '家族旅行、ハネムーン、友人との冒険、ご高齢のお客様向けプラン、ビジネス出張まで、目的や体力に合わせた最適な行程を作成します。',
        exhibitionKicker: '出展予定 · アムステルダム旅行博 2027年1月2日・3日',
        achievementsHeading: '会社概要と信頼の実績',
        achievementsSubtitle: '2000年より公認ライセンスのもと信頼のモンゴル旅行をご提供しています。',
        teamHeading: 'リーダーシップ＆遠征隊スタッフ',
        teamSubtitle: 'あなたのモンゴル旅行を支える現地ガイド・通訳・手配スタッフをご紹介します。',
        contactHeading: 'お問い合わせ（日本語可）',
        contactSubtitle: 'モンゴル旅行のご質問、カスタマイズのご要望、ご予約は、お電話・メール・LINE・WeChat・Viberまたは下記フォームよりお気軽にご連絡ください。',
        officeTitle: 'ウランバートル本社住所（Flower Hotel西棟100A）',
        phoneTitle: '電話番号・緊急連絡先',
        emailTitle: '電子メール・SNS連絡先',
        quickChatTitle: 'チャット・SNSで直接相談',
        hoursTitle: '営業時間',
        sendMessageTitle: 'オンラインでお問い合わせを送信',
        formName: 'お名前（フルネーム）',
        formEmail: 'メールアドレス',
        formInquiryType: 'お問い合わせ項目',
        formMessage: 'ご質問・ご希望の旅程など',
        formSubmit: 'IRIS TOURSへメッセージを送信',
        formSending: '送信中...',
        formSuccess: 'ありがとうございます！メッセージを受け付けました。担当者より迅速にご返信いたします。',
        formPendingSetup: 'オンラインフォームの接続設定が完了していません。下のボタンからメールアプリで直接お送りいただけます。',
        formError: '自動送信に失敗しました。下のボタンからメールアプリでそのままお送りください。',
        formMailtoBtn: 'メールアプリで送信',
        copyIdCopied: 'コピー完了',
        copyAddressBtn: '本社住所をコピー',
        copiedAddress: '住所をクリップボードにコピーしました！'
      },
      reviews: {
        kicker: 'お客様の声・旅行記',
        heading: 'アイリスツアーズをご利用いただいた皆様の声',
        subtitle: 'ご家族旅行や新婚旅行、ビジネス出張、シニア向けプラン、カスタムツアーまで、実際にモンゴルを旅されたお客様からのご感想をご紹介します。'
      },
      faq: {
        kicker: 'よくあるご質問（FAQ）',
        heading: 'ご予約・ツアーに関するよくあるご質問',
        subtitle: 'ご予約方法やキャンセルポリシー、出発日の変更、お支払い、含まれる内容、旅行保険、現地での言語サポートについてご案内します。'
      }
    },

    mn: {
      nav: {
        destinations: 'Үзэсгэлэнт газрууд',
        expeditions: 'Аяллын хөтөлбөр',
        planner: 'Маршрут төлөвлөгч',
        culture: 'Нүүдэлчдийн соёл',
        aboutUs: 'Бидний тухай',
        bookExpedition: 'Аялал захиалах'
      },
      hero: {
        kicker: 'Мөнх хөх тэнгэрийн орон',
        subkicker: 'Land of the Eternal Blue Sky',
        headline: 'Дэлхийн хамгийн сүүлчийн онгон дагшин нутгаар аялаарай.',
        description: 'Их говийн дуут манхан, Баянзагийн улаан цав, Алтайн бүргэдчин түмэн, Хөвсгөлийн хөх сувд нуурын тайгаар аялаарай. Хашаа хороогүй уудам тал, эртний зочломтгой уламжлал таныг угтана.',
        planCta: 'Аяллаа төлөвлөх',
        exploreCta: '5 бүс нутагтай танилцах',
        soundscapePlaying: 'Талын салхи ба морин хуур эгшиглэж байна',
        soundscapeListen: 'Талын салхи ба морин хуурын аялгуу сонсох',
        soundscapeNote: 'Web Audio-р үүсгэсэн салхины чимээ ба хөөмийн өнгө',
        metric1Val: '260+ өдөр',
        metric1Label: 'Жилийн цэлмэг нарлаг өдрүүд',
        metric2Val: '1.56 сая км²',
        metric2Label: 'Уудам онгон байгаль (Дэлхийд 18-р байр)',
        metric3Val: '3,000+ жил',
        metric3Label: 'Амьд хадгалагдсан нүүдэлчдийн соёл',
        metric4Val: '0 хашаа',
        metric4Label: 'Тал нутгаар чөлөөтэй нүүдэллэх эрх чөлөө',
        captionTitle: 'Орхоны хөндий (ЮНЕСКО-гийн Дэлхийн өв)',
        captionDesc: 'Гурван мянган жилийн турш тасралтгүй үргэлжилсэн нүүдлийн амьдрал.'
      },
      destinations: {
        kicker: '01. Байгалийн үзэсгэлэнт 5 бүс нутаг',
        heading: 'Монгол орны хосгүй гайхамшигт нутгууд',
        subtitle: 'Өмнөд говийн элсэн манхнаас эхлээд Алтайн сүрлэг цаст оргилууд, Хөвсгөлийн хөвч тайга хүртэл.',
        filterAll: 'Бүх бүс нутаг',
        filterGobi: 'Өмнөговь',
        filterKhuvsgul: 'Хөвсгөл',
        filterAltai: 'Алтайн нуруу',
        filterCentral: 'Орхон · Төв нутаг',
        filterCapital: 'Тэрэлж · Улаанбаатар',
        fromUb: 'км Улаанбаатараас',
        guideButton: 'Дэлгэрэнгүй & GPS',
        bookTripButton: 'Аялал захиалах',
        bestSeasonLabel: 'Тохиромжтой улирал',
        terrainLabel: 'Гадаргын хэлбэр'
      },
      expeditions: {
        kicker: '02. Онцгой аяллын хөтөлбөрүүд',
        heading: 'Мэргэжлийн хөтөчтэй баталгаат аяллууд',
        subtitle: 'Бүх аялалд туршлагатай жолооч, 4WD тэрэг, мэргэжлийн хөтөч, жуулчны тохилог гэр бааз, дархан цаазат газрын зөвшөөрөл багтсан.',
        days: 'өдөр',
        difficulty: 'Бэрхшээл',
        vehicle: 'Унаа тээвэр:',
        duration: 'Үргэлжлэх хугацаа:',
        smallGroup: 'Цөөн хүнтэй баг: 2-6 аялагч',
        includedHeading: 'Аялалд багтсан зүйлс',
        inquireButton: 'Энэ аяллыг захиалах / тохируулах',
        dayByDayHeading: 'Өдөр бүрийн хөтөлбөр ба хоноглох газар',
        dayByDayHint: 'Өдөр бүрийн дэлгэрэнгүйг товшиж харна уу',
        stay: 'Хоноглох:',
        amenityNote: 'Өглөө, өдөр, оройн халуун хоол, цэвэр ус, гэрийн галлагаа багтсан.'
      },
      planner: {
        kicker: '03. Аяллын маршрут тооцоолуур',
        heading: 'Өөрийн аяллын төлөвлөгөөг боловсруулах',
        subtitle: 'Хугацаа, сонирхож буй бүс нутаг, тав тухын зэргээ сонгоно уу. Манай тооцоолуур бартаат замын цаг, шаардлагатай унааг тооцоолно.',
        durationLabel: '1. Аяллын нийт хоног',
        miniSteppe: '4 хоног (Богино аялал)',
        classicOverland: '10 хоног (Гол маршрут)',
        transMongolia: '21 хоног (Их Монгол тойрон)',
        regionsLabel: '2. Аялах бүс нутгаа сонгох',
        regionsHint: 'Нэг буюу түүнээс дээш сонгох',
        styleLabel: '3. Аяллын төрөл & Байрлах газар',
        seasonLabel: '4. Аялах сар & Улирал',
        simOutput: 'Маршрутын тооцооллын дүн',
        customPlanTitle: 'Захиалгат аяллын төсөл',
        estDistance: 'Нийт туулах зай',
        overlandTracks: 'Бартаат хөдөөгийн зам',
        avgDriving: 'Өдөрт явах цаг',
        photoStops: 'Зураг авах, амрах зогсоолуудтай',
        recommendedVehicle: 'Зөвлөмж болгох унаа',
        seasonGear: 'Улирлын бэлтгэл & Хувцаслалт',
        requestQuoteCta: 'Маршрут & Хугацаа захиалах'
      },
      culture: {
        kicker: '04. Нүүдэлчдийн зан заншил ба ёс жаяг',
        heading: 'Гэрийн ёс ба Нүүдэлчний амьдрал',
        subtitle: 'Уудам тал нутагт зочломтгой зан нь зүгээр нэг найрсаг харилцаа биш, харин амьд үлдэх, нэгнээ хүндлэх эрхэм нандин хууль юм.',
        photoCaptionTitle: 'Гэрийн голомт ба баган:',
        photoCaptionDesc: 'Өмнө зүг харсан хаалгаар өглөөний наран голомт болон тооно руу тусдаг.',
        introHeading: 'Өнцөггүй дугуй гэр — Аянчин гийчнийг байнга угтах өргөө',
        introP1: 'Тал нутгаар явахад малчны гэр хэзээ ч цоожгүй байдаг. Эзэд нь хотоор малаа хариулж явсан ч аянчин хүн орж, цайгаа чанаж, ааруул идэж, амраад явах учиртай.',
        introP2: 'Гэсэн хэдий ч монгол гэрт ороход гэрийн буян хишгийг хүндэтгэх эртний нарийн дэг жаягийг чандлан баримталдаг.',
        tabRules: 'Монгол гэрийн 5 алтан дүрэм',
        tabAnatomy: 'Гэрийн бүтэц ба утга учир',
        tabCuisine: 'Нүүдэлчдийн уламжлалт идээ ундаа',
        nomadCustom: 'Нүүдэлчний зан үйл:'
      },
      toolkit: {
        kicker: '05. Хэрэгцээт мэдээллийн сан',
        heading: 'Аялагчийн гарын авлага & Хэрэгслүүд',
        subtitle: 'Монгол төгрөгийн (₮) ханш тооцоолуур, визийн мэдээлэл, наадмын хуанли.',
        currencyTitle: 'Монгол төгрөг (MNT ₮) валют хөрвүүлэгч',
        youHave: 'Танд байгаа валют',
        equalsInMnt: 'Монгол төгрөгөөр (₮)',
        priceBenchmarks: 'Хөдөө орон нутгийн үнийн жишиг:',
        buuzPrice: 'Халуун бууз нэг порц (5 ш):',
        horsePrice: 'Морь унах хөлс (1 цаг):',
        cashmerePrice: 'Ноолууран ороолт:',
        visaTitle: 'Визийн шаардлага шалгах',
        visaUpdated: '2026 оны шинэчлэл',
        visaPlaceholder: 'Улсын нэрээ бичнэ үү (жишээ: Japan, United States)...',
        visaOfficial: 'Цахим виз мэдүүлэх: evisa.gov.mn',
        visaPassport: 'Паспортын хугацаа: 6+ сар хүчинтэй байх',
        festivalsTitle: 'Уламжлалт баяр наадмууд'
      },
      booking: {
        kicker: 'Аялал захиалга ба Лавлагааны маягт',
        title: 'Монголын их аяллаа захиалаарай',
        subtitle: 'Өнөөдөр ямар ч урьдчилгаа төлбөр шаардахгүй. Улаанбаатар дахь манай менежер 24 цагийн дотор холбогдох болно.',
        selectLabel: 'Аяллын хөтөлбөр эсвэл бүс нутгаа сонгох',
        dateLabel: 'Хөдлөх товлосон огноо',
        travelersLabel: 'Аялагчдын тоо',
        lodgingLabel: 'Байрлах газрын сонголт',
        contactLabel: 'Холбоо барих аялагчийн мэдээлэл',
        fullNamePlaceholder: 'Бүтэн нэр *',
        emailPlaceholder: 'Имэйл хаяг *',
        phonePlaceholder: 'Утасны дугаар эсвэл WhatsApp (+улсын код)',
        notesPlaceholder: 'Тусгай хүсэлт, хоолны дэглэм, морь унах туршлага...',
        quoteLabel: 'Аяллын мэдээллийн хураангуй',
        quoteIncludes: '4WD унаа, жолооч, хөтөч, хоол, гэр бааз багтсан',
        submitButton: 'Аяллын захиалга илгээх',
        cancelButton: 'Болих',
        confirmedTitle: 'Захиалга амжилттай хүлээн авлаа! Баярлалаа!',
        confirmedSubtitle: 'Бид таны захиалгыг бүртгэж авлаа. Манай менежер тантай удахгүй холбогдоно.',
        refLabel: 'ЗАХИАЛГЫН ДУГААР',
        whatNext: 'Дараагийн алхам:',
        returnButton: 'Нүүр хуудас руу буцах'
      },
      footer: {
        brandDesc: 'Айрис Турс ХХК (2000 оноос хойш) — Говь, Хөвсгөл нуур, Алтайн нуруугаар хийх мартагдашгүй аялал. Нүүдэлчдийн өв соёл, онгон байгалийг танд мэдрүүлнэ.',
        office: 'Улаанбаатар хот: Баянзүрх дүүрэг 18-р хороо, Залуучуудын гудамж-1, Флавер зочид буудал баруун жигүүр 100A',
        regionsHeading: 'Аяллын бүсүүд',
        resourcesHeading: 'Аялагчийн хэрэгслүүд',
        emergencyHeading: 'Яаралтай тусламжийн дугаарууд',
        touristPolice: 'Жуулчны цагдаа (Англи хэл):',
        medical: 'Яаралтай түргэн тусламж: 103',
        policeFire: 'Цагдаа: 102 · Онцгой байдал/Гал: 101',
        partnerNote: 'Тусгай зөвшөөрөл ITO/1263',
        rights: 'Iris Tours LLC. Бүх эрх хуулиар хамгаалагдсан.'
      },
      about: {
        kicker: 'Компанийн танилцуулга ба түүх',
        heading: 'Айрис Турс ХХК (IRIS TOURS Co., Ltd)',
        subtitle: '2000 оны 11-р сард Улаанбаатар хотод байгуулагдсан бөгөөд Монголын үзэсгэлэнт байгаль, нүүдэлчдийн соёлтой танилцах насан туршийн дурсамжит аяллыг бүтээдэг.',
        storyTitle: '2000 оноос хойших итгэлт туршлага',
        storyText1: 'Айрис Турс ХХК (Аяллын лиценз ITO/1263) нь 2000 оны 11-р сараас хойш гадаад, дотоод аялал жуулчлал, нислэгийн тийз захиалга, FIT, SIT, MICE, мэргэжлийн хөтөч орчуулагч болон тээврийн үйлчилгээг цогцоор нь үзүүлж байна.',
        storyText2: 'Уудам тал нутгийн жийп аялал, зэрлэг амьтад ажиглах, морь ба тэмээн аялал, малчны гэрт хоноглох, үндэсний хоол хөгжим сонсох, одот тэнгэр доор галын наадам хийх зэрэг таны хүсэл сонирхолд бүрэн нийцсэн захиалгат хөтөлбөрийг бид зохион байгуулдаг.',
        pillar1Title: 'Япон, англи хэлтэй мэргэжлийн баг',
        pillar1Desc: 'Үндсэн 5 ажилтан болон аяллын улирлын 10 туршлагатай хөтөч, жолооч нар аяллын туршид аюулгүй байдал, тав тухыг хангаж ажилладаг.',
        pillar2Title: 'Хүсэлтэд нийцсэн захиалгат хөтөлбөр',
        pillar2Desc: 'Гэр бүлийн аялал, бал сарын аялал, найз нөхдийн адал явдалт аялал болон албан томилолтод зориулсан уян хатан маршрутыг бэлтгэнэ.',
        exhibitionKicker: 'Оролцох үзэсгэлэн · Амстердам, 2027 оны 1-р сарын 2–3',
        achievementsHeading: 'Компанийн албан ёсны мэдээлэл ба амжилт',
        achievementsSubtitle: '2000 оноос хойш албан ёсны тусгай зөвшөөрөлтэйгээр үйл ажиллагаа явуулж байна.',
        teamHeading: 'Манай баг хамт олон ба удирдлага',
        teamSubtitle: 'Таны аяллын найдвартай байдал, аюулгүй ажиллагааг хангах туршлагатай хөтөч, жолооч, зохицуулагчид.',
        contactHeading: 'Холбоо барих мэдээлэл',
        contactSubtitle: 'Аяллын огноо, тусгай захиалгат маршрут, зөвлөгөө авах бол утас, имэйл, Line, WeChat, Viber болон доорх маягтаар холбогдоорой.',
        officeTitle: 'Төв оффис (Флавер зочид буудал баруун жигүүр 100A)',
        phoneTitle: 'Оффисын утас & Шуурхай дугаар',
        emailTitle: 'Имэйл хаяг & Шууд холбоо',
        quickChatTitle: 'Чат ба мессенжерээр холбогдох',
        hoursTitle: 'Ажлын цагийн хуваарь',
        sendMessageTitle: 'Шуурхай зурвас илгээх',
        formName: 'Таны бүтэн нэр',
        formEmail: 'Имэйл хаяг',
        formInquiryType: 'Зурвасын сэдэв',
        formMessage: 'Таны асуулт эсвэл хүсэлт',
        formSubmit: 'IRIS TOURS-т зурвас илгээх',
        formSending: 'Илгээж байна...',
        formSuccess: 'Баярлалаа! Таны зурвасыг хүлээн авлаа. Манай менежер тантай удахгүй холбогдоно.',
        formPendingSetup: 'Онлайн маягтын холболт хараахан идэвхжээгүй байна. Доорх товчоор энэхүү зурвасаа имэйлээр шууд илгээгээрэй.',
        formError: 'Автоматаар илгээж чадсангүй. Доорх товчоор имэйл апп-аар шууд илгээнэ үү.',
        formMailtoBtn: 'Имэйлээр илгээх',
        copyIdCopied: 'Хуулагдлаа!',
        copyAddressBtn: 'Оффисын хаяг хуулах',
        copiedAddress: 'Оффисын хаягийг амжилттай хууллаа!'
      },
      reviews: {
        kicker: 'Аялагчдын сэтгэгдэл',
        heading: 'Манай үйлчлүүлэгчдийн сэтгэгдэл',
        subtitle: 'Гэр бүл, хосууд, бизнес аялагчид, ахмад настнууд болон захиалгат аяллаар Монголоор аялсан зочдын бодит туршлага.'
      },
      faq: {
        kicker: 'Түгээмэл асуултууд (FAQ)',
        heading: 'Аялал ба захиалгын талаарх түгээмэл асуулт, хариулт',
        subtitle: 'Захиалга өгөх, цуцлах журам, огноо өөрчлөх, төлбөрийн хэлбэр, аялалд багтсан зүйлс, даатгал болон хэлний дэмжлэгийн мэдээлэл.'
      }
    }
  }
};
