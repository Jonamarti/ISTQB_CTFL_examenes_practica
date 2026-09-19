'use strict';

/**
 * Genera los EXÁMENES .txt a partir de los presets y el banco de tema/ctfl.
 * para evitar divergencias entre la web y los textos planos.
 *
 * Las letras son las del orden declarado; la web baraja las opciones.
 */

const fs = require('fs');
const path = require('path');

const ANCHO = 100;
function loadExamenes() {
  const raiz = path.join(__dirname, '..');
  require(path.join(raiz, 'tema', 'ctfl', 'config.js'));
  const dir = path.join(raiz, 'tema', 'ctfl', 'banco');
  const archivos = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort();
  for (const archivo of archivos) {
    require(path.join(dir, archivo));
  }
  const porId = new Map(globalThis.PREGUNTAS.map((p) => [p.id, p]));
  return globalThis.TEMA.presets.map((preset) => ({
    id: preset.id,
    titulo: preset.titulo,
    duracionRecomendada: 60,
    preguntas: preset.ids.map((id, i) => {
      const p = porId.get(id);
      return { ...p, numero: i + 1, capitulo: Number(p.facetas.capitulo.slice(3)), nivel: p.facetas.nivel,
        opciones: p.opciones.map((op, j) => ({ ...op, letra: String.fromCharCode(97 + j) })) };
    })
  }));
}

function envolver(texto, ancho, sangria) {
  const palabras = texto.replace(/\s+/g, ' ').trim().split(' ');
  const lineas = [];
  let actual = '';
  for (const palabra of palabras) {
    if (actual === '') {
      actual = palabra;
    } else if ((actual + ' ' + palabra).length <= ancho) {
      actual += ' ' + palabra;
    } else {
      lineas.push(actual);
      actual = palabra;
    }
  }
  if (actual !== '') lineas.push(actual);
  return lineas.length > 1
    ? lineas[0] + '\n' + lineas.slice(1).map((l) => ' '.repeat(sangria) + l).join('\n')
    : texto;
}

function numeroExamen(id) {
  return id.replace('examen-', '');
}

function generar(examen) {
  const n = numeroExamen(examen.id);
  const titulo = examen.titulo || `EXAMEN DE PRÁCTICA ${n}`;
  let out = '';

  const separador = '='.repeat(79);

  out += separador + '\n';
  out += titulo + ' - CTFL v4.0\n';
  out += separador + '\n';
  out += 'Instrucciones: 40 preguntas, 1 punto cada una.\n';
  out += 'Duración recomendada: ' + (examen.duracionRecomendada || 60) + ' minutos.\n';
  out += 'Seleccione UNA opción salvo que se indique "Seleccionar DOS opciones".\n';
  out += 'Nota: la web baraja las opciones; las letras de este documento corresponden al orden impreso.\n';
  out += '\n';
  out += separador + '\n';
  out += 'PREGUNTAS\n';
  out += separador + '\n';
  out += '\n';

  for (const p of examen.preguntas) {
    out += `Pregunta ${String(p.numero).padStart(2, '0')} (Cap${p.capitulo} - ${p.nivel})\n`;
    out += envolver(p.enunciado, ANCHO, 0) + '\n';
    for (const op of p.opciones) {
      out += `${op.letra}) ${envolver(op.texto, ANCHO - 4, 3)}\n`;
    }
    out += '\n';
  }

  out += separador + '\n';
  out += `RESPUESTAS - ${titulo}\n`;
  out += separador + '\n';
  out += '\n';

  for (const p of examen.preguntas) {
    const correctas = p.opciones.filter((op) => op.correcta).map((op) => op.letra).join(', ');
    const nota = p.nota ? '  (' + p.nota + ')' : '';
    out += `${String(p.numero).padStart(2, '0')}: ${correctas}${nota}\n`;
  }

  return out;
}

function main() {
  const examenes = loadExamenes();
  if (examenes.length === 0) {
    console.error('No hay exámenes que generar.');
    process.exit(1);
  }
  let escritos = 0;
  for (const examen of examenes) {
    const destino = path.join(__dirname, '..', `EXAMEN_PRACTICA_${numeroExamen(examen.id)}.txt`);
    fs.writeFileSync(destino, generar(examen), 'utf8');
    console.log(`Generado: ${path.basename(destino)}`);
    escritos++;
  }
  console.log(`\n${escritos} archivo(s) TXT generado(s).`);
}

main();
