// The scale barcode reader, one page in each language. The machine is assets/js/scale.js, the styles assets/css/scale.css; here are its words and the text around it.
// build.mjs puts tool(lang) after a short hero on every page that says tool: 'scale'. What Square and Loyverse read comes from their own help pages, read on 26 December 2026.
const SQUARE = 'https://squareup.com/help/gb/en/article/7419', LOYVERSE = 'https://help.loyverse.com/help/barcodes-with-embedded-weight', GS1 = 'https://www.gs1uk.org/how-to-barcode-variable-measure-items';
const TRY = ['2000042003456', '2100042125001', '0200422003508'];

const W = {
  en: {
    note: 'Free. No sign-up. The digits stay in your browser.',
    digits: 'The digits under the bars', hint: 'Type them, or click in the box and scan the label.', money: 'Currency', tryOne: 'Or try:', tries: ['a weight label', 'a price label', 'a British shop label'],
    ask: 'Something else is printed on your label? Tap what you see.', askNumber: 'And the number of this product on your scale:', title: 'Will your till understand it?',
    fine: `Square and Loyverse: from their help pages for <a href="${SQUARE}" rel="noopener">Square</a> and <a href="${LOYVERSE}" rel="noopener">Loyverse</a>, read on 26 December 2026. The names belong to their owners.`,
    testTitle: 'No scale at hand? Print a test label.', testText: 'It is built like the label above. Scan it at your till: the right product must come up, with the right weight or price.', testNumber: 'Product number', testPrint: 'Print the test label', testNumberValue: '42', testAmountValue: '0.345',
    words: {
      money: 'GBP', kg: 'kg', yes: 'Yes', no: 'No', weight: 'Weight', price: 'Price',
      empty: 'Type the digits of a label to see what it says.', short: 'A scale label has 13 digits, or 12 in North America. You typed %n.', wrong: 'One digit is wrong: with the others, the last one should be %s.', missing: 'One digit is missing or wrong. If the last one is missing, it is %s.',
      other: 'This is not a scale label: those start with 2 or 02. It is the fixed number of a packed product, and your till finds it as it is.',
      answer: 'Product %p, %v', isWeight: 'The label holds the weight. The till works out the price from its own price per kilo.', isPrice: 'The label holds the price. The till charges exactly that.',
      caps: { start: 'Start', plu: 'Product number', check: 'Check', last: 'Last digit' },
      parts: {
        start: '02 and 20 to 29 are kept for shops. They tell the till to read what follows, not to look up the whole number.', plu: 'The number of this product on your scale, its PLU. The till must know the product by the same number.',
        checkName: 'Check digit of the price', check: 'It comes from the price and catches a bad print. Common in British and American shops.', checkOdd: 'By the usual rule it would be %s here, so your scale fills it in its own way. The till only has to skip it.',
        price: 'Without the point: %r is %v.', weight: 'In grams: %r is %v.', last: 'It comes from the twelve digits before it, and it is right.',
      },
      set: { start: 'The label starts with', type: 'Barcode Type', plu: 'Digits of the product code (PLU)', value: 'Digits of the weight or price', check: 'Check digit before the price' },
      tunispos: { yes: 'Reads it. Enter this once, in the settings under Scale labels:', then: 'Then give the product the number %n.' },
      square: { yes: 'Should read it. The SKU of the item must be %p.', weight: 'No. Square takes the price from the label, and this one holds the weight. Set the scale to put the price in the barcode.', cut: 'No. Square asks for five digits of product number and five digits of price. Change the barcode format on the scale.' },
      loyverse: { yes: 'Should read it. The SKU of the item must be %p, the item must be sold by weight, and "Barcodes with embedded weight" must be switched on.', price: 'No. Loyverse takes the weight from the label, and this one holds the price. Set the scale to put the weight in the barcode.', start: 'No. Loyverse asks for a label that starts with 20 or 02, and this one starts with %s. You can change that on the scale.', cut: 'No. Loyverse asks for five digits of product number and five digits of weight. Change the barcode format on the scale.' },
      testWeight: 'Weight in kg', testPrice: 'Price in %s', testNumber: 'This layout has room for a number of 1 to %n digits.', testAmount: 'This layout has room for up to %v.',
    },
    howTitle: 'Set it up once, scan for years.',
    how: `
          <h3>1. Give the product a number on the scale</h3>
          <p>This is its PLU, for example 42. Give the product the same number in the till. The label writes it with zeros in front, 00042, and it is still number 42.</p>
          <h3>2. Decide what the label holds</h3>
          <p>There is room for one amount. With the weight, the till multiplies by its own price per kilo, so the scale and the till need the same price. With the price, the till charges what the label says.</p>
          <h3>3. Choose the first digits</h3>
          <p>Take 02, or a number from 20 to 29. A shop may use these as it likes: no packed product from a factory starts with them.</p>
          <h3>4. Copy the layout into the till</h3>
          <p>A common one: two digits of start, five of product number, five of weight or price, and the last digit. British shops often use <a href="${GS1}" rel="noopener">the layout of GS1 UK</a>: 02, four digits, one check digit, five digits of price.</p>
          <h3>5. Scan one real label</h3>
          <p>The weight or the price on the screen must be the one on the paper. If it is ten times too big or too small, one digit is counted in the wrong part.</p>`,
    faqTitle: 'Good to know.', faqLead: 'A label that nobody can read? Send us a photo on WhatsApp.',
    faq: [
      ['Why does my till say "product not found"?', 'Every scale label has a different number, because the weight or the price is part of it. The till finds nothing under the whole number until you tell it which digits are the product.'],
      ['Does the barcode hold the weight or the price?', 'One of the two, never both: 13 digits have no room for more. You choose it on the scale. The digits alone do not say which it is, so compare with what is printed on the label.'],
      ['My label has only 12 digits.', 'That is the North American kind, UPC-A. It is the same number with a 0 in front. Some scanners also drop that first 0 from a label that starts with 02.'],
      ['Can two shops have the same scale barcode?', 'Yes. Numbers from 20 to 29 and 02 only mean something inside the shop that printed them. The label of another shop can bring up the wrong product at your till.'],
      ['What is the longest weight or the highest price?', 'With five digits, 99.999 kg or £999.99. With four digits, £99.99.'],
      ['Do my digits go anywhere?', 'No. The page works inside your browser and sends nothing.'],
    ],
    promoTitle: 'A till that reads your scale.',
    promo: 'TunisPOS reads labels with the weight or the price in them, in every layout on this page. It is a till program for your own Windows PC: no internet needed, in English, Arabic and French. €590 for a shop, paid once.',
    promoFine: 'Not sold in countries that only accept certified till software. <a href="#countries">Check yours</a>.', promoBtn: 'How it sells by weight', promoTo: 'butcher-epos-by-weight/', promoImg: ['assets/img/screens/en-till.webp', 'The TunisPOS till in English, with an open sale'], also: ['Free price label maker', 'free-price-label-maker/', 'Shelf labels with barcodes from your product list, on A4 or a label printer.'],
  },
  fr: {
    note: 'Gratuit. Sans inscription. Les chiffres restent dans votre navigateur.',
    digits: 'Les chiffres sous les barres', hint: 'Tapez-les, ou cliquez dans la case et scannez l’étiquette.', money: 'Monnaie', tryOne: 'Ou essayez :', tries: ['une étiquette au poids', 'une étiquette au prix', 'une étiquette britannique'],
    ask: 'Autre chose est imprimé sur votre étiquette ? Touchez ce que vous voyez.', askNumber: 'Et le numéro de cet article sur votre balance :', title: 'Votre caisse va-t-elle la comprendre ?',
    fine: `Square et Loyverse : d’après les pages d’aide de <a href="${SQUARE}" rel="noopener" hreflang="en">Square</a> et de <a href="${LOYVERSE}" rel="noopener" hreflang="en">Loyverse</a>, lues le 26 décembre 2026. Ces noms appartiennent à leurs propriétaires.`,
    testTitle: 'Pas de balance sous la main ? Imprimez une étiquette d’essai.', testText: 'Elle est construite comme l’étiquette ci-dessus. Scannez-la à votre caisse : le bon article doit apparaître, avec le bon poids ou le bon prix.', testNumber: 'Numéro de l’article', testPrint: 'Imprimer l’étiquette d’essai', testNumberValue: '42', testAmountValue: '0,345',
    words: {
      money: 'TND', kg: 'kg', yes: 'Oui', no: 'Non', weight: 'Poids', price: 'Prix',
      empty: 'Tapez les chiffres d’une étiquette pour voir ce qu’elle dit.', short: 'Une étiquette de balance a 13 chiffres, ou 12 en Amérique du Nord. Vous en avez tapé %n.', wrong: 'Un chiffre est faux : avec les autres, le dernier devrait être %s.', missing: 'Un chiffre manque ou est faux. Si c’est le dernier qui manque, c’est %s.',
      other: 'Ce n’est pas une étiquette de balance : celles-ci commencent par 2 ou par 02. C’est le numéro fixe d’un produit emballé, et votre caisse le trouve tel quel.',
      answer: 'Article %p, %v', isWeight: 'L’étiquette contient le poids. La caisse calcule le prix avec son propre prix au kilo.', isPrice: 'L’étiquette contient le prix. La caisse demande exactement ce montant.',
      caps: { start: 'Début', plu: 'Numéro de l’article', check: 'Contrôle', last: 'Dernier chiffre' },
      parts: {
        start: '02 et les numéros de 20 à 29 sont réservés aux magasins. Ils disent à la caisse de lire la suite, sans chercher le numéro entier.', plu: 'Le numéro de cet article sur votre balance, son PLU. La caisse doit connaître l’article sous le même numéro.',
        checkName: 'Chiffre de contrôle du prix', check: 'Il se calcule à partir du prix et repère une mauvaise impression. Courant dans les magasins britanniques et américains.', checkOdd: 'Selon la règle habituelle, ce serait %s ici : votre balance le remplit à sa façon. La caisse doit seulement le sauter.',
        price: 'Sans la virgule : %r veut dire %v.', weight: 'En grammes : %r veut dire %v.', last: 'Il se calcule à partir des douze chiffres d’avant, et il est juste.',
      },
      set: { start: 'Début de l’étiquette', type: 'Contenu de l’étiquette', plu: 'Chiffres du code article (PLU)', value: 'Chiffres du poids ou du prix', check: 'Chiffre de contrôle avant le prix' },
      tunispos: { yes: 'La lit. Entrez ceci une seule fois, dans les paramètres, à « Étiquettes de balance » :', then: 'Donnez ensuite à l’article le numéro %n.' },
      square: { yes: 'Devrait la lire. Le SKU de l’article doit être %p.', weight: 'Non. Square prend le prix dans l’étiquette, et celle-ci contient le poids. Réglez la balance pour qu’elle mette le prix dans le code-barres.', cut: 'Non. Square demande cinq chiffres pour l’article et cinq pour le prix. Changez le format du code-barres sur la balance.' },
      loyverse: { yes: 'Devrait la lire. Le SKU de l’article doit être %p, l’article doit être vendu au poids, et l’option des codes-barres avec poids doit être activée.', price: 'Non. Loyverse prend le poids dans l’étiquette, et celle-ci contient le prix. Réglez la balance pour qu’elle mette le poids dans le code-barres.', start: 'Non. Loyverse demande une étiquette qui commence par 20 ou 02, et celle-ci commence par %s. Cela se change sur la balance.', cut: 'Non. Loyverse demande cinq chiffres pour l’article et cinq pour le poids. Changez le format du code-barres sur la balance.' },
      testWeight: 'Poids en kg', testPrice: 'Prix en %s', testNumber: 'Ici, le numéro a de 1 à %n chiffres.', testAmount: 'Cette étiquette va jusqu’à %v.',
    },
    howTitle: 'À régler une fois, pour des années.',
    how: `
          <h3>1. Donnez un numéro à l’article sur la balance</h3>
          <p>C’est son PLU, par exemple 42. Donnez le même numéro à l’article dans la caisse. L’étiquette l’écrit avec des zéros devant, 00042, et c’est toujours le numéro 42.</p>
          <h3>2. Décidez ce que contient l’étiquette</h3>
          <p>Il y a la place pour un seul montant. Avec le poids, la caisse multiplie par son propre prix au kilo : la balance et la caisse doivent donc avoir le même prix. Avec le prix, la caisse demande ce que dit l’étiquette.</p>
          <h3>3. Choisissez les premiers chiffres</h3>
          <p>Prenez 02, ou un numéro de 20 à 29. Un magasin les utilise comme il veut : aucun produit emballé en usine ne commence ainsi.</p>
          <h3>4. Recopiez le format dans la caisse</h3>
          <p>Un format courant : deux chiffres de début, cinq pour l’article, cinq pour le poids ou le prix, et le dernier chiffre. En dinars, le prix est en millimes : 12500 veut dire 12,500 DT.</p>
          <h3>5. Scannez une vraie étiquette</h3>
          <p>Le poids ou le prix à l’écran doit être celui du papier. S’il est dix fois trop grand ou trop petit, un chiffre est compté dans la mauvaise partie.</p>`,
    faqTitle: 'Bon à savoir.', faqLead: 'Une étiquette que personne ne lit ? Envoyez-nous une photo sur WhatsApp.',
    faq: [
      ['Pourquoi ma caisse dit-elle « article introuvable » ?', 'Chaque étiquette de balance a un numéro différent, parce que le poids ou le prix en fait partie. La caisse ne trouve rien sous le numéro entier tant que vous ne lui dites pas quels chiffres désignent l’article.'],
      ['Le code-barres contient-il le poids ou le prix ?', 'L’un des deux, jamais les deux : 13 chiffres n’ont pas la place. Cela se choisit sur la balance. Les chiffres seuls ne disent pas lequel, donc comparez avec ce qui est imprimé sur l’étiquette.'],
      ['Mon étiquette n’a que 12 chiffres.', 'C’est le format nord-américain, UPC-A. C’est le même numéro avec un 0 devant. Certains lecteurs retirent aussi ce premier 0 d’une étiquette qui commence par 02.'],
      ['Deux magasins peuvent-ils avoir le même code-barres de balance ?', 'Oui. Les numéros de 20 à 29 et 02 n’ont de sens que dans le magasin qui les a imprimés. L’étiquette d’un autre magasin peut faire apparaître le mauvais article à votre caisse.'],
      ['Quel est le plus grand poids, ou le prix le plus haut ?', 'Avec cinq chiffres : 99,999 kg, 99,999 DT ou 999,99 €.'],
      ['Mes chiffres partent-ils quelque part ?', 'Non. La page travaille dans votre navigateur et n’envoie rien.'],
    ],
    promoTitle: 'Une caisse qui lit votre balance.',
    promo: 'TunisPOS lit les étiquettes au poids ou au prix, dans tous les formats de cette page. C’est un logiciel de caisse pour le PC Windows de votre magasin, sans internet, en français et en arabe. En Tunisie, 490 DT pour une épicerie, payés une fois, installation et formation comprises.',
    promoFine: 'Vous êtes hors de Tunisie ? <a href="../#countries" hreflang="en">Voyez d’abord les pays et les prix (en anglais)</a>.', promoBtn: 'La vente au poids', promoTo: 'caisse-vente-au-poids/', promoImg: ['assets/img/screens/epicerie-caisse.webp', 'La caisse TunisPOS d’une épicerie, avec une vente en cours'], also: ['Étiquettes de prix gratuites', 'etiquettes-prix-gratuites/', 'Des étiquettes de rayon avec code-barres depuis votre liste, sur A4 ou sur imprimante d’étiquettes.'],
  },
  ar: {
    note: 'مجاني. بلا تسجيل. تبقى الأرقام في متصفحك.',
    digits: 'الأرقام تحت الخطوط', hint: 'اكتبها، أو انقر في الخانة وامسح الملصق بالقارئ.', money: 'العملة', tryOne: 'أو جرّب:', tries: ['ملصقًا بالوزن', 'ملصقًا بالسعر', 'ملصقًا بريطانيًا'],
    ask: 'المطبوع على ملصقك شيء آخر؟ المس ما تراه.', askNumber: 'ورقم هذا المنتج على ميزانك:', title: 'هل ستفهمه كاستك؟',
    fine: `معلومات Square و Loyverse من صفحات المساعدة لدى <a href="${SQUARE}" rel="noopener" hreflang="en">Square</a> و <a href="${LOYVERSE}" rel="noopener" hreflang="en">Loyverse</a>، قرأناها يوم 26 ديسمبر 2026. الاسمان ملك لأصحابهما.`,
    testTitle: 'لا ميزان أمامك؟ اطبع ملصق تجربة.', testText: 'هو على شكل الملصق أعلاه. امسحه على كاستك: يجب أن يظهر المنتج الصحيح بالوزن أو السعر الصحيح.', testNumber: 'رقم المنتج', testPrint: 'اطبع ملصق التجربة', testNumberValue: '42', testAmountValue: '0,345',
    words: {
      money: 'TND', kg: 'كغ', yes: 'نعم', no: 'لا', weight: 'الوزن', price: 'السعر',
      empty: 'اكتب أرقام ملصق لترى ما فيه.', short: 'في ملصق الميزان 13 رقمًا، أو 12 في أمريكا الشمالية. كتبت %n.', wrong: 'أحد الأرقام خاطئ: مع بقية الأرقام، يجب أن يكون الأخير %s.', missing: 'أحد الأرقام ناقص أو خاطئ. إن كان الأخير هو الناقص فهو %s.',
      other: 'هذا ليس ملصق ميزان، فملصقات الميزان تبدأ بالرقم 2 أو 02. هذا رقم ثابت لمنتج معلّب، والكاسة تجده كما هو.',
      answer: 'المنتج %p، %v', isWeight: 'في الملصق الوزن. تحسب الكاسة السعر من سعر الكيلوغرام المسجّل فيها.', isPrice: 'في الملصق السعر. تطلب الكاسة هذا المبلغ بالضبط.',
      caps: { start: 'البداية', plu: 'رقم المنتج', check: 'التحقق', last: 'الرقم الأخير' },
      parts: {
        start: 'الرقم 02 والأرقام من 20 إلى 29 مخصّصة للمحلات. تقول للكاسة أن تقرأ ما بعدها، لا أن تبحث عن الرقم كاملًا.', plu: 'رقم هذا المنتج على ميزانك، أي PLU. يجب أن تعرف الكاسة المنتج بالرقم نفسه.',
        checkName: 'رقم التحقق من السعر', check: 'يُحسب من السعر ويكشف الطباعة السيئة. شائع في محلات بريطانيا وأمريكا.', checkOdd: 'حسب القاعدة المعتادة يكون هنا %s، فميزانك يملؤه على طريقته. يكفي أن تتجاوزه الكاسة.',
        price: 'بلا فاصلة: %r يعني %v.', weight: 'بالغرام: %r يعني %v.', last: 'يُحسب من الأرقام الاثني عشر التي قبله، وهو صحيح.',
      },
      set: { start: 'بداية الملصق', type: 'محتوى الملصق', plu: 'عدد أرقام رمز المنتج (PLU)', value: 'عدد أرقام الوزن أو السعر', check: 'رقم تحقق قبل السعر' },
      tunispos: { yes: 'يقرؤه. أدخل هذا مرة واحدة في الإعدادات، تحت «ملصقات الميزان»:', then: 'ثم أعطِ المنتج الرقم %n.' },
      square: { yes: 'من المفترض أن يقرأه. يجب أن يكون رمز SKU للمنتج %p.', weight: 'لا. يأخذ Square السعر من الملصق، وفي هذا الملصق الوزن. اضبط الميزان ليضع السعر في الباركود.', cut: 'لا. يطلب Square خمسة أرقام للمنتج وخمسة للسعر. غيّر شكل الباركود في الميزان.' },
      loyverse: { yes: 'من المفترض أن يقرأه. يجب أن يكون رمز SKU للمنتج %p، وأن يكون المنتج مما يُباع بالوزن، وأن يكون خيار الباركود الذي فيه الوزن مفعّلًا.', price: 'لا. يأخذ Loyverse الوزن من الملصق، وفي هذا الملصق السعر. اضبط الميزان ليضع الوزن في الباركود.', start: 'لا. يطلب Loyverse ملصقًا يبدأ بـ 20 أو 02، وهذا يبدأ بـ %s. يمكنك تغيير ذلك في الميزان.', cut: 'لا. يطلب Loyverse خمسة أرقام للمنتج وخمسة للوزن. غيّر شكل الباركود في الميزان.' },
      testWeight: 'الوزن بالكيلوغرام', testPrice: 'السعر (%s)', testNumber: 'في هذا الشكل يكون الرقم من خانة واحدة إلى %n.', testAmount: 'أقصى ما يسعه هذا الشكل %v.',
    },
    howTitle: 'اضبطه مرة واحدة، وامسح لسنوات.',
    how: `
          <h3>1. أعطِ المنتج رقمًا على الميزان</h3>
          <p>هذا هو PLU، مثلًا 42. أعطِ المنتج الرقم نفسه في الكاسة. يكتبه الملصق مع أصفار في أوله، 00042، ويبقى هو الرقم 42.</p>
          <h3>2. قرّر ماذا يحمل الملصق</h3>
          <p>فيه مكان لقيمة واحدة. مع الوزن تضرب الكاسة في سعر الكيلوغرام المسجّل فيها، فيجب أن يكون السعر واحدًا في الميزان وفي الكاسة. ومع السعر تطلب الكاسة ما يقوله الملصق.</p>
          <h3>3. اختر الأرقام الأولى</h3>
          <p>خذ 02 أو رقمًا من 20 إلى 29. يستعملها كل محل كما يشاء: لا يبدأ بها أي منتج معلّب من المصنع.</p>
          <h3>4. انقل الشكل نفسه إلى الكاسة</h3>
          <p>شكل شائع: رقمان للبداية، وخمسة للمنتج، وخمسة للوزن أو السعر، ثم الرقم الأخير. وفي محلات بريطانيا كثيرًا ما يكون: 02 ثم أربعة أرقام ثم رقم تحقق ثم خمسة أرقام للسعر.</p>
          <h3>5. امسح ملصقًا حقيقيًا</h3>
          <p>يجب أن يكون الوزن أو السعر على الشاشة هو المطبوع على الورقة. إن كان أكبر أو أصغر بعشر مرات، فأحد الأرقام محسوب في الجزء الخطأ.</p>`,
    faqTitle: 'من المفيد أن تعرف.', faqLead: 'ملصق لا يقرؤه أحد؟ أرسل لنا صورته على واتساب.',
    faq: [
      ['لماذا تقول كاستي إن المنتج غير موجود؟', 'لكل ملصق ميزان رقم مختلف، لأن الوزن أو السعر جزء منه. لن تجد الكاسة شيئًا تحت الرقم الكامل حتى تخبرها أي الأرقام هي المنتج.'],
      ['هل في الباركود الوزن أم السعر؟', 'واحد منهما فقط، فلا مكان لأكثر في 13 رقمًا. تختاره على الميزان. الأرقام وحدها لا تقول أيهما هو، فقارن بما طُبع على الملصق.'],
      ['في ملصقي 12 رقمًا فقط.', 'هذا هو النوع المستعمل في أمريكا الشمالية، UPC-A. هو الرقم نفسه مع 0 في أوله. وبعض القارئات تحذف هذا الصفر من ملصق يبدأ بـ 02.'],
      ['هل يمكن أن يتشابه باركود الميزان في محلّين؟', 'نعم. الأرقام من 20 إلى 29 و 02 لا معنى لها إلا في المحل الذي طبعها. وقد يُظهر ملصق محل آخر منتجًا خاطئًا على كاستك.'],
      ['ما أقصى وزن أو سعر؟', 'مع خمسة أرقام: 99,999 كغ أو 99,999 دينارًا أو 999,99 جنيهًا أو يورو.'],
      ['هل تُرسل أرقامي إلى مكان ما؟', 'لا. تعمل الصفحة داخل متصفحك ولا ترسل شيئًا.'],
    ],
    promoTitle: 'كاسة تقرأ ميزانك.',
    promo: 'يقرأ TunisPOS الملصقات التي فيها الوزن أو السعر، بكل الأشكال الموجودة في هذه الصفحة. هو برنامج كاسة لحاسوب محلك بنظام Windows، يعمل من دون إنترنت، بالعربية والفرنسية والإنجليزية.',
    promoFine: '', promoBtn: 'شاهد الكاسة', promoTo: 'arabic-pos/', promoImg: ['assets/img/screens/ar-shop.webp', 'كاسة TunisPOS بالعربية في بقالة'], also: ['ملصقات أسعار مجانية', 'arabic-price-labels/', 'ملصقات للرفوف مع باركود من قائمة منتجاتك، على ورق A4 أو طابعة ملصقات.'],
  },
};

