'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const path=require('node:path');
const datos=require('./fixtures/herramientas.json');
const dir=path.join(__dirname,'..','tema','ctfl','banco');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()) require(path.join(dir,f));
const preguntas=new Map(globalThis.PREGUNTAS.map(q=>[q.id,q]));
for(const f of datos.trazabilidad)test(f.id+' — LO, nivel cognitivo y cardinalidad de respuesta',()=>{
 const q=preguntas.get(f.id);assert.ok(q);
 assert.equal(q.facetas.capitulo,f.cap);
 assert.equal(q.facetas.nivel,f.k);
 assert.ok(q.fuente.includes('FL-'+f.lo+' ('+f.k+')'));
 assert.equal(q.seleccionar??1,f.seleccionar);
 assert.equal(q.opciones.filter(o=>o.correcta).length,f.seleccionar);
 assert.equal(new Set(q.opciones.map(o=>o.texto)).size,q.opciones.length);
 if(f.seleccionar===2)assert.match(q.enunciado,/Seleccionar DOS opciones/);
});
test('inventario completo del capítulo 6 y sus dos objetivos',()=>{
 const actual=[...preguntas.values()].filter(q=>q.facetas.capitulo==='cap6').map(q=>q.id).sort();
 assert.deepEqual(actual,datos.trazabilidad.map(x=>x.id).sort());
 assert.deepEqual([...new Set(datos.trazabilidad.map(x=>x.lo))].sort(),datos.objetivos.slice().sort());
});
test('banco completo: 400 IDs, referencias a objetivos, capítulo, K y cardinalidad coherentes',()=>{
 assert.equal(globalThis.PREGUNTAS.length,400);
 assert.equal(preguntas.size,400);
 assert.deepEqual([...preguntas.keys()].sort(),datos.inventario.map(x=>x.id).sort());
 for(const f of datos.inventario){
   const q=preguntas.get(f.id);
   assert.equal(q.facetas.capitulo,f.cap);
   assert.equal(q.facetas.nivel,f.k);
   assert.ok(q.fuente.includes('FL-'+f.lo+' ('+f.k+')'));
   assert.equal(q.opciones.filter(o=>o.correcta).length,f.seleccionar);
 }
});
