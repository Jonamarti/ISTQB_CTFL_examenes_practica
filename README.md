# Práctica CTFL v4.0

Hub de bancos de práctica de QA. El primer tema prepara la certificación **ISTQB Certified
Tester Foundation Level (CTFL) v4.0**, con una **web interactiva** donde puedes
responder, finalizar y revisar cada pregunta con la explicación de por qué cada
opción es correcta o incorrecta.

## Funcionalidades de la web

- **10 exámenes de práctica** de 40 preguntas cada uno, con la distribución
  oficial por capítulos y niveles K (K1/K2/K3).
- Soporte de preguntas de **una opción** (radio) y **"Seleccionar DOS opciones"**
  (casillas que validan exactamente 2 respuestas).
- **Nada se revela al responder**: la corrección solo aparece al pulsar
  **Finalizar**.
- Al finalizar: resumen de **correctas / incorrectas / sin responder / totales**,
  porcentaje y desglose por capítulo.
- **Revisión pregunta a pregunta**: se marca en verde la respuesta correcta, en
  rojo las selecciones incorrectas y se explica por qué la correcta es correcta y
  por qué cada incorrecta no lo es.
- **Temporizador opcional** seleccionable (sin temporizador / 60 min / 75 min).
- **Autoguardado** (localStorage): si cierras la pestaña, retomas donde estabas.
- Generador de exámenes a medida por capítulo y nivel K, historial y repaso de falladas.
- **HTML+CSS+JS estático** generado con `quiz-engine`.

## Cómo usar

### Localmente
Ejecuta `npm install && npm run build` y abre `web/index.html` en cualquier
navegador. `web/` es salida generada y no se versiona.

### En línea (GitHub Pages)
El repositorio incluye un workflow de GitHub Actions que publica la web
automáticamente en GitHub Pages.

## Tests de validación de datos

El workflow de CI (`.github/workflows/validacion.yaml`) valida la integridad de
los datos en cada push/PR. También puedes ejecutarlo localmente:

```bash
npm install
npm test
```

El motor valida ids, opciones, explicaciones, facetas, presets y variantes. El
script propio de blueprint comprueba los 40 ids y el peso por capítulo de cada examen.

### Regenerar los `.txt`

Los diez `EXAMEN_PRACTICA_N.txt` se generan desde `tema/ctfl/` para evitar divergencias:

```bash
node scripts/generar-txt.js
```

## Estructura

```
tema/ctfl/
├─ config.js                 → facetas, grupos y presets
└─ banco/examen-NN.js        → datos de cada examen
sitio/index.html             → índice fuente del hub
web/                         → salida generada e ignorada
scripts/
├─ blueprint.js              → pesos por capítulo
├─ copiar-indice.js          → añade el índice a la salida
└─ generar-txt.js            → genera los .txt desde el banco
EXAMEN_PRACTICA_N.txt        → exámenes en texto plano (mismos contenidos)
SINTESIS_CTFL_v4.0.md        → resumen del temario usado para las explicaciones
```

## Licencia y reconocimiento de propiedad intelectual

Este proyecto se publica bajo **licencia MIT** (ver `LICENSE`).

**ISTQB** es el propietario de la propiedad intelectual del syllabus, las marcas
registradas y los materiales oficiales de sus exámenes, incluidos los exámenes
de muestra. Los exámenes de práctica de este repositorio son **material original
con fines educativos**, generados a partir del programa de estudio público CTFL
v4.0 y tomando como referencia exámenes oficiales resueltos y material de
estudio oficial como guía para redactarla. **No se redistribuye material oficial
de ISTQB en este repositorio**, y este proyecto **no está afiliado, respaldado
ni certificado por ISTQB**.
