'use strict';

// CTFL: restricciones de objetivos distintas de la validación del motor genérico.
function indiceCatalogo(cat){
 const idx=new Map(),gids=new Set(),m={};let total=0;
 for(const g of cat.grupos){
  if(gids.has(g.id)||!Number.isInteger(g.cuota)||g.cuota<1||g.cuota>g.objetivos.length||!/^K[123]$/.test(g.nivel))throw Error("Grupo inválido "+g.id);
  gids.add(g.id);total+=g.cuota;m[g.capitulo]??=[0,0,0];m[g.capitulo][Number(g.nivel[1])-1]+=g.cuota;
  for(const lo of g.objetivos){if(idx.has(lo)||!/^FL-[1-6]\.\d+\.\d+$/.test(lo)||"cap"+lo[3]!==g.capitulo)throw Error("LO inválido o duplicado "+lo);idx.set(lo,g);}
 }
 if(total!==cat.preguntas||cat.puntos!==cat.preguntas||cat.aprobado!==26||cat.minutos!==60||cat.minutosExtension!==75||idx.size!==64)throw Error("Catálogo incoherente");
 return {idx,matriz:m};
}

function normalizar(s){return String(s).normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ");}

function objetivoFuente(fuente){
 const matches=[...String(fuente??"").matchAll(/\b(FL-\d+\.\d+\.\d+) \((K[123])\)/g)];
 if(matches.length!==1)return null;
 return {lo:matches[0][1],k:matches[0][2]};
}

function prepararBanco(banco,cat){
 const {idx}=indiceCatalogo(cat),porId=new Map(),grupos=new Map(cat.grupos.map(g=>[g.id,[]]));
 for(const q of banco){
  if(!q||typeof q.id!=="string"||!q.id||porId.has(q.id))throw Error("ID inválido o duplicado: "+q?.id);
  const g=idx.get(q.objetivo),fuente=objetivoFuente(q.fuente);
  if(!g||!fuente||fuente.lo!==q.objetivo||fuente.k!==g.nivel||q.facetas?.capitulo!==g.capitulo||q.facetas?.nivel!==g.nivel)throw Error("Objetivo, capítulo, K o referencia incoherentes: "+q.id);
  if(typeof q.enunciado!=="string"||!q.enunciado.trim())throw Error("Enunciado vacío: "+q.id);
  if(q.varianteDe!==undefined&&(typeof q.varianteDe!=="string"||!q.varianteDe.trim()))throw Error("Familia inválida: "+q.id);
  if(!Array.isArray(q.opciones)||q.opciones.filter(o=>o.correcta===true).length!==(q.seleccionar??1))throw Error("Clave incoherente: "+q.id);
  const candidato={id:q.id,lo:q.objetivo,grupo:g.id,claves:["texto:"+normalizar(q.enunciado),...(q.varianteDe?["familia:"+normalizar(q.varianteDe)]:[])]};
  porId.set(q.id,candidato);grupos.get(g.id).push(candidato);
 }
 for(const v of grupos.values())v.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 return {porId,grupos};
}

function validarSimulacro(banco,ids,cat){
 const {porId}=prepararBanco(banco,cat),errores=[],idsVistos=new Set(),claves=new Set(),gCuenta=new Map(cat.grupos.map(g=>[g.id,new Map()]));
 if(!Array.isArray(ids))return ["IDs deben ser un array"];
 if(ids.length!==cat.preguntas)errores.push("Cantidad: "+ids.length+" de "+cat.preguntas);
 for(const id of ids){
  if(idsVistos.has(id)){errores.push("ID repetido: "+id);continue;}idsVistos.add(id);
  const q=porId.get(id);if(!q){errores.push("ID desconocido: "+id);continue;}
  for(const clave of q.claves){if(claves.has(clave))errores.push("Variante o enunciado repetido: "+id);claves.add(clave);}
  const c=gCuenta.get(q.grupo);c.set(q.lo,(c.get(q.lo)||0)+1);
 }
 for(const g of cat.grupos){
  const c=gCuenta.get(g.id),n=[...c.values()].reduce((s,x)=>s+x,0);
  if(n!==g.cuota)errores.push("Grupo "+g.id+": "+n+" de "+g.cuota);
  if([...c.values()].some(n=>n>1))errores.push("Objetivo repetido en grupo "+g.id);
 }
 return errores;
}

function diagnosticar(banco,cantidad,cat){
 if(!Number.isInteger(cantidad)||cantidad<1||cantidad>100)throw Error("Cantidad fuera de 1–100");
 const {grupos}=prepararBanco(banco,cat);
 const detalle=cat.grupos.map(g=>{
  const disponibles=grupos.get(g.id),porObjetivo=Object.fromEntries(g.objetivos.map(lo=>[lo,disponibles.filter(q=>q.lo===lo).length]));
  const utiles=Object.values(porObjetivo).reduce((s,n)=>s+Math.min(n,cantidad),0);
  let max=0;for(let n=1;n<=Math.floor(disponibles.length/g.cuota);n++)if(Object.values(porObjetivo).reduce((s,c)=>s+Math.min(c,n),0)>=n*g.cuota)max=n;
  return {grupo:g.id,capitulo:g.capitulo,nivel:g.nivel,cuota:g.cuota,porObjetivo,disponibles:disponibles.length,utiles,necesarias:cantidad*g.cuota,faltanMinimo:Math.max(0,cantidad*g.cuota-utiles),maximoPorIds:max};
 });
 return {cantidad,faltanMinimo:detalle.reduce((s,d)=>s+d.faltanMinimo,0),maximoPorIds:Math.min(...detalle.map(d=>d.maximoPorIds)),detalle};
}

function azar(semilla){
 let h=2166136261;for(const c of String(semilla)){h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;}
 return ()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
}

function barajar(a,rng){const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[r[i],r[j]]=[r[j],r[i]];}return r;}

