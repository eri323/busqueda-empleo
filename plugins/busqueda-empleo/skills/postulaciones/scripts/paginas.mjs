// Cuenta las páginas de un PDF sin dependencias externas.
// Uso: node paginas.mjs <archivo.pdf> [maximo]
// Sale con código 0 si cabe en el máximo (por defecto 2), 1 si se pasa y 2 si no pudo contar.
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const [, , archivo, maxArg] = process.argv;
const maximo = Number(maxArg ?? 2);
if (!archivo) { console.error('Uso: node paginas.mjs <archivo.pdf> [maximo]'); process.exit(2); }

const buf = readFileSync(archivo);
let texto = buf.toString('latin1');

// Los PDF de Chrome/Edge pueden guardar los objetos dentro de streams comprimidos: se descomprimen.
const re = /stream\r?\n/g;
let m;
while ((m = re.exec(texto)) !== null) {
  const ini = m.index + m[0].length;
  const fin = texto.indexOf('endstream', ini);
  if (fin < 0) break;
  try { texto += '\n' + inflateSync(buf.subarray(ini, fin)).toString('latin1'); } catch { /* no era flate */ }
  // Saltar la palabra entera: si no, el regex vuelve a encontrar «stream» dentro de «endstream»
  // y se come el inicio del stream siguiente (solo se descomprimía el primero).
  re.lastIndex = fin + 'endstream'.length;
}

const paginas = (texto.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
if (!paginas) { console.log('No se pudieron contar las páginas.'); process.exit(2); }
console.log(`${paginas} página(s); máximo ${maximo}: ${paginas <= maximo ? 'cabe' : 'SE PASA'}`);
process.exit(paginas <= maximo ? 0 : 1);
