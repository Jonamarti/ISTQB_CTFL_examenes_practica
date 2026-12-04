'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const path=require('node:path');
const datos=require('./fixtures/colaboracion.json');
const dir=path.join(__dirname,'..','tema','ctfl','banco');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()) require(path.join(dir,f));
const preguntas=new Map(globalThis.PREGUNTAS.map(q=>[q.id,q]));

// Verifica la correspondencia exacta condición-resultado respecto al modelo
// de criterios acordados y comprueba que no duplica un criterio ya cubierto.
// No es un comprobador semántico de lenguaje natural ni un oráculo general de ATDD.
function casoPendiente(modelo,opcion){
  const [entrada,resultado,...resto]=opcion.split(' → ');
  assert.equal(resto.length,0);
  assert.ok(entrada&&resultado);
  const coincidencias=modelo.criteria.map(([c,r],i)=>({c,r,i})).filter(x=>x.c===entrada);
  assert.ok(coincidencias.length<=1,'Criterios ambiguos en el modelo');
  if(coincidencias.length!==1)return false;
  const {i,r}=coincidencias[0];
  return !modelo.done.includes(i)&&r===resultado;
}
for(const f of datos.modelos)test(f.id+' — caso DGPA de criterio pendiente y respuesta única',()=>{
  const q=preguntas.get(f.id);assert.ok(q);
  assert.equal(q.enunciado,f.stem,'Revisar modelo y enunciado juntos');
  assert.equal(q.opciones.filter(o=>casoPendiente(f,o.texto)).length,1);
  q.opciones.forEach(o=>assert.equal(Boolean(o.correcta),casoPendiente(f,o.texto),o.texto));
});
test('DGPA: descarta duplicado, resultado incorrecto y criterio fuera de alcance',()=>{
  const f={criteria:[['A','OK'],['B','error']],done:[0]};
  assert.equal(casoPendiente(f,'A → OK'),false);
  assert.equal(casoPendiente(f,'B → OK'),false);
  assert.equal(casoPendiente(f,'C → OK'),false);
  assert.equal(casoPendiente(f,'B → error'),true);
});
for(const f of datos.trazabilidad)test(f.id+' — trazabilidad del capítulo 4',()=>{
  const q=preguntas.get(f.id);assert.ok(q);
  assert.equal(q.facetas.capitulo,'cap4');
  assert.equal(q.facetas.nivel,f.k);
  assert.ok(q.fuente.includes('FL-'+f.lo+' ('+f.k+')'));
  assert.equal(q.opciones.filter(o=>o.correcta).length,1);
});
test('inventario completo del capítulo 4 y cobertura de sus 14 LO',()=>{
  const actual=[...preguntas.values()].filter(q=>q.facetas.capitulo==='cap4').map(q=>q.id).sort();
  assert.deepEqual(actual,datos.trazabilidad.map(x=>x.id).sort());
  assert.deepEqual([...new Set(datos.trazabilidad.map(x=>x.lo))].sort(),datos.objetivos.slice().sort());
});
