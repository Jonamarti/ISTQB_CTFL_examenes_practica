'use strict';
const assert=require('node:assert/strict');
const {banco,tema,catalogo}=require('./cargar-ctfl');
const {prepararBanco,validarSimulacro,generarSimulacros}=require('./ctfl-blueprint');
const fijos=require('./simulacros-fijos.json');
const {porId}=prepararBanco(banco,catalogo);
const presets=tema.presets;
assert.equal(new Set(presets.map(p=>p.id)).size,presets.length,'IDs de preset duplicados');
assert.equal(tema.aprobado,catalogo.aprobado/catalogo.puntos);
assert.ok(tema.duraciones.some(d=>d.valor==='60'&&d.minutos===catalogo.minutos));
assert.ok(tema.duraciones.some(d=>d.valor==='75'&&d.minutos===catalogo.minutosExtension));
assert.ok(!tema.grupos.some(g=>g.id==='oficial'),'No etiquetar material independiente como oficial');
const simulacros=[];
for(const p of presets){
 assert.ok(['practica','simulacro'].includes(p.grupo),p.id+': grupo no permitido');
 assert.equal(p.ids.length,40,p.id+': debe tener 40 IDs');
 assert.equal(new Set(p.ids).size,p.ids.length,p.id+': IDs repetidos');
 p.ids.forEach(id=>assert.ok(porId.has(id),p.id+': ID desconocido '+id));
 if(p.grupo==='simulacro'){
  assert.equal(p.duracion,'60',p.id+': duración nominal');
  assert.deepEqual(validarSimulacro(banco,p.ids,catalogo),[],p.id);
  simulacros.push(p);
 }
}
assert.deepEqual(simulacros.map(p=>({id:p.id,ids:p.ids})),fijos.presets);
const result=generarSimulacros(banco,{cantidad:fijos.cantidad,semilla:fijos.semilla},catalogo);
assert.ok(result.ok,JSON.stringify(result));
assert.deepEqual(simulacros.map(p=>p.ids),result.examenes,'Los simulacros fijos deben corresponder a su semilla');
console.log('Blueprint '+catalogo.version+': '+simulacros.length+' simulacros verificados; '+(presets.length-simulacros.length)+' conjuntos de práctica libre.');
