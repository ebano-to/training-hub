// LISTA SPESA — Piano Zappitelli 19/10/2026 · Telemetry style

var SPESA_DATA = [
  { code: 'FRUTTA_VERDURA', title: 'Frutta e Verdura', color: '#39E75F', items: [
    ['Frutta fresca / fruttini (100% frutta)', '9 porz. da 150g (~14 fruttini da 100g)'],
    ['Spinaci surgelati', '400g (Lun + Mer)'],
    ['Funghi champignon a fette surgelati (solo funghi)', '200g (Lun; busta da 450g)'],
    ['Carciofi a spicchi surgelati (Orogel TantoCuore)', '200g (Mar; busta da 300g)'],
    ['Punte di asparagi surgelate (Carrefour Classic)', '200g (Ven; busta da 300g)'],
    ['Zucchine', '400g (4 medie, Ven + Sab)'],
    ['Peperoni misti', '400g (Mar + Dom)'],
    ['Fagiolini (anche surgelati)', '200g'],
    ['Finocchi', '200g (1 medio)'],
    ['Lattughino / insalata mista', '400g (2 buste, Sab + Dom)'],
    ['Limoni', '3-4'],
    ['Aglio', '1 testa'],
    ['Erbe fresche (basilico, prezzemolo)', 'a piacere'],
  ]},
  { code: 'LATTICINI_FRESCO', title: 'Latticini e Fresco', color: '#FFB84D', items: [
    ['Yogurt Greco 0%', '5 × 150g'],
    ['Albume liquido', '1 kg (500 Lun + 250 Mer + 250 Sab)'],
    ['Uova medie', '4 (2 Mer + 2 Sab)'],
    ['Mozzarella light', '200g'],
    ['Quark magro oppure skyr bianco', '200g (Ven; al posto della ricotta)'],
    ['Fiocchi di latte', '200g'],
    ['Grana / parmigiano', '210g (30g × 7 pasti)'],
    ['Burro di arachidi', '120g (30g × 4 colazioni)'],
  ]},
  { code: 'PROTEINE_VEG', title: 'Proteine Vegetali', color: '#58ADF7', items: [
    ['Seitan', '200g (2 conf. da 110g)'],
    ['Tempeh', '200g (2 conf. da 110g)'],
    ['Tofu al naturale', '200g'],
  ]},
  { code: 'LEGUMI', title: 'Legumi (barattolo/precotti)', color: '#39E75F', items: [
    ['Lenticchie precotte', '1 barattolo (400g) = 240g scolate'],
    ['Ceci precotti', '1 barattolo (400g) = 240g scolati'],
    ['Fagioli borlotti precotti', '1 barattolo (400g) = 240g scolati'],
    ['Edamame Orogel surgelati (busta 330g)', '200g (Sab; al posto dei cannellini)'],
  ]},
  { code: 'PANE_CEREALI_PRIMI', title: 'Pane, Cereali e Primi', color: '#FFB84D', items: [
    ['Pane integrale', '1.1 kg (44 fette da 25g)'],
    ['Cracker non salati in superficie', '120g (30g × 4)'],
    ['Cereali da colazione (corn flakes o avena)', '250g (50g × 5)'],
    ['Pasta integrale', '550g (200 Mer + 200 Gio cena + 150 Dom)'],
    ['Farro decorticato', '360g (180 Sab + 180 Mar cena, si cuoce il sabato)'],
    ['Sorgo in chicchi', '350g (200 Lun + 150 Mar, si cuoce la domenica)'],
    ['Orzo perlato', '150g'],
    ['Quinoa', '350g (200 Ven + 150 Dom cena)'],
    ['Polenta Valsugana Integrale', '330g (1 conf.: Lun + Mer)'],
    ['Polenta Valsugana Taragna', '150g'],
    ['Pure Pfanni fiocchi SENZA LATTE (4×75g)', '1 confezione (solo Sab)'],
  ]},
  { code: 'DISPENSA', title: 'Dispensa (verifica scorte)', color: '#6b6b75', items: [
    ['Marmellata', '330g / sett. (30g × 11)'],
    ['Whey protein isolate', '300g / sett. (30g × 6 + 40g × 3)'],
    ['Olio EVO', '140g / sett. (10g × 14 pasti)'],
    ['Passata di pomodoro', '1 bottiglia piccola'],
    ['Salsa di soia', '1 bottiglietta'],
    ['Capperi', '1 vasetto piccolo'],
  ]},
];

var SPESA_STORAGE_KEY = 'spesa_zapp_2026_12e';

