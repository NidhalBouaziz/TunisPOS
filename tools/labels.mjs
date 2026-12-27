// The free price label maker, one page in each language. The machine is assets/js/labels.js; here are its words and the text around it.
// build.mjs puts tool(lang) after a short hero on every page that says tool: 'labels'.
const SIZES = [
  ['a24', '70 × 37', 24, 'Avery Zweckform 3474'], ['a24g', '63.5 × 33.9', 24, 'Avery L7159'], ['a21', '63.5 × 38.1', 21, 'Avery L7160'], ['a14', '99.1 × 38.1', 14, 'Avery L7163'],
  ['a40', '45.7 × 25.4', 40, 'Avery L7654'], ['a65', '38.1 × 21.2', 65, 'Avery L7651'],
];
const CODES = ['2000000000015', '2000000000022', '2000000000039', '2000000000046', '2000000000053', '2000000000060'];
const mm = (s, lang) => (lang === 'en' ? s : s.replace(/\./g, ',')) + (lang === 'ar' ? ' مم' : ' mm');

const W = {
  en: {
    note: 'Free. No sign-up, no watermark, no limit.',
    list: 'Your products', open: 'Open a list', clear: 'Start empty',
    tip: 'Type here, or paste cells copied from Excel or Google Sheets. An Excel or CSV file works too, also the item export of Loyverse or Square.',
    sample: 'These six are an example. Paste your list and they are gone.',
    sheet: 'Label sheet', a4: (n, s) => `A4, ${n} labels, ${s}`, letter: 'US Letter, 30 labels, 2⅝ × 1 in', roll: (s) => `Label printer, ${s}`, groups: ['A4 sheets', 'US Letter', 'Label printer'],
    money: 'Currency', none: 'No currency sign', look: 'Price', looks: ['plain, black on white', 'white on black', 'on yellow'], copies: 'Labels per product', start: 'Start at label', cut: 'Plain paper? Print cutting lines too.',
    click: 'Sheet already started? Click its first free label.', print: 'Print the labels', prev: 'Previous sheet', next: 'Next sheet',
    after: 'In the print window: scale 100 %, margins none.',
    words: {
      money: 'GBP', sheet: 'a24', row: 'Product', cols: { name: 'Product', price: 'Price', note: 'Small line', code: 'Barcode' }, offer: 'Offer', offerTitle: 'Print this one as an offer, on yellow', remove: 'Remove this product',
      lastDigit: 'A digit is wrong in this barcode: with the others, the last one should be %s.', badCode: 'A scanner cannot read some of these characters.', longCode: 'Too long for a label: 22 characters at most.', wideCode: 'Too long for this label size, so it is left out. Choose a wider label.', more: 'The other %n did not fit: print these, then open the rest.',
      one: '1 label', many: '%n labels', onOne: 'on one sheet', onMany: 'on %n sheets', onRoll: 'for the label printer', read: '%n products read. Check the first ones.', perKilo: 'per kg',
      nothing: 'Nothing to read there. Copy the cells of your list, or choose a CSV file.', excel: 'This file cannot be read here. Save it as .xlsx or .csv, or copy its cells and paste them into the table.',
      rows: [['Basmati rice 5 kg', '11.50', '2.30 per kg', CODES[0]], ['Medjool dates 1 kg تمر', '7.99', '', CODES[1], 1], ['Olive oil 750 ml', '7.25', '9.67 per litre', CODES[2]], ['Halloumi 225 g', '2.75', '12.22 per kg', CODES[3]], ['Almonds', '16.90', 'per kg', ''], ['Chickpeas 400 g', '0.65', '1.63 per kg', CODES[5]]],
    },
    howTitle: 'Straight on the sheet, first time.',
    how: `
          <h3>1. Pick the sheet you bought</h3>
          <p>The label size is printed on the pack. These are the common A4 packs, with the Avery number of the same size:</p>
          <div class="lm-table"><table class="lm-sizes"><thead><tr><th>Label size</th><th>On a sheet</th><th>Same size as</th></tr></thead><tbody>
            %SIZES%
            <tr><td>2⅝ × 1 in</td><td>30, US Letter</td><td>Avery 5160</td></tr>
          </tbody></table></div>
          <h3>2. Print at 100 %</h3>
          <p>In the print window choose the right paper, scale 100 % and no margins. "Fit to page" shrinks the sheet, and every row slips a little further.</p>
          <h3>3. Try it on plain paper</h3>
          <p>Hold the test page and a label sheet together against a window. When they match, load the labels.</p>
          <h3>4. Scan one before you stick them all</h3>
          <p>A barcode needs its white border and sharp black bars. If the scanner hesitates, clean the print head or choose the finest print quality.</p>
          <p class="seo-fine">Avery and Zweckform are trademarks of their owner. TunisPOS is not connected with it.</p>`,
    faqTitle: 'Good to know.', faqLead: 'Something missing? Write to us on WhatsApp.',
    faq: [
      ['Is it really free?', 'Yes. There is no account, no watermark and no limit. We make till software for shops, and this page is how some of them find us.'],
      ['Where does my list go?', 'Nowhere. The page works inside your browser and sends your products to nobody. They stay on this computer, so they are still here tomorrow. "Start empty" deletes them.'],
      ['Which barcodes does it print?', 'EAN-13, EAN-8 and UPC-A for goods that already have a number, and Code 128 for your own codes with letters. With 12 digits that are not a UPC, it works out the 13th.'],
      ['My product has no barcode.', 'Leave the box empty and the price takes the room. Or give it a code of your own, such as A-102, and teach that code to your till.'],
      ['Can I use my Loyverse or Square list?', 'Yes. Export the items to a CSV file and open it here. The page finds the name, the price and the barcode by itself.'],
      ['Does it print on a label printer?', 'Yes. Choose "Label printer" with the size of your roll, then pick that printer in the print window.'],
      ['Can I write in Arabic?', 'Yes. Names in Arabic, English or both print the right way round.'],
      ['And the labels my scale prints?', 'They carry the weight or the price inside the barcode. <a href="scale-barcode-reader/">The scale barcode reader</a> shows what is in yours, and which till can read it.'],
    ],
    promoTitle: 'Stop typing prices twice.',
    promo: 'TunisPOS is a till program for your own Windows PC. Your products, prices and barcodes are in it once: the till sells with them, and the labels print from the same list. It works without internet, in English, Arabic and French. €590 for a shop, paid once.',
    promoFine: 'Not sold in countries that only accept certified till software. <a href="#countries">Check yours</a>.', promoBtn: 'See the till', promoImg: ['assets/img/screens/en-till.webp', 'The TunisPOS till in English, with an open sale'], home: '../',
  },
  fr: {
    note: 'Gratuit. Sans inscription, sans filigrane, sans limite.',
    list: 'Vos articles', open: 'Ouvrir une liste', clear: 'Repartir de zéro',
    tip: 'Tapez ici, ou collez des cellules copiées depuis Excel ou Google Sheets. Un fichier Excel ou CSV convient aussi, y compris l’export des articles de Loyverse ou de Square.',
    sample: 'Ces six articles sont un exemple. Collez votre liste et ils disparaissent.',
    sheet: 'Planche d’étiquettes', a4: (n, s) => `A4, ${n} étiquettes, ${s}`, letter: 'US Letter, 30 étiquettes, 66,7 × 25,4 mm', roll: (s) => `Imprimante d’étiquettes, ${s}`, groups: ['Planches A4', 'US Letter', 'Imprimante d’étiquettes'],
    money: 'Monnaie', none: 'Sans signe de monnaie', look: 'Prix', looks: ['simple, noir sur blanc', 'blanc sur noir', 'sur fond jaune'], copies: 'Étiquettes par article', start: 'Commencer au n°', cut: 'Papier ordinaire ? Imprimer aussi les traits de coupe.',
    click: 'Planche déjà entamée ? Cliquez sur sa première étiquette libre.', print: 'Imprimer les étiquettes', prev: 'Planche précédente', next: 'Planche suivante',
    after: 'Dans la fenêtre d’impression : échelle 100 %, marges aucune.',
    words: {
      money: 'TND', sheet: 'a24', row: 'Article', cols: { name: 'Article', price: 'Prix', note: 'Petite ligne', code: 'Code-barres' }, offer: 'Promo', offerTitle: 'Imprimer celle-ci en promotion, sur fond jaune', remove: 'Retirer cet article',
      lastDigit: 'Un chiffre est faux dans ce code-barres : avec les autres, le dernier devrait être %s.', badCode: 'Un lecteur ne sait pas lire certains de ces caractères.', longCode: 'Trop long pour une étiquette : 22 caractères au plus.', wideCode: 'Trop long pour cette taille, donc il n’est pas imprimé. Choisissez une étiquette plus large.', more: 'Il en reste %n : imprimez ceux-ci, puis ouvrez le reste.',
      one: '1 étiquette', many: '%n étiquettes', onOne: 'sur une planche', onMany: 'sur %n planches', onRoll: 'pour l’imprimante d’étiquettes', read: '%n articles lus. Vérifiez les premiers.', perKilo: 'le kg',
      nothing: 'Rien à lire ici. Copiez les cellules de votre liste, ou choisissez un fichier CSV.', excel: 'Ce fichier ne se lit pas ici. Enregistrez-le en .xlsx ou en .csv, ou copiez ses cellules et collez-les dans le tableau.',
      rows: [['Semoule fine 1 kg', '1,450', '', CODES[0]], ['Dattes Deglet Nour 1 kg', '12,500', '', CODES[1], 1], ['Huile d’olive 1 L', '18,900', '', CODES[2]], ['Lait demi-écrémé 1 L', '1,400', '', CODES[3]], ['Amandes', '42,000', 'le kg', ''], ['Thon à l’huile 160 g', '4,250', '26,563 le kg', CODES[5]]],
    },
    howTitle: 'Droit sur la planche, du premier coup.',
    how: `
          <h3>1. Choisissez la planche que vous avez achetée</h3>
          <p>La taille est écrite sur le paquet. Voici les planches A4 courantes, avec la référence Avery de la même taille :</p>
          <div class="lm-table"><table class="lm-sizes"><thead><tr><th>Taille</th><th>Par planche</th><th>Même taille que</th></tr></thead><tbody>
            %SIZES%
          </tbody></table></div>
          <h3>2. Imprimez à 100 %</h3>
          <p>Dans la fenêtre d’impression, choisissez le bon papier, l’échelle 100 % et aucune marge. « Ajuster à la page » rétrécit la planche, et chaque ligne se décale un peu plus.</p>
          <h3>3. Essayez sur du papier ordinaire</h3>
          <p>Tenez la page d’essai et une planche d’étiquettes ensemble contre une fenêtre. Quand elles se superposent, mettez les étiquettes dans l’imprimante.</p>
          <h3>4. Scannez-en une avant de tout coller</h3>
          <p>Un code-barres a besoin de son bord blanc et de barres bien noires. Si le lecteur hésite, choisissez la meilleure qualité d’impression.</p>
          <p class="seo-fine">Avery et Zweckform sont des marques de leur propriétaire. TunisPOS n’a aucun lien avec lui.</p>`,
    faqTitle: 'Bon à savoir.', faqLead: 'Il manque quelque chose ? Écrivez-nous sur WhatsApp.',
    faq: [
      ['C’est vraiment gratuit ?', 'Oui. Pas de compte, pas de filigrane, pas de limite. Nous faisons un logiciel de caisse, et c’est par cette page que certains commerçants nous trouvent.'],
      ['Où va ma liste ?', 'Nulle part. La page travaille dans votre navigateur et n’envoie vos articles à personne. Ils restent sur cet ordinateur, donc vous les retrouvez demain. « Repartir de zéro » les efface.'],
      ['Quels codes-barres sont possibles ?', 'EAN-13, EAN-8 et UPC-A pour les produits qui ont déjà un numéro, et Code 128 pour vos propres codes avec des lettres. Avec 12 chiffres qui ne sont pas un UPC, la page calcule le 13e.'],
      ['Mon article n’a pas de code-barres.', 'Laissez la case vide : le prix prend la place. Ou donnez-lui votre propre code, par exemple A-102, et enregistrez ce code dans votre caisse.'],
      ['Puis-je utiliser ma liste Loyverse ou Square ?', 'Oui. Exportez les articles dans un fichier CSV et ouvrez-le ici. La page trouve seule le nom, le prix et le code-barres.'],
      ['Et avec une imprimante d’étiquettes ?', 'Choisissez « Imprimante d’étiquettes » avec la taille de votre rouleau, puis cette imprimante dans la fenêtre d’impression.'],
      ['Puis-je écrire en arabe ?', 'Oui. Les noms en arabe, en français ou dans les deux langues s’impriment dans le bon sens.'],
      ['Et les étiquettes de ma balance ?', 'Leur code-barres contient le poids ou le prix. <a href="code-barres-balance/">Le lecteur de code-barres de balance</a> montre ce que dit la vôtre, et quelle caisse la comprend.'],
    ],
    promoTitle: 'Ne tapez plus les prix deux fois.',
    promo: 'TunisPOS est un logiciel de caisse pour le PC Windows de votre magasin. Vos articles, vos prix et vos codes-barres y sont une seule fois : la caisse vend avec, et les étiquettes s’impriment depuis la même liste. Sans internet, en français et en arabe. En Tunisie, 490 DT pour une épicerie, payés une fois, installation et formation comprises.',
    promoFine: 'Vous êtes hors de Tunisie ? <a href="../#countries" hreflang="en">Voyez d’abord les pays et les prix (en anglais)</a>.', promoBtn: 'Voir la caisse', promoImg: ['assets/img/screens/epicerie-caisse.webp', 'La caisse TunisPOS d’une épicerie, avec une vente en cours'], home: 'logiciel-caisse-epicerie/',
  },
  ar: {
    note: 'مجاني. بلا تسجيل، بلا علامة مائية، بلا حدّ.',
    list: 'منتجاتك', open: 'افتح قائمة', clear: 'ابدأ من جديد',
    tip: 'اكتب هنا، أو الصق خلايا منسوخة من Excel أو Google Sheets. ملف Excel أو CSV يصلح أيضًا، حتى ملف المنتجات المصدَّر من Loyverse أو Square.',
    sample: 'هذه المنتجات الستة مجرّد مثال. الصق قائمتك فتختفي.',
    sheet: 'ورقة الملصقات', a4: (n, s) => `A4، ${n} ملصقًا، ${s}`, letter: 'US Letter، 30 ملصقًا، 66,7 × 25,4 مم', roll: (s) => `طابعة ملصقات، ${s}`, groups: ['أوراق A4', 'US Letter', 'طابعة ملصقات'],
    money: 'العملة', none: 'بلا رمز عملة', look: 'السعر', looks: ['بسيط، أسود على أبيض', 'أبيض على أسود', 'على خلفية صفراء'], copies: 'عدد الملصقات لكل منتج', start: 'ابدأ من الملصق', cut: 'ورق عادي؟ اطبع خطوط القص أيضًا.',
    click: 'الورقة مستعملة جزئيًا؟ انقر على أول ملصق فارغ.', print: 'اطبع الملصقات', prev: 'الورقة السابقة', next: 'الورقة التالية',
    after: 'في نافذة الطباعة: المقياس 100 %، الهوامش بلا.',
    words: {
      money: 'TND', sheet: 'a24', row: 'منتج', cols: { name: 'المنتج', price: 'السعر', note: 'سطر صغير', code: 'الباركود' }, offer: 'عرض', offerTitle: 'اطبع هذا الملصق كعرض، على خلفية صفراء', remove: 'احذف هذا المنتج',
      lastDigit: 'في هذا الباركود رقم خاطئ: مع بقية الأرقام، يجب أن يكون الأخير %s.', badCode: 'بعض هذه الحروف لا يقرؤها قارئ الباركود.', longCode: 'أطول من أن يسعه الملصق: 22 حرفًا على الأكثر.', wideCode: 'أطول من أن يسعه هذا المقاس، فلن يُطبع. اختر ملصقًا أعرض.', more: 'بقي %n: اطبع هذه ثم افتح الباقي.',
      one: 'ملصق واحد', many: 'عدد الملصقات: %n', onOne: 'على ورقة واحدة', onMany: 'على %n أوراق', onRoll: 'لطابعة الملصقات', read: 'قُرئت المنتجات: %n. راجع الأولى منها.', perKilo: 'للكيلوغرام',
      nothing: 'لا شيء يُقرأ هنا. انسخ خلايا قائمتك، أو اختر ملف CSV.', excel: 'لا يمكن قراءة هذا الملف هنا. احفظه بصيغة xlsx أو csv، أو انسخ خلاياه والصقها في الجدول.',
      rows: [['سميد رقيق 1 كغ', '1,450', '', CODES[0]], ['دقلة نور 1 كغ', '12,500', '', CODES[1], 1], ['زيت زيتون 1 ل', '18,900', '', CODES[2]], ['حليب نصف دسم 1 ل', '1,400', '', CODES[3]], ['لوز', '42,000', 'للكيلوغرام', ''], ['تونة بالزيت 160 غ', '4,250', '', CODES[5]]],
    },
    howTitle: 'في مكانها على الورقة، من أول مرة.',
    how: `
          <h3>1. اختر الورقة التي اشتريتها</h3>
          <p>مقاس الملصق مكتوب على العلبة. هذه أوراق A4 الشائعة، مع رقم Avery للمقاس نفسه:</p>
          <div class="lm-table"><table class="lm-sizes"><thead><tr><th>المقاس</th><th>في الورقة</th><th>المقاس نفسه</th></tr></thead><tbody>
            %SIZES%
          </tbody></table></div>
          <h3>2. اطبع بمقياس 100 %</h3>
          <p>في نافذة الطباعة اختر الورق المناسب والمقياس 100 % وبلا هوامش. خيار «ملاءمة الصفحة» يصغّر الورقة، فينزاح كل سطر أكثر من الذي قبله.</p>
          <h3>3. جرّب على ورق عادي</h3>
          <p>ضع ورقة التجربة فوق ورقة الملصقات وارفعهما أمام نافذة. إذا تطابقتا، ضع الملصقات في الطابعة.</p>
          <h3>4. امسح ملصقًا واحدًا قبل أن تلصقها كلها</h3>
          <p>يحتاج الباركود إلى حافته البيضاء وإلى خطوط سوداء واضحة. إذا تردّد القارئ، اختر أعلى جودة للطباعة.</p>
          <p class="seo-fine">Avery و Zweckform علامتان تجاريتان لصاحبهما، ولا علاقة له بـ TunisPOS.</p>`,
    faqTitle: 'من المفيد أن تعرف.', faqLead: 'ينقصك شيء؟ راسلنا على واتساب.',
    faq: [
      ['هل هو مجاني فعلًا؟', 'نعم. لا حساب ولا علامة مائية ولا حدّ. نحن نصنع برنامج كاسة للمحلات، ومن هذه الصفحة يعرفنا بعض أصحابها.'],
      ['إلى أين تذهب قائمتي؟', 'لا تذهب إلى أي مكان. تعمل الصفحة داخل متصفحك ولا ترسل منتجاتك إلى أحد. تبقى على هذا الحاسوب، فتجدها غدًا. زر «ابدأ من جديد» يحذفها.'],
      ['أي أنواع الباركود يطبع؟', 'EAN-13 و EAN-8 و UPC-A للسلع التي لها رقم، و Code 128 لرموزك الخاصة التي فيها حروف لاتينية. وإذا كتبت 12 رقمًا ليست UPC، حسبت الصفحة الرقم الثالث عشر.'],
      ['منتجي ليس له باركود.', 'اترك الخانة فارغة فيأخذ السعر المكان. أو أعطه رمزًا من عندك، مثل A-102، وسجّل هذا الرمز في الكاسة.'],
      ['هل أستعمل قائمتي من Loyverse أو Square؟', 'نعم. صدّر المنتجات في ملف CSV وافتحه هنا. تجد الصفحة الاسم والسعر والباركود وحدها.'],
      ['وماذا عن طابعة الملصقات؟', 'اختر «طابعة ملصقات» مع مقاس لفّتك، ثم اختر تلك الطابعة في نافذة الطباعة.'],
      ['هل أكتب بالعربية والإنجليزية معًا؟', 'نعم. تُطبع الأسماء بالعربية أو بلغة أخرى أو بهما معًا في اتجاهها الصحيح.'],
      ['وماذا عن ملصقات الميزان؟', 'فيها الوزن أو السعر داخل الباركود. <a href="arabic-scale-barcode/">قارئ باركود الميزان</a> يُظهر ما في ملصقك، وأي كاسة تقرؤه.'],
    ],
    promoTitle: 'لا تكتب الأسعار مرتين.',
    promo: 'TunisPOS برنامج كاسة لحاسوب محلك بنظام Windows. منتجاتك وأسعارك ورموزها فيه مرة واحدة: تبيع بها الكاسة، وتُطبع الملصقات من القائمة نفسها. يعمل من دون إنترنت، بالعربية والفرنسية والإنجليزية.',
    promoFine: '', promoBtn: 'شاهد الكاسة', promoImg: ['assets/img/screens/ar-shop.webp', 'كاسة TunisPOS بالعربية في بقالة'], home: 'arabic-pos/',
  },
};

