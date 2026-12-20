// LISTA SPESA — Piano Zappitelli 19/10/2026 · Telemetry style
// Dal 13/12/2026 la lista e' tarata su una spesa OGNI 2 SETTIMANE (richiesta di Federico).
// Ogni voce: [nome, quantita' per il piano di allenamento, quantita' per il piano riposo]. null = non serve in quel piano.
// Quarto elemento facoltativo (14/12/2026): dove si compra. 'C' = solo Carrefour, 'L' = solo Lidl, 'O' = online. Assente = si trova ovunque.
// Quinto elemento facoltativo: nome da mostrare quando e' scelto un negozio, es. { C: 'marca da Carrefour', L: 'marca da Lidl' }.
// Dal 13/12/2026 le categorie si aprono e si chiudono con un tocco sull'intestazione, e i surgelati stanno tutti insieme.

var SPESA_DATA = [
  { code: 'FRUTTA_VERDURA', title: 'Frutta e Verdura fresca', color: '#39E75F', items: [
    ['Frutta fresca / fruttini (100% frutta)', '18 porzioni da 150g (27 fruttini da 100g)', '28 porzioni da 150g (42 fruttini da 100g)'],
    ['Peperoni misti', '800g (4 grandi): 2 ora, 2 la 2a settimana', '800g (4 grandi): 2 ora, 2 la 2a settimana'],
    ['Finocchi', '400g (2 medi)', '400g (2 medi)'],
    ['Zucchine', '800g (8 medie): meta ora, meta la 2a settimana', '800g (8 medie): meta ora, meta la 2a settimana'],
    ['Lattughino / insalata mista', '400g (4 buste da 100g): 2 ora, 2 la 2a settimana', '400g (4 buste da 100g): 2 ora, 2 la 2a settimana'],
    ['Limoni', '10-12 (piu 1 a persona per l\'insalata del sabato quando cucini per tutti)', '10-12 (piu 1 a persona per l\'insalata del sabato quando cucini per tutti)'],
    ['Cipolla rossa', '2 piccole', '2 piccole'],
    ['Aglio', '1 testa', '1 testa'],
    ['Erbe fresche (basilico, prezzemolo, salvia, erba cipollina)', '1 vasetto o mazzetto ciascuna', '1 vasetto o mazzetto ciascuna'],
  ]},
  { code: 'LATTICINI_FRESCO', title: 'Latticini e Fresco', color: '#FFB84D', items: [
    ['Yogurt greco 0% (meglio Delta; va bene Zorbas)', '10 vasetti da 150g', '14 vasetti da 150g', 'C'],
    ['Albume liquido', '2 kg (4 brick da 500g)', '3 kg (6 brick da 500g)', 'C'],
    ['Uova medie', '8', '8'],
    ['Latte parzialmente scremato per il cappuccino (Milbona UHT o qualsiasi)', '2 brick da 1 l (100ml al giorno)', '2 brick da 1 l (100ml al giorno)'],
    ['Mozzarella (meglio High Protein Lidl; in casa da finire la Santa Lucia La Leggera)', '4 buste High Protein (100g sgocciolati l\'una)', '4 buste High Protein (100g sgocciolati l\'una)', 'L'],
    ['Skyr bianco 0% (Danone)', '4 vasetti da 150g', '4 vasetti da 150g', 'C'],
    ['Fiocchi di latte (Bayernland da Carrefour, Milbona High Protein da Lidl)', '4 vaschette da 150g', '4 vaschette da 150g', '', { C: 'Fiocchi di latte Bayernland', L: 'Fiocchi di latte Milbona High Protein' }],
    ['Grana / parmigiano', '420g (3 buste da 200g, ne avanza)', '420g (3 buste da 200g, ne avanza)'],
    ['Burro di arachidi 100% arachidi (Bulk)', '240g', '280g', 'O'],
  ]},
  { code: 'PROTEINE_VEG', title: 'Proteine Vegetali', color: '#58ADF7', items: [
    ['Tempeh (Vemondo bio, Lidl)', '4 confezioni da 150g (Mar e Ven)', '4 confezioni da 150g (Mar e Ven)', 'L'],
    ['Tofu (Vemondo bio, Lidl: affumicato o al naturale)', '2 confezioni da 180g', '2 confezioni da 180g', 'L'],
  ]},
  { code: 'LEGUMI', title: 'Legumi (barattolo/precotti)', color: '#39E75F', items: [
    ['Lenticchie precotte', '2 barattoli da 400g', '2 barattoli da 400g'],
    ['Ceci precotti', '2 barattoli da 400g', '2 barattoli da 400g'],
    ['Fagioli borlotti precotti', '2 barattoli da 400g', '2 barattoli da 400g'],
  ]},
  { code: 'PANE_CEREALI_PRIMI', title: 'Pane, Cereali e Primi', color: '#FFB84D', items: [
    ['Pane integrale (meglio Pan Bauletto Certossa, Lidl)', '2,2 kg (88 fette; 6 conf. da 400g, da congelare)', '1,4 kg (56 fette; 4 conf. da 400g, da congelare)', 'L'],
    ['Cracker integrali poco salati (Galbusera Piu Integrali)', '1 confezione da 380g (ne servono 32 cracker)', null, 'C'],
    ['Cereali da colazione (vanno bene i Crownfield)', '500g', null, 'L'],
    ['Pasta integrale Girolomoni bio (in casa 3 sacchi da 5 kg: fusilli, penne, spaghetti)', '1,1 kg: non serve comprarla', '600g: non serve comprarla', 'O'],
    ['Grano saraceno decorticato', '660g (2 conf. da 500g)', '400g (1 conf. da 500g)', 'C'],
    ['Sorgo integrale bio (Cascina Torrione, Rivarolo Canavese: non si trova da Carrefour ne Lidl)', '700g (2 pacchi da 500g)', '400g (1 pacco da 500g)'],
    ['Orzo perlato (in casa c\'e il precotto da finire)', '300g', '200g', 'C'],
    ['Quinoa', '700g (3 buste da 300g)', '400g (2 buste da 300g)', 'C'],
    ['Polenta Valsugana Integrale', '660g (2 conf. da 330g)', '400g (2 conf. da 330g)', 'C'],
    ['Polenta Valsugana Taragna', '300g (1 conf.)', '200g (1 conf.)', 'C'],
    ['Pure Pfanni fiocchi SENZA LATTE (4×75g)', '360g (2 conf. da 300g)', '200g (1 conf. da 300g)', 'C'],
  ]},
  { code: 'SURGELATI', title: 'Surgelati (da prendere per ultimi)', color: '#58ADF7', items: [
    ['Verdura a foglia surgelata: spinaci, bieta erbetta o erbette campagnole', '800g', '1,2 kg'],
    ['Funghi surgelati: champignon a fette, piu sodi (i porcini a cubetti vengono molli)', '400g (2 buste da 300g)', '400g (2 buste da 300g)'],
    ['Carciofi a spicchi surgelati (Orogel o Casa Ottaviani)', '400g (2 buste da 300g)', '400g (2 buste da 300g)', 'C'],
    ['Punte di asparagi surgelate (Carrefour Classic)', '400g (2 buste da 300g)', '400g (2 buste da 300g)', 'C'],
    ['Fagiolini finissimi surgelati', '400g (la busta da 1 kg basta per 5 volte)', '400g (la busta da 1 kg basta per 5 volte)'],
    ['Edamame Orogel surgelati (busta 330g)', '400g (2 buste)', '400g (2 buste)', 'C'],
  ]},
  { code: 'DISPENSA', title: 'Dispensa (verifica scorte)', color: '#6b6b75', items: [
    ['Marmellata (Fiordifrutta Rigoni)', '660g (2 vasetti da 330g)', '560g (2 vasetti da 330g)', 'C'],
    ['Whey protein isolate (in casa circa 4,5 kg: Push More 0,5 kg, ProLabs 2 kg, Net Isolate-Pro 2 kg nuova; bastano fino a circa aprile 2027)', '600g: non serve comprarla', '560g: non serve comprarla', 'O'],
    ['Olio EVO', '280g', '280g'],
    ['Polpa fine o passata di pomodoro', '2 brick da 390g (aperta dura 3-4 giorni in frigo)', '2 brick da 390g (aperta dura 3-4 giorni in frigo)'],
    ['Salsa di soia', '1 bottiglietta', '1 bottiglietta'],
    ['Capperi', '1 vasetto piccolo', '1 vasetto piccolo'],
    ['Aceto di mele', '1 bottiglia (se manca)', '1 bottiglia (se manca)'],
    ['Spezie ed erbe secche (curry, curcuma, paprika affumicata, origano, rosmarino, timo, peperoncino, zenzero e aglio in polvere, pepe rosa)', 'solo quelle che mancano', 'solo quelle che mancano'],
  ]},
];

