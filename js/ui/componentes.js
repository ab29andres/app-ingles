// Trozos de HTML que se repiten en varias pantallas.

function tarjetaHTML(t, retraso = 0) {
  return `
    <article class="tarjeta" style="--c:${t.color}; --d:${retraso}ms">
      <h2>${t.nombre}</h2>
      <p class="es">${t.es}</p>
      <h3>Cuándo se usa</h3>
      <ul>${t.uso.map((u) => `<li>${u}</li>`).join("")}</ul>
      <h3>Estructura</h3>
      <p class="formula">${t.formula}</p>
      <h3>Palabras clave</h3>
      <p class="claves">${t.claves.map((c) => `<span>${c}</span>`).join("")}</p>
      <h3>Ejemplo</h3>
      <p>${t.ejemplo}</p>
      <h3>Fallo típico</h3>
      <p class="error">${t.fallo}</p>
    </article>`;
}

// Filas "tiempo · barra · %"; statsDe(clave) devuelve { ok, total }
function filasTiempos(statsDe, claves) {
  return claves.map((k) => {
    const t = TIEMPOS[k], s = statsDe(k);
    const pct = s.total ? Math.round((s.ok / s.total) * 100) : 0;
    return `
      <div class="fila-tiempo" style="--c:${t.color}">
        <span class="nombre"><span class="punto"></span>${t.nombre}</span>
        <span class="pista-barra"><i data-w="${pct}"></i></span>
        <span class="pct" title="${s.ok} de ${s.total}">${s.total ? pct + "%" : "—"}</span>
      </div>`;
  }).join("");
}

// Las barras crecen desde 0 tras pintarse
function animarBarras(contenedor) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    contenedor.querySelectorAll("[data-w]").forEach((i) => (i.style.width = i.dataset.w + "%"));
  }));
}
