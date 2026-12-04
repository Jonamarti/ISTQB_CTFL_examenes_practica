'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const path=require('node:path');
const datos=require('./fixtures/ciclo-vida.json');
const dir=path.join(__dirname,'..','tema','ctfl','banco');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()) require(path.join(dir,f));
const preguntas=new Map(globalThis.PREGUNTAS.map(q=>[q.id,q]));
for(const f of datos.trazabilidad)test(f.id+' — LO y nivel cognitivo de ciclo de vida, clave única',()=>{
 const q=preguntas.get(f.id);assert.ok(q);
 assert.equal(q.facetas.capitulo,'cap2');
 assert.equal(q.facetas.nivel,f.k);
 assert.ok(q.fuente.includes('FL-'+f.lo+' ('+f.k+')'));
 assert.equal(q.opciones.filter(o=>o.correcta).length,1);
 assert.equal(new Set(q.opciones.map(o=>o.texto)).size,q.opciones.length);
});
test('inventario completo del capítulo 2 y sus diez objetivos',()=>{
 const actual=[...preguntas.values()].filter(q=>q.facetas.capitulo==='cap2').map(q=>q.id).sort();
 assert.deepEqual(actual,datos.trazabilidad.map(x=>x.id).sort());
 assert.deepEqual([...new Set(datos.trazabilidad.map(x=>x.lo))].sort(),datos.objetivos.slice().sort());
});