// Come nel ricettario: finche' dura lo stop dagli allenamenti la pagina si apre sul piano riposo.
var SPESA_RIPOSO_ATTIVO = true;

var SPESA_STORAGE_KEY = 'spesa_zapp_2026_12f';

// Foto dei prodotti (13/12/2026), nella cartella spesa-foto/: servono a riconoscerli sullo scaffale.
// Ogni riga: inizio del nome della voce → elenco di foto (la prima fa da miniatura).
var SPESA_FOTO = [
  ['Edamame Orogel', ['edamame-orogel-fronte.jpg', 'edamame-orogel-etichetta.jpg', 'edamame-bonduelle-fronte.jpg', 'edamame-bonduelle-etichetta.jpg']],
  ['Funghi surgelati', ['funghi-asiago-food-etichetta.jpg', 'funghi-porcini-bosco-reale-fronte.jpg', 'funghi-porcini-bosco-reale-etichetta.jpg']],
  ['Carciofi a spicchi', ['carciofi-casa-ottaviani-fronte.jpg', 'carciofi-casa-ottaviani-etichetta.jpg', 'carciofi-orogel-fronte.jpg', 'carciofi-orogel-etichetta.jpg']],
  ['Verdura a foglia', ['spinaci-u-fronte.jpg', 'spinaci-u-etichetta.jpg', 'bieta-erbetta-orogel-fronte.jpg', 'bieta-erbetta-orogel-etichetta.jpg', 'erbette-campagnole-freshona-fronte.jpg', 'erbette-campagnole-freshona-etichetta.jpg']],
  ['Fagiolini', ['fagiolini-freshona-fronte.jpg', 'fagiolini-freshona-etichetta.jpg']],
  ['Albume', ['albume-le-naturelle-fronte.jpg', 'albume-le-naturelle-etichetta.jpg']],
  ['Latte parzialmente', ['latte-milbona.jpg', 'latte-milbona-etichetta.jpg']],
  ['Grano saraceno', ['grano-saraceno-carrefour-fronte.jpg', 'grano-saraceno-carrefour-etichetta.jpg']],
  ['Quinoa', ['quinoa-carrefour-bio.jpg']],
  ['Marmellata', ['marmellata-fiordifrutta-rigoni.jpg']],
  ['Polpa fine', ['polpa-valfrutta-fronte.jpg', 'polpa-valfrutta-etichetta.jpg']],
  ['Punte di asparagi', ['asparagi-carrefour-fronte.jpg', 'asparagi-carrefour-etichetta.jpg']],
  ['Grana', ['grana-antichi-maestri.jpg']],
  ['Pane integrale', ['pan-bauletto-integrale-fronte.jpg', 'pan-bauletto-integrale-etichetta.jpg', 'pane-integrale-carrefour.jpg']],
  ['Yogurt greco', ['yogurt-delta.jpg', 'yogurt-zorbas.jpg']],
  ['Skyr', ['skyr-danone.jpg']],
  ['Fiocchi di latte', ['fiocchi-bayernland.jpg', 'fiocchi-milbona-high-protein.jpg']],
  ['Mozzarella', ['mozzarella-high-protein-lidl.jpg', 'mozzarella-santa-lucia-leggera.jpg']],
  ['Burro di arachidi', ['burro-arachidi-bulk.jpg']],
  ['Tempeh', ['tempeh-vemondo.jpg']],
  ['Tofu', ['tofu-smoked-vemondo.jpg']],
  ['Lenticchie', ['lenticchie-carrefour-bio.jpg']],
  ['Ceci', ['ceci-u.jpg']],
  ['Fagioli borlotti', ['borlotti-carrefour-bio.jpg']],
  ['Cracker', ['cracker-galbusera-piu-integrali.jpg']],
  ['Sorgo integrale', ['sorgo-cascina-torrione.jpg']],
  ['Pasta integrale', ['pasta-girolomoni-penne.jpg', 'pasta-girolomoni-fusilli.jpg', 'pasta-girolomoni-spaghetti.jpg']],
  ['Cereali da colazione', ['cereali-honey-hoops.jpg', 'cereali-choco-balls.jpg', 'cereali-choco-rice.jpg']],
  ['Orzo', ['orzo-precotto-carrefour.jpg']],
  ['Pure Pfanni', ['pure-pfanni-fronte.jpg', 'pure-pfanni-etichetta.jpg']],
  ['Polenta Valsugana Integrale', ['polenta-valsugana-integrale.jpg']],
  ['Polenta Valsugana Taragna', ['polenta-valsugana-taragna.jpg', 'polenta-taragna-molino-rossetto.jpg']],
  ['Salsa di soia', ['salsa-di-soia.jpg']],
  ['Whey', ['whey-isolate-pro-net.jpg', 'whey-isolate-pro-net-etichetta.jpg', 'whey-iso-push-more.jpg']],
];
var SPESA_FOTO_NOTE = {
  'whey-iso-push-more.jpg': 'Push More ISO Protein: in uso, da finire (ottima ma troppo cara da ricomprare)',
  'whey-isolate-pro-net.jpg': 'Net Isolate-Pro Grass-Fed: la whey da ricomprare. Si usa dopo Push More e ProLabs',
  'orzo-precotto-carrefour.jpg': 'In casa, da finire: orzo precotto Carrefour. Da ricomprare: orzo perlato normale',
  'cereali-honey-hoops.jpg': 'In casa, da finire', 'cereali-choco-balls.jpg': 'In casa, da finire', 'cereali-choco-rice.jpg': 'In casa, da finire',
  'pane-integrale-carrefour.jpg': 'Alternativa: pane integrale Carrefour Classic (va pesato)',
  'yogurt-zorbas.jpg': 'Alternativa: Zorbas 0% bio',
  'fiocchi-milbona-high-protein.jpg': 'Alternativa: Milbona High Protein',
  'mozzarella-santa-lucia-leggera.jpg': 'Alternativa: Santa Lucia La Leggera, 2 pezzi a pasto',
  'funghi-asiago-food-etichetta.jpg': 'Da comprare: champignon a fette Asiago Food (solo funghi, restano sodi)',
  'funghi-porcini-bosco-reale-fronte.jpg': 'Porcini a cubetti: da finire, in padella restano troppo molli',
  'carciofi-orogel-fronte.jpg': 'Alternativa: Orogel TantoCuore',
  'carciofi-orogel-etichetta.jpg': 'Alternativa: Orogel TantoCuore',
  'bieta-erbetta-orogel-fronte.jpg': 'Bieta erbetta Orogel: per la frittata del lunedi',
  'bieta-erbetta-orogel-etichetta.jpg': 'Bieta erbetta Orogel: per la frittata del lunedi',
  'erbette-campagnole-freshona-fronte.jpg': 'Erbette campagnole Lidl: per la pasta e ceci del mercoledi',
  'erbette-campagnole-freshona-etichetta.jpg': 'Erbette campagnole Lidl: per la pasta e ceci del mercoledi',
  'edamame-bonduelle-fronte.jpg': 'Alternativa gia cotta: Bonduelle Legumeria, 3 vaschette',
  'edamame-bonduelle-etichetta.jpg': 'Alternativa gia cotta: Bonduelle Legumeria, 3 vaschette',
  'polenta-taragna-molino-rossetto.jpg': 'Alternativa: Molino Rossetto taragna istantanea'
};
// Negozi (14/12/2026): marchi e colori presi dai file forniti da Federico (spesa-foto/logo-*.svg).
// Lidl: blu #0050AA, giallo #FFF000, rosso #E60A14. Carrefour: blu #1B51BF, rosso #FD0202.
var SPESA_NEGOZI = {
  C: { nome: 'CARREFOUR', col: '#1B51BF', acc: '#FD0202', logo: 'spesa-foto/logo-carrefour.svg' },
  L: { nome: 'LIDL', col: '#0050AA', acc: '#E60A14', logo: 'spesa-foto/logo-lidl.svg' },
  O: { nome: 'ONLINE', col: '#a1a1aa', acc: '#6b6b75', logo: null }
};
// Foto da mostrare per prime quando e' scelto un negozio (la marca che si trova li').
var SPESA_FOTO_PRIMA = { L: ['fiocchi-milbona-high-protein.jpg'] };
function spesaFotoNegozio(foto, negozio) {
  var prima = (negozio && SPESA_FOTO_PRIMA[negozio]) || [];
  if (!foto || prima.length === 0) return foto;
  return foto.filter(function(f) { return prima.indexOf(f) >= 0; }).concat(foto.filter(function(f) { return prima.indexOf(f) < 0; }));
}
function spesaFoto(nome) {
  for (var i = 0; i < SPESA_FOTO.length; i++) { if (nome.indexOf(SPESA_FOTO[i][0]) === 0) return SPESA_FOTO[i][1]; }
  return null;
}

