// Progreso del usuario (XP, racha, aciertos por tiempo, meta diaria).
// Se guarda en el navegador, separado por cuenta.

const META = 20;      // aciertos diarios
const XP_NIVEL = 200; // XP por nivel

let datos = null;
let claveDatos = "";

const hoy = () => new Date().toISOString().slice(0, 10);
const nivelDe = (xp) => Math.floor(xp / XP_NIVEL) + 1;

function cargarDatos(usuarioId) {
  claveDatos = "appingles:" + usuarioId;
  let guardado = {};
  try {
    // "appingles" es la clave de la versión anterior, sin cuentas
    const crudo = localStorage.getItem(claveDatos) ?? (usuarioId === "invitado" ? localStorage.getItem("appingles") : null);
    guardado = JSON.parse(crudo) || {};
  } catch {}
  datos = Object.assign({ xp: 0, racha: 0, mejor: 0, stats: {}, dia: hoy(), hoyOk: 0, sonido: true }, guardado);
  if (datos.dia !== hoy()) { datos.dia = hoy(); datos.hoyOk = 0; }
}

function guardarDatos() {
  try { localStorage.setItem(claveDatos, JSON.stringify(datos)); } catch {}
}

// Apunta una respuesta y devuelve lo que hay que celebrar
function registrarRespuesta(tiempo, ok) {
  const s = (datos.stats[tiempo] ||= { ok: 0, total: 0 });
  s.total++;
  const resultado = { ganado: 0, subeNivel: false, metaCumplida: false };
  if (ok) {
    s.ok++;
    datos.racha++;
    datos.mejor = Math.max(datos.mejor, datos.racha);
    datos.hoyOk++;
    const nivelAntes = nivelDe(datos.xp);
    resultado.ganado = 10 + Math.min(datos.racha - 1, 10); // la racha da puntos extra
    datos.xp += resultado.ganado;
    resultado.subeNivel = nivelDe(datos.xp) > nivelAntes;
    resultado.metaCumplida = datos.hoyOk === META;
  } else {
    datos.racha = 0;
  }
  guardarDatos();
  return resultado;
}

// Tiempos con menos del 70 % de aciertos (mínimo 5 respuestas)
function tiemposDebiles() {
  return Object.keys(TIEMPOS).filter((k) => {
    const s = datos.stats[k];
    return s && s.total >= 5 && s.ok / s.total < 0.7;
  });
}
