'use strict';
const fs=require('node:fs');
const path=require('node:path');
const raiz=path.join(__dirname,'..','tema','ctfl');
require(path.join(raiz,'config.js'));
for(const f of fs.readdirSync(path.join(raiz,'banco')).filter(f=>f.endsWith('.js')).sort())require(path.join(raiz,'banco',f));
module.exports={banco:globalThis.PREGUNTAS,tema:globalThis.TEMA,catalogo:require('../tema/ctfl/blueprint.json')};
