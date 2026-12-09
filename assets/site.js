// Lista de métodos: para agregar uno nuevo, crea su página y cambia "ready" a true.
const METHODS = [
  { id: 'kmeans',      emoji: '🧲', ready: true,  es: ['K-means', 'Encontrar grupos escondidos'],          en: ['K-means', 'Find hidden groups'] },
  { id: 'average',     emoji: '⚖️', ready: false, es: ['Promedio y desviación', '¿Cómo son mis datos?'],    en: ['Mean & standard deviation', 'What do my data look like?'] },
  { id: 'correlation', emoji: '🔗', ready: false, es: ['Correlación', '¿Se mueven juntas?'],                 en: ['Correlation', 'Do they move together?'] },
  { id: 'regression',  emoji: '📏', ready: false, es: ['Regresión lineal', 'Predecir un número'],            en: ['Linear regression', 'Predict a number'] },
  { id: 'tree',        emoji: '🌳', ready: false, es: ['Árbol de decisión', 'Predecir con preguntas'],       en: ['Decision tree', 'Predict with questions'] },
  { id: 'forest',      emoji: '🌲', ready: false, es: ['Random forest', 'Muchos árboles votan'],             en: ['Random forest', 'Many trees vote'] },
  { id: 'abtest',      emoji: '🆚', ready: false, es: ['Test A/B', '¿Es real o fue suerte?'],                en: ['A/B test', 'Real or just luck?'] },
  { id: 'montecarlo',  emoji: '🎲', ready: false, es: ['Monte Carlo', 'Simular mil veces y contar'],         en: ['Monte Carlo', 'Simulate a thousand times and count'] },
  { id: 'poisson',     emoji: '🚌', ready: false, es: ['Poisson y exponencial', '¿Cuánto espero la micro?'], en: ['Poisson & exponential', 'How long until the bus?'] },
  { id: 'timeseries',  emoji: '📈', ready: false, es: ['Series de tiempo', 'Ver tendencias en el tiempo'],   en: ['Time series', 'Trends over time'] },
];

function setLang(l) {
  document.documentElement.dataset.lang = l;
  document.documentElement.lang = l;
  localStorage.setItem('lang', l);
  document.querySelectorAll('.langs button[data-l]').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
}
// tema: negro (dark) o blanco (light)
function setTheme(x) {
  document.documentElement.dataset.theme = x;
  localStorage.setItem('theme', x);
  const b = document.querySelector('.top .theme');
  if (b) b.textContent = x === 'dark' ? '☀️' : '🌙';
}
function theme() { return document.documentElement.dataset.theme || 'dark'; }
// lee un color del tema (para dibujar en el canvas)
function color(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }

function lang() { return document.documentElement.dataset.lang; }
// texto según idioma, para lo que escribe el JavaScript
function t(es, en) { return lang() === 'en' ? en : es; }

function both(pair, i) { return `<span class="es">${pair.es[i]}</span><span class="en">${pair.en[i]}</span>`; }

function buildChrome(current) {
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `<a class="logo" href="index.html">📊 <span class="es">Estadística sin miedo</span><span class="en">Fearless Statistics</span></a>
    <div class="sp"></div>
    <div class="langs"><button class="theme" title="Claro / oscuro">🌙</button></div>
    <div class="langs"><button data-l="es">Español</button> <button data-l="en">English</button></div>`;
  document.body.prepend(top);
  top.querySelectorAll('.langs button[data-l]').forEach(b => b.onclick = () => setLang(b.dataset.l));
  top.querySelector('.theme').onclick = () => setTheme(theme() === 'dark' ? 'light' : 'dark');
  setTheme(localStorage.getItem('theme') || 'dark');

  const nav = document.querySelector('nav.methods');
  if (nav) {
    nav.innerHTML = `<h4><span class="es">Métodos</span><span class="en">Methods</span></h4>` + METHODS.map(m =>
      `<a href="${m.id}.html" class="${m.id === current ? 'here' : ''} ${m.ready ? '' : 'soon'}">${m.emoji} ${both(m, 0)}
       ${m.ready ? '' : '<span class="tag"><span class="es">pronto</span><span class="en">soon</span></span>'}</a>`).join('');
  }
  const grid = document.querySelector('.methods-grid');
  if (grid) {
    grid.innerHTML = METHODS.map(m =>
      `<a class="mcard ${m.ready ? '' : 'soon'}" href="${m.id}.html"><div class="emoji">${m.emoji}</div>
       <b>${both(m, 0)}</b><span>${both(m, 1)}</span></a>`).join('');
  }
  const saved = localStorage.getItem('lang');
  setLang(saved || ((navigator.language || 'es').startsWith('es') ? 'es' : 'en'));
}
