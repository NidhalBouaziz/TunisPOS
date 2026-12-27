// The till-count sheet, one page in each language. The machine is assets/js/count.js, the styles assets/css/count.css; here are its words and the text around it.
// build.mjs puts tool(lang) after a short hero on every page that says tool: 'count'. The notes and coins are in count-data.json, the Excel files come from count-excel.py.
import fs from 'node:fs';

const { _, ...MONEY } = JSON.parse(fs.readFileSync(new URL('count-data.json', import.meta.url), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const W = {
  en: {
    note: 'Free. No sign-up. Your figures stay in this browser.',
    label: 'Count your till', money: 'Currency', clear: 'New count', notes: 'Notes', coins: 'Coins', other: 'Other coins: amount', total: 'In the drawer',
    checkTitle: 'Does it match?', float: 'In the drawer at the start', sales: 'Cash sales today', out: 'Cash paid out',
    sheetTitle: 'For the sheet', shop: 'Shop', date: 'Date', cashier: 'Cashier',
    print: 'Print A4 or A5', ticket: 'Print on 80 mm', empty: 'Print an empty sheet', send: 'Send the count', excel: 'Excel file', excelNote: 'One tab per currency, with the formulas. No macro.', file: 'till-count-sheet.xlsx',
    privacy: 'Nothing is sent anywhere. The page keeps your figures in this browser until you press "New count". "Send the count" opens your own sharing window.',
    words: {
      money: 'GBP', names: { TND: 'Tunisian dinar', LYD: 'Libyan dinar', KWD: 'Kuwaiti dinar', BHD: 'Bahraini dinar', OMR: 'Omani rial', AED: 'UAE dirham', QAR: 'Qatari riyal', EUR: 'Euro', GBP: 'Pound sterling', USD: 'US dollar' },
      major: { TND: 'dinar', LYD: 'dinar', KWD: 'dinar', BHD: 'dinar', OMR: 'rial', AED: 'dirham', QAR: 'riyal', EUR: 'euro', GBP: 'pound', USD: 'dollar' },
      minor: { TND: 'millimes', LYD: 'dirhams', KWD: 'fils', BHD: 'fils', OMR: 'baisa', AED: 'fils', QAR: 'dirhams', EUR: 'cent', GBP: 'p', USD: '¢' },
      note: 'note', coin: 'coin', howMany: 'how many', start: 'Fill in the cash sales to see if the drawer matches.', exact: 'Exact', over: 'Too much: %v', under: 'Missing: %v', expected: 'Should be in the drawer: %v', bad: 'Check the amounts marked in red.',
      title: 'Till count', counted: 'Counted', should: 'Should be', diff: 'Difference', float: 'At the start', sales: 'Cash sales', out: 'Paid out', other: 'Other coins', shop: 'Shop', date: 'Date', cashier: 'Cashier', sign: 'Signature', amount: 'Amount', value: 'Note or coin', qty: 'How many', total: 'Total', cleared: 'Empty the drawer and start a new count?',
    },
    howTitle: 'Count, compare, keep the paper.',
    how: `
          <h3>1. Count note by note</h3>
          <p>Type how many you have of each one. Enter or the down arrow takes you to the next row, and the total moves as you type.</p>
          <h3>2. Say what should be there</h3>
          <p>The money left in the drawer in the morning, plus the cash sales, minus what you paid out in cash. Card payments are not in the drawer, so leave them out.</p>
          <h3>3. Print or send</h3>
          <p>A sheet for the file, a narrow ticket for a receipt printer, or a message to the owner.</p>`,
    faqTitle: 'Good to know.', faqLead: 'A note or coin missing? Write to us on WhatsApp.',
    faq: [
      ['How do I count a cash drawer?', 'Count the notes from the largest to the smallest, then the coins. Write how many of each, and add the amounts. This page does the adding for you.'],
      ['What should be in the till at the end of the day?', 'The float you started with, plus the cash sales, minus the cash you paid out. Payments by card are not part of it.'],
      ['The drawer is short. What now?', 'Count once more. Then look for a payment out that was not written down, change given wrong, or a card sale entered as cash.'],
      ['Can I count on paper?', 'Yes. Press "Print an empty sheet", or take the Excel file.'],
    ],
    also: 'Our other free tools: <a href="free-price-label-maker/">price labels</a> and the <a href="scale-barcode-reader/">scale barcode reader</a>.',
    promoTitle: 'At the end of the shift, the till already knows.',
    promo: 'TunisPOS is a till program for your own Windows PC. It adds up each cashier’s cash during the shift. At the end you count the drawer, it shows the difference and prints the ticket.',
    promoFine: 'Outside Tunisia? <a href="#countries">See the countries and prices</a>.', promoBtn: 'Try the demo till', promoTo: '#try', promoImg: ['assets/img/screens/en-till.webp', 'The TunisPOS till in English, with an open sale'],
  },
  fr: {
    note: 'Gratuit. Sans inscription. Vos chiffres restent dans ce navigateur.',
    label: 'Comptez votre caisse', money: 'Monnaie', clear: 'Nouveau comptage', notes: 'Billets', coins: 'Pièces', other: 'Autres pièces : montant', total: 'Dans le tiroir',
    checkTitle: 'Le compte est-il bon ?', float: 'Fond de caisse au départ', sales: 'Ventes en espèces du jour', out: 'Sorties d’espèces',
    sheetTitle: 'Pour la feuille', shop: 'Magasin', date: 'Date', cashier: 'Caissier',
    print: 'Imprimer en A4 ou A5', ticket: 'Imprimer en 80 mm', empty: 'Imprimer une feuille vide', send: 'Envoyer le compte', excel: 'Fichier Excel', excelNote: 'Un onglet par monnaie, avec les formules. Sans macro.', file: 'feuille-de-caisse.xlsx',
    privacy: 'Rien n’est envoyé. La page garde vos chiffres dans ce navigateur jusqu’à « Nouveau comptage ». « Envoyer le compte » ouvre votre propre fenêtre de partage.',
    words: {
      money: 'TND', names: { TND: 'Dinar tunisien', LYD: 'Dinar libyen', KWD: 'Dinar koweïtien', BHD: 'Dinar bahreïni', OMR: 'Rial omanais', AED: 'Dirham des Émirats', QAR: 'Riyal qatari', EUR: 'Euro', GBP: 'Livre sterling', USD: 'Dollar américain' },
      major: { TND: 'DT', LYD: 'dinars', KWD: 'dinars', BHD: 'dinars', OMR: 'rials', AED: 'dirhams', QAR: 'riyals', EUR: 'euros', GBP: 'livres', USD: 'dollars' },
      minor: { TND: 'millimes', LYD: 'dirhams', KWD: 'fils', BHD: 'fils', OMR: 'baisas', AED: 'fils', QAR: 'dirhams', EUR: 'cent', GBP: 'p', USD: '¢' },
      note: 'billet', coin: 'pièce', howMany: 'nombre', start: 'Indiquez les ventes en espèces pour voir si le compte est bon.', exact: 'Compte exact', over: 'En trop : %v', under: 'Il manque : %v', expected: 'Il devrait y avoir : %v', bad: 'Vérifiez les montants en rouge.',
      title: 'Feuille de caisse', counted: 'Compté', should: 'Attendu', diff: 'Écart', float: 'Fond de départ', sales: 'Ventes en espèces', out: 'Sorties', other: 'Autres pièces', shop: 'Magasin', date: 'Date', cashier: 'Caissier', sign: 'Signature', amount: 'Montant', value: 'Billet ou pièce', qty: 'Nombre', total: 'Total', cleared: 'Vider le tiroir et commencer un nouveau comptage ?',
    },
    howTitle: 'Compter, comparer, garder le papier.',
    how: `
          <h3>1. Comptez billet par billet</h3>
          <p>Tapez combien vous avez de chacun. Entrée ou la flèche du bas passe à la ligne suivante, et le total suit.</p>
          <h3>2. Dites ce qu’il devrait y avoir</h3>
          <p>L’argent laissé dans le tiroir le matin, plus les ventes en espèces, moins ce que vous avez payé en espèces. Les paiements par carte ne sont pas dans le tiroir.</p>
          <h3>3. Imprimez ou envoyez</h3>
          <p>Une feuille à classer, un ticket étroit pour l’imprimante de caisse, ou un message au patron.</p>`,
    faqTitle: 'Bon à savoir.', faqLead: 'Il manque un billet ou une pièce ? Écrivez-nous sur WhatsApp.',
    faq: [
      ['Comment faire sa feuille de caisse ?', 'Comptez les billets du plus grand au plus petit, puis les pièces. Notez combien de chacun et additionnez. Cette page fait l’addition pour vous.'],
      ['Que doit-il y avoir dans la caisse le soir ?', 'Le fond de départ, plus les ventes en espèces, moins les sorties d’espèces. Les paiements par carte n’en font pas partie.'],
      ['Il manque de l’argent. Que faire ?', 'Recomptez. Puis cherchez une sortie qui n’a pas été notée, une monnaie mal rendue, ou une vente par carte saisie en espèces.'],
      ['Puis-je compter sur papier ?', 'Oui. Appuyez sur « Imprimer une feuille vide », ou prenez le fichier Excel.'],
    ],
    also: 'Nos autres outils gratuits : les <a href="etiquettes-prix-gratuites/">étiquettes de prix</a> et le <a href="code-barres-balance/">lecteur de code-barres de balance</a>.',
    promoTitle: 'À la fin du service, la caisse sait déjà.',
    promo: 'TunisPOS est un logiciel de caisse pour le PC Windows de votre magasin. Il additionne les espèces de chaque caissier pendant son service. À la fin, vous comptez le tiroir, il montre l’écart et imprime le ticket.',
    promoFine: 'Vous êtes hors de Tunisie ? <a href="../#countries" hreflang="en">Voyez d’abord les pays et les prix (en anglais)</a>.', promoBtn: 'Essayer la caisse de démonstration', promoTo: '#essayer', promoImg: ['assets/img/screens/epicerie-caisse.webp', 'La caisse TunisPOS d’une épicerie, avec une vente en cours'],
  },
  ar: {
    note: 'مجاني. بلا تسجيل. تبقى أرقامك في متصفحك.',
    label: 'عدّ صندوقك', money: 'العملة', clear: 'جرد جديد', notes: 'الأوراق', coins: 'القطع', other: 'قطع أخرى: المبلغ', total: 'في الدرج',
    checkTitle: 'هل الحساب صحيح؟', float: 'المبلغ في الدرج أول اليوم', sales: 'مبيعات اليوم نقدًا', out: 'المدفوع من الدرج',
    sheetTitle: 'للورقة', shop: 'المحل', date: 'التاريخ', cashier: 'الكاشير',
    print: 'اطبع A4 أو A5', ticket: 'اطبع تذكرة 80 مم', empty: 'اطبع ورقة فارغة', send: 'أرسل الجرد', excel: 'ملف Excel', excelNote: 'صفحة لكل عملة، بالمعادلات. بلا ماكرو.', file: 'arabic-till-count.xlsx',
    privacy: 'لا يُرسل شيء إلى أي مكان. تحفظ الصفحة أرقامك في هذا المتصفح حتى تضغط «جرد جديد». زر «أرسل الجرد» يفتح نافذة المشاركة في جهازك.',
    words: {
      money: 'TND', names: { TND: 'دينار تونسي', LYD: 'دينار ليبي', KWD: 'دينار كويتي', BHD: 'دينار بحريني', OMR: 'ريال عماني', AED: 'درهم إماراتي', QAR: 'ريال قطري', EUR: 'يورو', GBP: 'جنيه إسترليني', USD: 'دولار أمريكي' },
      major: { TND: 'دينار', LYD: 'دينار', KWD: 'دينار', BHD: 'دينار', OMR: 'ريال', AED: 'درهم', QAR: 'ريال', EUR: 'يورو', GBP: 'جنيه', USD: 'دولار' },
      minor: { TND: 'مليم', LYD: 'درهم', KWD: 'فلس', BHD: 'فلس', OMR: 'بيسة', AED: 'فلس', QAR: 'درهم', EUR: 'سنت', GBP: 'بنس', USD: 'سنت' },
      note: 'ورقة', coin: 'قطعة', howMany: 'العدد', start: 'اكتب مبيعات النقد لترى إن كان الدرج مطابقًا.', exact: 'مطابق تمامًا', over: 'زيادة: %v', under: 'ناقص: %v', expected: 'يجب أن يكون في الدرج: %v', bad: 'راجع المبالغ المعلّمة بالأحمر.',
      title: 'ورقة جرد الصندوق', counted: 'المعدود', should: 'المطلوب', diff: 'الفرق', float: 'أول اليوم', sales: 'مبيعات نقدًا', out: 'المدفوع', other: 'قطع أخرى', shop: 'المحل', date: 'التاريخ', cashier: 'الكاشير', sign: 'الإمضاء', amount: 'المبلغ', value: 'الورقة أو القطعة', qty: 'العدد', total: 'المجموع', cleared: 'تفريغ الدرج وبدء جرد جديد؟',
    },
    howTitle: 'عدّ، قارن، واحتفظ بالورقة.',
    how: `
          <h3>1. عدّ فئة بفئة</h3>
          <p>اكتب كم عندك من كل فئة. زر الإدخال أو السهم إلى الأسفل ينقلك إلى السطر التالي، والمجموع يتغير مع كتابتك.</p>
          <h3>2. قل كم يجب أن يكون</h3>
          <p>المبلغ الذي بقي في الدرج صباحًا، زائد مبيعات النقد، ناقص ما دفعته نقدًا. الدفع بالبطاقة ليس في الدرج، فلا تحسبه.</p>
          <h3>3. اطبع أو أرسل</h3>
          <p>ورقة للحفظ، أو تذكرة ضيقة لطابعة التذاكر، أو رسالة إلى صاحب المحل.</p>`,
    faqTitle: 'من المفيد أن تعرف.', faqLead: 'فئة ناقصة؟ راسلنا على واتساب.',
    faq: [
      ['كيف أجرد الصندوق؟', 'عدّ الأوراق من الأكبر إلى الأصغر ثم القطع. اكتب العدد من كل فئة واجمع المبالغ. هذه الصفحة تجمعها عنك.'],
      ['كم يجب أن يكون في الدرج آخر اليوم؟', 'المبلغ الذي بدأت به، زائد مبيعات النقد، ناقص ما دفعته نقدًا. الدفع بالبطاقة لا يدخل فيه.'],
      ['الدرج ناقص. ماذا أفعل؟', 'عدّ مرة ثانية. ثم ابحث عن دفعة لم تُكتب، أو باقٍ أُعطي خطأ، أو بيع بالبطاقة سُجّل نقدًا.'],
      ['هل أستطيع العدّ على الورق؟', 'نعم. اضغط «اطبع ورقة فارغة»، أو خذ ملف Excel.'],
    ],
    also: 'أدواتنا المجانية الأخرى: <a href="arabic-price-labels/">ملصقات الأسعار</a> و <a href="arabic-scale-barcode/">قارئ باركود الميزان</a>.',
    promoTitle: 'آخر الوردية، الكاسة تعرف الحساب.',
    promo: 'TunisPOS برنامج كاسة لحاسوب محلك بنظام Windows. يجمع نقد كل كاشير خلال ورديته. في آخرها تعدّ الدرج، فيُظهر الفرق ويطبع التذكرة.',
    promoFine: '', promoBtn: 'جرّب الكاسة التجريبية', promoTo: '#essayer', promoImg: ['assets/img/screens/ar-shop.webp', 'كاسة TunisPOS بالعربية في بقالة'],
  },
};

export const toolNote = (lang) => W[lang].note;
export function tool(lang) {
  const w = W[lang], words = JSON.stringify({ ...w.words, data: MONEY }).replace(/</g, '\\u003c');
  const field = (name, label, type = 'money') => `<label><span>${label}</span><input ${type === 'money' ? 'type="text" inputmode="decimal" autocomplete="off" dir="ltr" maxlength="14" enterkeyhint="next" data-money-in' : type === 'date' ? 'type="date"' : 'type="text" autocomplete="off" maxlength="40"'} data-f="${name}"></label>`;
  return `<section class="lm-sec ct-sec" id="count" aria-label="${esc(w.label)}">
      <div class="wrap" data-count>
        <script type="application/json" data-words>${words}</script>
        <div class="ct-bar">
          <label><span>${w.money}</span><select data-cur>${Object.keys(MONEY).map((k) => `<option value="${k}"${k === w.words.money ? ' selected' : ''}>${k} · ${w.words.names[k]}</option>`).join('')}</select></label>
          <button class="lm-btn quiet" type="button" data-clear>${w.clear}</button>
        </div>
        <div class="ct-grid">
          <div class="ct-drawer">
            <div class="ct-tray">
              <fieldset class="ct-notes"><legend>${w.notes}</legend><div data-notes></div></fieldset>
              <fieldset class="ct-coins"><legend>${w.coins}</legend><div data-coins></div>
                <label class="ct-other"><span>${w.other}</span><input type="text" inputmode="decimal" autocomplete="off" dir="ltr" maxlength="14" enterkeyhint="next" data-money-in data-step data-f="other"></label></fieldset>
            </div>
            <div class="ct-front"><span>${w.total}</span><output data-total aria-live="polite"></output></div>
          </div>
          <div class="ct-side">
            <div class="lm-box ct-check"><h2>${w.checkTitle}</h2>
              ${field('float', w.float)}
              ${field('sales', w.sales)}
              ${field('out', w.out)}
              <div class="ct-verdict" data-verdict role="status"></div>
            </div>
            <div class="lm-box ct-sheet"><h2>${w.sheetTitle}</h2>
              ${field('shop', w.shop, 'text')}
              <div class="ct-two">${field('date', w.date, 'date')}${field('cashier', w.cashier, 'text')}</div>
              <button class="ct-send" type="button" data-send>${w.send}</button>
              <div class="ct-acts"><button class="lm-btn" type="button" data-print="page">${w.print}</button><button class="lm-btn" type="button" data-print="ticket">${w.ticket}</button></div>
              <div class="ct-acts"><button class="lm-btn quiet" type="button" data-print="empty">${w.empty}</button><a class="lm-btn quiet" href="assets/files/${w.file}" download>${w.excel}</a></div>
              <p class="ct-fine">${w.excelNote}</p>
            </div>
            <p class="ct-fine ct-privacy">${w.privacy}</p>
          </div>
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
        <div class="section-head"><h2>${w.faqTitle}</h2><p>${w.faqLead}</p><p class="ct-also">${w.also}</p></div>
        <div class="faq-list">
          ${w.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n          ')}
        </div>
      </div>
    </section>`;
}
