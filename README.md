# Práctica CTFL v4.0

Hub de bancos de práctica de QA. El primer tema prepara la certificación **ISTQB Certified
Tester Foundation Level (CTFL) v4.0**, con una **web interactiva** donde puedes
responder, finalizar y revisar cada pregunta con la explicación de por qué cada
opción es correcta o incorrecta.

## Funcionalidades de la web

- **10 conjuntos de práctica libre** de 40 preguntas y **2 simulacros equilibrados** de 40 preguntas. Los conjuntos originales no siguen las cuotas oficiales. Los simulacros independientes sí se validan por capítulo, K y grupos de objetivos (no son exámenes oficiales).
- Soporte de preguntas de **una opción** (radio) y **"Seleccionar DOS opciones"**
  (casillas que validan exactamente 2 respuestas).
- **Nada se revela al responder**: la corrección solo aparece al pulsar
  **Finalizar**.
- Al finalizar: resumen de **correctas / incorrectas / sin responder / totales**,
  porcentaje y desglose por capítulo.
- **Revisión pregunta a pregunta**: se marca en verde la respuesta correcta, en
  rojo las selecciones incorrectas y se explica por qué la correcta es correcta y
  por qué cada incorrecta no lo es.
- **Temporizador opcional** seleccionable (sin temporizador / 60 min / 75 min de extensión del 25 %, si procede).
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

El motor valida ids, opciones, explicaciones, facetas, presets y variantes. El script de blueprint comprueba las referencias al banco, objetivos explícitos, cuotas por grupos LO y diversidad de los simulacros, junto con su reproducción mediante semilla.

Cada simulacro tiene 40 puntos posibles, 26 para aprobar (65 %) y duración nominal de 60 minutos. El generador libre de la web NO aplica estas restricciones. Generación equilibrada reproducible por CLI:

```bash
npm run simulacros -- --cantidad=2 --semilla=mi-estudio
npm run simulacros -- --cantidad=10 --diagnostico
```

La segunda orden muestra déficits por grupos y LO sin inventar cobertura. La primera devuelve IDs en JSON; los dos simulacros fijos están disponibles en la web al construir esta rama. Comparten banco con la práctica libre; no garantizan preguntas inéditas. Integrar el generador equilibrado en la interfaz es un trabajo posterior (#4).

### Regenerar los `.txt`

Los doce `EXAMEN_PRACTICA_N.txt` se generan desde `tema/ctfl/` para evitar divergencias:

```bash
node scripts/generar-txt.js
```

## Estructura

```
tema/ctfl/
├─ config.js                 → facetas, grupos y presets
├─ blueprint.json            → catálogo de grupos LO, K y cuotas
└─ banco/examen-NN.js        → datos de cada examen
sitio/index.html             → índice fuente del hub
web/                         → salida generada e ignorada
scripts/
├─ blueprint.js              → validación de presets y reproducibilidad
├─ ctfl-blueprint.js          → diagnóstico y selección con semilla
├─ copiar-indice.js          → añade el índice a la salida
└─ generar-txt.js            → genera los .txt desde el banco
EXAMEN_PRACTICA_N.txt        → exámenes en texto plano (mismos contenidos)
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
