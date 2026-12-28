// Page list and trade-page articles for tools/build.mjs.
// Titles stay under ~65 characters and descriptions under ~160 so search results show them whole.

export const pages = [
  {
    path: '',
    lang: 'en',
    hreflang: true,
    title: 'Offline POS for cafés, restaurants and shops, paid once | TunisPOS',
    ogTitle: 'TunisPOS, the till that keeps selling offline',
    description: 'Windows POS software that works offline, in English, French and Arabic. Pay once from €590, no monthly subscription, remote setup included.'
  },
  {
    path: 'fr/',
    lang: 'fr',
    hreflang: true,
    tab: 'epicerie',
    title: 'Logiciel de caisse Tunisie : café, restaurant, épicerie | TunisPOS',
    ogTitle: 'TunisPOS · La caisse qui compte en millimes',
    description: 'TunisPOS, logiciel de caisse tunisien pour cafés, restaurants et épiceries. Licence à vie dès 490 DT, matériel sur commande.'
  },
  {
    path: 'ar/',
    lang: 'ar',
    hreflang: true,
    tab: 'epicerie',
    title: 'برنامج صندوق في تونس للمقاهي والمطاعم والبقالات | TunisPOS',
    ogTitle: 'TunisPOS · صندوق يحسب حتى المليم',
    description: 'TunisPOS برنامج صندوق تونسي للمقاهي والمطاعم والبقالات. الأسعار للبرنامج فقط؛ المعدات متاحة بشكل منفصل. يعمل دون إنترنت، بالعربية والفرنسية.'
  },
  {
    path: 'logiciel-caisse-cafe/',
    lang: 'fr',
    trade: 'cafe',
    article: 'cafe',
    crumb: 'Logiciel de caisse café',
    title: 'Logiciel de caisse café en Tunisie : tables, serveurs | TunisPOS',
    description: 'Caisse café tunisien : tables, serveurs, ticket bar et addition partagée. Logiciel 590 DT, matériel sur commande, hors ligne.',
    h1: 'La caisse du café tunisien, de la terrasse au comptoir.',
    lede: 'Tables et terrasse, serveurs, ticket bar et addition partagée. Licence à vie à 590 DT ; matériel sur commande. Fonctionne hors ligne, en français et en arabe.'
  },
  {
    path: 'logiciel-caisse-restaurant/',
    lang: 'fr',
    trade: 'restaurant',
    article: 'restaurant',
    crumb: 'Logiciel de caisse restaurant',
    title: 'Logiciel de caisse restaurant Tunisie : ticket cuisine | TunisPOS',
    description: 'Caisse restaurant : tickets cuisine et bar, carte tunisienne de 39 plats, tables et addition partagée. Logiciel 790 DT, matériel sur commande.',
    h1: 'La caisse de restaurant qui envoie chaque plat en cuisine.',
    lede: 'Tickets cuisine et bar, carte tunisienne prête, tables et addition partagée. Licence à vie à 790 DT ; matériel sur commande. Fonctionne hors ligne.'
  },
  {
    path: 'logiciel-caisse-epicerie/',
    lang: 'fr',
    alts: [['fr', 'logiciel-caisse-epicerie/'], ['ar', 'caisse-epicerie-arabe/']],
    trade: 'epicerie',
    article: 'epicerie',
    crumb: 'Logiciel de caisse épicerie',
    title: 'Logiciel de caisse épicerie et supérette en Tunisie | TunisPOS',
    description: 'Caisse épicerie : 2 934 articles prêts, vente au kilo, import Excel, étiquettes et stock. Logiciel 490 DT, matériel sur commande.',
    h1: "La caisse d'épicerie qui ouvre avec 2 934 articles.",
    lede: 'Vente au kilo, import Excel, étiquettes et stock avec 2 934 articles prêts. Licence à vie à 490 DT ; matériel sur commande. Fonctionne hors ligne.'
  },
  {
    path: 'caisse-epicerie-arabe/',
    lang: 'ar',
    trade: 'epicerie',
    article: 'epicerieAr',
    alts: [['fr', 'logiciel-caisse-epicerie/'], ['ar', 'caisse-epicerie-arabe/']],
    crumb: 'كاسة الحانوت',
    title: 'برنامج كاسة للحانوت والعطار في تونس | TunisPOS',
    description: 'برنامج كاسة بالعربية للحانوت والعطار: باركود، بيع بالميزان، مخزون وتذكرة. يعمل دون إنترنت. 490 دينارًا تُدفع مرة واحدة، مع التركيب والتدريب.',
    h1: 'كاسة الحانوت، بالعربية.',
    lede: 'تمسح الباركود فيظهر السعر، وتكتب المبلغ فيظهر الوزن. يعمل TunisPOS على حاسوبك دون إنترنت، بـ 490 دينارًا تُدفع مرة واحدة.'
  },
  {
    // Hardware prices read online in Tunisia on 2026-12-24 (Tunisianet). Read them again before changing the date in the article.
    path: 'prix-caisse-enregistreuse-tunisie/',
    lang: 'fr',
    trade: 'epicerie',
    article: 'prix',
    articleFirst: true,
    crumb: "Prix d'une caisse",
    title: "Prix d'une caisse enregistreuse en Tunisie (2026) | TunisPOS",
    description: 'Logiciel, imprimante ticket, douchette, tiroir : les prix relevés en Tunisie en décembre 2026, et deux budgets complets pour un commerce.',
    h1: 'Combien coûte une caisse en Tunisie ?',
    lede: "Le logiciel, l'imprimante, la douchette, le tiroir : les prix relevés en décembre 2026, et deux budgets complets pour une épicerie ou une boutique."
  },
  {
    path: 'arabic-english-epos/',
    lang: 'en',
    film: 'two',
    alts: [['en', 'arabic-english-epos/'], ['ar', 'arabic-pos/']],
    article: 'arabicEnglish',
    articleFirst: true,
    crumb: 'Arabic and English till',
    title: 'Arabic and English EPOS for halal and Arab food shops | TunisPOS',
    description: 'Till software in Arabic and English for halal butchers, bakeries and grocers in the UK. Works offline, sells by weight, paid once: €590.',
    h1: 'One till. Arabic and English.',
    lede: 'For halal, Middle Eastern and North African food shops. Everyone works in their own language, the till keeps selling without internet, and you pay once: €590.',
    heroImg: { src: 'assets/img/screens/ar-shop.webp', alt: 'The TunisPOS grocery till in Arabic, with prices in pounds' }
  },
  {
    path: 'offline-pos-software/',
    lang: 'en',
    film: 'offline',
    article: 'offline',
    articleFirst: true,
    crumb: 'Offline POS software',
    title: 'Offline POS software for Windows, one-time purchase | TunisPOS',
    description: 'Point of sale that runs on your own Windows PC without internet. No monthly fee and no cloud account: one payment from €590, remote setup included.',
    h1: "The POS that doesn't need the internet.",
    lede: 'TunisPOS runs on your own Windows PC. Sales, receipts, stock and end of shift all work with the cable unplugged. One payment from €590, no subscription.'
  },
  {
    path: 'epos-one-off-payment/',
    lang: 'en',
    money: 'gbp', // the till to try sells in pounds
    article: 'oneOff',
    articleFirst: true,
    crumb: 'One-off payment',
    title: 'EPOS with a one-off payment, no monthly fee | TunisPOS',
    description: 'Buy your till software once: from €590, about £495, for one till. It runs on your own Windows PC, works offline, and we set it up with you.',
    h1: 'Buy your till once.',
    lede: 'TunisPOS is EPOS software with a one-off payment: from €590, about £495, for one till. No monthly fee, no contract, and you keep the card machine you like.'
  },
  {
    path: 'switch-pos-keep-products/',
    lang: 'en',
    film: 'switch',
    money: 'gbp',
    article: 'switching',
    articleFirst: true,
    crumb: 'Switching till',
    title: 'Switch till and keep your products, paid once | TunisPOS',
    description: 'Leaving Loyverse, Square or another monthly till? Export your product list and TunisPOS reads the file. Works offline on Windows, from €590, paid once.',
    h1: 'Change till. Keep your products.',
    lede: 'Export the list from the till you have now. TunisPOS reads the file, sorts the products into categories and shows you every line before it saves anything. One payment from €590, no monthly fee.'
  },
  // For people who look for the till they know on a computer. What it says of Loyverse and Square stands on their own
  // sites (read 2026-12-25): read them again before changing the date.
  {
    path: 'pos-for-windows-pc/',
    lang: 'en',
    film: 'windows',
    alts: [['en', 'pos-for-windows-pc/'], ['fr', 'caisse-pc-windows/']],
    article: 'windowsPc',
    articleFirst: true,
    crumb: 'POS for a Windows PC',
    title: "Loyverse on a Windows PC: what works, what doesn't | TunisPOS",
    description: 'Loyverse and Square sell from phones and tablets. See what works on a computer, and a till made for Windows: offline, paid once from €590.',
    h1: 'A till for the PC on your counter.',
    lede: 'Loyverse and Square sell from phones and tablets. TunisPOS is made for Windows: it runs on the PC you already have, keeps selling without internet and brings your product list along. One payment from €590.'
  },
  {
    path: 'caisse-pc-windows/',
    lang: 'fr',
    alts: [['en', 'pos-for-windows-pc/'], ['fr', 'caisse-pc-windows/']],
    article: 'windowsPcFr',
    articleFirst: true,
    crumb: 'Caisse pour PC Windows',
    title: 'Loyverse sur PC : ce qui marche, ce qui manque | TunisPOS',
    description: "La caisse Loyverse tourne sur téléphone et tablette, pas sur un PC. Ce qui marche sur un ordinateur, et une caisse faite pour Windows dès 490 DT.",
    h1: 'Une caisse pour le PC de votre comptoir.',
    lede: "La caisse Loyverse tourne sur téléphone et tablette. TunisPOS est fait pour Windows : il marche sur le PC que vous avez déjà, sans internet, et reprend votre liste d'articles. Un seul paiement, dès 490 DT."
  },
  // Goods sold by weight. Tested on 1.0.31: by weight, by amount, and labels with the price or the weight in the barcode.
  {
    path: 'butcher-epos-by-weight/',
    lang: 'en',
    film: 'weight',
    money: 'gbp',
    alts: [['en', 'butcher-epos-by-weight/'], ['fr', 'caisse-vente-au-poids/']],
    article: 'byWeight',
    articleFirst: true,
    crumb: 'Sale by weight',
    title: 'Halal butcher EPOS: weight, amount, scale labels | TunisPOS',
    description: 'Till software for halal butchers and food shops: sell by weight or by amount, scan scale labels, work in Arabic and English. Offline, paid once, from €590.',
    h1: 'The till that sells by weight.',
    lede: 'For butchers, grocers and nut shops. Type the weight or the amount, or scan the label your scale prints. Arabic and English on the same till, no internet needed. €590, about £495, paid once.',
    heroImg: { src: 'assets/img/screens/en-weight.webp', alt: 'The TunisPOS till with nuts and dried fruit sold by weight, prices in pounds' }
  },
  {
    path: 'caisse-vente-au-poids/',
    lang: 'fr',
    tab: 'epicerie',
    alts: [['en', 'butcher-epos-by-weight/'], ['fr', 'caisse-vente-au-poids/']],
    article: 'auPoids',
    articleFirst: true,
    crumb: 'Vente au poids',
    title: 'Caisse pour boucherie et fruits secs en Tunisie | TunisPOS',
    description: "Caisse pour boucherie, volaille, fruits secs et épices : au poids, au montant ou avec l'étiquette de la balance. Sans internet, 490 DT payés une fois.",
    h1: 'La caisse qui vend au poids.',
    lede: "Boucherie, volaille, fruits secs, épices : tapez le poids ou le montant, ou scannez l'étiquette de la balance. TunisPOS marche sans internet et coûte 490 DT, payés une fois."
  },
  // The English offer in Arabic, in euros, for Arab shops outside Tunisia: built from the English template, with the
  // words of tools/i18n-ar-abroad.json.
  {
    path: 'arabic-pos/',
    lang: 'ar',
    from: 'en',
    alts: [['en', 'arabic-english-epos/'], ['ar', 'arabic-pos/']],
    article: 'arabicAbroad',
    articleFirst: true,
    crumb: 'كاشير عربي وإنجليزي',
    title: 'برنامج كاشير عربي وإنجليزي بدون إنترنت، يُدفع مرة واحدة | TunisPOS',
    description: 'برنامج كاشير للبقالات والملاحم والمقاهي والمطاعم العربية خارج تونس: يعمل بدون إنترنت، بالعربية والإنجليزية، مع البيع بالوزن. 590 يورو تُدفع مرة واحدة.',
    h1: 'كاشير عربي وإنجليزي.',
    lede: 'للبقالات والملاحم والمخابز والمطاعم العربية خارج تونس. كل موظف يعمل بلغته، والبيع لا يتوقف إذا انقطع الإنترنت، وتدفع مرة واحدة: 590 يورو.',
    heroImg: { src: 'assets/img/screens/ar-shop.webp', alt: 'كاشير TunisPOS بالعربية في بقالة، والأسعار بالجنيه الإسترليني' }
  },
  // Shops in Libya and in the Gulf (setup 1.0.36, 2026-12-27). Their till to try counts in their money; "say" replaces
  // sentences of the English template on that page only. Nothing about selling on credit on these pages (undecided).
  {
    path: 'pos-libya/',
    lang: 'ar',
    from: 'en',
    locale: 'ar_LY',
    film: false,
    money: 'lyd',
    article: 'libya',
    articleFirst: true,
    crumb: 'منظومة كاشير لليبيا',
    title: 'منظومة مبيعات وكاشير للمحلات في ليبيا بدون إنترنت | TunisPOS',
    description: 'منظومة كاشير للمواد الغذائية واللحوم والمخابز والمكسرات ومواد التجميل في ليبيا: بدون إنترنت، بالدينار الليبي، 590 يورو تُدفع مرة واحدة.',
    h1: 'منظومة كاشير لمحلك.',
    lede: 'للمواد الغذائية واللحوم والمخابز والمكسرات ومواد التجميل. تبيع ولو انقطع الإنترنت، وتحسب بالدينار الليبي، وتدفع مرة واحدة: 590 يورو.',
    heroImg: { src: 'assets/img/screens/ly-shop.webp', alt: 'منظومة كاشير TunisPOS بالعربية في محل، والأسعار بالدينار الليبي' },
    ogLines: ['مواد غذائية، لحوم، مخبز', 'بدون إنترنت، بالعربية والإنجليزية', 'تُدفع مرة واحدة: 590 يورو'],
    drop: ['.tn-bar', '[data-credit]', '#pay'],
    sample: {"rows": [["1 × حليب 1 ل", "5.000"], ["0.250 كغ لوز", "15.000"], ["1 × سكر 1 كغ", "4.500"]], "total": "24.500 LYD"},
    say: {
      "Dinars, dirhams, riyals, euros, dollars or pounds, from the till to the reports.": "دينار ليبي بثلاثة أرقام بعد الفاصلة، من الكاشير إلى التقارير.",
      "Yes. Ten currencies are ready in the setup: the euro, the US dollar and the pound sterling; the Tunisian, Libyan, Kuwaiti and Bahraini dinars; the UAE dirham; the Qatari and Omani riyals. We enter your tax rates with you. They show on the till, the receipt and the reports. Another currency? Ask us first.": "نعم. اختر الدينار الليبي عند التثبيت: ثلاثة أرقام بعد الفاصلة على الكاشير والإيصال والتقارير. ولا توجد نسبة ضريبة جاهزة للدينار الليبي، ويمكنك أن تضيفها.",
      "A written quote by email, with the bank details. Bank transfer doesn't suit you? We find another way.": "عرض سعر مكتوب، ونتفق معك على الدفع قبل أن نرسل أي شيء.",
      "By bank transfer, after you receive a written quote with the bank details. If bank transfer is not convenient, contact us: we will discuss an alternative payment arrangement. We never ask for card details.": "يصلك أولًا عرض سعر مكتوب، ونتفق على طريقة الدفع قبل أن نرسل أي شيء. لا نطلب أبدًا بيانات بطاقتك."
    }
  },
  {
    path: 'pos-gulf/',
    lang: 'en',
    film: 'offline',
    money: 'aed',
    alts: [['en', 'pos-gulf/'], ['ar', 'arabic-pos-gulf/']],
    article: 'gulfEn',
    articleFirst: true,
    crumb: 'Gulf food shops',
    title: 'Offline POS for grocery shops in the UAE and Gulf | TunisPOS',
    description: 'Till software in English and Arabic for baqalas, butchers and bakeries in the UAE, Qatar, Kuwait, Bahrain and Oman. Works offline. €590, paid once.',
    h1: 'A till for Gulf shops.',
    lede: 'For the baqala, the butcher, the bakery and the small shop in the UAE, Qatar, Kuwait, Bahrain and Oman. English or Arabic, selling with or without internet, and you pay once: €590.',
    heroImg: { src: 'assets/img/screens/ae-shop-en.webp', alt: 'The TunisPOS grocery till in English, with prices in UAE dirhams' },
    ogLines: ['UAE, Qatar, Kuwait, Bahrain, Oman', 'Offline, English and Arabic', 'Paid once: €590'],
    drop: ['.tn-bar', '[data-credit]'],
    sample: {"rows": [["1 × Milk 1 L", "6.00"], ["0.250 kg Almonds", "12.00"], ["1 × Sugar 1 kg", "4.50"]], "total": "AED 22.50"},
    say: {
      "Dinars, dirhams, riyals, euros, dollars or pounds, from the till to the reports.": "Dirhams, riyals and Gulf dinars, with their decimals, from the till to the reports.",
      "Yes. Ten currencies are ready in the setup: the euro, the US dollar and the pound sterling; the Tunisian, Libyan, Kuwaiti and Bahraini dinars; the UAE dirham; the Qatari and Omani riyals. We enter your tax rates with you. They show on the till, the receipt and the reports. Another currency? Ask us first.": "Yes. The UAE dirham and the Qatari riyal have two decimals; the Kuwaiti dinar, the Bahraini dinar and the Omani rial have three. VAT is ready for the UAE and Oman (5%) and for Bahrain (10%), and none is set for Qatar and Kuwait. Ask your accountant first, also about electronic invoices."
    }
  },
  {
    path: 'arabic-pos-gulf/',
    lang: 'ar',
    from: 'en',
    locale: 'ar_AE',
    film: false,
    money: 'aed',
    alts: [['en', 'pos-gulf/'], ['ar', 'arabic-pos-gulf/']],
    article: 'gulfAr',
    articleFirst: true,
    crumb: 'كاشير لمتاجر الخليج',
    title: 'برنامج كاشير للبقالة في الإمارات والخليج بدون إنترنت | TunisPOS',
    description: 'برنامج كاشير للبقالة والملحمة والمخبز في الإمارات وقطر والكويت والبحرين وعُمان: عربي وإنجليزي، يعمل بدون إنترنت، 590 يورو تُدفع مرة واحدة.',
    h1: 'كاشير لبقالتك.',
    lede: 'للبقالة والملحمة والمخبز والمحل الصغير في الإمارات وقطر والكويت والبحرين وعُمان. بالعربية أو الإنجليزية، ولا يتوقف البيع إذا انقطع الإنترنت، وتدفع مرة واحدة: 590 يورو.',
    heroImg: { src: 'assets/img/screens/ae-shop.webp', alt: 'كاشير TunisPOS بالعربية في بقالة، والأسعار بالدرهم الإماراتي' },
    ogLines: ['الإمارات، قطر، الكويت، البحرين، عُمان', 'بدون إنترنت، عربي وإنجليزي', 'تُدفع مرة واحدة: 590 يورو'],
    drop: ['.tn-bar', '[data-credit]'],
    sample: {"rows": [["1 × حليب 1 ل", "6.00"], ["0.250 كغ لوز", "12.00"], ["1 × سكر 1 كغ", "4.50"]], "total": "22.50 AED"},
    say: {
      "Dinars, dirhams, riyals, euros, dollars or pounds, from the till to the reports.": "دراهم وريالات ودنانير الخليج بخاناتها العشرية، من الكاشير إلى التقارير.",
      "Yes. Ten currencies are ready in the setup: the euro, the US dollar and the pound sterling; the Tunisian, Libyan, Kuwaiti and Bahraini dinars; the UAE dirham; the Qatari and Omani riyals. We enter your tax rates with you. They show on the till, the receipt and the reports. Another currency? Ask us first.": "نعم. الدرهم الإماراتي والريال القطري بخانتين عشريتين، والدينار الكويتي والبحريني والريال العُماني بثلاث. وضريبة القيمة المضافة جاهزة: 5% للإمارات وعُمان، و10% للبحرين، ولا ضريبة لقطر والكويت. اسأل محاسبك أولًا، وعن الفاتورة الإلكترونية أيضًا."
    }
  },
  // A free tool that shops look for (2026-12-26): price labels with barcodes. Words and page in labels.mjs, machine in assets/js/labels.js.
  {
    path: 'free-price-label-maker/',
    lang: 'en',
    tool: 'labels',
    alts: [['en', 'free-price-label-maker/'], ['fr', 'etiquettes-prix-gratuites/'], ['ar', 'arabic-price-labels/']],
    crumb: 'Free price label maker',
    title: 'Free price label maker with barcodes, A4 and US Letter | TunisPOS',
    description: 'Paste a product list, pick your label sheet and print shelf price labels with EAN-13, UPC or Code 128 barcodes. Free, no sign-up, nothing leaves your PC.',
    h1: 'Free price labels, with barcodes.',
    lede: 'Paste your list from Excel, or open the export of Loyverse or Square. Choose your label sheet and print. The list never leaves your computer.'
  },
  {
    path: 'etiquettes-prix-gratuites/',
    lang: 'fr',
    tool: 'labels',
    alts: [['en', 'free-price-label-maker/'], ['fr', 'etiquettes-prix-gratuites/'], ['ar', 'arabic-price-labels/']],
    crumb: 'Étiquettes de prix gratuites',
    title: 'Étiquettes de prix gratuites avec code-barres, A4 | TunisPOS',
    description: "Collez votre liste d'articles, choisissez votre planche et imprimez des étiquettes de rayon avec prix et code-barres. Gratuit, sans inscription.",
    h1: 'Étiquettes de prix gratuites, avec code-barres.',
    lede: "Collez votre liste depuis Excel, ou ouvrez l'export de Loyverse ou de Square. Choisissez votre planche d'étiquettes et imprimez. La liste ne quitte pas votre ordinateur."
  },
  {
    path: 'arabic-price-labels/',
    lang: 'ar',
    tool: 'labels',
    alts: [['en', 'free-price-label-maker/'], ['fr', 'etiquettes-prix-gratuites/'], ['ar', 'arabic-price-labels/']],
    crumb: 'ملصقات أسعار مجانية',
    title: 'ملصقات أسعار مجانية مع باركود للطباعة على ورق A4 | TunisPOS',
    description: 'الصق قائمة منتجاتك، اختر ورقة الملصقات واطبع ملصقات الأسعار مع الباركود. مجاني، بلا تسجيل، وقائمتك لا تغادر حاسوبك.',
    h1: 'ملصقات أسعار مجانية، مع باركود.',
    lede: 'الصق قائمتك من Excel، أو افتح ملف المنتجات المصدَّر من Loyverse أو Square. اختر ورقة الملصقات واطبع. قائمتك لا تغادر حاسوبك.'
  },
  // The second free tool (2026-12-26): what the barcode of a shop scale says, and which till reads it. Words and page in scale.mjs, machine in assets/js/scale.js.
  {
    path: 'scale-barcode-reader/',
    lang: 'en',
    tool: 'scale',
    alts: [['en', 'scale-barcode-reader/'], ['fr', 'code-barres-balance/'], ['ar', 'arabic-scale-barcode/']],
    crumb: 'Scale barcode reader',
    title: 'Scale barcode reader: weight or price in the label | TunisPOS',
    description: 'Type or scan the barcode your shop scale prints. See the product number, the weight or the price inside, and whether Square, Loyverse or your till can read it.',
    h1: 'What does your scale label say?',
    lede: 'Scan the barcode your scale prints, or type its digits. You see the product number, the weight or the price inside it, and what to set so your till understands it.'
  },
  {
    path: 'code-barres-balance/',
    lang: 'fr',
    tool: 'scale',
    alts: [['en', 'scale-barcode-reader/'], ['fr', 'code-barres-balance/'], ['ar', 'arabic-scale-barcode/']],
    crumb: 'Lire un code-barres de balance',
    title: 'Code-barres de balance : lire le poids ou le prix | TunisPOS',
    description: "Tapez ou scannez le code-barres de votre balance : numéro de l'article, poids ou prix, et le réglage à faire pour que votre caisse le comprenne. Gratuit.",
    h1: "Que dit l'étiquette de votre balance ?",
    lede: "Scannez le code-barres que votre balance imprime, ou tapez ses chiffres. Vous voyez le numéro de l'article, le poids ou le prix, et le réglage qui manque à votre caisse."
  },
  {
    path: 'arabic-scale-barcode/',
    lang: 'ar',
    tool: 'scale',
    alts: [['en', 'scale-barcode-reader/'], ['fr', 'code-barres-balance/'], ['ar', 'arabic-scale-barcode/']],
    crumb: 'قارئ باركود الميزان',
    title: 'قارئ باركود الميزان: الوزن أو السعر داخل الملصق | TunisPOS',
    description: 'اكتب أو امسح باركود الملصق الذي يطبعه ميزانك: ترى رقم المنتج والوزن أو السعر داخله، وكيف تضبط كاستك لتفهمه. مجاني وبلا تسجيل.',
    h1: 'ماذا يقول ملصق ميزانك؟',
    lede: 'امسح الباركود الذي يطبعه ميزانك، أو اكتب أرقامه. ترى رقم المنتج، والوزن أو السعر الموجود فيه، وما يجب ضبطه لتفهمه كاستك.'
  },
  {
    path: 'till-count-sheet/',
    lang: 'en',
    tool: 'count',
    alts: [['en', 'till-count-sheet/'], ['fr', 'feuille-de-caisse/'], ['ar', 'arabic-till-count/']],
    crumb: 'Till count sheet',
    title: 'Till count sheet: free cash drawer count, print or send | TunisPOS',
    description: 'Free till count sheet: type how many notes and coins, see the total and what is missing. Print A4, A5 or 80 mm, send it, or take the Excel file.',
    h1: 'Count the cash drawer.',
    lede: 'A till count sheet that does the adding. Type how many of each note and coin, say what should be there, and see at once if the drawer is exact, over or short.'
  },
  {
    path: 'feuille-de-caisse/',
    lang: 'fr',
    tool: 'count',
    alts: [['en', 'till-count-sheet/'], ['fr', 'feuille-de-caisse/'], ['ar', 'arabic-till-count/']],
    crumb: 'Feuille de caisse',
    title: 'Feuille de caisse gratuite à imprimer, en dinars | TunisPOS',
    description: 'Feuille de caisse gratuite : comptez billets et pièces en dinars et millimes, voyez l’écart, imprimez en A4, A5 ou 80 mm, ou prenez le fichier Excel.',
    h1: 'Votre feuille de caisse.',
    lede: 'Tapez combien vous avez de chaque billet et de chaque pièce, dites ce qu’il devrait y avoir, et voyez tout de suite si le compte est bon.'
  },
  {
    path: 'arabic-till-count/',
    lang: 'ar',
    tool: 'count',
    alts: [['en', 'till-count-sheet/'], ['fr', 'feuille-de-caisse/'], ['ar', 'arabic-till-count/']],
    crumb: 'ورقة جرد الصندوق',
    title: 'ورقة جرد الصندوق: مجانية للطباعة أو الإرسال | TunisPOS',
    description: 'ورقة جرد الصندوق مجانًا: اكتب عدد الأوراق والقطع، ترى المجموع والفرق، ثم اطبع A4 أو 80 مم، أو أرسل الجرد، أو خذ ملف Excel.',
    h1: 'اجرد صندوقك.',
    lede: 'اكتب كم عندك من كل ورقة وقطعة، وقل كم يجب أن يكون، وترى فورًا هل الدرج مطابق أم فيه زيادة أم نقص.'
  }
];

