'use strict';

const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
fs.mkdirSync(path.join(raiz, 'web'), { recursive: true });
fs.copyFileSync(path.join(raiz, 'sitio', 'index.html'), path.join(raiz, 'web', 'index.html'));
console.log('Índice del hub copiado a web/index.html');
