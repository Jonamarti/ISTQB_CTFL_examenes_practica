'use strict';

const fs = require('fs');
const path = require('path');
require(path.join(__dirname, '..', 'tema', 'ctfl', 'config.js'));
const dir = path.join(__dirname, '..', 'tema', 'ctfl', 'banco');
for (const archivo of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) require(path.join(dir, archivo));

const porId = new Map(globalThis.PREGUNTAS.map((p) => [p.id, p]));
const oficial = { cap1: 7, cap2: 6, cap3: 5, cap4: 16, cap5: 5, cap6: 1 };
const practicaA = { cap1: 7, cap2: 6, cap3: 5, cap4: 10, cap5: 9, cap6: 3 };
const practicaB = { cap1: 7, cap2: 6, cap3: 5, cap4: 9, cap5: 10, cap6: 3 };
let errores = 0;
for (const preset of globalThis.TEMA.presets) {
  const numero = Number(preset.id.match(/\d+/)[0]);
  const esperado = [4, 5, 6].includes(numero) ? oficial : [2, 3].includes(numero) ? practicaB : practicaA;
  const conteo = {};
  for (const id of preset.ids) {
    const p = porId.get(id);
    if (p) conteo[p.facetas.capitulo] = (conteo[p.facetas.capitulo] || 0) + 1;
  }
  if (preset.ids.length !== 40) { console.error(`${preset.id}: debe tener 40 ids`); errores++; }
  for (const [cap, n] of Object.entries(esperado)) if ((conteo[cap] || 0) !== n) {
    console.error(`${preset.id}: ${cap} debe tener ${n}; tiene ${conteo[cap] || 0}`); errores++;
  }
}
if (errores) process.exit(1);
console.log(`Blueprint correcto: ${globalThis.TEMA.presets.length} presets de 40 preguntas.`);
