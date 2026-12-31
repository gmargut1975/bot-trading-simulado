// Ronda del bot simulado en GitHub Actions. Usa las mismas reglas que index.html. No envía órdenes reales.
import fs from 'node:fs';
const [file, order = 'ronda'] = process.argv.slice(2);
const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const src = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const E = new Function(src + ';return {fresh,build,history,parseCandles,resume,close,addLog,pname,MK,day}')();
const CFG = { mode: 'real', cap: 10000, tf: 3600, risk: 1, mdd: 15 };

let A = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : E.fresh(CFG);
if (order === 'reiniciar') A = E.fresh(CFG);
const before = A.st.lastT;

async function candles(k, limit, end) {
  const url = `https://www.bitstamp.net/api/v2/ohlc/${E.MK[k]}/?step=${A.cfg.tf}&limit=${limit}${end ? '&end=' + end : ''}`;
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw Error('Bitstamp responde HTTP ' + r.status);
      return E.parseCandles(await r.json());
    } catch (e) {
      if (i === 3) throw e;
      await new Promise(f => setTimeout(f, 5000 * (i + 1)));
    }
  }
}

const raw = {};
for (const k in E.MK) raw[k] = await E.history(candles, k, A.cfg.tf);
const D = E.build(raw, A.cfg.tf);
if (D.t.length < 2150) throw Error('Historial insuficiente');

const say = m => E.addLog(A, Date.now(), 'Coordinador', m);
if (order === 'pausar') { A.paused = true; say('Pausas las compras.'); }
if (order === 'reanudar') { A.paused = false; say('Reanudas las compras.'); }
if (order === 'respetar-examen') { A.strict = true; say('Desde ahora no compra si suspende el examen.'); }
if (order === 'ignorar-examen') { A.strict = false; say('Desde ahora compra aunque suspenda el examen.'); }

const { EX, n } = E.resume(A, D);
if (n > 1) say(`Recupera ${n} velas pendientes.`);
if (order === 'cerrar-todo') for (const k of Object.keys(A.st.pos)) E.close(A.st, k, D.last[k], Date.now(), 'cierre manual', (...a) => E.addLog(A, ...a));
if (order === 'aplicar-propuesta') {
  if (A.prop) { A.P = A.prop.P; A.prop = null; say('Aplicas los nuevos ajustes: ' + E.pname(A.P) + '.'); }
  else say('No había ninguna propuesta que aplicar.');
}

if (A.st.lastT === before && order === 'ronda') { console.log('Sin velas nuevas.'); process.exit(0); }
const r2 = x => Math.round(x * 100) / 100;
A.curve = A.curve.map(p => ({ t: p.t, b: r2(p.b), h: r2(p.h) }));
A.ex = { ...EX, curve: EX.curve.filter((_, i, a) => i % 6 === 0 || i === a.length - 1).map(p => ({ t: p.t, b: r2(p.b), h: r2(p.h) })) };
A.last = D.last;
fs.writeFileSync(file, JSON.stringify(A));
console.log(`Procesadas ${n} velas. Efectivo ${A.st.cash.toFixed(2)} €. Posiciones: ${Object.keys(A.st.pos).join(', ') || 'ninguna'}. Orden: ${order}.`);
