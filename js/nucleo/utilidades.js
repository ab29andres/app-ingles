// Funciones pequeñas que usa toda la app.

const $ = (id) => document.getElementById(id);

const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];

function barajar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Normaliza una respuesta escrita para compararla
const norm = (x) => x.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();

const escapar = (x) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
