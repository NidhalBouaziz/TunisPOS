# The Excel files of the till-count sheet, one per language, one tab per currency: real formulas, no macro.
# Run it once after a change of count-data.json or of a word: python tools/count-excel.py. The files are kept in assets/files.
# It writes the .xlsx (zipped XML) with Python alone, so nothing has to be installed.
import json, os, zipfile
from xml.sax.saxutils import escape

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MONEY = {k: v for k, v in json.load(open(os.path.join(ROOT, 'tools', 'count-data.json'), encoding='utf-8')).items() if k != '_'}

W = {
    'en': dict(file='till-count-sheet.xlsx', title='Till count', shop='Shop', date='Date', cashier='Cashier', value='Note or coin', worth='Value', qty='How many', amount='Amount', note='note', coin='coin', other='Other coins: amount', counted='Counted in the drawer', float='In the drawer at the start', sales='Cash sales', out='Cash paid out', should='Should be in the drawer', diff='Difference', verdict='Result', exact='Exact', over='Too much', under='Missing', sign='Signature', help='Fill in the yellow cells.'),
    'fr': dict(file='feuille-de-caisse.xlsx', title='Feuille de caisse', shop='Magasin', date='Date', cashier='Caissier', value='Billet ou pièce', worth='Valeur', qty='Nombre', amount='Montant', note='billet', coin='pièce', other='Autres pièces : montant', counted='Compté dans le tiroir', float='Fond de caisse au départ', sales='Ventes en espèces', out='Sorties d’espèces', should='Attendu dans le tiroir', diff='Écart', verdict='Résultat', exact='Compte exact', over='En trop', under='Il manque', sign='Signature', help='Remplissez les cases jaunes.'),
    'ar': dict(file='arabic-till-count.xlsx', title='ورقة جرد الصندوق', shop='المحل', date='التاريخ', cashier='الكاشير', value='الورقة أو القطعة', worth='القيمة', qty='العدد', amount='المبلغ', note='ورقة', coin='قطعة', other='قطع أخرى: المبلغ', counted='المعدود في الدرج', float='في الدرج أول اليوم', sales='مبيعات نقدًا', out='المدفوع من الدرج', should='المطلوب في الدرج', diff='الفرق', verdict='النتيجة', exact='مطابق', over='زيادة', under='ناقص', sign='الإمضاء', help='املأ الخانات الصفراء.'),
}

# Styles: 0 text, 1 title, 2 bold with border, 3 text with border, 4 input text, 5 input count, 6 input money (3), 7 money (3), 8 bold money (3), 9 input money (2), 10 money (2), 11 bold money (2), 12 value (3), 13 value (2)
def xf(num=0, font=0, fill=0, border=1):
    return f'<xf numFmtId="{num}" fontId="{font}" fillId="{fill}" borderId="{border}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>'
XFS = [xf(border=0), xf(font=2, border=0), xf(font=1), xf(), xf(fill=2), xf(1, fill=2), xf(164, fill=2), xf(164), xf(164, 1), xf(4, fill=2), xf(4), xf(4, 1), xf(164), xf(4)]
STYLES = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
          '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.000"/></numFmts>'
          '<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="16"/><name val="Calibri"/></font></fonts>'
          '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFF2B3"/><bgColor indexed="64"/></patternFill></fill></fills>'
          '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/><diagonal/></border></borders>'
          '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
          f'<cellXfs count="{len(XFS)}">{"".join(XFS)}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>')

