'use strict';
const {banco,catalogo}=require('./cargar-ctfl');
const {generarSimulacros,diagnosticar}=require('./ctfl-blueprint');
const args={cantidad:1,semilla:'ctfl'};
let soloDiagnostico=false;
for(const a of process.argv.slice(2)){
 if(a==='--diagnostico')soloDiagnostico=true;
 else if(a.startsWith('--cantidad='))args.cantidad=Number(a.slice('--cantidad='.length));
 else if(a.startsWith('--semilla='))args.semilla=a.slice('--semilla='.length);
 else throw Error('Uso: npm run simulacros -- --cantidad=N --semilla=texto [--diagnostico]');
}
const r=soloDiagnostico?diagnosticar(banco,args.cantidad,catalogo):generarSimulacros(banco,args,catalogo);
console.log(JSON.stringify(r,null,2));
if(!soloDiagnostico&&!r.ok)process.exitCode=2;
