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
    title: 'Logiciel de caisse Tunisie : café, restaurant, épicerie | TunisPOS',
    ogTitle: 'TunisPOS · La caisse qui compte en millimes',
    description: 'TunisPOS, logiciel de caisse tunisien pour cafés, restaurants et épiceries. Licence à vie dès 490 DT, matériel sur commande.'
  },
  {
    path: 'ar/',
    lang: 'ar',
    hreflang: true,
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
    article: 'arabicEnglish',
    articleFirst: true,
    crumb: 'Arabic and English till',
    title: 'Arabic and English EPOS for halal and Arab food shops | TunisPOS',
    description: 'Till software in Arabic and English for halal butchers, bakeries and grocers in the UK. Works offline, sells by weight, paid once: €590.',
    h1: 'One till. Arabic and English.',
    lede: 'For halal, Middle Eastern and North African food shops. Everyone works in their own language, the till keeps selling without internet, and you pay once: €590.',
    heroImg: { src: 'assets/img/screens/ar-shop.png', alt: 'The TunisPOS grocery till in Arabic, with prices in euros' }
  },
  {
    path: 'offline-pos-software/',
    lang: 'en',
    article: 'offline',
    articleFirst: true,
    crumb: 'Offline POS software',
    title: 'Offline POS software for Windows, paid once | TunisPOS',
    description: 'Point of sale that runs on your own Windows PC without internet. No subscription and no cloud account: one payment from €590, remote setup included.',
    h1: "The POS that doesn't need the internet.",
    lede: 'TunisPOS runs on your own Windows PC. Sales, receipts, stock and end of shift all work with the cable unplugged. One payment from €590, no subscription.'
  }
];

// A slider: what the visitor pays each month, against one payment. The text is already right before the script runs.
const calc = (c) => `          <div class="calc" data-calc data-price="${c.price}" data-lang="${c.lang}">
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
            <li>La douchette code-barres, et la vente au kilo calculée au millime (1,500 kg de pommes, par exemple).</li>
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
          <figure class="seo-shot"><img src="assets/img/screens/ar-shop.png" alt="TunisPOS in Arabic: a grocery sale of €9.30, read from right to left" width="1366" height="768" loading="lazy"><figcaption>A sample grocery, in Arabic and in euros. Each user keeps their own language.</figcaption></figure>
          <h3>Sell the way you already sell</h3>
          <ul>
            <li>By barcode: scan it, and the name, the price and the total are there.</li>
            <li>By weight: "£5 of almonds, please" is enough. Type 5 and the till gives the weight, or type the weight and it gives the price.</li>
            <li>Several tills in one shop, each cashier with their own count at the end of the shift.</li>
            <li>Shelf labels, stock counts and expiry dates. Your price list comes in from Excel, with a dry run first.</li>
          </ul>
          <h3>In the United Kingdom</h3>
          <p>HMRC asks for proper records, not for an approved till. We set your VAT rates with you during the installation; ask your accountant to confirm them. Your card machine stays the one you have: the cashier presses "Card" on the till and takes the payment on the machine.</p>
          <h3>The price</h3>
          <p>€590, paid once, for one till, with the remote installation. No monthly fee. We don't ship hardware abroad: tell us your printer and scanner models, and we check them with you before you pay.</p>
          <p><a class="btn btn-wa btn-auto" href="#" data-wa="epicerie" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>See it live, in Arabic or English</span></a></p>`),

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
          <h3>What you need</h3>
          <p>A PC with 64-bit Windows 10 or 11. A receipt printer, a cash drawer and a barcode scanner if you use them: tell us the models and we check them with you before you pay. Some countries only accept certified till software. <a href="#countries">Check yours first</a>.</p>`)
};
