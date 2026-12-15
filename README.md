# App Inglés · Tiempos verbales

Web para aprender cuándo usar cada tiempo verbal en inglés: guía, asistente «¿Qué tiempo uso?» y ejercicios generados al momento (más de 6.000 combinaciones), con cuentas de usuario y progreso guardado por cuenta.

<p align="center"><img src="docs/captura.png" alt="Pantalla de inicio de App Inglés" width="480"></p>

**Probarla:** https://ab29andres.github.io/app-ingles/ (el modo invitado funciona sin cuenta).

**Tecnología:** HTML, CSS y JavaScript sin frameworks (módulos por capas: datos, núcleo, UI y vistas) · Firebase Authentication (registro, verificación de correo y recuperación de contraseña) · `localStorage` para el progreso · servidor local en Node.js sin dependencias.

## Cómo abrirla

Doble clic en `iniciar.bat`: arranca un servidor local y abre `http://localhost:5500`.
(Hace falta Node.js. Con doble clic en `index.html` también funciona, pero solo en modo invitado.)

## Estructura

```
appingles/
├── index.html              todas las pantallas
├── servidor.js / iniciar.bat   servidor local
├── css/
│   ├── base.css            colores, barra superior, botones y controles
│   ├── login.css           iniciar sesión y verificar correo
│   ├── inicio.css          pantalla de inicio y progreso
│   ├── guia.css            guía y "¿Qué tiempo uso?"
│   ├── quiz.css            preguntas y resultados
│   └── efectos.css         animaciones, avisos y confeti
└── js/
    ├── config/firebase-config.js   claves de Firebase
    ├── datos/              contenido: tiempos, árbol, piezas de los ejercicios
    ├── nucleo/             lógica sin pantalla: generador, progreso, cuentas
    ├── ui/                 navegación, componentes y efectos
    ├── vistas/             una por pantalla
    └── main.js             arranque y sesión
```

Para añadir ejercicios: más verbos en `VERBOS` o frases en `MARCOS` (`js/datos/ejercicios.js`).

## Activar el inicio de sesión por correo (Firebase, gratis)

1. Entra en <https://console.firebase.google.com> con tu cuenta de Google → **Crear un proyecto** (sin Google Analytics, no hace falta).
2. Menú **Compilación → Authentication → Comenzar** → pestaña **Método de acceso** → **Correo electrónico/contraseña** → Habilitar → Guardar.
3. Engranaje ⚙️ → **Configuración del proyecto** → abajo, **Tus apps** → icono web `</>` → pon un nombre → **Registrar app**.
4. Copia los valores de `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `appId`) en `js/config/firebase-config.js`.
5. (Opcional) **Authentication → Plantillas**: cambia el idioma de los correos a español y el nombre del remitente.
6. Abre la app con `iniciar.bat` y crea una cuenta.

Firebase envía los correos desde `noreply@<tu-proyecto>.firebaseapp.com`:

- al crear la cuenta, uno para **verificar el correo** (hay que abrirlo antes de poder entrar);
- con "¿Olvidaste tu contraseña?", uno para **cambiarla**.

Si no llegan, mira en spam. La lista de usuarios está en **Authentication → Usuarios**.

El progreso se guarda en el navegador, separado por cuenta.
