# Curso de Inglés B2 — Aprende Inglés

Curso web estático de inglés B2 (MCER) creado por **Rubén Muñoz**. HTML, CSS y JavaScript puros: sin dependencias, sin proceso de build y pensado para GitHub Pages.

> Historial: paquete original generado el 2025-08-08 (proyecto "Curso_B2"). Rediseño de estructura, rutas y accesibilidad iniciado el 2026-08-30 en la rama `rediseño-web`.

## Estructura

- `index.html` — Portada del curso con menú lateral.
- `modulo1/` — Introducción + test diagnóstico con listening (Web Speech API) y transcript para repaso.
- `modulo2/` — Gramática B2 con ejemplos bilingües, audios TTS del navegador y ejercicios.
- `assets/css/` — Hoja de estilos (`styles.css`).
- `assets/js/` — `app.js` (enlace activo del menú y voz TTS). En fases siguientes: motor de quiz y datos de preguntas.
- `assets/img/` — Logotipo (`logo.svg`).
- `assets/audio/` — Efectos de sonido (`beep.wav`, feedback del quiz).
- `404.html` — Página de error para GitHub Pages.
- `.nojekyll` — Desactiva el procesado Jekyll en Pages (sitio 100 % estático).

## Ejecutar en local

Abre `index.html` en un navegador moderno o sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8080
# o
npx serve .
```

Visita la URL que indique el servidor (por ejemplo `http://localhost:8080`).

## Publicar (GitHub Pages)

1. En el repositorio: **Settings → Pages**.
2. Source: **Deploy from a branch**.
3. Branch: **main**, carpeta **/(root)**. Guardar.

Todas las rutas del sitio son relativas, así que funciona igual en local y en la subruta del proyecto: `https://rumuva.github.io/Aprende-Ingl-s-/`.

## Accesibilidad

- Enlace de salto al contenido, estado activo con `aria-current` y textos alternativos descriptivos.
- El TTS usa la voz del navegador (preferencia en-GB) y puede detenerse; los controles indican su acción con texto.
- Estilos de impresión para exportar cualquier página a PDF con Ctrl/Cmd + P.

## Autor y branding

- Autor: **Rubén Muñoz**
- Paleta: azul/blanco profesional (`#0f4c81`).
- Logotipo editable en `assets/img/logo.svg`.
