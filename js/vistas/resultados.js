// Pantalla final: nota, aciertos por tiempo y repaso de fallos.

const CIRCUNFERENCIA_NOTA = 439.8; // 2π · 70

function terminar() {
  pararReloj();
  const total = q.historial.length;
  const pct = total ? Math.round((q.aciertos / total) * 100) : 0;
  ir("resultados");

  pintarNota(pct);
  $("mensaje").textContent =
    pct >= 90 ? "¡Brillante! 🌟" : pct >= 70 ? "¡Muy bien! 💪" : pct >= 50 ? "Vas por buen camino 🙂" : "¡Sigue practicando, tú puedes! 📚";
  $("resumen").textContent = `${q.aciertos} de ${total} correctas` + (q.cfg.examen ? ` · ${tiempoSesion()}` : "");

  const porTiempo = {};
  q.historial.forEach(({ p, ok }) => {
    const s = (porTiempo[p.t] ||= { ok: 0, total: 0 });
    s.total++;
    if (ok) s.ok++;
  });
  $("desglose").innerHTML = filasTiempos((k) => porTiempo[k], Object.keys(TIEMPOS).filter((k) => porTiempo[k]));
  animarBarras($("desglose"));

  pintarFallos(q.historial.filter((h) => !h.ok));

  if (pct >= 70) { confeti(pct >= 90 ? 260 : 150); sonar("nivel"); }
  $("repetir").onclick = () => empezar(q.cfg);
}

function pintarNota(pct) {
  const anillo = $("notaAnillo");
  anillo.style.stroke = pct >= 70 ? "#22c55e" : pct >= 50 ? "#f59e0b" : "#ef4444";
  anillo.style.strokeDashoffset = CIRCUNFERENCIA_NOTA;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    anillo.style.strokeDashoffset = CIRCUNFERENCIA_NOTA * (1 - pct / 100);
  }));
  contar($("nota"), pct);
}

function pintarFallos(fallos) {
  $("errores").innerHTML = fallos.length
    ? `<h3>Repasa tus fallos</h3>` + fallos.map(({ p, respuesta }) => `
        <div class="error-item">
          <div class="frase-err">${p.antes}<span class="ok">${p.correcta}</span>${p.despues}</div>
          <div>Tu respuesta: <s>${escapar(respuesta)}</s> · ${TIEMPOS[p.t].nombre}</div>
          <div class="texto-suave">${p.razon}</div>
        </div>`).join("")
    : "";
}

// Cuenta de 0 a "hasta" en un segundo
function contar(el, hasta) {
  const inicio = performance.now();
  const paso = (ahora) => {
    const f = Math.min(1, (ahora - inicio) / 1000);
    el.textContent = Math.round(hasta * (1 - Math.pow(1 - f, 3)));
    if (f < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
