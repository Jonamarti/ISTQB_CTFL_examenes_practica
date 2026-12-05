'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const {banco,tema,catalogo}=require('./cargar-ctfl');
const {indiceCatalogo,prepararBanco,validarSimulacro,diagnosticar,generarSimulacros}=require('./ctfl-blueprint');
const fijos=require('./simulacros-fijos.json');
const porId=new Map(banco.map(q=>[q.id,q]));
const grupoPorLO=indiceCatalogo(catalogo).idx;
const primeros=tema.presets.filter(p=>p.grupo==='simulacro');
const ids=primeros[0].ids;
const copia=q=>JSON.parse(JSON.stringify(q));
test('matriz capítulo/K, puntos, tiempo y los 64 LO en 29 grupos',()=>{
 const r=indiceCatalogo(catalogo);
 assert.equal(r.idx.size,64);
 assert.equal(catalogo.grupos.length,29);
 assert.deepEqual(r.matriz,{cap1:[2,6,0],cap2:[2,4,0],cap3:[2,2,0],cap4:[0,6,5],cap5:[1,5,3],cap6:[1,1,0]});
 assert.equal(catalogo.preguntas,40);assert.equal(catalogo.aprobado,26);assert.equal(catalogo.minutos,60);
});
test('todos los registros tienen LO primario explícito y coincide con fuente/capítulo/K',()=>{
 assert.equal(prepararBanco(banco,catalogo).porId.size,400);
});
test('rechaza objetivo ausente, K erróneo, referencia incorrecta y capítulo incorrecto',()=>{
 for(const cambio of [
  q=>delete q.objetivo,
  q=>q.facetas.nivel='K3',
  q=>q.fuente='sin referencia',
  q=>q.facetas.capitulo='cap6'
 ]){const q=copia(banco[0]);cambio(q);assert.throws(()=>prepararBanco([q],catalogo),/incoherentes/);}
});
test('rechaza ID duplicado en banco',()=>assert.throws(()=>prepararBanco([banco[0],banco[0]],catalogo),/duplicado/));
test('ambos presets válidos, reproducibles y sin IDs, enunciados ni familias declaradas compartidas',()=>{
 const r=generarSimulacros(banco,{cantidad:2,semilla:fijos.semilla},catalogo);
 assert.ok(r.ok);
 assert.deepEqual(r.examenes,primeros.map(p=>p.ids));
 const p=prepararBanco(banco,catalogo).porId;
 const vistos=new Set(),claves=new Set();
 for(const examen of r.examenes){
  assert.deepEqual(validarSimulacro(banco,examen,catalogo),[]);
  for(const id of examen){
   assert.ok(!vistos.has(id));vistos.add(id);
   for(const c of p.get(id).claves){assert.ok(!claves.has(c));claves.add(c);}
  }
 }
 assert.equal(vistos.size,80);
});
test('semilla reproducible incluso al invertir orden del banco; semilla distinta cambia selección u orden',()=>{
 const a=generarSimulacros(banco,{semilla:'A'},catalogo);
 const b=generarSimulacros(banco.slice().reverse(),{semilla:'A'},catalogo);
 const c=generarSimulacros(banco,{semilla:'B'},catalogo);
 assert.ok(a.ok&&b.ok&&c.ok);assert.deepEqual(a.examenes,b.examenes);assert.notDeepEqual(a.examenes,c.examenes);
});
test('se generan 50 simulacros individuales con distintas semillas y todos cumplen restricciones',()=>{
 for(let i=0;i<50;i++){
  const r=generarSimulacros(banco,{semilla:'regresion-'+i},catalogo);
  assert.ok(r.ok,JSON.stringify(r));assert.deepEqual(validarSimulacro(banco,r.examenes[0],catalogo),[]);
 }
});
test('exclusiones explícitas impiden reutilizar IDs de un simulacro previo',()=>{
 const r=generarSimulacros(banco,{semilla:'exclusion',excluirIds:ids},catalogo);
 assert.ok(r.ok);assert.ok(r.examenes[0].every(id=>!ids.includes(id)));
});
test('rechaza 39 preguntas, ID repetido y desconocido',()=>{
 assert.ok(validarSimulacro(banco,ids.slice(1),catalogo).some(s=>s.includes('Cantidad')));
 assert.ok(validarSimulacro(banco,[ids[1],...ids.slice(1)],catalogo).some(s=>s.includes('ID repetido')));
 assert.ok(validarSimulacro(banco,['desconocido',...ids.slice(1)],catalogo).some(s=>s.includes('desconocido')));
});
test('cuotas por grupo detectan errores aun si se conserva el capítulo y K',()=>{
 const i=ids.findIndex(id=>grupoPorLO.get(porId.get(id).objetivo).id==='1d');
 const alt=banco.find(q=>grupoPorLO.get(q.objetivo).id==='1c'&&!ids.includes(q.id));
 assert.ok(alt);const rotos=ids.slice();rotos[i]=alt.id;
 assert.ok(validarSimulacro(banco,rotos,catalogo).some(s=>s.includes('Grupo 1d')));
});
test('rechaza repetir un LO dentro de una cuota aunque mantenga capítulo, K y grupo',()=>{
 const k3=ids.filter(id=>grupoPorLO.get(porId.get(id).objetivo).id==='4e');
 const alt=banco.find(q=>q.objetivo===porId.get(k3[0]).objetivo&&!ids.includes(q.id));
 assert.ok(alt);const rotos=ids.map(id=>id===k3[1]?alt.id:id);
 assert.ok(validarSimulacro(banco,rotos,catalogo).some(s=>s.includes('Objetivo repetido')));
});
test('rechaza familia compartida y enunciado normalizado repetido',()=>{
 const a=copia(banco);
 const x=a.find(q=>q.id===ids[0]),y=a.find(q=>q.id===ids[1]);x.varianteDe='familia-prueba';y.varianteDe='familia-prueba';
 assert.ok(validarSimulacro(a,ids,catalogo).some(s=>s.includes('Variante')));
 delete x.varianteDe;delete y.varianteDe;y.enunciado=' '+x.enunciado.toUpperCase()+' ';
 assert.ok(validarSimulacro(a,ids,catalogo).some(s=>s.includes('enunciado repetido')));
});
test('banco insuficiente no produce simulacro parcial ni relaja reglas',()=>{
 const r=generarSimulacros(banco,{cantidad:10},catalogo);
 assert.equal(r.ok,false);assert.equal(r.motivo,'BANCO_INSUFICIENTE');assert.deepEqual(r.examenes,[]);
 assert.equal(r.diagnostico.faltanMinimo,72);assert.equal(r.diagnostico.maximoPorIds,2);
});
test('el cálculo de capacidad no sustituye diversidad de LO por exceso de un único LO',()=>{
 const filtrado=banco.filter(q=>q.objetivo!=='FL-4.5.3');
 const d=diagnosticar(filtrado,1,catalogo);assert.ok(d.detalle.find(g=>g.grupo==='4e').faltanMinimo>0);
});
test('si todos los enunciados comparten familia la búsqueda falla sin rebajar restricciones',()=>{
 const a=banco.map(q=>({...q,varianteDe:'misma-familia'}));
 const r=generarSimulacros(a,{cantidad:1,limiteNodos:1000},catalogo);
 assert.equal(r.ok,false);assert.ok(['CONFLICTO_DIVERSIDAD','LIMITE_BUSQUEDA'].includes(r.motivo));assert.deepEqual(r.examenes,[]);
});
test('distingue límite de búsqueda de imposibilidad demostrada',()=>{
 const r=generarSimulacros(banco,{limiteNodos:1},catalogo);
 assert.equal(r.ok,false);assert.equal(r.motivo,'LIMITE_BUSQUEDA');assert.deepEqual(r.examenes,[]);
});
test('argumentos inválidos y catálogo inconsistente se rechazan',()=>{
 assert.throws(()=>diagnosticar(banco,0,catalogo));
 assert.throws(()=>generarSimulacros(banco,{limiteNodos:0},catalogo));
 const c=copia(catalogo);c.grupos[0].cuota=3;assert.throws(()=>indiceCatalogo(c));
});
