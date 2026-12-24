// Avisa si hay una versión del plugin más nueva que la instalada.
// Uso: node version.mjs. Imprime el aviso, o nada si está al día o no se pudo revisar.
// Siempre sale con 0: un fallo aquí no debe frenar a la persona.
// Solo descarga el plugin.json público de GitHub; no envía datos.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const REMOTO = 'https://raw.githubusercontent.com/eri323/busqueda-empleo/main/plugins/busqueda-empleo/.claude-plugin/plugin.json';
const LOCAL = new URL('../../../.claude-plugin/plugin.json', import.meta.url);

export function esMayor(a, b) {
  const partes = v => /^\d+\.\d+\.\d+$/.test(v ?? '') ? v.split('.').map(Number) : null;
  const [x, y] = [partes(a), partes(b)];
  if (!x || !y) return false;
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}

export async function aviso(instalada, buscar = fetch, espera = 4000) {
  try {
    const r = await buscar(REMOTO, { signal: AbortSignal.timeout(espera) });
    if (!r.ok) return '';
    const { version } = await r.json();
    return esMayor(version, instalada) ? `NUEVA ${version} INSTALADA ${instalada}` : '';
  } catch { return ''; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const texto = await aviso(JSON.parse(await readFile(LOCAL, 'utf8')).version);
    if (texto) console.log(texto);
  } catch { /* sin aviso */ }
}
