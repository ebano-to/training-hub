// AGENDA — Telemetry style + week archive navigation
function AgendaPage() {
  const { ATHLETE, WEEK, WEEK_ARCHIVE, NEXTWEEK, BADGES, INTEGRATORI, ERG_CUP, HOLIDAY } = window.TRAINING;
  const allWeeks = (WEEK_ARCHIVE || []).concat([{ id: 'S' + ATHLETE.programWeek, label: 'S' + ATHLETE.programWeek + ' · CORRENTE', range: '30 NOV → 06 DIC 2026', programWeek: ATHLETE.programWeek, days: WEEK }]).concat(NEXTWEEK && NEXTWEEK.length ? [{ id: 'S' + (ATHLETE.programWeek + 1), label: 'S' + (ATHLETE.programWeek + 1) + ' · DA DEFINIRE', range: '07 → 13 DIC 2026', programWeek: ATHLETE.programWeek + 1, days: NEXTWEEK }] : []);
  const curIdx = NEXTWEEK && NEXTWEEK.length ? allWeeks.length - 2 : allWeeks.length - 1;
  const [weekIdx, setWeekIdx] = React.useState(curIdx);
  const currentWeekDays = allWeeks[weekIdx].days;
  const isCurrentWeek = weekIdx === curIdx;
  const isNextWeek = NEXTWEEK && NEXTWEEK.length > 0 && weekIdx === allWeeks.length - 1;
  const todayNum = new Date().getDate();
  const todayDate = todayNum.toString();
  const todayIdx = isCurrentWeek ? currentWeekDays.findIndex((w) => parseInt(w.date, 10) === todayNum) : -1;
  const [selected, setSelected] = React.useState(todayIdx >= 0 ? todayIdx : 0);
  React.useEffect(function() {
    if (isCurrentWeek) {
      var ti = currentWeekDays.findIndex((w) => parseInt(w.date, 10) === todayNum);
      setSelected(ti >= 0 ? ti : 0);
    } else {
      setSelected(0);
    }
  }, [weekIdx]);
  const day = currentWeekDays[selected] || currentWeekDays[0];
  const kindColor = (k) => ({
    hyrox: '#FCEE4F', altro: '#4ECDC4', strength: 'oklch(80% 0.15 60)',
    run: '#39E75F', ski: '#6C68D7', row: '#58ADF7',
    bike: '#FF6B9D', multierg: '#B388FF', rest: 'var(--fg-3)'
  }[k] || 'var(--fg-2)');

  function dayLabel(w) {
    if (w.done) return '✓ DONE';
    if (parseInt(w.date, 10) === todayNum) return '● OGGI';
    return '';
  }

  // ── Badge Garmin aperti in un dato giorno della settimana corrente ──
  const badgeCat = { RUN: '#39E75F', BIKE: '#FF6B9D', WALK: '#B388FF', SWIM: '#58ADF7', FIT: 'oklch(80% 0.15 60)', STEP: '#FCEE4F', REC: '#6C68D7', SOC: 'var(--fg-3)' };
  function isoForDay(dayStr) {
    // ricostruisce la data ISO dal numero del giorno, gestendo il cambio mese a cavallo di settimana
    var n = parseInt(dayStr, 10);
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth();
    if (n > 20 && todayNum < 10) { m -= 1; if (m < 0) { m = 11; y -= 1; } }
    else if (n < 10 && todayNum > 20) { m += 1; if (m > 11) { m = 0; y += 1; } }
    return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(n).padStart(2, '0');
  }
  function badgesForDay(w) {
    if ((!isCurrentWeek && !isNextWeek) || !BADGES) return [];
    var d = isoForDay(w.date);
    var codes = (w.blocks || []).map(function (b) { return b.code; });
    var hasRun = codes.indexOf('RUN') >= 0 || codes.indexOf('RACE') >= 0 || codes.indexOf('HYROX') >= 0 || w.kind === 'run' || w.kind === 'race';
    var wins = BADGES.items.filter(function (b) {
      if (!(b.d1 && b.d2 && d >= b.d1 && d <= b.d2)) return false;
      if (b.st === 'off' || b.st === 'done' || b.st === 'miss') return false;
      if (b.runOnly && !hasRun) return false;
      return true;
    });
    var hunts = w.done ? [] : (BADGES.hunts || []).filter(function (h) {
      if (h.whenNoRun) return !hasRun && w.kind !== 'rest';
      return (h.kinds || []).indexOf(w.kind) >= 0 || (h.codes || []).some(function (c) { return codes.indexOf(c) >= 0; });
    });
    return wins.concat(hunts);
  }

  // ── Tappe Erg Cup aperte in un dato giorno e non ancora fatte ──
  const ergName = { row: 'RowErg', ski: 'SkiErg' };
  function ergCupForDay(w) {
    if ((!isCurrentWeek && !isNextWeek) || !ERG_CUP) return [];
    var d = isoForDay(w.date);
    var out = [];
    ERG_CUP.tappe.forEach(function (t) {
      if (!(d >= t.d1 && d <= t.d2)) return;
      Object.keys(t.erg).forEach(function (k) {
        if (t.erg[k].st !== 'done') out.push({ t: t, k: k });
      });
    });
    return out;
  }

  return (
    <TelemetryChrome active="AGENDA">
      {/* Week selector */}
      {allWeeks.length > 1 && (
        <div style={{ display: 'flex', gap: 4, marginBottom: 12, overflowX: 'auto', padding: '2px 0' }}>
          {allWeeks.map(function(wk, wi) {
            var isSel = wi === weekIdx;
            return (
              <button key={wk.id} onClick={function() { setWeekIdx(wi); }}
                style={{
                  background: isSel ? 'var(--accent)' : 'transparent',
                  color: isSel ? '#000' : 'var(--fg-3)',
                  border: '1px solid ' + (isSel ? 'var(--accent)' : 'var(--line)'),
                  padding: '6px 12px', fontFamily: 'var(--display)', fontSize: 11,
                  letterSpacing: '0.08em', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
                }}>
                {wk.id}
              </button>
            );
          })}
        </div>
      )}

      {/* Title */}
      <div className="r-agenda-title" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16, marginBottom: 12 }}>
        <div style={{ border: '1px solid var(--line)', background: 'var(--bg-2)', padding: 24 }}>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.18em', marginBottom: 8 }}>
            // WEEKLY_PLAN · {allWeeks[weekIdx].id}
          </div>
          <div className="display r-display-hero" style={{ fontSize: 'var(--display-hero)', lineHeight: 0.9 }}>
            AGENDA<span style={{ color: 'var(--accent)' }}>.</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.12em', marginTop: 12 }}>
            {allWeeks[weekIdx].range} · {currentWeekDays.filter((w) => w.done).length}/7 DONE · {Math.floor(currentWeekDays.reduce((a, b) => a + b.duration, 0) / 60)}h {currentWeekDays.reduce((a, b) => a + b.duration, 0) % 60}' planned{currentWeekDays.reduce((a, b) => a + (b.runKm || 0), 0) > 0 ? ` · ~${currentWeekDays.reduce((a, b) => a + (b.runKm || 0), 0)} km run` : ''}
          </div>
        </div>
        <div style={{ border: '1px solid var(--line)', background: 'var(--bg-2)', padding: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.18em', marginBottom: 12 }}>// WEEK_LOAD</div>
          {(() => {
            var maxDur = Math.max(...currentWeekDays.map(function(w) { return w.duration; }));
            return (
              <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 80, marginBottom: 12 }}>
                {currentWeekDays.map((w, i) => {
                  var blocks = w.blocks || [];
                  var total = blocks.length || 1;
                  var skipCount = blocks.filter(function(bl) { return bl.skipped || bl.result === 'SALTATO'; }).length;
                  var doneCount = w.done ? total - skipCount : blocks.filter(function(bl) { return bl.result && bl.result !== 'da fare' && bl.result !== 'SALTATO' && !bl.skipped; }).length;
                  var pendingCount = total - doneCount - skipCount;
                  var barH = maxDur > 0 ? (w.duration / maxDur) * 100 : 0;
                  return (
                  <div key={i} style={{
                    flex: 1, height: barH + '%',
                    border: (w.done && pendingCount === 0) ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                    minHeight: 4, overflow: 'hidden', display: 'flex', flexDirection: 'column',
                  }}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ flexGrow: pendingCount, background: parseInt(w.date,10) === todayNum && doneCount === 0 && skipCount === 0 ? 'transparent' : 'oklch(50% 0 0 / 0.3)' }} />
                      {skipCount > 0 && <div style={{ flexGrow: skipCount, background: 'oklch(55% 0.12 15 / 0.3)' }} />}
                      {doneCount > 0 && <div style={{ flexGrow: doneCount, background: 'var(--accent)' }} />}
                    </div>
                  </div>
                  );
                })}
              </div>
            );
          })()}
          <div style={{ display: 'flex', gap: 6, fontSize: 9, color: 'var(--fg-3)' }}>
            {currentWeekDays.map((w, i) => <div key={i} style={{ flex: 1, textAlign: 'center', letterSpacing: '0.1em' }}>{w.day}</div>)}
          </div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.12em', marginTop: 12 }}>
            min · {currentWeekDays.reduce((a, b) => a + b.duration, 0)} TOT
          </div>
        </div>
      </div>

      {/* Day strip */}
      <ModulePanel code="MOD.AGENDA · day_selector">
        <div className="r-grid r-grid-7" style={{ gap: 6 }}>
          {currentWeekDays.map((w, i) => (
            <button key={i} onClick={() => setSelected(i)}
              style={{
                background: i === selected ? 'var(--accent)' : 'var(--bg-3)',
                color: i === selected ? '#000' : 'var(--fg)',
                border: '1px solid ' + (i === selected ? 'var(--accent)' : 'var(--line)'),
                padding: '14px 12px', textAlign: 'left', cursor: 'pointer',
                fontFamily: 'var(--mono)'
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: i === selected ? '#000' : kindColor(w.kind), flexShrink: 0 }} />
                <span style={{ fontSize: 10, letterSpacing: '0.18em', opacity: 0.7 }}>{w.day}</span>
              </div>
              <div className="display tabular" style={{ fontSize: 32, lineHeight: 1, marginTop: 4 }}>{w.date}</div>
              <div style={{ fontSize: 9, marginTop: 8, letterSpacing: '0.1em' }}>
                {dayLabel(w)}
              </div>
              {(function () {
                var bs = badgesForDay(w);
                if (!bs.length) return null;
                return (
                  <div style={{ display: 'flex', gap: 3, marginTop: 6, flexWrap: 'wrap' }}>
                    {bs.map(function (b, bi) {
                      return <span key={bi} title={b.n + ' — ' + b.req}
                        style={{ width: 6, height: 6, background: i === selected ? '#000' : (badgeCat[b.cat] || 'var(--fg-2)'), display: 'inline-block' }} />;
                    })}
                  </div>
                );
              })()}
            </button>
          ))}
        </div>
      </ModulePanel>

      {/* Selected session */}
      {(() => {
        var dayBlocks = day.blocks || [{ code: day.kind.slice(0, 3).toUpperCase(), t: day.title, d: day.sub, dur: day.duration + '\'' }];
        return (
          <React.Fragment>
          <div className="r-agenda-session" style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 12 }}>
            <div style={{ border: '1px solid var(--accent)', background: 'oklch(88% 0.20 130 / 0.04)', padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.18em' }}>
                  // SESSION_{day.day}_{day.date} · {day.kind.toUpperCase()} · {day.load} · {day.duration}'
                </div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>
                  {dayBlocks.length} {dayBlocks.length === 1 ? 'LAVORO' : 'LAVORI'}
                </div>
              </div>
              <div className="display r-display-mega" style={{ fontSize: 'var(--display-mega)', lineHeight: 0.95, marginBottom: 8 }}>{day.title}</div>
              <div style={{ fontSize: 13, color: 'var(--fg-2)', marginBottom: 20, fontFamily: 'var(--sans)' }}>{day.sub}</div>

              <div style={{ borderTop: '1px dashed var(--line-2)' }}>
                {dayBlocks.map((b, i) => {
                  var isSkipped = b.result === 'SALTATO';
                  var isDone = b.result && b.result !== 'da fare' && !isSkipped;
                  var isTodo = !b.result || b.result === 'da fare';
                  var skipColor = 'oklch(55% 0.12 15)';
                  var codeKey = b.code.toLowerCase();
                  var strengthCodes = ['bsq','sp','dl','bench','push','pull','pesi'];
                  var isStrength = strengthCodes.indexOf(codeKey) >= 0;
                  var isHyrox = codeKey === 'cr' || codeKey === 'test';
                  var bikeCodes = ['bike','mtb','assault'];
                  var isBike = bikeCodes.indexOf(codeKey) >= 0;
                  var displayCode = isStrength ? 'STR' : isHyrox ? 'HYROX' : isBike ? 'BIKE' : b.code;
                  var blockColor = codeKey === 'row' ? '#58ADF7' : codeKey === 'ski' ? '#6C68D7' : codeKey === 'run' ? '#39E75F' : isBike ? '#FF6B9D' : isHyrox ? '#FCEE4F' : isStrength ? 'oklch(80% 0.15 60)' : 'var(--accent)';
                  return (
                  <div key={i} style={{
                    padding: '16px 0 16px 12px', borderBottom: '1px dashed var(--line-2)',
                    borderLeft: isDone ? '3px solid var(--accent)' : (isSkipped ? '3px solid ' + skipColor : '3px solid ' + blockColor),
                    background: isDone ? 'oklch(88% 0.20 130 / 0.06)' : (isSkipped ? 'oklch(55% 0.12 15 / 0.04)' : 'transparent'),
                    opacity: isSkipped ? 0.6 : 1,
                  }}>
                    <div className="r-block-row" style={{
                      display: 'grid', gridTemplateColumns: '60px 1fr 60px',
                      alignItems: 'center', gap: 16
                    }}>
                      <div style={{ fontSize: 12, letterSpacing: '0.15em', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {isDone && <span style={{ color: 'var(--accent)', fontSize: 14 }}>✓</span>}
                        {isSkipped && <span style={{ color: skipColor, fontSize: 14 }}>✗</span>}
                        <span style={{ color: isDone ? 'var(--accent)' : (isSkipped ? skipColor : blockColor) }}>{displayCode}</span>
                      </div>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'var(--sans)', color: isDone ? 'var(--fg-2)' : (isSkipped ? 'var(--fg-3)' : 'var(--fg)'), textDecoration: isSkipped ? 'line-through' : 'none' }}>{b.t}</div>
                        <div style={{ fontSize: 12, color: 'var(--fg-2)', marginTop: 3, whiteSpace: 'pre-line' }}>{b.d}</div>
                      </div>
                      <div className="display tabular" style={{ fontSize: 22, textAlign: 'right', color: isDone ? 'var(--fg-3)' : (isSkipped ? 'var(--fg-3)' : 'var(--fg)') }}>{b.dur}</div>
                    </div>
                    {(b.ref || b.expect) && (
                      <div style={{ marginTop: 10, marginLeft: 76, display: 'grid', gap: 4 }}>
                        {b.ref && (
                          <div style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.05em', fontFamily: 'var(--mono)' }}>
                            <span style={{ color: 'oklch(75% 0.14 220)' }}>REF</span> {b.ref}
                          </div>
                        )}
                        {b.expect && (
                          <div style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.05em', fontFamily: 'var(--mono)' }}>
                            <span style={{ color: 'var(--accent)' }}>TGT</span> {b.expect}
                          </div>
                        )}
                      </div>
                    )}
                    {b.table && b.table.r && (
                      <div style={{ marginTop: 10, marginLeft: 76, overflowX: 'auto' }}>
                        <table style={{ borderCollapse: 'collapse', width: '100%', fontFamily: 'var(--mono)', fontSize: 11 }}>
                          <thead><tr>{b.table.h.map(function (h, j) { return (
                            <th key={j} style={{ textAlign: 'left', padding: '4px 8px', color: 'var(--fg-3)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: 10, borderBottom: '1px solid color-mix(in oklab, ' + blockColor + ' 45%, transparent)' }}>{h}</th>
                          ); })}</tr></thead>
                          <tbody>{b.table.r.map(function (row, j) { return (
                            <tr key={j} style={{ background: j % 2 ? 'transparent' : 'color-mix(in oklab, ' + blockColor + ' 7%, transparent)' }}>
                              {row.map(function (c, k) { return (
                                <td key={k} style={{ padding: '5px 8px', borderBottom: '1px dashed var(--line-2)', color: k === 0 ? blockColor : 'var(--fg)', fontWeight: k === 1 ? 700 : 400, whiteSpace: k === 0 ? 'nowrap' : 'normal', verticalAlign: 'top' }}>{c}</td>
                              ); })}
                            </tr>
                          ); })}</tbody>
                        </table>
                        {b.table.foot && (
                          <div style={{ marginTop: 6, fontSize: 10, color: 'var(--fg-3)', fontFamily: 'var(--mono)', letterSpacing: '0.05em' }}>{b.table.foot}</div>
                        )}
                      </div>
                    )}
                    {b.result && b.result !== 'da fare' && !isSkipped && (
                      <div style={{ marginTop: 8, marginLeft: 76, fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--mono)', letterSpacing: '0.05em', padding: '6px 10px', background: 'oklch(88% 0.20 130 / 0.08)', border: '1px solid oklch(88% 0.20 130 / 0.15)' }}>
                        ✓ {b.result}
                      </div>
                    )}
                    {isSkipped && (
                      <div style={{ marginTop: 8, marginLeft: 76, fontSize: 11, color: skipColor, fontFamily: 'var(--mono)', letterSpacing: '0.1em', padding: '6px 10px', background: 'oklch(55% 0.12 15 / 0.06)', border: '1px solid oklch(55% 0.12 15 / 0.15)' }}>
                        ✗ SALTATO
                      </div>
                    )}
                    {b.gps && b.gps.length > 0 && (
                      <div style={{ marginTop: 10, marginLeft: 76 }}>
                        <AgendaRunMap gps={b.gps} />
                      </div>
                    )}
                    {(!b.result || b.result === 'da fare') && (
                      <div style={{ marginTop: 8, marginLeft: 76, fontSize: 11, color: blockColor, fontFamily: 'var(--mono)', letterSpacing: '0.1em', padding: '6px 10px', background: blockColor + '14', border: '1px solid ' + blockColor + '33' }}>
                        ◯ DA FARE
                      </div>
                    )}
                  </div>
                  );
                })}
              </div>
            </div>

            <div>
              <ModulePanel code="MOD.SESSION_INFO">
                {[
                  { l: 'LOAD', v: day.load },
                  { l: 'DUR_TOT', v: day.duration + '\'' },
                  { l: 'KIND', v: day.kind.toUpperCase() },
                  { l: 'LAVORI', v: dayBlocks.length },
                  { l: 'STATUS', v: (function() {
                    var done = dayBlocks.filter(function(bl) { return bl.result && bl.result !== 'da fare' && bl.result !== 'SALTATO'; }).length;
                    var skipped = dayBlocks.filter(function(bl) { return bl.result === 'SALTATO'; }).length;
                    if (done === dayBlocks.length) return '✓ DONE';
                    if (skipped === dayBlocks.length) return '✗ SALTATO';
                    if (done + skipped === dayBlocks.length) return done + ' DONE · ' + skipped + ' SKIP';
                    return done + '/' + dayBlocks.length + ' DONE';
                  })() },
                ].map((s) => (
                  <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 0', borderBottom: '1px dashed var(--line-2)' }}>
                    <div style={{ fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.12em' }}>{s.l}</div>
                    <div className="display tabular" style={{ fontSize: 18, color: 'var(--accent)' }}>{s.v}</div>
                  </div>
                ))}
              </ModulePanel>

              {(function () {
                if ((!isCurrentWeek && !isNextWeek) || !INTEGRATORI) return null;
                var d = isoForDay(day.date);
                if (d < INTEGRATORI.dal) return null;
                var its = INTEGRATORI.items.filter(function (it) { return !it.fino || d <= it.fino; });
                if (!its.length) return null;
                return (
                  <ModulePanel code="MOD.INTEGRATORI">
                    {its.map(function (it, ii) {
                      return (
                        <div key={ii} style={{ marginBottom: ii < its.length - 1 ? 14 : 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--fg)' }}>{it.n}</div>
                            <div className="tabular" style={{ fontSize: 12, color: 'var(--accent)' }}>{it.tot}</div>
                          </div>
                          {it.righe.map(function (r, ri) {
                            return (
                              <div key={ri} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '5px 0', borderBottom: '1px dashed var(--line-2)', fontSize: 11 }}>
                                <span style={{ color: 'var(--fg-3)', minWidth: 0 }}>{r[0]}</span>
                                <span className="tabular" style={{ color: 'var(--fg)', textAlign: 'right' }}>{r[1]}</span>
                              </div>
                            );
                          })}
                          <div style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 5, lineHeight: 1.4 }}>{it.nota}</div>
                        </div>
                      );
                    })}
                  </ModulePanel>
                );
              })()}

            </div>
          </div>

          {/* BADGE \u2014 a tutta larghezza sotto il dettaglio: in colonna a destra allungavano la pagina */}
          {(function () {
            var bs = badgesForDay(day);
            if (!bs.length) return null;
            return (
              <ModulePanel code={'MOD.BADGE_GARMIN \u00b7 ' + bs.length + ' aperti'}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
                  {bs.map(function (b, bi) {
                    var c = badgeCat[b.cat] || 'var(--fg-2)';
                    return (
                      <div key={bi} style={{
                        borderLeft: '3px solid ' + c, border: '1px solid var(--line)', borderLeftWidth: 3, borderLeftColor: c,
                        background: 'var(--bg-3)', padding: '10px 12px', minWidth: 0,
                      }}>
                        <div style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--sans)', color: c, lineHeight: 1.25 }}>{b.n}</div>
                        <div style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.08em', marginTop: 2 }}>{b.win}</div>
                        {b.prog && <div className="tabular" style={{ fontSize: 11, color: 'var(--fg)', marginTop: 5 }}>{b.prog}</div>}
                      </div>
                    );
                  })}
                </div>
                <div style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.1em', marginTop: 12, borderTop: '1px dashed var(--line-2)', paddingTop: 8 }}>
                  SOLO PROPOSTE &middot; IL PROGRAMMA RESTA QUELLO DEI COACH &middot; <a href="badge.html" style={{ color: 'var(--accent)' }}>TUTTE LE SFIDE &rarr;</a>
                </div>
              </ModulePanel>
            );
          })()}
          {/* ERG CUP: tappa aperta oggi e non ancora fatta, stessa forma dei badge */}
          {(function () {
            var es = ergCupForDay(day);
            if (!es.length) return null;
            return (
              <ModulePanel code={'MOD.ERG_CUP \u00b7 ' + es.length + ' da fare'}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
                  {es.map(function (e, ei) {
                    var c = kindColor(e.k);
                    return (
                      <div key={ei} style={{
                        border: '1px solid var(--line)', borderLeftWidth: 3, borderLeftColor: c,
                        background: 'var(--bg-3)', padding: '10px 12px', minWidth: 0,
                      }}>
                        <div style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--sans)', color: c, lineHeight: 1.25 }}>{e.t.nome} &middot; {ergName[e.k]}</div>
                        <div style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.08em', marginTop: 2 }}>TAPPA {e.t.n} &middot; {e.t.win}</div>
                        <div className="tabular" style={{ fontSize: 11, color: 'var(--fg)', marginTop: 5 }}>{e.t.prova}</div>
                        {e.t.dato && <div style={{ fontSize: 11, color: 'var(--fg-2)', marginTop: 3 }}>{e.t.dato}</div>}
                        {e.t.setup && <div style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 5, lineHeight: 1.4 }}>{e.t.setup}</div>}
                        {e.t.chiude && <div style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 3 }}>CHIUDE {e.t.chiude}</div>}
                      </div>
                    );
                  })}
                </div>
                <div style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.1em', marginTop: 12, borderTop: '1px dashed var(--line-2)', paddingTop: 8 }}>
                  FOTO DEL PM5 CON TOTALE METRI, INTERVALLI E CODICE DI VERIFICA &middot; <a href="badge.html" style={{ color: 'var(--accent)' }}>TUTTE LE TAPPE &rarr;</a>
                </div>
              </ModulePanel>
            );
          })()}
          {/* HOLIDAY CHALLENGE Concept2: nei giorni dentro la finestra, metri fatti e metri del giorno */}
          {(function () {
            if (!HOLIDAY || (!isCurrentWeek && !isNextWeek)) return null;
            var d = isoForDay(day.date);
            if (d < HOLIDAY.d1 || d > HOLIDAY.d2) return null;
            var g = (HOLIDAY.giorni || []).filter(function (x) { return x.d === d; })[0];
            var pct = Math.min(100, HOLIDAY.totale / HOLIDAY.obiettivo * 100);
            var fmt = function (n) { return Number(n).toLocaleString('it-IT'); };
            return (
              <ModulePanel code={'MOD.HOLIDAY · ' + fmt(HOLIDAY.totale) + ' / ' + fmt(HOLIDAY.obiettivo) + ' m'}>
                <div style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--sans)' }}>{HOLIDAY.nome} &middot; {HOLIDAY.win}</div>
                <div style={{ height: 8, background: 'var(--bg-3)', border: '1px solid var(--line)', marginTop: 8 }}>
                  <div style={{ width: pct + '%', height: '100%', background: 'var(--accent)' }} />
                </div>
                <div className="tabular" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8, fontSize: 11, color: 'var(--fg)' }}>
                  <span>FATTI {fmt(HOLIDAY.totale)} m</span>
                  <span>MANCANO {fmt(HOLIDAY.mancanti)} m</span>
                  {HOLIDAY.alGiorno != null && <span>SERVONO {fmt(HOLIDAY.alGiorno)} m AL GIORNO PER {HOLIDAY.giorniRestanti} GIORNI</span>}
                </div>
                <div className="tabular" style={{ fontSize: 11, color: 'var(--fg-2)', marginTop: 5 }}>
                  {g ? ('QUESTO GIORNO ' + fmt(g.tot) + ' m' + (g.row ? ' · RowErg ' + fmt(g.row) : '') + (g.ski ? ' · SkiErg ' + fmt(g.ski) : '') + (g.bike ? ' · BikeErg ' + fmt(g.bike) + ' (vale la metà)' : '')) : 'QUESTO GIORNO NESSUNA SEDUTA SUL LOGBOOK'}
                </div>
                <div style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.1em', marginTop: 12, borderTop: '1px dashed var(--line-2)', paddingTop: 8 }}>
                  DAL LOGBOOK CONCEPT2 &middot; AGGIORNATO {HOLIDAY.aggiornato} &middot; <a href="badge.html" style={{ color: 'var(--accent)' }}>DETTAGLIO &rarr;</a>
                </div>
              </ModulePanel>
            );
          })()}
          </React.Fragment>
        );
      })()}
    </TelemetryChrome>
  );
}
function AgendaRunMap({ gps }) {
  var mapRef = React.useRef(null);
  var containerRef = React.useRef(null);

  React.useEffect(function() {
    if (!containerRef.current || !window.L || mapRef.current) return;

    var lats = gps.map(function(p) { return p[0]; });
    var lons = gps.map(function(p) { return p[1]; });
    var bounds = [[Math.min.apply(null, lats), Math.min.apply(null, lons)],
                  [Math.max.apply(null, lats), Math.max.apply(null, lons)]];

    var map = L.map(containerRef.current, {
      zoomControl: true, scrollWheelZoom: false, attributionControl: true,
    });

    if (!document.getElementById('osm-dark-css')) {
      var st = document.createElement('style'); st.id = 'osm-dark-css';
      st.textContent = '.osm-dark{filter:invert(1) hue-rotate(180deg) brightness(.9) contrast(.9) saturate(.3);} .leaflet-control-attribution{background:rgba(0,0,0,.55)!important;color:#888!important;font-size:9px!important;} .leaflet-control-attribution a{color:#aaa!important;}';
      document.head.appendChild(st);
    }
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, className: 'osm-dark', attribution: '&copy; OpenStreetMap' }).addTo(map);
    map.attributionControl.setPrefix(false);

    L.polyline(gps, { color: '#B8FF57', weight: 3, opacity: 0.9, lineCap: 'round', lineJoin: 'round' }).addTo(map);

    L.circleMarker(gps[0], { radius: 5, fillColor: '#B8FF57', fillOpacity: 1, color: '#000', weight: 2 }).addTo(map)
      .bindTooltip('START', { permanent: true, direction: 'right', className: 'map-tooltip', offset: [6, 0] });

    L.circleMarker(gps[gps.length - 1], { radius: 5, fillColor: '#ff5757', fillOpacity: 1, color: '#000', weight: 2 }).addTo(map)
      .bindTooltip('FINISH', { permanent: true, direction: 'right', className: 'map-tooltip', offset: [6, 0] });

    map.fitBounds(bounds, { padding: [20, 20] });
    mapRef.current = map;

    return function() { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, [gps]);

  return (
    <div style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
      <div style={{ padding: '6px 10px', background: 'var(--bg-2)', borderBottom: '1px solid var(--line-2)', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.18em', fontWeight: 700 }}>// ROUTE_MAP</span>
        <span style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.1em' }}>{gps.length} pts</span>
      </div>
      <div ref={containerRef} style={{ height: 240, width: '100%', background: '#1a1a2e' }} />
      <style>{'.map-tooltip{background:rgba(0,0,0,0.85)!important;color:#B8FF57!important;border:1px solid #B8FF57!important;font-family:var(--mono)!important;font-size:9px!important;letter-spacing:0.15em!important;padding:3px 8px!important;border-radius:0!important;box-shadow:none!important}.map-tooltip:before{display:none!important}'}</style>
    </div>
  );
}

window.AgendaPage = AgendaPage;