// A slider: what the visitor pays each month, against one payment. The text is already right before the script runs.
const calc = (c) => `          <div class="calc" data-calc data-price="${c.price}" data-lang="${c.lang}"${c.cur ? ` data-cur="${c.cur}"` : ''}>
            <label for="calc-in"><span>${c.label}</span><output for="calc-in">${c.fee}</output></label>
            <input id="calc-in" type="range" min="20" max="150" step="5" value="50">
            <p class="calc-out" aria-live="polite">${c.out}</p>
          </div>`;

const article = (title, body) => `<section class="section seo-copy" aria-labelledby="seo-title">
      <div class="wrap">
        <h2 id="seo-title">${title}</h2>
        <div class="seo-body">
${body}
        </div>
      </div>
    </section>`;

export const articles = {
  cafe: article('Logiciel de caisse pour café en Tunisie', `
          <p>Dans un café tunisien, la caisse doit suivre le rythme : un express au comptoir, trois thés en terrasse, une table qui commande en deux fois. TunisPOS Café est pensé pour ce service, avec un poste de caisse au comptoir et le nom du serveur sur chaque table.</p>
          <h3>Ce que le module café fait pour vous</h3>
          <ul>
            <li>Un plan de salle de T1 à T12 et quatre tables en terrasse, à renommer comme vous voulez : libres en vert, occupées en orange avec le serveur et le montant en cours.</li>
            <li>Un ticket bar à chaque envoi, avec seulement les nouvelles boissons et sans prix.</li>
            <li>L'addition partagée : « Payer une partie » encaisse ce que chacun a pris.</li>
            <li>Les ventes par serveur, jour par jour, dans les rapports.</li>
            <li>Une carte café prête : 25 articles en 6 familles avec photos, et les 12 plus vendus épinglés en haut de la caisse.</li>
          </ul>
          <h3>En dinars, en arabe, sans internet</h3>
          <p>Les prix s'affichent en dinars à trois décimales (1,800 TND), l'interface passe du français à l'arabe en un clic, et la caisse continue de tourner pendant une coupure, puisqu'elle est installée sur le PC du café. Une annulation ou une remise demande le code d'un responsable.</p>
          <h3>Prix</h3>
          <p>La licence TunisPOS Café coûte 590 DT, payés une fois, pour un poste de caisse, avec l'installation et la prise en main sur place. Assistance et mises à jour : 150 DT par an, optionnel. Le matériel (écran tactile, imprimante, tiroir-caisse, douchette) est disponible sur commande, sur devis.</p>`),

  restaurant: article('Logiciel de caisse pour restaurant en Tunisie', `
          <p>Au restaurant, la caisse ne sert pas qu'à encaisser : elle transmet la commande. Avec TunisPOS Restaurant, le serveur ouvre la table, la caisse envoie les plats en cuisine et les boissons au bar, chacun sur son imprimante, et l'addition se règle en une fois ou en plusieurs.</p>
          <h3>Ce que le module restaurant fait pour vous</h3>
          <ul>
            <li>Un ticket cuisine et un ticket bar à chaque « Envoyer », sans prix, avec la table et le serveur.</li>
            <li>Chaque famille de la carte envoyée au poste de votre choix : bar, cuisine, pizza…</li>
            <li>Une carte tunisienne prête : 39 plats en 6 familles (entrées et soupes, plats tunisiens, grillades et poissons, sandwichs, desserts, boissons) avec images et prix habituels.</li>
            <li>Les prix rapides : toute la carte sur une page pour mettre vos prix à jour en une minute.</li>
            <li>Les tables, les serveurs, l'addition partagée et les ventes par serveur du module café.</li>
          </ul>
          <h3>Des imprimantes trouvées automatiquement</h3>
          <p>TunisPOS recherche les imprimantes de votre réseau, vous laisse imprimer un test, puis envoie chaque ticket au bon poste, en 80 mm ou en 58 mm.</p>
          <h3>Prix</h3>
          <p>La licence TunisPOS Restaurant coûte 790 DT, payés une fois, pour un poste de caisse, avec l'installation et la prise en main sur place. Assistance et mises à jour : 150 DT par an, optionnel. Le matériel (écran tactile, imprimante, tiroir-caisse, douchette) est disponible sur commande, sur devis.</p>`),

  epicerie: article('Logiciel de caisse pour épicerie et supérette en Tunisie', `
          <p>Le plus long, quand on installe une caisse dans une épicerie, c'est de saisir les produits. TunisPOS Épicerie arrive avec des catalogues prêts, dont un catalogue grande surface de 2 934 articles, et les prix habituels de 400 articles courants déjà remplis.</p>
          <h3>Ce que le module épicerie fait pour vous</h3>
          <ul>
            <li>La douchette code-barres, et <a href="caisse-vente-au-poids/">la vente au poids</a> calculée au millime (1,500 kg de pommes, par exemple).</li>
            <li>L'import de vos fichiers Excel ou CSV, avec un essai à blanc qui montre chaque erreur avant de créer quoi que ce soit.</li>
            <li>Les étiquettes de rayon EAN-13, sur imprimante d'étiquettes ou planche A4 de 24.</li>
            <li>L'inventaire guidé et les alertes de dates de péremption.</li>
            <li>Les meilleures ventes et les invendus, avec export CSV.</li>
          </ul>
          <h3>Pour le caissier comme pour le propriétaire</h3>
          <p>Le caissier encaisse et voit le montant à rendre. Une annulation ou une remise demande le code d'un responsable, et chaque action sensible est inscrite au journal. La sauvegarde sur clé USB garde quatorze copies.</p>
          <h3>Prix</h3>
          <p>La licence TunisPOS Épicerie coûte 490 DT, payés une fois, pour un poste de caisse, avec l'installation et la prise en main sur place. Assistance et mises à jour : 150 DT par an, optionnel. Le matériel (écran tactile, imprimante, tiroir-caisse, douchette) est disponible sur commande, sur devis.</p>`),

  epicerieAr: article('برنامج كاسة للعطار والحانوت والسوبيرات', `
          <p>أطول عمل عند تركيب كاسة في حانوت هو إدخال السلع. يأتي TunisPOS بكتالوجات جاهزة، منها كتالوج فيه 2 934 سلعة، وأسعار 400 سلعة متداولة مكتوبة من قبل.</p>
          <h3>في النهار</h3>
          <ul>
            <li>تمرّر السلعة أمام قارئ الباركود، فيظهر اسمها وسعرها والمجموع.</li>
            <li>«أعطني خمسة دنانير لوز»: تكتب 5، والبرنامج يعطيك الوزن. أو تكتب الوزن، فيعطيك السعر بالمليم.</li>
            <li>تكتب ما دفعه الحريف، فيظهر الباقي.</li>
            <li>تخرج التذكرة باسم حانوتك.</li>
          </ul>
          <h3>في آخر النهار</h3>
          <p>كل كاشير له حسابه. زر واحد ينهي الخدمة، ويُظهر مبيعاته وما يجب أن يكون في الدرج. والإلغاء أو التخفيض يطلب رمز المسؤول.</p>
          <h3>دون إنترنت ودون اشتراك</h3>
          <p>البرنامج ومبيعاتك على حاسوبك، في حانوتك. انقطاع الإنترنت لا يوقف البيع، والنسخ الاحتياطي على مفتاح USB يحتفظ بأربع عشرة نسخة.</p>
          <h3>السعر</h3>
          <p>490 دينارًا، تُدفع مرة واحدة، لصندوق واحد، مع التركيب والتدريب في محلّك. الدعم والتحديثات 150 دينارًا في السنة، اختياري. الشاشة والطابعة والدرج وقارئ الباركود بعرض سعر.</p>`),

  prix: article('Les prix, ligne par ligne', `
          <p>Une caisse complète, c'est un logiciel, une imprimante ticket, une douchette et un tiroir. L'ordinateur, vous l'avez souvent déjà. Voici ce que chaque élément coûte neuf, prix relevés en ligne en Tunisie le 24 décembre 2026.</p>
          <table class="cost">
            <tbody>
              <tr><th scope="row">Logiciel de caisse<span>TunisPOS Épicerie, un poste, installation et formation comprises</span></th><td>490 DT, une fois</td></tr>
              <tr><th scope="row">Imprimante ticket 80 mm<span>Modèles courants. Le haut de gamme monte à 1 130 DT</span></th><td>330 à 500 DT</td></tr>
              <tr><th scope="row">Douchette code-barres filaire<span>250 à 270 DT dans une grande marque</span></th><td>60 à 100 DT</td></tr>
              <tr><th scope="row">Tiroir-caisse électronique<span>Il s'ouvre tout seul à l'encaissement</span></th><td>environ 160 DT</td></tr>
              <tr><th scope="row">Écran tactile tout-en-un, 15 pouces<span>Seulement si vous n'avez pas de PC</span></th><td>1 300 à 1 500 DT</td></tr>
            </tbody>
          </table>
          <p>Pour comparer : le même jour, un grand vendeur en ligne tunisien affichait un logiciel de caisse pour magasin à 1 295 DT, sur commande. Sa page ne disait pas si l'installation était comprise : posez la question.</p>
          <p>Ces prix changent. Le matériel que nous fournissons est sur devis, au prix du jour. Un PC, une imprimante ou une douchette que vous avez déjà peut servir : dites-nous le modèle, on vérifie.</p>
          <h3>Deux budgets complets</h3>
          <table class="cost">
            <tbody>
              <tr><th scope="row">Vous avez déjà un PC<span>Logiciel 490, imprimante 330, douchette 60, tiroir 160</span></th><td>1 040 DT</td></tr>
              <tr><th scope="row">Tout est neuf, avec écran tactile<span>Le même poste, plus l'écran à 1 300</span></th><td>2 340 DT</td></tr>
            </tbody>
          </table>
          <h3>Abonnement ou paiement unique ?</h3>
          <p>Certains logiciels se paient chaque mois. Mettez votre mensualité et comparez.</p>
${calc({ price: 490, lang: 'fr', label: 'Votre abonnement par mois', fee: '50 DT', out: 'TunisPOS est amorti en <b>10 mois</b>. Au bout de trois ans, vous avez gardé <b>1 310 DT</b>.' })}
          <h3>Cinq questions à poser avant de payer, chez nous ou ailleurs</h3>
          <ol>
            <li><strong>La caisse marche-t-elle sans internet ?</strong> TunisPOS : oui, pour vendre, imprimer et finir le service.</li>
            <li><strong>Si j'arrête de payer, est-ce qu'elle s'arrête ?</strong> TunisPOS : non, la licence est payée une fois et ne s'arrête jamais.</li>
            <li><strong>Qui installe, et qui forme mon caissier ?</strong> TunisPOS : nous, c'est dans le prix.</li>
            <li><strong>Où sont mes ventes ?</strong> TunisPOS : sur votre PC, dans votre boutique.</li>
            <li><strong>Combien coûte la deuxième caisse ?</strong> TunisPOS : 250 DT de licence.</li>
          </ol>
          <h3>Café ou restaurant ?</h3>
          <p>Avec des places assises, des règles particulières s'appliquent aux caisses depuis 2026. Écrivez-nous avant d'acheter, ici ou ailleurs : on vous dit franchement où vous en êtes.</p>`),

  arabicEnglish: article('A till for a shop with two languages', `
          <p>In many halal and Arab food shops, the owner prefers Arabic, the weekend cashier reads English, and the accountant wants the figures in English. In TunisPOS the language changes in one click: Arabic is written right to left, as it should be, and the prices, the stock and the sales stay the same.</p>
          <figure class="seo-shot"><img src="assets/img/screens/ar-shop.webp" alt="TunisPOS in Arabic: a grocery sale of £17.05, read from right to left" width="1366" height="768" loading="lazy"><figcaption>A sample grocery, in Arabic and in pounds. Each user keeps their own language.</figcaption></figure>
          <h3>Sell the way you already sell</h3>
          <ul>
            <li>By barcode: scan it, and the name, the price and the total are there.</li>
            <li><a href="butcher-epos-by-weight/">By weight</a>: "£5 of almonds, please" is enough. Type 5 and the till gives the weight, or type the weight and it gives the price.</li>
            <li>Several tills in one shop, each cashier with their own count at the end of the shift.</li>
            <li>Shelf labels, stock counts and expiry dates. Your price list comes in from Excel, with a dry run first.</li>
          </ul>
          <h3>In the Gulf</h3>
          <p>Dirhams, riyals and Gulf dinars are ready in the setup: see <a href="pos-gulf/">the page for shops in the Gulf</a>.</p>
          <h3>In the United Kingdom</h3>
          <p>HMRC asks for proper records, not for an approved till. We set your VAT rates with you during the installation; ask your accountant to confirm them. Your card machine stays the one you have: the cashier presses "Card" on the till and takes the payment on the machine.</p>
          <h3>The price</h3>
          <p>€590, paid once, for one till, with the remote installation. No monthly fee. We don't ship hardware abroad: tell us your printer and scanner models, and we check them with you before you pay.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>See it live, in Arabic or English</span></a></p>`),

  // Pounds at the European Central Bank's rate of 24 December 2026 (1 EUR = 0.83718 GBP), rounded up to 5.
  oneOff: article('What the one-off payment covers', `
          <p>Most till software is paid by the month, or comes free with its maker's own card machine and card rates. TunisPOS is sold the old way: you pay once, it goes on your PC, and it keeps working.</p>
          <table class="cost">
            <tbody>
              <tr><th scope="row">TunisPOS Shop<span>Barcodes, sale by weight, stock, shelf labels</span></th><td>€590, about £495</td></tr>
              <tr><th scope="row">TunisPOS Café<span>Table plan, bar tickets, split bills</span></th><td>€690, about £580</td></tr>
              <tr><th scope="row">TunisPOS Restaurant<span>Everything in Café, with kitchen and bar printers</span></th><td>€790, about £665</td></tr>
            </tbody>
          </table>
          <p>Each price is for one till, with the setup done together by remote session. Pounds are worked out at the European Central Bank's rate of 24 December 2026. Your quote is in euros.</p>
          <h3>Pay once, or every month?</h3>
          <p>Put in what your till costs you each month.</p>
${calc({ price: 495, lang: 'en', cur: '£', label: 'Your monthly till fee', fee: '£50', out: 'TunisPOS has paid for itself after <b>10 months</b>. After three years you have kept <b>£1,305</b>.' })}
          <h3>Set up for a UK shop</h3>
          <ul>
            <li>Pounds and pence on the till, the receipts and the reports.</li>
            <li>VAT at 20%, 5% or none, ready from the first day. Pick it for one article, or for a whole family in one go.</li>
            <li>Sale by weight: "£5 of almonds, please" is enough. Type 5 and the till gives the weight.</li>
            <li>An end-of-shift ticket for each till: what should be in the drawer, what was counted, and the difference.</li>
            <li>English, French and Arabic. Each person works in their own language.</li>
          </ul>
          <p>HMRC asks shops for proper records, not for an approved till: see its <a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener">notice on record keeping for VAT</a>. Ask your accountant to confirm your VAT rates before the first sale.</p>
          <h3>What you still pay elsewhere</h3>
          <ul>
            <li>Your card machine. Keep the one you have: the cashier presses "Card" on the till and takes the payment on the machine.</li>
            <li>The hardware you don't have yet. We don't ship it abroad: tell us your printer, drawer and scanner models, and we check them with you before you pay.</li>
            <li>Support after the setup, only if you want it. The till keeps working without it.</li>
          </ul>
          <h3>What TunisPOS doesn't do</h3>
          <p>No online orders, no delivery apps, no head office for several branches. It doesn't file your VAT return either: your accountant works from its reports. If you need those, a cloud till suits you better.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="demo" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>Ask for a free live demo</span></a></p>`),

  // Export steps: help.loyverse.com/help/exporting-data-from-loyverse-account and squareup.com/help/us/en/article/5153 (read 2026-12-25).
  switching: article('Bring your product list across', `
          <p>The hard part of changing till is typing hundreds of products again. You don't have to. TunisPOS reads the file your present till gives you: names, sizes, barcodes, prices, costs, categories, stock, VAT, and which goods you sell by the kilo.</p>
          <h3>1. Export your products</h3>
          <ul>
            <li><strong>From Loyverse:</strong> open the item list in the Back Office and press Export. You get a CSV file: give it to TunisPOS as it is. <a href="https://help.loyverse.com/help/exporting-data-from-loyverse-account" target="_blank" rel="noopener">Loyverse explains it here</a>.</li>
            <li><strong>From Square:</strong> open the item library in the Dashboard, then Actions, Export Library. Excel or CSV, both work. <a href="https://squareup.com/help/us/en/article/5153-import-items-online" target="_blank" rel="noopener">Square explains it here</a>.</li>
            <li><strong>From another till:</strong> look for Export beside the product list, or ask its support for your products in Excel or CSV.</li>
            <li><strong>No till yet?</strong> Your wholesaler's price list does the same job.</li>
          </ul>
          <h3>2. Look before you save</h3>
          <p>TunisPOS first shows what it understood: how many products it will create, which ones it already has, which lines it refuses, and why. No categories in your list? It sorts food, drinks and household goods by their names. Nothing is saved until you say so.</p>
          <figure class="seo-shot"><img src="assets/img/screens/en-import.webp" alt="A product export in TunisPOS before it is saved: the products it will create, and the categories they go to" width="1366" height="768" loading="lazy"><figcaption>A sample list as Loyverse exports it, read by TunisPOS. This is the check before anything is saved.</figcaption></figure>
          <h3>3. Tax, labels, first sale</h3>
          <p>Check the VAT, category by category, print the shelf labels, and sell. We do this part with you, by remote session.</p>
          <h3>What stays in the old till</h3>
          <p>Your past sales, your customers and your product photos. Save its reports for your accountant before you close the account.</p>
          <h3>When you should stay where you are</h3>
          <p>TunisPOS runs on <a href="pos-for-windows-pc/">a Windows PC</a>. If you sell from a phone or a tablet, take orders online, or run several branches from one account, keep the till you have. If you have one shop, a PC on the counter and a bill every month, put that bill in here.</p>
${calc({ price: 495, lang: 'en', cur: '£', label: 'Your monthly till fee', fee: '£50', out: 'TunisPOS has paid for itself after <b>10 months</b>. After three years you have kept <b>£1,305</b>.' })}
          <p>TunisPOS Shop costs €590, about £495 at the European Central Bank's rate of 24 December 2026, for one till with the remote setup. Your card machine stays the one you have.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>Send us your file and see it live</span></a></p>
          <p class="seo-fine">Loyverse and Square are trademarks of their owners. TunisPOS isn't connected with them.</p>`),

  byWeight: article('Three ways to sell by weight', `
          <h3>By weight</h3>
          <p>Choose lamb shoulder, type 1.25, and the price is there. The receipt shows the weight, the price per kilo and the total.</p>
          <h3>By amount</h3>
          <p>"Ten pounds of mince, please." Press By amount, type 10, and the till shows the weight to put on the scale. The customer pays exactly £10.00.</p>
          <h3>With the labels your scale prints</h3>
          <p>If your scale prints a barcode label, the till reads the product and the weight or the price from it, British labels with a check digit before the price included. <a href="scale-barcode-reader/">Type the digits of one of your labels</a> to see what is in it. Or send us a photo: we set the format with you, before you pay.</p>
          <h3>What it doesn't do</h3>
          <p>The till isn't connected to the scale by a cable. The weight comes from the label, or the cashier types it. Your scale stays the one you have.</p>
          <h3>Made for a counter with two languages</h3>
          <ul>
            <li>Each person signs in with a code and works in Arabic or in English. The prices, the stock and the sales are the same.</li>
            <li>Prices that move every week: a whole family on one page, typed one after the other.</li>
            <li>VAT for a whole family in one go: none, 5 % or 20 %. HMRC lists raw meat as <a href="https://www.gov.uk/guidance/food-products-and-vat-notice-70114" target="_blank" rel="noopener">zero-rated</a>; hot takeaway food usually isn't. Ask your accountant to confirm yours.</li>
            <li>Stock in kilos, expiry dates, several tills, and a count for each cashier at the end of the shift.</li>
          </ul>
          <h3>Your product list</h3>
          <p>Leaving another till? <a href="switch-pos-keep-products/">Export the list and give us the file</a>. Starting from paper? Type a few articles at a time and sell the same day.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>Ask about your scale</span></a></p>`),

  auPoids: article('Trois façons de vendre au poids', `
          <h3>Au poids</h3>
          <p>Choisissez l'article, tapez 1,250 : le prix s'affiche. Le ticket montre le poids, le prix au kilo et le total.</p>
          <h3>Au montant</h3>
          <p>« Donne-moi cinq dinars d'amandes. » Appuyez sur « Par montant », tapez 5 : la caisse affiche le poids à mettre sur la balance, et le client paie 5,000 DT tout rond.</p>
          <h3>Avec l'étiquette de la balance</h3>
          <p>Si votre balance imprime une étiquette à code-barres, la caisse y lit l'article et le poids ou le prix. <a href="code-barres-balance/">Tapez les chiffres d'une de vos étiquettes</a> pour voir ce qu'elle contient. Ou envoyez-nous une photo : nous réglons le format avec vous.</p>
          <h3>Ce qu'elle ne fait pas</h3>
          <p>La caisse n'est pas reliée à la balance par un câble. Le poids vient de l'étiquette, ou le caissier le tape. Vous gardez votre balance.</p>
          <h3>Au quotidien</h3>
          <ul>
            <li>Les prix bougent ? Toute une famille sur une seule page, au clavier, dans « Prix rapides ».</li>
            <li>La TVA d'une famille entière en un choix : 19, 13, 10, 7 % ou sans TVA. Votre comptable vous dit laquelle.</li>
            <li>Le stock en kilos, les dates de péremption, et le compte de chaque caissier en fin de service.</li>
            <li>Un écran en français ou en arabe, pour chaque utilisateur.</li>
          </ul>
          <h3>Prix</h3>
          <p>490 DT, payés une fois, pour un poste de caisse, avec l'installation et la prise en main sur place. Assistance et mises à jour : 150 DT par an, optionnel. L'imprimante, le tiroir-caisse et la douchette sont disponibles sur devis.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>Parler de ma balance</span></a></p>`),

  windowsPc: article('Loyverse or Square on a Windows PC', `
          <h3>Can you run Loyverse on a PC?</h3>
          <p>Not the till. <a href="https://loyverse.com/" target="_blank" rel="noopener">Loyverse says</a> its till works on iOS and Android phones and tablets, and on Android POS devices. On a computer you get its Back Office in the browser: products, stock, staff and reports, but no selling at the counter.</p>
          <p>Some people open the Android app on a PC with an emulator. Loyverse doesn't name that among the devices it works on, so ask them first if you need a receipt printer or a cash drawer there.</p>
          <h3>And Square?</h3>
          <p><a href="https://squareup.com/gb/en/compatibility" target="_blank" rel="noopener">Square's compatibility list</a> is about iPhones, iPads, Android devices and Square's own terminals.</p>
          <h3>What a till made for Windows gives you</h3>
          <ul>
            <li>The PC, the screen, the keyboard and the USB scanner you already have become the till.</li>
            <li>The receipt printer and the cash drawer work from the same PC. Tell us the models and we check them before you pay.</li>
            <li>The program and your data are in your shop. Selling, printing and closing the shift need no internet.</li>
            <li>Several tills in one shop, each with its own end of shift.</li>
            <li>One payment for one till: €590 for a shop, €690 for a café, €790 for a restaurant.</li>
          </ul>
          <h3>Your products come with you</h3>
          <p>Export the item list from Loyverse or Square and give TunisPOS the file as it is. It reads sizes, barcodes, prices, stock, VAT and which goods you sell by the kilo. <a href="switch-pos-keep-products/">See it step by step</a>.</p>
          <h3>When a tablet is the better till</h3>
          <p>Loyverse's basic till is free and fits in your pocket. For a market stall, a food truck or a shop with no PC, it is a good choice. If there is a PC on your counter, <a href="#try">try the till on this page</a> first.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>See it on a PC like yours</span></a></p>
          <p class="seo-fine">Checked on the websites of Loyverse and Square on 25 December 2026. Both names are trademarks of their owners. TunisPOS isn't connected with them.</p>`),

  windowsPcFr: article('Loyverse sur un PC Windows', `
          <h3>Peut-on encaisser avec Loyverse sur un PC ?</h3>
          <p>Non. <a href="https://loyverse.com/" target="_blank" rel="noopener">Loyverse l'écrit</a> : sa caisse marche sur les téléphones et tablettes iOS et Android, et sur les terminaux Android. Sur un ordinateur, vous avez son back-office dans le navigateur : articles, stock, employés et rapports, mais pas la vente au comptoir.</p>
          <p>Certains ouvrent l'application Android sur un PC avec un émulateur. Loyverse ne le cite pas parmi les appareils compatibles : demandez-leur d'abord si vous avez besoin d'une imprimante ou d'un tiroir-caisse.</p>
          <h3>Ce que change une caisse faite pour Windows</h3>
          <ul>
            <li>Le PC, l'écran, le clavier et la douchette USB que vous avez déjà deviennent la caisse.</li>
            <li>L'imprimante de tickets et le tiroir-caisse marchent depuis le même PC.</li>
            <li>Le programme et vos données sont dans votre commerce. Vendre, imprimer et finir le service ne demandent pas d'internet.</li>
            <li>Le dinar avec ses trois décimales, et un écran en français ou en arabe.</li>
            <li>Un seul paiement : 490 DT pour un poste en épicerie ou en boutique, installation et formation comprises.</li>
          </ul>
          <h3>Vos articles viennent avec vous</h3>
          <p>Exportez la liste des articles depuis le back-office de Loyverse et donnez-nous le fichier tel quel. TunisPOS y lit les noms, les tailles, les codes-barres, les prix, la vente au poids, le stock et la TVA. Un essai à blanc montre tout avant d'enregistrer.</p>
          <h3>Quand une tablette suffit</h3>
          <p>La caisse de base de Loyverse est gratuite et tient dans la poche. Pour un stand ou un commerce sans PC, c'est un bon choix. S'il y a un PC sur votre comptoir, demandez une démonstration avec vos propres articles.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>Voir TunisPOS sur un PC</span></a></p>
          <p class="seo-fine">Vérifié sur le site de Loyverse le 25 décembre 2026. Loyverse est la marque de son propriétaire. TunisPOS n'a aucun lien avec lui.</p>`),

  libya: article('منظومة كاشير للمحل، بالدينار الليبي', `
          <p>TunisPOS منظومة مبيعات على حاسوب Windows في محلك: تمرر الباركود، تقبض، ويخرج الإيصال. تصلح لمحل المواد الغذائية ومحل اللحوم والمخبز ومحل المكسرات ومحل مواد التجميل.</p>
          <figure class="seo-shot"><img src="assets/img/screens/ly-shop.webp" alt="منظومة كاشير TunisPOS بالعربية: عملية بيع في محل بالدينار الليبي" width="1366" height="768" loading="lazy"><figcaption>محل للتجربة، بالعربية وبالدينار الليبي.</figcaption></figure>
          <h3>بدون إنترنت، وماذا عن الكهرباء؟</h3>
          <p>المنظومة وبياناتك على حاسوبك، فتبيع وتطبع وتقفل الوردية ولو الإنترنت مقطوع. أما الكهرباء فنصيحتنا، وهي نصيحة عن الأجهزة وليست ميزة في المنظومة: استعمل حاسوبًا محمولًا، أو ضع بطارية احتياطية (UPS) خلف الحاسوب. وطابعة الإيصالات تحتاج إلى الكهرباء أيضًا.</p>
          <h3>البيع اليومي</h3>
          <ul>
            <li>دينار ليبي بثلاثة أرقام بعد الفاصلة.</li>
            <li>بالوزن وبالمبلغ: «أعطني لوزًا بعشرة دنانير». اكتب 10 فيعطيك الوزن، أو اكتب الوزن فيعطيك السعر. ويقرأ ملصق الميزان، لكنه لا يتصل بالميزان مباشرة.</li>
            <li>عربية من اليمين إلى اليسار، وبضغطة واحدة إنجليزية.</li>
            <li>أكثر من كاشير في المحل الواحد، وجرد نقود لكل موظف في آخر ورديته.</li>
            <li>قائمة السلع تدخل من Excel، مع تجربة قبل الحفظ.</li>
          </ul>
          <h3>النقدي وبطاقة المصرف</h3>
          <p>عند الدفع تختار: نقدًا أو بطاقة، أو تقسم المبلغ بينهما. وتقرير طرق الدفع يعرض كل واحدة على حدة، وجرد الدرج في آخر الوردية يحسب النقد وحده. أما جهاز الدفع بالبطاقة فيبقى منفصلًا: تكتب فيه المبلغ بنفسك، والمنظومة لا تتصل به.</p>
          <h3>الضريبة وقانون بلدك</h3>
          <p>لا توجد نسبة ضريبة جاهزة للدينار الليبي، ويمكنك أن تضيفها. ولا نعرف قاعدة تشترط كاشيرًا معتمدًا في ليبيا، لكن ليس عندنا إثبات رسمي على ذلك: <strong>اسأل محاسبك أولًا</strong>.</p>
          <h3>السعر</h3>
          <p>590 يورو، تُدفع مرة واحدة، لكاشير واحد، مع التثبيت عن بُعد. الأجهزة غير مشمولة ولا نشحنها: أرسل لنا نوع الطابعة وقارئ الباركود ونتأكد معك. ونتفق على عرض السعر والدفع قبل أن نرسل أي شيء.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>شاهدها مباشرة قبل أن تشتري</span></a></p>`),

  gulfAr: article('كاشير للبقالة، بالعربية أو الإنجليزية', `
          <p>صاحب المحل يريد العربية، والعامل على الكاشير يقرأ الإنجليزية: في TunisPOS تتغير اللغة بضغطة واحدة، وكل مستخدم يبقى على لغته. للبقالة والملحمة والمخبز والمحل الصغير.</p>
          <figure class="seo-shot"><img src="assets/img/screens/ae-shop.webp" alt="كاشير TunisPOS بالعربية: عملية بيع في بقالة بالدرهم الإماراتي" width="1366" height="768" loading="lazy"><figcaption>بقالة للتجربة، بالعربية وبالدرهم الإماراتي.</figcaption></figure>
          <h3>البيع</h3>
          <ul>
            <li>بالباركود: مرر السلعة فيظهر اسمها وسعرها.</li>
            <li>بالوزن وبالمبلغ: اكتب المبلغ فيظهر الوزن، أو اكتب الوزن فيظهر السعر. ويقرأ ملصق الميزان، لكنه لا يتصل بالميزان مباشرة.</li>
            <li>أكثر من كاشير في المحل، وجرد نقود لكل موظف في آخر ورديته.</li>
            <li>قائمة أسعارك تدخل من Excel. والبيع لا يتوقف إذا انقطع الإنترنت.</li>
          </ul>
          <h3>العملة والضريبة</h3>
          <p>الدرهم الإماراتي والريال القطري بخانتين عشريتين. الدينار الكويتي والدينار البحريني والريال العُماني بثلاث. ونسبة ضريبة القيمة المضافة جاهزة في برنامج التثبيت: 5% في الإمارات وعُمان، و10% في البحرين، ولا ضريبة في قطر والكويت. <strong>اسأل محاسبك أولًا، وعن الفاتورة الإلكترونية أيضًا.</strong></p>
          <h3>السعودية</h3>
          <p>لا نبيع TunisPOS في السعودية: قواعد الفوترة الإلكترونية هناك تطلب ربطًا ليس في برنامجنا.</p>
          <h3>السعر</h3>
          <p>590 يورو للمتجر، تُدفع مرة واحدة، لكاشير واحد، مع التثبيت عن بُعد. لا نشحن الأجهزة: نتأكد معك من طابعتك وقارئ الباركود قبل أن تدفع.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>شاهده مباشرة، بالعربية أو الإنجليزية</span></a></p>`),

  gulfEn: article('A till for the baqala, in two languages', `
          <p>The owner may want Arabic while the cashier reads English. In TunisPOS the language changes in one click, and each person keeps their own. It is made for groceries, butchers, bakeries and small shops.</p>
          <figure class="seo-shot"><img src="assets/img/screens/ae-shop-en.webp" alt="TunisPOS in English: a grocery sale in UAE dirhams" width="1366" height="768" loading="lazy"><figcaption>A sample grocery, in English and in UAE dirhams.</figcaption></figure>
          <h3>At the counter</h3>
          <ul>
            <li>By barcode: scan it, and the name, the price and the total are there.</li>
            <li><a href="butcher-epos-by-weight/">By weight or by amount</a>: type the money and the till gives the weight, or type the weight and it gives the price. It reads scale labels; it is not wired to the scale.</li>
            <li>Several tills in one shop, each cashier with their own count at the end of the shift.</li>
            <li>Your price list comes in from Excel. A sale never waits for the internet.</li>
          </ul>
          <h3>Currency and VAT</h3>
          <p>UAE dirham and Qatari riyal with two decimals; Kuwaiti dinar, Bahraini dinar and Omani rial with three. The setup has VAT ready: 5% for the UAE and Oman, 10% for Bahrain, none for Qatar and Kuwait. <strong>Ask your accountant first, also about electronic invoices.</strong></p>
          <h3>Saudi Arabia</h3>
          <p>We don't sell TunisPOS in Saudi Arabia: its electronic invoicing rules ask for a link to the tax authority that our till does not have.</p>
          <h3>The price</h3>
          <p>€590 for a shop, paid once, for one till, with the remote installation. No monthly fee. We don't ship hardware: we check your printer and scanner models with you before you pay. Your card machine stays separate.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>See it live, in English or Arabic</span></a></p>`),

  arabicAbroad: article('كاشير لمتجر يتكلم لغتين', `
          <p>في كثير من المتاجر العربية في الخارج، يفضّل صاحب المحل العربية، ويقرأ الموظف الإنجليزية، ويريد المحاسب الأرقام بالإنجليزية. في TunisPOS تتغيّر اللغة بضغطة واحدة: العربية من اليمين إلى اليسار كما يجب، والأسعار والمخزون والمبيعات تبقى كما هي.</p>
          <figure class="seo-shot"><img src="assets/img/screens/ar-shop.webp" alt="كاشير TunisPOS بالعربية: عملية بيع في بقالة بقيمة 17.05 جنيه إسترليني" width="1366" height="768" loading="lazy"><figcaption>بقالة للتجربة، بالعربية وبالجنيه الإسترليني. كل مستخدم يحتفظ بلغته.</figcaption></figure>
          <h3>بِع كما تبيع اليوم</h3>
          <ul>
            <li>بالباركود: مرّر السلعة، فيظهر اسمها وسعرها والمجموع.</li>
            <li>بالوزن: «أعطني لوزًا بخمسة يورو» تكفي. اكتب 5 فيعطيك الكاشير الوزن، أو اكتب الوزن فيعطيك السعر.</li>
            <li>أكثر من كاشير في المحل الواحد، ولكل موظف حسابه في نهاية ورديته.</li>
            <li>ملصقات الرفوف والجرد وتواريخ الصلاحية. وقائمة أسعارك تدخل من Excel، مع تجربة قبل الحفظ.</li>
          </ul>
          <h3>بدون إنترنت وبدون اشتراك</h3>
          <p>البرنامج وبياناتك على حاسوبك، في محلك. انقطاع الإنترنت لا يوقف البيع ولا الطباعة ولا إغلاق الوردية. تدفع مرة واحدة، ولا رسوم شهرية بعدها.</p>
          <h3>بعملة بلدك</h3>
          <p>عند التثبيت تختار من عشر عملات: اليورو والدولار والجنيه الإسترليني، والدينار التونسي والليبي والكويتي والبحريني، والدرهم الإماراتي، والريال القطري والعُماني. ثم ندخل معك نسب الضريبة في بلدك. اسأل محاسبك عنها قبل أول عملية بيع.</p>
          <p>محلك في <a href="pos-libya/">ليبيا</a> أو في <a href="arabic-pos-gulf/">الخليج</a>؟ لكل منهما صفحة بعملته.</p>
          <h3>السعر</h3>
          <p>590 يورو للمتجر، تُدفع مرة واحدة، لكاشير واحد، مع التثبيت عن بُعد. لا نشحن الأجهزة إلى الخارج: أرسل لنا نوع الطابعة وقارئ الباركود، ونتأكد معك قبل أن تدفع. وبعض البلدان لا تقبل إلا برامج كاشير معتمدة، <a href="#countries">فتأكد من بلدك أولًا</a>.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>شاهده مباشرة، بالعربية أو الإنجليزية</span></a></p>`),

  offline: article('What happens when the internet goes down', `
          <p>Nothing. With many cloud tills, a cut means a limited mode or a queue at the counter. TunisPOS has no such mode, because it never depends on the network: the program and your data are on the PC in your shop.</p>
          <h3>What works with the cable unplugged</h3>
          <ul>
            <li>Barcodes, sale by weight, discounts, cash and change.</li>
            <li>Receipts, kitchen and bar tickets, the cash drawer.</li>
            <li>Stock, stock counts and expiry dates.</li>
            <li>End of shift, till by till, and the sales reports.</li>
            <li>The backup to a USB stick, with fourteen copies kept.</li>
          </ul>
          <p>Test it now: open <a href="#try">the till on this page</a>, cut your internet and ring up a sale.</p>
          <h3>What still needs a connection</h3>
          <p>The remote installation, once. And your card machine, which has its own line and stays separate from the till.</p>
          <h3>Pay once, or every month?</h3>
          <p>Put in what your till costs you each month.</p>
${calc({ price: 590, lang: 'en', label: 'Your monthly till fee', fee: '€50', out: 'TunisPOS has paid for itself after <b>12 months</b>. After three years you have kept <b>€1,210</b>.' })}
          <p>€590 is about $630 or £495 (European Central Bank, 24 December 2026).</p>
          <h3>What you need</h3>
          <p>A PC with 64-bit Windows 10 or 11. A receipt printer, a cash drawer and a barcode scanner if you use them: tell us the models and we check them with you before you pay. Some countries only accept certified till software. <a href="#countries">Check yours first</a>.</p>`)
};
