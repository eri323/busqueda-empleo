// Busca datos personales en lo que agregan los commits entre <base> y <head>.
// Uso: node .github/scripts/revisar-datos.mjs <base> <head>. Sale con 1 si encuentra algo.
// No imprime el dato: el registro de GitHub Actions es público.
// No reconoce nombres de personas, empresas ni proyectos: eso lo revisa quien acepta el cambio.
import { execFileSync } from 'node:child_process';

const git = (...a) => execFileSync('git', ['-c', 'core.quotePath=false', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const [base, head] = process.argv.slice(2);
if (!base || !head) { console.error('Uso: node revisar-datos.mjs <base> <head>'); process.exit(2); }

const CORREO = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
const CORREO_OK = /@(?:(?:[\w-]+\.)*example\.(?:com|org|net)|[\w.-]+\.(?:test|example|invalid)|users\.noreply\.github\.com|anthropic\.com)$/i;
const REGLAS = [
  ['teléfono', /(?<![\w+-])\+\d{1,3}[ .-]?(?:\(?\d{1,4}\)?[ .-]?){2,4}\d{2,4}(?![\w-])|(?<![\w-])3\d{2}[ -]?\d{3}[ -]?\d{4}(?![\w-])/],
  ['ruta con usuario del equipo', /[A-Za-z]:[\\/]+Users[\\/]+(?!usuario|user\b|<)\w|(?<![\w.])\/(?:c\/Users|Users|home)\/(?!usuario|user\b|runner|<)\w/i],
  ['perfil personal de LinkedIn', /linkedin\.com\/in\/(?!<|…|\.\.\.|usuario|[\w%-]*(?:ejemplo|example|demo))[\w%-]+/i],
  ['token o clave', /gh[pousr]_\w{20}|github_pat_\w{20}|sk-[\w-]{20}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY/],
];

const hallazgos = new Set();
function mirar(texto, donde) {
  for (const [nombre, re] of REGLAS) if (re.test(texto)) hallazgos.add(`${donde}: ${nombre}`);
  for (const c of texto.match(CORREO) ?? []) if (!CORREO_OK.test(c)) hallazgos.add(`${donde}: correo`);
}

const existe = r => { try { git('cat-file', '-e', `${r}^{commit}`); return true; } catch { return false; } };
const rango = !/^0+$/.test(base) && existe(base) ? [head, `^${base}`] : [head];
const commits = git('rev-list', ...rango).split('\n').filter(Boolean);
for (const c of commits) {
  const corto = c.slice(0, 7);
  mirar(git('show', '-s', '--format=%B', c), `commit ${corto}, mensaje`);
  let archivo = '?', cabecera = false, linea = 0;
  for (const l of git('show', '--format=', '--first-parent', '-m', '--no-ext-diff', '--no-textconv', '--no-color', '--no-renames', '-U0', c).split('\n')) {
    if (l.startsWith('diff --')) { cabecera = true; archivo = l.split(' b/').pop(); mirar(archivo, `commit ${corto}, nombre de archivo`); }
    else if (l.startsWith('@@')) { cabecera = false; linea = Number(l.match(/\+(\d+)/)[1]); }
    else if (cabecera && /^Binary files .* differ$/.test(l) && !l.endsWith('/dev/null differ')) hallazgos.add(`commit ${corto}, ${archivo}: archivo binario (PDF, Word, imagen), no se puede revisar`);
    else if (!cabecera && l.startsWith('+')) mirar(l.slice(1), `commit ${corto}, ${archivo}:${linea++}`);
  }
}

if (hallazgos.size) {
  console.error(`Posibles datos personales (${hallazgos.size}). Este repo es público:\n`);
  for (const h of hallazgos) console.error(`- ${h}`);
  console.error('\nQuita el dato también del historial de la rama (no basta con otro commit encima).');
  console.error('En ejemplos usa correos @example.com y personas ficticias.');
  process.exit(1);
}
console.log(`Sin datos personales reconocibles en ${commits.length} commit(s).`);
