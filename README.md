# 📊 Estadística sin miedo · Fearless Statistics

Ideas de estadística y probabilidad de nivel universitario, explicadas para niñas de 13–14 años con animaciones que se pueden tocar. Sin fórmulas: qué hace cada método, por qué funciona, cuándo usarlo y cuándo no. En español e inglés.

University-level statistics and probability ideas, explained for 13–14 year olds with interactive animations. No formulas: what each method does, why it works, when to use it and when not to. In Spanish and English.

**👉 https://nifalconi.github.io/learning-statistics-and-probability/**

## Métodos / Methods

| | Método | Estado |
|---|---|---|
| 🧲 | K-means | ✅ |
| ⚖️ | Promedio y desviación | pronto |
| 🔗 | Correlación | pronto |
| 📏 | Regresión lineal | pronto |
| 🌳 | Árbol de decisión | pronto |
| 🌲 | Random forest | pronto |
| 🆚 | Test A/B | pronto |
| 🎲 | Monte Carlo | pronto |
| 🚌 | Poisson y exponencial | pronto |
| 📈 | Series de tiempo | pronto |

## Agregar un método

1. Copia `kmeans.html` como `<id>.html` y su animación en `assets/<id>.js`.
2. En `assets/site.js`, cambia `ready: false` a `true` para ese método.
3. Todo texto va dos veces: `<span class="es">…</span><span class="en">…</span>`. En JavaScript: `t('español', 'English')`.

Sitio estático, sin dependencias. Para verlo local: `python3 -m http.server` y abrir http://localhost:8000.

Hecho para Niñas Pro.
