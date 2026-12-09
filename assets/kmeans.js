// K-means con imanes. Usa t(es, en) de site.js para los mensajes.
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const W = 760, H = 420, dpr = window.devicePixelRatio || 1;
cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);

const COLORES = ['#ff4f8b', '#16b8a6', '#ffb020', '#8b5cf6', '#3b82f6'];
let K = 3, pts = [], mags = [], fase = 'colocar', ronda = 0, auto = null, mensaje = () => '';

function gauss() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); }

function nuevasBolitas() {
  // 3 montones: dos vecinos a un lado y uno solitario al otro (así la mala suerte se nota)
  const izq = Math.random() < .5, j = () => (Math.random() - .5) * 50;
  const xa = izq ? 190 : W - 190, xb = izq ? W - 170 : 170;
  const centros = [{ x: xa + j(), y: 120 + j() }, { x: xa + j(), y: 300 + j() }, { x: xb + j(), y: 210 + j() }];
  pts = [];
  centros.forEach((c, g) => { for (let i = 0; i < 30; i++) {
    pts.push({ g, x: Math.min(W - 10, Math.max(10, c.x + gauss() * 45)),
               y: Math.min(H - 10, Math.max(10, c.y + gauss() * 38)), c: -1 });
  } });
  reiniciar();
}

function reiniciar() {
  pararAuto();
  mags = []; ronda = 0; fase = 'colocar';
  pts.forEach(p => p.c = -1);
  decir(() => t(`Pon ${K} imanes: toca la mesa o aprieta 🎲.`, `Place ${K} magnets: click the table or press 🎲.`));
  medir();
}

function ponerIman(x, y) {
  mags.push({ x, y, tx: x, ty: y });
  if (mags.length === K) {
    fase = 'asignar';
    decir(() => t('Imanes listos. Aprieta <b>Paso</b> o <b>▶ Automático</b>.', 'Magnets ready. Press <b>Step</b> or <b>▶ Auto</b>.'));
  } else {
    const faltan = K - mags.length;
    decir(() => t(`Faltan ${faltan} imanes.`, `${faltan} more to go.`));
  }
}

function tirar(malaSuerte) {
  reiniciar();
  if (malaSuerte) {
    // todos los imanes caen sobre bolitas del montón solitario
    pts.filter(p => p.g === 2).sort(() => Math.random() - .5).slice(0, K).forEach(p => ponerIman(p.x, p.y));
  } else {
    // método clásico: K bolitas cualquiera pasan a ser los imanes
    [...pts].sort(() => Math.random() - .5).slice(0, K).forEach(p => ponerIman(p.x, p.y));
  }
}

function paso() {
  if (fase === 'colocar') { decir(() => t(`Primero pon ${K} imanes.`, `First place ${K} magnets.`)); return; }
  if (fase === 'listo') return;
  if (fase === 'asignar') {
    let cambios = 0;
    for (const p of pts) {
      let mejor = 0, dmin = Infinity;
      mags.forEach((m, i) => { const d = Math.hypot(p.x - m.x, p.y - m.y); if (d < dmin) { dmin = d; mejor = i; } });
      if (p.c !== mejor) { cambios++; p.c = mejor; }
    }
    if (cambios === 0 && ronda > 0) {
      fase = 'listo';
      const r = ronda;
      decir(() => t(`🎉 ¡Listo en ${r} ${r === 1 ? 'ronda' : 'rondas'}! Ninguna bolita se cambió de imán.`,
                    `🎉 Done in ${r} ${r === 1 ? 'round' : 'rounds'}! No ball switched magnets.`));
      pararAuto();
    } else {
      fase = 'mover';
      decir(() => t(`<b>Paso 1:</b> cada bolita se pinta del color del imán más cercano. (${cambios} cambiaron)`,
                    `<b>Step 1:</b> each ball takes the color of its closest magnet. (${cambios} changed)`));
    }
  } else {
    mags.forEach((m, i) => {
      const mias = pts.filter(p => p.c === i);
      if (mias.length) {
        m.tx = mias.reduce((s, p) => s + p.x, 0) / mias.length;
        m.ty = mias.reduce((s, p) => s + p.y, 0) / mias.length;
      }
    });
    ronda++; fase = 'asignar';
    decir(() => t('<b>Paso 2:</b> cada imán camina al centro de sus bolitas (su <i>promedio</i>, el "mean").',
                  '<b>Step 2:</b> each magnet walks to the middle of its balls (their <i>average</i>, the "mean").'));
  }
  medir();
}

let distancia = null;
function medir() {
  distancia = pts.length && pts[0].c >= 0
    ? Math.round(pts.reduce((s, p) => s + Math.hypot(p.x - mags[p.c].tx, p.y - mags[p.c].ty), 0) / 10)
    : null;
  pintarMedida();
}
function pintarMedida() {
  document.getElementById('medida').textContent = distancia === null ? '' :
    t(`Qué tan lejos quedaron las bolitas de su imán: ${distancia} (más chico = grupos más apretados)`,
      `How far the balls are from their magnet: ${distancia} (smaller = tighter groups)`);
}

function decir(f) { mensaje = f; document.getElementById('estado').innerHTML = f(); }

function moviendo() { return mags.some(m => Math.hypot(m.tx - m.x, m.ty - m.y) > 0.5); }

function botonAuto() {
  document.getElementById('auto').innerHTML = auto ? t('⏸ Pausa', '⏸ Pause') : t('▶ Automático', '▶ Auto');
}
function alternarAuto() {
  if (auto) { pararAuto(); return; }
  if (fase === 'colocar' || fase === 'listo') tirar(false);
  auto = setInterval(() => { if (!moviendo()) paso(); }, 750);
  botonAuto();
}
function pararAuto() { clearInterval(auto); auto = null; botonAuto(); }

function dibujar() {
  ctx.clearRect(0, 0, W, H);
  const gris = color('--dot'), tinta = color('--ink');
  for (const m of mags) { m.x += (m.tx - m.x) * 0.1; m.y += (m.ty - m.y) * 0.1; }

  // hilo de cada bolita a su imán
  ctx.lineWidth = 1;
  for (const p of pts) if (p.c >= 0) {
    ctx.strokeStyle = COLORES[p.c] + '55';
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mags[p.c].x, mags[p.c].y); ctx.stroke();
  }
  // bolitas
  for (const p of pts) {
    ctx.fillStyle = p.c >= 0 ? COLORES[p.c] : gris;
    ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, 7); ctx.fill();
  }
  // imanes
  mags.forEach((m, i) => {
    ctx.fillStyle = COLORES[i]; ctx.strokeStyle = tinta; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(m.x, m.y, 17, 0, 7); ctx.fill(); ctx.stroke();
    ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🧲', m.x, m.y + 1);
  });
  requestAnimationFrame(dibujar);
}

cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  if (fase !== 'colocar') reiniciar();
  ponerIman(x, y);
});
document.getElementById('tirar').onclick = () => tirar(false);
document.getElementById('mala').onclick = () => tirar(true);
document.getElementById('paso').onclick = () => { pararAuto(); if (!moviendo()) paso(); };
document.getElementById('auto').onclick = alternarAuto;
document.getElementById('nuevas').onclick = nuevasBolitas;
document.getElementById('k').oninput = e => { K = +e.target.value; document.getElementById('kval').textContent = K; reiniciar(); };
document.addEventListener('langchange', () => { document.getElementById('estado').innerHTML = mensaje(); pintarMedida(); botonAuto(); });

nuevasBolitas();
dibujar();