const SIGNS = { GBP: '£', EUR: '€', USD: '$', TND: 'DT', MAD: 'MAD', DZD: 'DZD', EGP: 'EGP', SAR: 'SAR', AED: 'AED' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const toolNote = (lang) => W[lang].note;
export function tool(lang) {
  const w = W[lang], opt = (v, t, on) => `<option value="${v}"${on === v ? ' selected' : ''}>${esc(t)}</option>`, words = JSON.stringify(w.words).replace(/</g, '\\u003c');
  const sizes = SIZES.map(([, s, n, a]) => `<tr><td dir="${lang === 'ar' ? 'rtl' : 'ltr'}">${mm(s, lang)}</td><td>${n}</td><td dir="auto">${a}</td></tr>`).join('\n            ');
  return `<section class="lm-sec" id="labels" aria-label="${esc(w.print)}">
      <div class="wrap">
        <div class="lm" data-labels>
          <script type="application/json" data-words>${words}</script>
          <div class="lm-box lm-set">
            <label class="lm-sheet"><span>${w.sheet}</span><select data-set="sheet"><optgroup label="${esc(w.groups[0])}">${SIZES.map(([k, s, n]) => opt(k, w.a4(n, mm(s, lang)), w.words.sheet)).join('')}</optgroup><optgroup label="${esc(w.groups[1])}">${opt('l30', w.letter)}</optgroup><optgroup label="${esc(w.groups[2])}">${opt('r58', w.roll(mm('58 × 40', lang)))}${opt('r50', w.roll(mm('50 × 30', lang)))}</optgroup></select></label>
            <label><span>${w.money}</span><select data-set="money">${Object.entries(SIGNS).map(([k, s]) => opt(k, s === k ? k : `${s} ${k}`, w.words.money)).join('')}${opt('NONE', w.none)}</select></label>
            <fieldset><legend>${w.look}</legend><div class="lm-looks">${['plain', 'dark', 'yellow'].map((k, i) => `<label title="${esc(w.looks[i])}"><input type="radio" name="lm-look" value="${k}" aria-label="${esc(w.looks[i])}"><span aria-hidden="true">${lang === 'en' ? '12.50' : '12,50'}</span></label>`).join('')}</div></fieldset>
            <label><span>${w.copies}</span><input type="number" min="1" max="99" value="1" inputmode="numeric" data-set="copies"></label>
            <label data-start-box><span>${w.start}</span><input type="number" min="1" value="1" inputmode="numeric" data-start></label>
          </div>
          <div class="lm-box lm-list">
            <div class="lm-top"><h2>${w.list}</h2>
              <label class="lm-btn">${w.open}<input class="sr" type="file" accept=".xlsx,.xlsm,.csv,.tsv,.txt,text/csv" data-file></label>
              <button class="lm-btn quiet" type="button" data-clear>${w.clear}</button></div>
            <p class="lm-tip">${w.tip}</p>
            <p class="lm-say" data-say role="status"></p>
            <div class="lm-head" aria-hidden="true"><span>${w.words.cols.name}</span><span>${w.words.cols.price}</span><span>${w.words.cols.note}</span><span>${w.words.cols.code}</span></div>
            <div class="lm-rows" data-rows></div>
            <p class="lm-tip lm-sample" data-sample>${w.sample}</p>
          </div>
          <div class="lm-side">
            <div class="lm-go"><button class="lm-print" type="button" data-print>${w.print}</button><p><b data-count role="status"></b>${w.after}</p></div>
            <div class="lm-paper-wrap" data-paper-wrap><div class="lm-paper" data-paper></div></div>
            <div class="lm-paper-note"><span>${w.click}</span><span class="lm-pager" data-pages hidden><button type="button" data-prev aria-label="${esc(w.prev)}">${lang === 'ar' ? '›' : '‹'}</button><span data-page dir="ltr">1 / 1</span><button type="button" data-next aria-label="${esc(w.next)}">${lang === 'ar' ? '‹' : '›'}</button></span></div>
            <label class="lm-check"><input type="checkbox" data-set="cut"><span>${w.cut}</span></label>
          </div>
        </div>
      </div>
    </section>

    <section class="section seo-copy" aria-labelledby="how-title">
      <div class="wrap">
        <h2 id="how-title">${w.howTitle}</h2>
        <div class="seo-body">${w.how.replace('%SIZES%', () => sizes)}
        </div>
      </div>
    </section>

    <section class="section lm-promo" aria-labelledby="promo-title">
      <div class="wrap">
        <div><h2 id="promo-title">${w.promoTitle}</h2><p>${w.promo}</p>${w.promoFine ? `<p class="seo-fine">${w.promoFine}</p>` : ''}
          <a class="btn btn-gold" href="${w.home}#top">${w.promoBtn}</a></div>
        <a href="${w.home}#top" tabindex="-1" aria-hidden="true"><img src="${w.promoImg[0]}" alt="${esc(w.promoImg[1])}" width="1366" height="768" loading="lazy"></a>
      </div>
    </section>

    <section class="section faq" id="questions">
      <div class="wrap faq-grid">
        <div class="section-head"><h2>${w.faqTitle}</h2><p>${w.faqLead}</p><p><a href="${{ en: 'till-count-sheet/', fr: 'feuille-de-caisse/', ar: 'arabic-till-count/' }[lang]}" style="color:var(--gold-2)">${{ en: 'Till count sheet', fr: 'Feuille de caisse', ar: 'ورقة جرد الصندوق' }[lang]}</a></p></div>
        <div class="faq-list">
          ${w.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n          ')}
        </div>
      </div>
    </section>`;
}