// Foto dei prodotti (13/12/2026), nella cartella spesa-foto/: servono a riconoscerli sullo scaffale.
// Ogni riga: inizio del nome della voce → elenco di foto (la prima fa da miniatura).
var SPESA_FOTO = [
  ['Edamame Orogel', ['edamame-orogel-fronte.jpg', 'edamame-orogel-etichetta.jpg', 'edamame-bonduelle-fronte.jpg', 'edamame-bonduelle-etichetta.jpg']],
  ['Funghi champignon', ['funghi-asiago-food-etichetta.jpg']],
  ['Carciofi a spicchi', ['carciofi-orogel-fronte.jpg', 'carciofi-orogel-etichetta.jpg']],
  ['Punte di asparagi', ['asparagi-carrefour-fronte.jpg', 'asparagi-carrefour-etichetta.jpg']],
  ['Grana', ['grana-antichi-maestri.jpg']],
  ['Pane integrale', ['pan-bauletto-integrale-fronte.jpg', 'pan-bauletto-integrale-etichetta.jpg']],
  ['Pure Pfanni', ['pure-pfanni-fronte.jpg', 'pure-pfanni-etichetta.jpg']],
  ['Polenta Valsugana Integrale', ['polenta-valsugana-integrale.jpg']],
  ['Polenta Valsugana Taragna', ['polenta-valsugana-taragna.jpg', 'polenta-taragna-molino-rossetto.jpg']],
  ['Salsa di soia', ['salsa-di-soia.jpg']],
];
var SPESA_FOTO_NOTE = {
  'edamame-bonduelle-fronte.jpg': 'Alternativa gia cotta: Bonduelle Legumeria, 3 vaschette',
  'edamame-bonduelle-etichetta.jpg': 'Alternativa gia cotta: Bonduelle Legumeria, 3 vaschette',
  'polenta-taragna-molino-rossetto.jpg': 'Alternativa: Molino Rossetto taragna istantanea'
};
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

  function persist(next) {
    setChecked(next);
    try { localStorage.setItem(SPESA_STORAGE_KEY, JSON.stringify(next)); } catch(e) {}
  }

  function toggle(si, ii) {
    var k = si + '_' + ii;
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
  SPESA_DATA.forEach(function(sec, si) {
    sec.items.forEach(function(it, ii) {
      totalItems++;
      if (checked[si + '_' + ii]) checkedItems++;
    });
  });
  var pct = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;
  var allDone = pct === 100;

  return (
    <TelemetryChrome active="SPESA">
      {/* ── HERO ── */}
      <div style={{ border: '1px solid var(--line)', background: 'var(--bg-2)', padding: 24, marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.18em', marginBottom: 8 }}>
          // GROCERY_LIST · PIANO ZAPPITELLI 19/10/2026 · S{ATHLETE.programWeek}
        </div>
        <div className="display r-display-hero" style={{ fontSize: 'var(--display-hero)', lineHeight: 0.9 }}>
          LIS<span style={{ color: 'var(--accent)' }}>TA.</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.1em', marginTop: 10 }}>
          Clicca per spuntare · tocca la foto per vedere il prodotto · stato salvato nel browser
        </div>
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

      {/* ── SECTIONS ── */}
      {SPESA_DATA.map(function(sec, si) {
        var secChecked = 0;
        sec.items.forEach(function(it, ii) {
          if (checked[si + '_' + ii]) secChecked++;
        });
        var secDone = secChecked === sec.items.length;

        return (
          <div key={si} style={{
            border: '1px solid ' + (secDone ? sec.color + '66' : 'var(--line)'),
            background: 'var(--bg-2)', marginBottom: 12
          }}>
            {/* Section header */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px 16px', borderBottom: '1px solid var(--line)'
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
              </div>
            </div>

            {/* Items */}
            {sec.items.map(function(it, ii) {
              var k = si + '_' + ii;
              var isChecked = !!checked[k];
              return (
                <div key={ii} onClick={function() { toggle(si, ii); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 16px',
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
                  }}>{it[0]}</span>
                  {/* Foto del prodotto: miniatura, si apre a tutto schermo senza spuntare la voce */}
                  {(function() {
                    var f = spesaFoto(it[0]);
                    if (!f) return null;
                    return (
                      <span onClick={function(e) { e.stopPropagation(); setZoom({ foto: f, i: 0, nome: it[0] }); }}
                        title="Vedi la foto del prodotto"
                        style={{ position: 'relative', flexShrink: 0, width: 44, height: 44, border: '1px solid var(--line-2)', background: '#fff', overflow: 'hidden' }}>
                        <img src={'spesa-foto/' + f[0]} alt={'Foto: ' + it[0]} loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        {f.length > 1 && (
                          <span style={{ position: 'absolute', right: 0, bottom: 0, background: '#000', color: '#fff', fontSize: 9, fontFamily: 'var(--mono)', padding: '1px 3px' }}>{f.length}</span>
                        )}
                      </span>
                    );
                  })()}
                  {/* Qty */}
                  <span style={{
                    fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--fg-3)',
                    whiteSpace: 'nowrap', letterSpacing: '0.04em'
                  }}>{it[1]}</span>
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
            style={{ maxWidth: '96vw', maxHeight: '76vh', objectFit: 'contain', background: '#fff' }} />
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
          Pane integrale: 100g = 4 fette da 25g, serve 11 volte a settimana (colazioni + pre-allenamento).<br/>
          Legumi: 1 barattolo da 400g scolato ≈ 240g = porzione intera (80g secchi).<br/>
          Pure Pfanni fiocchi senza latte: solo sabato a cena, 180g. Una confezione da 300g basta (ne avanzano 120g).<br/>
          Preparazione solo acqua: 150g → 600+400ml · 180g → 720+480ml · 200g → 800+530ml (bollente + fredda).<br/>
          Polenta Valsugana Integrale: lunedi e mercoledi a cena, 300g. Una confezione da 330g basta.
        </div>
      </div>
    </TelemetryChrome>
  );
}

window.SpesaPage = SpesaPage;
