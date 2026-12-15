// Efectos para premiar al usuario: animaciones, avisos, "+XP", confeti y sonido.

// Reinicia una animación CSS aunque ya se haya usado
function animar(el, clase) {
  el.classList.remove("entrar", "temblar", "pop");
  void el.offsetWidth;
  el.classList.add(clase);
}

let temporizadorToast;
function toast(texto) {
  const t = $("toast");
  t.textContent = texto;
  t.classList.add("ver");
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => t.classList.remove("ver"), 2400);
}

// Texto que sube y se desvanece encima de un elemento
function flotar(texto, el) {
  const r = el.getBoundingClientRect();
  const f = document.createElement("span");
  f.className = "flotante";
  f.textContent = texto;
  f.style.left = r.left + r.width / 2 + "px";
  f.style.top = r.top - 10 + "px";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}

function celebrarRacha() {
  animar($("chipRacha"), "pop");
  const r = datos.racha;
  if (r === 3) toast("🔥 ¡3 seguidas!");
  else if (r === 5) { toast("🔥🔥 ¡Racha de 5!"); confeti(80); }
  else if (r >= 10 && r % 5 === 0) { toast(`🔥🔥🔥 ¡Racha de ${r}! Imparable`); confeti(160); }
}

// ---------- Confeti ----------

const lienzo = $("confeti");
const ctx = lienzo.getContext("2d");
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const COLORES_CONFETI = ["#6d5efc", "#c04cf0", "#f97316", "#facc15", "#22c55e", "#0ea5e9", "#ec4899"];
let piezas = [];

function confeti(n = 140) {
  if (sinMovimiento) return;
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
  const arrancar = !piezas.length;
  for (let i = 0; i < n; i++) {
    piezas.push({
      x: innerWidth / 2 + (Math.random() - 0.5) * 240,
      y: innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 15 - 5,
      t: Math.random() * 7 + 5,
      c: azar(COLORES_CONFETI),
      giro: Math.random() * 6,
      vg: (Math.random() - 0.5) * 0.35,
    });
  }
  if (arrancar) requestAnimationFrame(pasoConfeti);
}

function pasoConfeti() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  piezas.forEach((p) => {
    p.vy += 0.38;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.giro += p.vg;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.giro);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.t / 2, -p.t / 4, p.t, p.t / 2);
    ctx.restore();
  });
  piezas = piezas.filter((p) => p.y < lienzo.height + 30);
  if (piezas.length) requestAnimationFrame(pasoConfeti);
  else ctx.clearRect(0, 0, lienzo.width, lienzo.height);
}

// ---------- Sonido (generado, sin archivos) ----------

const NOTAS = { bien: [660, 880], mal: [220, 165], nivel: [523, 659, 784, 1047] };
let audio;

function sonar(tipo) {
  if (!datos || !datos.sonido) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    NOTAS[tipo].forEach((f, i) => {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = tipo === "mal" ? "triangle" : "sine";
      o.frequency.value = f;
      const t0 = audio.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
      o.connect(g).connect(audio.destination);
      o.start(t0);
      o.stop(t0 + 0.3);
    });
  } catch {}
}