const SIGNS = { GBP: '£', EUR: '€', USD: '$', TND: 'DT', MAD: 'MAD', DZD: 'DZD', EGP: 'EGP', SAR: 'SAR', AED: 'AED' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const toolNote = (lang) => W[lang].note;
export function tool(lang) {
  const w = W[lang], words = JSON.stringify(w.words).replace(/</g, '\\u003c'), kinds = ['weight', 'price', 'price'];
  return `<section class="lm-sec sl-sec" id="scale" aria-label="${esc(w.digits)}">
      <div class="wrap" data-scale>
        <script type="application/json" data-words>${words}</script>
        <div class="sl-in">
          <label class="sl-digits"><span>${w.digits}</span><input type="text" inputmode="numeric" autocomplete="off" spellcheck="false" dir="ltr" maxlength="40" value="${TRY[0]}" data-digits aria-describedby="sl-hint"></label>
          <div class="sl-help"><p class="sl-hint" id="sl-hint">${w.hint}</p>
            <p class="sl-try"><span>${w.tryOne}</span>${w.tries.map((t, i) => `<button type="button" data-try="${TRY[i]}" data-kind="${kinds[i]}">${t}</button>`).join('')}</p></div>
        </div>
        <p class="sl-say" data-say role="status"></p>
        <div class="sl-cut" dir="ltr" data-cut></div>
        <div class="sl-grid">
          <div class="sl-read">
            <p class="sl-answer" data-answer aria-live="polite"></p>
            <p class="sl-meaning" data-meaning></p>
            <div class="sl-ask"><p>${w.ask}</p><div class="sl-pick"><div class="sl-chips" data-values></div><select aria-label="${esc(w.money)}" data-money>${Object.entries(SIGNS).map(([k, s]) => `<option value="${k}"${k === w.words.money ? ' selected' : ''}>${s === k ? k : `${s} ${k}`}</option>`).join('')}</select></div><p>${w.askNumber}</p><div class="sl-chips" data-numbers></div></div>
            <dl class="sl-parts" data-parts></dl>
          </div>
          <div class="lm-box sl-tills"><h2>${w.title}</h2><ul data-tills></ul><p class="sl-fine">${w.fine}</p></div>
        </div>
        <div class="sl-lab">
          <div><h2>${w.testTitle}</h2><p>${w.testText}</p>
            <div class="sl-form"><label><span>${w.testNumber}</span><input type="text" inputmode="numeric" autocomplete="off" dir="ltr" maxlength="10" value="${w.testNumberValue}" data-test-number></label><label><span data-test-label></span><input type="text" inputmode="decimal" autocomplete="off" dir="ltr" maxlength="10" value="${w.testAmountValue}" data-test-amount></label></div>
            <p class="sl-say bad" data-test-say role="status"></p>
            <button class="lm-btn" type="button" data-test-print>${w.testPrint}</button></div>
          <div class="sl-label" data-test></div>
        </div>
      </div>
    </section>

    <section class="section seo-copy" aria-labelledby="how-title">
      <div class="wrap">
        <h2 id="how-title">${w.howTitle}</h2>
        <div class="seo-body">${w.how}
        </div>
      </div>
    </section>

    <section class="section lm-promo" aria-labelledby="promo-title">
      <div class="wrap">
        <div><h2 id="promo-title">${w.promoTitle}</h2><p>${w.promo}</p>${w.promoFine ? `<p class="seo-fine">${w.promoFine}</p>` : ''}
          <a class="btn btn-gold" href="${w.promoTo}">${w.promoBtn}</a></div>
        <a href="${w.promoTo}" tabindex="-1" aria-hidden="true"><img src="${w.promoImg[0]}" alt="${esc(w.promoImg[1])}" width="1366" height="768" loading="lazy"></a>
      </div>
    </section>

    <section class="section faq" id="questions">
      <div class="wrap faq-grid">
        <div class="section-head"><h2>${w.faqTitle}</h2><p>${w.faqLead}</p><p class="sl-also"><a href="${w.also[1]}">${w.also[0]}</a><br>${w.also[2]}</p><p class="sl-also"><a href="${{ en: 'till-count-sheet/', fr: 'feuille-de-caisse/', ar: 'arabic-till-count/' }[lang]}">${{ en: 'Till count sheet', fr: 'Feuille de caisse', ar: 'ورقة جرد الصندوق' }[lang]}</a></p></div>
        <div class="faq-list">
          ${w.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n          ')}
        </div>
      </div>
    </section>`;
}
