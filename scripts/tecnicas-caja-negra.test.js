'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

// CTFL 4.0 ES V01.01, 4.2.1 (p.47) y 4.2.2 (p.48).
// Modelo B, Answers v1.6, pregunta 21 (p.25): el extremo del dominio 0
// y su vecino 1 también se incluyen cuando el dominio es acotado.
// Oráculo para tres particiones contiguas de enteros. No generaliza a
// dominios continuos ni a requisitos con más de tres particiones.
function frontera(particiones, tres) {
  const puntos = new Set();
  for (const [min, max] of particiones) {
    for (const limite of [min, max]) {
      if (!Number.isFinite(limite)) continue;
      for (const v of tres ? [limite - 1, limite, limite + 1] : [limite]) {
        if (particiones.some(([a,b]) => a <= v && v <= b)) puntos.add(v);
      }
    }
  }
  return [...puntos].sort((a,b) => a-b);
}

function peMinima(particiones, valores) {
  return valores.length === particiones.length &&
    valores.every(v => Number.isInteger(v)) &&
    particiones.every(([min,max]) => valores.some(v => min <= v && v <= max));
}

function interpretar(texto) {
  assert.match(texto, /^-?\d+(, -?\d+)*$/);
  const valores = texto.split(', ').map(Number);
  assert.equal(new Set(valores).size, valores.length, 'Valores repetidos');
  return valores.sort((a,b) => a-b);
}

function iguales(x,y) {
  return x.length === y.length && x.every((v,i) => v === y[i]);
}

test('dominio entero sin extremos adicionales: PE, AVF-2 y AVF-3', () => {
  const p = [[-Infinity,0],[1,100],[101,Infinity]];
  assert.ok(peMinima(p,[0,50,101]));
  assert.ok(!peMinima(p,[0,1,100,101]));
  assert.deepEqual(frontera(p,false),[0,1,100,101]);
  assert.deepEqual(frontera(p,true),[-1,0,1,2,99,100,101,102]);
});

test('dominio acotado: extremos y vecinos sin salir del dominio', () => {
  const p = [[0,2],[3,7],[8,10]];
  assert.deepEqual(frontera(p,false),[0,2,3,7,8,10]);
  assert.deepEqual(frontera(p,true),[0,1,2,3,4,6,7,8,9,10]);
});

test('partición de un solo elemento y vecinos solapados: deduplicar', () => {
  const p = [[-Infinity,4],[5,5],[6,Infinity]];
  assert.deepEqual(frontera(p,false),[4,5,6]);
  assert.deepEqual(frontera(p,true),[3,4,5,6,7]);
  assert.ok(peMinima(p,[1,5,9]));
});

const rangos = [
  [
    1,
    100,
    null,
    null
  ],
  [
    18,
    65,
    null,
    null
  ],
  [
    -10,
    40,
    null,
    null
  ],
  [
    10,
    50,
    null,
    null
  ],
  [
    18,
    65,
    0,
    100
  ],
  [
    100,
    500,
    null,
    null
  ],
  [
    -5,
    25,
    null,
    null
  ],
  [
    20,
    80,
    null,
    null
  ],
  [
    30,
    90,
    null,
    null
  ],
  [
    -50,
    50,
    null,
    null
  ]
];
const dir = path.join(__dirname,'..','tema','ctfl','banco');
for (const archivo of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) require(path.join(dir,archivo));
const preguntas = new Map(globalThis.PREGUNTAS.map(q => [q.id,q]));

rangos.forEach(([a,b,lo,hi],i) => {
  const p = [[lo ?? -Infinity,a-1],[a,b],[b+1,hi ?? Infinity]];
  for (const n of [20,21,22]) {
    const id = 'ctfl-e'+String(i+1).padStart(2,'0')+'-q'+n;
    test(id+' tiene una única clave matemáticamente válida y mínima', () => {
      const q = preguntas.get(id);
      assert.ok(q);
      assert.ok(q.enunciado.includes('válido de '+a+' a '+b+' inclusive'));
      assert.ok(q.enunciado.includes(lo === null ? 'sin límites adicionales' : 'No recibe entradas fuera de 0 a 100'));
      assert.equal(q.facetas.nivel,'K3');
      assert.match(q.fuente,n===20 ? /FL-4\.2\.1/ : /FL-4\.2\.2/);
      const valida = n===20 ? v => peMinima(p,v) : v => iguales(v,frontera(p,n===22));
      const opciones = q.opciones.map(o => ({o, valida: valida(interpretar(o.texto))}));
      assert.equal(opciones.filter(x => x.valida).length,1,'Debe existir exactamente una opción mínima válida');
      for (const x of opciones) assert.equal(Boolean(x.o.correcta),x.valida,x.o.texto);
    });
  }
});