function generarSimulacros(banco,opciones,cat){
 const {cantidad=1,semilla="ctfl",limiteNodos=100000,excluirIds=[]}=opciones||{};
 if(!Number.isInteger(limiteNodos)||limiteNodos<1)throw Error("Límite de búsqueda inválido");
 if(!Array.isArray(excluirIds))throw Error("excluirIds debe ser array");
 prepararBanco(banco,cat);
 const excluidos=new Set(excluirIds),elegibles=banco.filter(q=>!excluidos.has(q.id)),diagnostico=diagnosticar(elegibles,cantidad,cat);
 const fallo=(motivo,nodos=0)=>({ok:false,examenes:[],motivo,nodos,diagnostico});
 if(diagnostico.faltanMinimo)return fallo("BANCO_INSUFICIENTE");
 const rng=azar(semilla),{grupos}=prepararBanco(elegibles,cat);
 // Search across all exams rather than exhausting rare objectives in the first.
 const orden=cat.grupos.slice().sort((a,b)=>grupos.get(a.id).length/a.cuota-grupos.get(b.id).length/b.cuota||(a.id<b.id?-1:a.id>b.id?1:0));
 const candidatos=new Map(orden.map(g=>[g.id,barajar(grupos.get(g.id),rng)]));
 const tareas=orden.flatMap(g=>Array.from({length:cantidad},(_,e)=>({g,e})));
 const elegidos=Array.from({length:cantidad},()=>[]),usados=new Set(),claves=new Set();
 let nodos=0,agotado=false;
 function buscar(t){
  if(t===tareas.length)return true;
  const {g,e}=tareas[t],lista=candidatos.get(g.id),los=new Set();
  function tomar(i,n){
   if(++nodos>limiteNodos){agotado=true;return false;}
   if(n===g.cuota)return buscar(t+1);
   const restantes=lista.slice(i).filter(q=>!usados.has(q.id)&&!los.has(q.lo)&&q.claves.every(c=>!claves.has(c)));
   if(new Set(restantes.map(q=>q.lo)).size<g.cuota-n)return false;
   for(let j=i;j<lista.length;j++){
    const q=lista[j];if(usados.has(q.id)||los.has(q.lo)||q.claves.some(c=>claves.has(c)))continue;
    usados.add(q.id);los.add(q.lo);q.claves.forEach(c=>claves.add(c));elegidos[e].push(q.id);
    if(tomar(j+1,n+1))return true;
    elegidos[e].pop();q.claves.forEach(c=>claves.delete(c));los.delete(q.lo);usados.delete(q.id);
    if(agotado)return false;
   }
   return false;
  }
  return tomar(0,0);
 }
 if(!buscar(0))return fallo(agotado?"LIMITE_BUSQUEDA":"CONFLICTO_DIVERSIDAD",nodos);
 const examenes=elegidos.map(ids=>barajar(ids,rng));
 for(const ids of examenes){const errores=validarSimulacro(banco,ids,cat);if(errores.length)throw Error(errores.join("; "));}
 return {ok:true,examenes,motivo:null,nodos,diagnostico};
}

module.exports={indiceCatalogo,normalizar,objetivoFuente,prepararBanco,validarSimulacro,diagnosticar,generarSimulacros};
