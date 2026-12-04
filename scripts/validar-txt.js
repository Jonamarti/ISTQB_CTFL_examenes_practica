'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const raiz = path.join(__dirname,'..');
require(path.join(raiz,'tema','ctfl','config.js'));
const dir = path.join(raiz,'tema','ctfl','banco');
for (const archivo of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) require(path.join(dir,archivo));
const porId = new Map(globalThis.PREGUNTAS.map(q => [q.id,q]));
let total = 0;
const normalizar = s => s.replace(/\s+/g,' ').trim();
for (const preset of globalThis.TEMA.presets) {
  const fichero = path.join(raiz,'EXAMEN_PRACTICA_'+preset.id.replace('examen-','')+'.txt');
  const contenido = fs.readFileSync(fichero,'utf8');
  const [enunciados,respuestas] = contenido.split(/^RESPUESTAS - /m);
  assert.ok(respuestas,preset.id+': falta sección de respuestas');
  const bloques = [...enunciados.matchAll(/^Pregunta (\d\d) \([^\n]+\)\n([\s\S]*?)(?=^Pregunta \d\d \(|^={79}$|(?![\s\S]))/gm)];
  const claves = [...respuestas.matchAll(/^(\d\d): ([a-h](?:, [a-h])*)/gm)];
  assert.equal(bloques.length,preset.ids.length,preset.id+': preguntas');
  assert.equal(claves.length,preset.ids.length,preset.id+': claves');
  preset.ids.forEach((id,i) => {
    const q = porId.get(id);
    const n = String(i+1).padStart(2,'0');
    assert.equal(bloques[i][1],n);
    assert.equal(claves[i][1],n);
    let esperado = normalizar(q.enunciado + '\n' + q.opciones.map((op,j) => String.fromCharCode(97+j)+') '+op.texto).join('\n'));
    assert.equal(normalizar(bloques[i][2]),esperado,id+': enunciado/opciones');
    assert.equal(claves[i][2],q.opciones.flatMap((op,j) => op.correcta ? [String.fromCharCode(97+j)] : []).join(', '),id+': clave');
    total++;
  });
}
console.log('TXT generados: '+globalThis.TEMA.presets.length+' exámenes, '+total+' preguntas y claves verificadas.');