def sheet(cur, lang):
    w, d = W[lang], MONEY[cur]
    dec, unit = d['dec'], 10 ** d['dec']
    money_in, money, bold, value = (6, 7, 8, 12) if dec == 3 else (9, 10, 11, 13)
    rows = []

    def add(*cells):
        r = len(rows) + 1
        out = []
        for col, c in zip('ABCD', cells):
            if c is None:
                continue
            kind, v, style = c
            ref = f'{col}{r}'
            if kind == 's':
                out.append(f'<c r="{ref}" s="{style}" t="inlineStr"><is><t xml:space="preserve">{escape(v)}</t></is></c>')
            elif kind == 'n':
                out.append(f'<c r="{ref}" s="{style}"><v>{v}</v></c>')
            elif kind == 'f':
                out.append(f'<c r="{ref}" s="{style}"><f>{escape(v)}</f></c>')
            else:
                out.append(f'<c r="{ref}" s="{style}"/>')
        rows.append(f'<row r="{r}" ht="19" customHeight="1">{"".join(out)}</row>')
        return r

    s = lambda t, style=3: ('s', t, style)
    empty = lambda style: ('e', None, style)
    add(s(f'{w["title"]} · {cur}', 1))
    add(s(w['help'], 0))
    for k in ('shop', 'date', 'cashier'):
        add(s(w[k]), empty(4), empty(4), empty(4))
    add()
    add(s(w['value'], 2), s(w['worth'], 2), s(w['qty'], 2), s(w['amount'], 2))
    first = len(rows) + 1
    for kind, values in (('note', d['notes']), ('coin', d['coins'])):
        for v in values:
            r = len(rows) + 1
            add(s(w[kind]), ('n', f'{v / unit:.{dec}f}', value), empty(5), ('f', f'ROUND(B{r}*C{r},{dec})', money))
    other = add(s(w['other']), empty(3), empty(3), empty(money_in))
    counted = add(s(w['counted'], 2), empty(2), empty(2), ('f', f'ROUND(SUM(D{first}:D{other}),{dec})', bold))
    add()
    start = add(s(w['float']), empty(3), empty(3), empty(money_in))
    sales = add(s(w['sales']), empty(3), empty(3), empty(money_in))
    out = add(s(w['out']), empty(3), empty(3), empty(money_in))
    should = add(s(w['should'], 2), empty(2), empty(2), ('f', f'ROUND(D{start}+D{sales}-D{out},{dec})', bold))
    diff = add(s(w['diff'], 2), empty(2), empty(2), ('f', f'ROUND(D{counted}-D{should},{dec})', bold))
    add(s(w['verdict'], 2), empty(2), empty(2), ('f', f'IF(ISBLANK(D{sales}),"",IF(D{diff}=0,"{w["exact"]}",IF(D{diff}>0,"{w["over"]}","{w["under"]}")))', 2))
    add()
    add(s(w['sign']), empty(3), empty(3), empty(3))
    rtl = ' rightToLeft="1"' if lang == 'ar' else ''
    return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            f'<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"{rtl}/></sheetViews><sheetFormatPr defaultRowHeight="15"/>'
            '<cols><col min="1" max="1" width="30" customWidth="1"/><col min="2" max="4" width="17" customWidth="1"/></cols>'
            f'<sheetData>{"".join(rows)}</sheetData>'
            '<pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="1"/></worksheet>')

def build(lang):
    names = list(MONEY)
    head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
    parts = {
        '[Content_Types].xml': head + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + ''.join(f'<Override PartName="/xl/worksheets/sheet{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' for i in range(1, len(names) + 1)) + '</Types>',
        '_rels/.rels': head + f'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="{rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        'xl/workbook.xml': head + f'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="{rel}"><sheets>' + ''.join(f'<sheet name="{n}" sheetId="{i}" r:id="rId{i}"/>' for i, n in enumerate(names, 1)) + '</sheets><calcPr calcId="0" fullCalcOnLoad="1"/></workbook>',
        'xl/_rels/workbook.xml.rels': head + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + ''.join(f'<Relationship Id="rId{i}" Type="{rel}/worksheet" Target="worksheets/sheet{i}.xml"/>' for i in range(1, len(names) + 1)) + f'<Relationship Id="rId{len(names) + 1}" Type="{rel}/styles" Target="styles.xml"/></Relationships>',
        'xl/styles.xml': STYLES,
        **{f'xl/worksheets/sheet{i}.xml': sheet(n, lang) for i, n in enumerate(names, 1)},
    }
    out = os.path.join(ROOT, 'assets', 'files', W[lang]['file'])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for name, text in parts.items():
            z.writestr(zipfile.ZipInfo(name, (2026, 12, 27, 0, 0, 0)), text, zipfile.ZIP_DEFLATED)
    print(out, os.path.getsize(out), 'bytes')

for lang in W:
    build(lang)