function SpesaPage() {
  var ATHLETE = window.TRAINING.ATHLETE;

  // ── State from localStorage ──
  var _s = React.useState(function() {
    try { return JSON.parse(localStorage.getItem(SPESA_STORAGE_KEY)) || {}; } catch(e) { return {}; }
  });
  var checked = _s[0];
  var setChecked = _s[1];

  // Foto aperta a tutto schermo: { foto: [...], i: indice, nome: voce }
  var _z = React.useState(null);
  var zoom = _z[0];
  var setZoom = _z[1];

  // Categorie chiuse: { codice: true }. Tutte aperte all'inizio; la scelta resta salvata nel browser.
  var _c = React.useState(function() {
    try { return JSON.parse(localStorage.getItem(SPESA_STORAGE_KEY + '_chiuse')) || {}; } catch(e) { return {}; }
  });
  var chiuse = _c[0];
  var setChiuse = _c[1];
  function salvaChiuse(next) {
    setChiuse(next);
    try { localStorage.setItem(SPESA_STORAGE_KEY + '_chiuse', JSON.stringify(next)); } catch(e) {}
  }
  function toggleSezione(code) {
    var next = Object.assign({}, chiuse);
    next[code] = !next[code];
    salvaChiuse(next);
  }
  function tutteLeSezioni(chiudi) {
    var next = {};
    SPESA_DATA.forEach(function(sec) { next[sec.code] = chiudi; });
    salvaChiuse(next);
  }

  function persist(next) {
    setChecked(next);
    try { localStorage.setItem(SPESA_STORAGE_KEY, JSON.stringify(next)); } catch(e) {}
  }

  // Piano mostrato (allenamento o riposo): quantita' diverse, spunte separate
  var _p = React.useState(SPESA_RIPOSO_ATTIVO ? 'riposo' : 'allenamento');
  var piano = _p[0];
  var setPiano = _p[1];
  var isRiposo = SPESA_RIPOSO_ATTIVO && piano === 'riposo';
  // Negozio in cui mi trovo: '' = vedo tutto, 'C' = Carrefour, 'L' = Lidl. Con un negozio scelto spariscono le voci dell'altro e quelle online.
  var _n = React.useState(function() {
    try { return localStorage.getItem(SPESA_STORAGE_KEY + '_negozio') || ''; } catch(e) { return ''; }
  });
  var negozio = _n[0];
  var setNegozio = _n[1];
  function scegliNegozio(n) {
    var next = negozio === n ? '' : n;
    setNegozio(next);
    try { localStorage.setItem(SPESA_STORAGE_KEY + '_negozio', next); } catch(e) {}
  }
  var SEZIONI = SPESA_DATA.map(function(sec) {
    return { code: sec.code, title: sec.title, color: sec.color,
      items: sec.items.map(function(it) { return [it[0], isRiposo ? it[2] : it[1], it[3] || '', (negozio && it[4] && it[4][negozio]) || it[0]]; })
        .filter(function(it) { return !!it[1] && (!negozio || !it[2] || it[2] === negozio); }) };
  }).filter(function(sec) { return sec.items.length > 0; });
  function chiave(nome) { return (isRiposo ? 'r' : 'a') + '|' + nome; }

  function toggle(nome) {
    var k = chiave(nome);
    var next = Object.assign({}, checked);
    next[k] = !next[k];
    persist(next);
  }

  function resetAll() {
    if (confirm('Resettare tutta la lista?')) persist({});
  }

  // ── Counts ──
  var totalItems = 0;
  var checkedItems = 0;
  SEZIONI.forEach(function(sec) {
    sec.items.forEach(function(it) {
      totalItems++;
      if (checked[chiave(it[0])]) checkedItems++;
    });
  });
  var pct = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;
  var allDone = pct === 100;

  return (
    <TelemetryChrome active="SPESA">
      {/* ── HERO ── */}
      <div style={{ border: '1px solid var(--line)', background: 'var(--bg-2)', padding: 24, marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.18em', marginBottom: 8 }}>
          // GROCERY_LIST · SPESA PER 2 SETTIMANE · {isRiposo ? 'PIANO RIPOSO' : 'PIANO ZAPPITELLI 19/10/2026'} · S{ATHLETE.programWeek}
        </div>
        <div className="display r-display-hero" style={{ fontSize: 'var(--display-hero)', lineHeight: 0.9 }}>
          LIS<span style={{ color: 'var(--accent)' }}>TA.</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.1em', marginTop: 10 }}>
          Quantita per 14 giorni · clicca per spuntare · tocca la foto per vedere il prodotto · stato salvato nel browser
        </div>
      </div>

      {/* ── SELETTORE PIANO (solo finche' il piano riposo e' attivo) ── */}
      {SPESA_RIPOSO_ATTIVO && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {[['riposo', 'SPESA PIANO RIPOSO'], ['allenamento', 'SPESA PIANO ALLENAMENTO']].map(function(o) {
            var on = piano === o[0];
            return (
              <button key={o[0]} onClick={function() { setPiano(o[0]); }} style={{
                flex: 1, padding: '10px 0', cursor: 'pointer',
                background: on ? 'var(--accent)' : 'transparent', color: on ? '#000' : 'var(--fg-3)',
                border: '1px solid ' + (on ? 'var(--accent)' : 'var(--line)'),
                fontFamily: 'var(--display)', fontSize: 12, letterSpacing: '0.08em', fontWeight: 700
              }}>{o[1]}</button>
            );
          })}
        </div>
      )}

      {/* ── DOVE SONO: Carrefour o Lidl. Un tocco sceglie, un altro tocco sullo stesso toglie la scelta ── */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: 'var(--fg-2)', letterSpacing: '0.14em', fontFamily: 'var(--mono)', whiteSpace: 'nowrap' }}>SONO DA</span>
        {['C', 'L'].map(function(k) {
          var n = SPESA_NEGOZI[k];
          var on = negozio === k;
          var bordo = '3px solid ' + (on ? n.acc : '#FFFFFF');
          return (
            <button key={k} onClick={function() { scegliNegozio(k); }} style={{
              flex: 1, padding: '6px 0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              background: '#FFFFFF', color: n.col,
              borderTop: bordo, borderLeft: bordo, borderRight: bordo, borderBottom: bordo,
              opacity: (!negozio || on) ? 1 : 0.35,
              fontFamily: 'var(--display)', fontSize: 13, letterSpacing: '0.08em', fontWeight: 700
            }}>
              <img src={n.logo} alt="" style={{ height: 30, width: 'auto', display: 'block' }} />
              <span>{n.nome}{on ? ' ✓' : ''}</span>
            </button>
          );
        })}
      </div>
      <div style={{ fontSize: 11, color: 'var(--fg-2)', fontFamily: 'var(--sans)', margin: '-6px 0 12px' }}>
        {negozio === 'C' ? 'Vedi solo quello che si compra da Carrefour o ovunque. Nascosti i prodotti solo Lidl e quelli online.'
          : negozio === 'L' ? 'Vedi solo quello che si compra da Lidl o ovunque. Nascosti i prodotti solo Carrefour e quelli online.'
          : 'Nessun negozio scelto: vedi tutto. Accanto al nome trovi dove si compra.'}
      </div>

      {/* ── PROGRESS BAR ── */}
      <div style={{
        border: '1px solid ' + (allDone ? 'var(--accent)' : 'var(--line)'),
        background: 'var(--bg-2)', padding: 16, marginBottom: 12
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.18em' }}>// PROGRESS</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span className="display tabular" style={{ fontSize: 32, color: allDone ? 'var(--accent)' : 'var(--fg)', lineHeight: 1 }}>{checkedItems}</span>
            <span style={{ fontSize: 14, color: 'var(--fg-3)' }}>/ {totalItems}</span>
            {allDone && <span style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.1em', marginLeft: 8 }}>TUTTO PRESO</span>}
          </div>
        </div>
        <div style={{ height: 8, background: 'var(--bg)', border: '1px solid var(--line)', position: 'relative' }}>
          <div style={{
            height: '100%', width: pct + '%',
            background: allDone
              ? 'var(--accent)'
              : 'linear-gradient(90deg, var(--accent-2), var(--accent))',
            transition: 'width 0.4s ease'
          }} />
        </div>
        <div style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.1em', marginTop: 6, textAlign: 'right' }}>
          {pct}%
        </div>
      </div>

      {/* ── APRI / CHIUDI TUTTE LE CATEGORIE ── */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={function() { tutteLeSezioni(false); }} style={{
          flex: 1, padding: '8px 0', background: 'transparent', color: 'var(--fg-3)',
          border: '1px solid var(--line)', fontFamily: 'var(--display)', fontSize: 12,
          letterSpacing: '0.08em', fontWeight: 700, cursor: 'pointer'
        }}>ESPANDI TUTTE</button>
        <button onClick={function() { tutteLeSezioni(true); }} style={{
          flex: 1, padding: '8px 0', background: 'transparent', color: 'var(--fg-3)',
          border: '1px solid var(--line)', fontFamily: 'var(--display)', fontSize: 12,
          letterSpacing: '0.08em', fontWeight: 700, cursor: 'pointer'
        }}>COMPRIMI TUTTE</button>
      </div>

      {/* ── SECTIONS ── */}
      {SEZIONI.map(function(sec, si) {
        var secChecked = 0;
        sec.items.forEach(function(it) {
          if (checked[chiave(it[0])]) secChecked++;
        });
        var secDone = secChecked === sec.items.length;
        var aperta = !chiuse[sec.code];

        return (
          <div key={si} style={{
            border: '1px solid ' + (secDone ? sec.color + '66' : 'var(--line)'),
            background: 'var(--bg-2)', marginBottom: 12
          }}>
            {/* Section header: un tocco apre o chiude la categoria */}
            <div onClick={function() { toggleSezione(sec.code); }} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px 16px', borderBottom: aperta ? '1px solid var(--line)' : 'none', cursor: 'pointer'
            }}>
              <div>
                <div style={{ fontSize: 10, color: sec.color, letterSpacing: '0.18em' }}>// {sec.code}</div>
                <div className="display" style={{ fontSize: 20, lineHeight: 1, marginTop: 4 }}>{sec.title}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span className="display tabular" style={{
                  fontSize: 22, color: secDone ? sec.color : 'var(--fg)', lineHeight: 1
                }}>{secChecked}</span>
                <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>/{sec.items.length}</span>
                <span style={{
                  fontSize: 16, color: sec.color, marginLeft: 12, transition: 'transform 0.2s',
                  transform: aperta ? 'rotate(90deg)' : 'rotate(0deg)', display: 'inline-block'
                }}>&#9654;</span>
              </div>
            </div>

            {/* Items */}
            {aperta && sec.items.map(function(it, ii) {
              var isChecked = !!checked[chiave(it[0])];
              return (
                <div key={it[0]} onClick={function() { toggle(it[0]); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 16px', minHeight: 64, boxSizing: 'border-box',
                    borderBottom: ii < sec.items.length - 1 ? '1px solid var(--line)' : 'none',
                    cursor: 'pointer',
                    opacity: isChecked ? 0.35 : 1,
                    transition: 'opacity 0.2s',
                    background: isChecked ? 'rgba(255,255,255,0.01)' : 'transparent'
                  }}
                >
                  {/* Checkbox */}
                  <div style={{
                    width: 18, height: 18, flexShrink: 0,
                    border: '2px solid ' + (isChecked ? sec.color : 'var(--line-2)'),
                    background: isChecked ? sec.color : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s',
                    fontSize: 11, color: '#000', fontWeight: 700
                  }}>
                    {isChecked ? '✓' : ''}
                  </div>
                  {/* Name */}
                  <span style={{
                    flex: 1, fontSize: 13, fontFamily: 'var(--sans)',
                    color: isChecked ? 'var(--fg-3)' : 'var(--fg-2)',
                    textDecoration: isChecked ? 'line-through' : 'none'
                  }}>{it[3]}{!negozio && it[2] ? (SPESA_NEGOZI[it[2]].logo
                    ? <img src={SPESA_NEGOZI[it[2]].logo} alt={SPESA_NEGOZI[it[2]].nome} title={'Si compra da ' + SPESA_NEGOZI[it[2]].nome}
                        style={{ height: 18, width: 'auto', marginLeft: 8, verticalAlign: 'middle', background: '#FFFFFF', padding: 2, borderRadius: 2 }} />
                    : <span style={{ marginLeft: 8, fontSize: 9, letterSpacing: '0.1em', fontFamily: 'var(--mono)', display: 'inline-block', color: SPESA_NEGOZI.O.col, outline: '1px solid ' + SPESA_NEGOZI.O.acc, padding: '1px 6px', whiteSpace: 'nowrap' }}>ONLINE</span>) : null}</span>
                  {/* Qty */}
                  <span style={{
                    fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--fg-2)',
                    letterSpacing: '0.04em', textAlign: 'right', maxWidth: '42%', lineHeight: 1.35
                  }}>{it[1]}</span>
                  {/* Foto del prodotto, in fondo alla riga cosi' restano incolonnate (14/12/2026): miniatura, si apre a tutto schermo senza spuntare la voce */}
                  {(function() {
                    var f = spesaFotoNegozio(spesaFoto(it[0]), negozio);
                    if (!f) return <span style={{ flexShrink: 0, width: 44, height: 44, display: 'block' }} />;
                    return (
                      <span onClick={function(e) { e.stopPropagation(); setZoom({ foto: f, i: 0, nome: it[3] }); }}
                        title="Vedi la foto del prodotto"
                        style={{ position: 'relative', flexShrink: 0, width: 44, height: 44, boxSizing: 'border-box', display: 'block', border: '1px solid var(--line-2)', background: '#fff', overflow: 'hidden' }}>
                        <img src={'spesa-foto/' + f[0]} alt={'Foto: ' + it[3]} loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        {f.length > 1 && (
                          <span style={{ position: 'absolute', right: 0, bottom: 0, background: '#000', color: '#fff', fontSize: 9, fontFamily: 'var(--mono)', padding: '1px 3px' }}>{f.length}</span>
                        )}
                      </span>
                    );
                  })()}
                </div>
              );
            })}
          </div>
        );
      })}

      {/* ── FOTO A TUTTO SCHERMO ── */}
      {zoom && (
        <div onClick={function() { setZoom(null); }} style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, background: 'rgba(0,0,0,0.92)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 12
        }}>
          <div style={{ color: '#fff', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em', marginBottom: 8, textAlign: 'center' }}>
            {zoom.nome}{zoom.foto.length > 1 ? ' · ' + (zoom.i + 1) + '/' + zoom.foto.length : ''}
            {SPESA_FOTO_NOTE[zoom.foto[zoom.i]] ? ' · ' + SPESA_FOTO_NOTE[zoom.foto[zoom.i]] : ''}
          </div>
          <img src={'spesa-foto/' + zoom.foto[zoom.i]} alt={zoom.nome}
            style={{ height: '76vh', maxWidth: '96vw', objectFit: 'contain', background: '#fff' }} />
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            {zoom.foto.length > 1 && (
              <button onClick={function(e) { e.stopPropagation(); setZoom({ foto: zoom.foto, i: (zoom.i + zoom.foto.length - 1) % zoom.foto.length, nome: zoom.nome }); }}
                style={{ padding: '10px 18px', background: 'transparent', color: '#fff', border: '1px solid #fff', fontFamily: 'var(--display)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>‹ PRECEDENTE</button>
            )}
            <button onClick={function(e) { e.stopPropagation(); setZoom(null); }}
              style={{ padding: '10px 18px', background: '#fff', color: '#000', border: '1px solid #fff', fontFamily: 'var(--display)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>CHIUDI</button>
            {zoom.foto.length > 1 && (
              <button onClick={function(e) { e.stopPropagation(); setZoom({ foto: zoom.foto, i: (zoom.i + 1) % zoom.foto.length, nome: zoom.nome }); }}
                style={{ padding: '10px 18px', background: 'transparent', color: '#fff', border: '1px solid #fff', fontFamily: 'var(--display)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>SUCCESSIVA ›</button>
            )}
          </div>
        </div>
      )}

      {/* ── RESET BUTTON ── */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
        <button onClick={resetAll} style={{
          background: 'transparent',
          color: 'var(--warn)',
          border: '1px solid var(--warn)',
          padding: '8px 24px',
          fontFamily: 'var(--display)',
          fontSize: 13, fontWeight: 700, letterSpacing: '0.08em',
          cursor: 'pointer',
          transition: 'background 0.15s, color 0.15s'
        }}
        onMouseOver={function(e) { e.target.style.background = 'var(--warn)'; e.target.style.color = '#000'; }}
        onMouseOut={function(e) { e.target.style.background = 'transparent'; e.target.style.color = 'var(--warn)'; }}
        >RESET LISTA</button>
      </div>

      {/* ── NOTE ── */}
      <div style={{
        border: '1px solid var(--line)', background: 'var(--bg-2)',
        padding: 16, marginBottom: 12
      }}>
        <div style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.18em', marginBottom: 8 }}>// NOTE</div>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', lineHeight: 1.7, fontFamily: 'var(--mono)' }}>
          Spesa per 14 giorni. I freschi che non durano due settimane (zucchine, insalata) vanno presi meta ora e meta a meta periodo.<br/>
          Pane integrale: 100g = 4 fette da 25g. Tieni fuori una confezione e congela le altre: le fette si tostano da congelate.<br/>
          Latticini, tofu, tempeh e seitan: controlla che la scadenza copra le due settimane.<br/>
          Surgelati: le buste aperte tornano in freezer, quello che avanza serve per la spesa dopo.<br/>
          Legumi: 1 barattolo da 400g scolato ≈ 240g = una porzione intera.<br/>
          Pure Pfanni fiocchi senza latte, solo acqua: 100g → 400+270ml · 150g → 600+400ml · 180g → 720+480ml · 200g → 800+530ml.
        </div>
      </div>
    </TelemetryChrome>
  );
}

window.SpesaPage = SpesaPage;
