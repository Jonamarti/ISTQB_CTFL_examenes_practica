'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const path=require('node:path');
const datos=require('./fixtures/gestion-pruebas.json');
const dir=path.join(__dirname,'..','tema','ctfl','banco');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()) require(path.join(dir,f));
const preguntas=new Map(globalThis.PREGUNTAS.map(q=>[q.id,q]));
const decimal=s=>Number(s.replace(',','.'));
const redondear=n=>Math.round((n+Number.EPSILON)*100)/100;
function resolver(f) {
  if(f.formula==='risk') return f.type==='level'?f.prob*f.impact/100:100*f.level/f.prob;
  if(f.type==='ratio')return f.dev/f.d*f.t;
  if(f.type==='mean')return f.values.reduce((a,b)=>a+b/f.values.length,0);
  if(f.type==='sd')return (f.b-f.a)/6;
  return (f.a/6+2*f.m/3+f.b/6)*(f.count||1);
}
function priorizar(f){
  const hechos=new Set(f.done);
  const vistos=new Set(f.tasks.filter(([n])=>hechos.has(n)).flatMap(([,v])=>Array.isArray(v)?v:[]));
  const candidatos=f.tasks.filter(([n,,deps])=>!hechos.has(n)&&deps.every(d=>hechos.has(d)));
  assert.ok(candidatos.length);
  const puntuar=([,v])=>Array.isArray(v)?new Set(f.mode==='additional'?v.filter(r=>!vistos.has(r)):v).size:v;
  const max=Math.max(...candidatos.map(puntuar));
  return candidatos.filter(c=>puntuar(c)===max).map(([n])=>n);
}
for(const f of datos.modelos)test(f.id+' — solución calculada y única',()=>{
  const q=preguntas.get(f.id);assert.ok(q);
  assert.equal(q.enunciado,f.stem,'Revisar el modelo si cambia el enunciado');
  let valida;
  if(f.kind==='numeric'){const v=redondear(resolver(f));valida=c=>decimal(c)===v;}
  else{const opciones=priorizar(f);assert.equal(opciones.length,1);valida=c=>opciones.includes(c);}
  assert.equal(q.opciones.filter(o=>valida(o.texto)).length,1);
  q.opciones.forEach(o=>assert.equal(Boolean(o.correcta),valida(o.texto),o.texto));
});
test('la cobertura adicional no cuenta requisitos ya cubiertos',()=>{
  assert.deepEqual(priorizar({mode:'additional',done:['A'],tasks:[['A',[1,2,3],[]],['B',[1,2,3,4],[]],['C',[5,6],[]]]}),['C']);
});
test('la dependencia bloquea el caso de mayor prioridad',()=>{
  assert.deepEqual(priorizar({mode:'risk',done:[],tasks:[['A',10,['B']],['B',3,[]],['C',2,[]]]}),['B']);
});
test('riesgo: operaciones directa e inversa',()=>{
  assert.equal(resolver({formula:'risk',type:'level',prob:25,impact:800}),200);
  assert.equal(resolver({formula:'risk',type:'impact',prob:25,level:200}),800);
});
for(const f of datos.trazabilidad)test(f.id+' — objetivo oficial, nivel cognitivo y clave única',()=>{
  const q=preguntas.get(f.id);assert.ok(q);
  assert.equal(q.facetas.capitulo,'cap5');
  assert.equal(q.facetas.nivel,f.k);
  assert.ok(q.fuente.includes('FL-'+f.lo+' ('+f.k+')'));
  assert.equal(q.opciones.filter(o=>o.correcta).length,1);
});
test('inventario completo del capítulo 5: ningún ID sin trazabilidad',()=>{
  const esperados=datos.trazabilidad.map(x=>x.id).sort();
  const actuales=[...preguntas.values()].filter(q=>q.facetas.capitulo==='cap5').map(q=>q.id).sort();
  assert.deepEqual(actuales,esperados);
});
