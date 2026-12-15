// Servidor local sin dependencias: Firebase Auth necesita http://localhost, no file://
// Uso: node servidor.js  (o doble clic en iniciar.bat)

const http = require("http");
const fs = require("fs");
const path = require("path");

const PUERTO = 5500;
const RAIZ = __dirname;
const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const URL_APP = `http://localhost:${PUERTO}`;
const abrirNavegador = () => require("child_process").exec(`start "" ${URL_APP}`);

const servidor = http.createServer((req, res) => {
  const ruta = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const archivo = path.join(RAIZ, ruta === "/" ? "index.html" : ruta);
  if (!archivo.startsWith(RAIZ)) {
    res.writeHead(403);
    return res.end();
  }
  fs.readFile(archivo, (err, contenido) => {
    if (err) {
      res.writeHead(404);
      return res.end("No encontrado");
    }
    res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(contenido);
  });
});

// Si ya estaba abierta (puerto ocupado), solo abre el navegador
servidor.on("error", (err) => {
  if (err.code !== "EADDRINUSE") throw err;
  console.log(`La app ya estaba abierta en ${URL_APP}`);
  abrirNavegador();
  setTimeout(() => process.exit(0), 1500);
});

servidor.listen(PUERTO, "127.0.0.1", () => {
  console.log(`App Inglés en ${URL_APP}`);
  console.log("No cierres esta ventana mientras uses la app.");
  abrirNavegador();
});
