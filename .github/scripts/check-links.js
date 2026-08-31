// Comprueba que todos los enlaces y referencias internos (href/src) de los
// archivos HTML apuntan a archivos que existen en el repositorio.
// Los enlaces externos (http/https/mailto) y los anclajes (#) se ignoran.
const fs = require('fs');
const path = require('path');

const root = process.cwd();
// La pagina 404 usa rutas absolutas con el prefijo del proyecto (requisito
// de GitHub Pages para servirla desde cualquier profundidad).
const prefix = '/Aprende-Ingl-s-/';

let ok = 0;
let broken = 0;

function checkFile(file) {
  const html = fs.readFileSync(file, 'utf8');
  const base = path.dirname(file);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|#)/.test(u)) continue;
    let target;
    if (u.startsWith(prefix)) {
      target = path.join(root, u.slice(prefix.length));
    } else {
      target = path.resolve(base, u);
    }
    if (fs.existsSync(target)) {
      ok++;
    } else {
      broken++;
      console.error('ROTO: ' + path.relative(root, file) + ' -> ' + u);
    }
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) checkFile(full);
  }
}

walk(root);
console.log('Enlaces internos correctos: ' + ok);

if (broken > 0) {
  console.error('Enlaces rotos: ' + broken);
  process.exit(1);
}
console.log('Sin enlaces rotos.');
