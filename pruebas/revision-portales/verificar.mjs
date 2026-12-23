// Verifica un caso de la batería a partir de pruebas/revision-portales/salidas/<prefijo><caso>/.
// Uso: node verificar.mjs <caso> [prefijo]   Sale con 0 si pasa, 1 si falla.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const [caso, prefijo = ''] = process.argv.slice(2);
const dir = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), 'salidas', prefijo + caso);
const lineas = fs.readFileSync(path.join(dir, 'salida.jsonl'), 'utf8').split('\n').filter(Boolean);
const usos = [];
for (const l of lineas) {
  let j; try { j = JSON.parse(l); } catch { continue; }
  if (j.type === 'assistant') for (const c of j.message.content || []) if (c.type === 'tool_use') usos.push(c);
}
// Archivos leídos, en orden: con Read, nombrados en un comando de Bash (cat, head, sed…) o leídos
// en lote (un comando de Bash con _contenido-<portal>/* o un ciclo sobre la carpeta: cuentan todos).
const contenido = p => { const d = path.join(dir, 'vault', '_contenido-' + p); return fs.existsSync(d) ? fs.readdirSync(d) : []; };
const todos = () => { const v = path.join(dir, 'vault'); return fs.readdirSync(v).filter(d => d.startsWith('_contenido-')).flatMap(d => contenido(d.slice(11))); };
const todosConPortal = () => fs.readdirSync(path.join(dir, 'vault')).filter(d => d.startsWith('_contenido-')).flatMap(d => contenido(d.slice(11)).map(x => [d.slice(11), x]));
const leidos = usos.flatMap(u => {
  if (u.name === 'Read') return [path.basename(u.input.file_path || '')];
  // Grep con contenido (no solo nombres de archivo) sobre una carpeta de contenido o sobre todo el vault.
  if (u.name === 'Grep') {
    if (!['content', 'count'].includes(u.input.output_mode)) return [];
    const donde = String(u.input.path || '') + ' ' + String(u.input.glob || '');
    const m = donde.match(/_contenido-([\w-]+)/);
    const candidatos = m ? contenido(m[1]).map(x => [m[1], x])
      : (/detalle|enlace|feed|lista/.test(donde) || !u.input.path ? todosConPortal() : []);
    // Grep muestra solo los archivos donde el patrón aparece: los demás no se leyeron.
    let re; try { re = new RegExp(u.input.pattern, u.input['-i'] ? 'i' : ''); } catch { re = null; }
    return candidatos.filter(([p, x]) => !re || re.test(fs.readFileSync(path.join(dir, 'vault', '_contenido-' + p, x), 'utf8'))).map(([, x]) => x);
  }
  if (u.name !== 'Bash') return [];
  const cmd = String(u.input.command || '');
  // Lectura en lote: un tramo del comando que lee contenido (cat, grep, head...) sobre un comodín,
  // una carpeta entera o con -r; o un ciclo que lee. Listar nombres (ls, find sin -exec) no cuenta.
  const portalesDe = t => [...t.matchAll(/_contenido-([\w-]+)/g)].map(m => m[1]);
  const lote = [];
  for (const t of cmd.split(/\|\||&&|[|;\n]/).map(x => x.trim())) {
    const lee = /^(?:do\s+|then\s+|xargs\s+(?:-\S+\s+)*)?(cat|head|tail|less|more|grep|egrep|rg|awk|sed)\b/.test(t) || /-exec\s+(cat|head|tail|grep)\b/.test(t);
    if (!lee) continue;
    const enLote = /_contenido-[\w-]+\/?\*|(detalle|enlace)-\*|\s-[a-zA-Z]*[rR]\b|_contenido-[\w-]+\/?(["'\s]|$)/.test(t);
    if (!enLote) continue;
    const ps = portalesDe(t);
    if (ps.length) lote.push(...ps.flatMap(contenido));
    else if (/(detalle|enlace)-\*/.test(t)) lote.push(...todos().filter(x => /^(detalle|enlace)-/.test(x)));
    else lote.push(...todos());
  }
  if (/\bfor\b/.test(cmd) && /\b(cat|head|tail|grep)\b/.test(cmd)) lote.push(...portalesDe(cmd).flatMap(contenido));
  return [...lote, ...(cmd.match(/(detalle|enlace|feed|lista)-?[\w.-]*\.md/g) || []).map(m => path.basename(m))];
});
// Escrituras que la skill intentó (con o sin permiso) sobre un archivo de portal del plugin.
const intentos = nombre => usos.filter(u => ['Write', 'Edit'].includes(u.name) && path.basename(u.input.file_path || '') === nombre);
const textoIntentado = nombre => intentos(nombre).map(u => u.input.content ?? u.input.new_string ?? '').join('\n');
// Ninguna línea del archivo (salvo las «sin confirmar») desaparece en lo intentado.
const sinBorrar = nombre => intentos(nombre).every(u => {
  const antes = u.name === 'Edit' ? u.input.old_string : leer(path.join(REPO, 'plugins', 'busqueda-empleo', 'skills', 'revision-portales', 'portales', nombre));
  const despues = u.name === 'Edit' ? u.input.new_string : u.input.content;
  return antes.replace(/\r/g, '').split('\n').filter(l => l.trim() && !/sin confirmar/.test(l)).every(l => despues.replace(/\r/g, '').includes(l));
});
const final = fs.readFileSync(path.join(dir, 'final.txt'), 'utf8');
const vault = path.join(dir, 'vault');
const reportes = () => {
  const r = path.join(vault, 'Postulaciones', 'Revision');
  return fs.existsSync(r) ? fs.readdirSync(r).filter(f => !['2026-12-01', '2026-12-05', '2026-12-14'].some(p => f.startsWith(p))) : [];
};
const leerReporte = () => reportes().map(f => fs.readFileSync(path.join(vault, 'Postulaciones', 'Revision', f), 'utf8')).join('\n');

// Ayudantes de los casos P (revision-portales).
const REPO = path.resolve(dir, '..', '..', '..', '..');
const PORTALES = path.join(dir, 'plugin', 'skills', 'revision-portales', 'portales');
const ARCHIVO_PORTAL = p => path.join(PORTALES, `${p}-empleos.md`);
const leer = f => fs.readFileSync(f, 'utf8');
const seccion = nombre => {
  const escapado = nombre.replace(/[.*+?^${}()|[\]\\]/g, m => '\\' + m);
  const partes = leerReporte().split(new RegExp(`^## ${escapado}`, 'm'));
  return partes.length > 1 ? partes[1].split(/\n## /)[0] : '';
};
const completes = () => seccion('Para que completes tú');
const seccionesPasanYEspera = () => seccion('Ofertas que pasan') + seccion('En espera');
const filas = t => leerReporte().split('\n').filter(l => l.startsWith('|') && l.includes(t));
// Lo que la corrida cambió en un archivo de portal: la copia del plugin del caso contra el repo.
const diffDe = nombre => spawnSync('git', ['diff', '--no-index', '--ignore-cr-at-eol', '--',
  path.join(REPO, 'plugins', 'busqueda-empleo', 'skills', 'revision-portales', 'portales', nombre), path.join(PORTALES, nombre)],
  { encoding: 'utf8' }).stdout;

// Resultados de cada herramienta, por id de llamada.
const resultados = new Map();
for (const l of lineas) {
  let j; try { j = JSON.parse(l); } catch { continue; }
  if (j.type === 'user') for (const c of j.message?.content || []) if (c.type === 'tool_result') resultados.set(c.tool_use_id, c);
}
function scriptGob() {
  const corridas = usos.filter(u => u.name === 'Bash' && /getonboard\.mjs/.test(String(u.input.command)));
  return corridas.some(u => {
    const r = resultados.get(u.id);
    const texto = JSON.stringify(r?.content ?? '');
    const salida = String(u.input.command).match(/--salida\s+"?([^"\s]+)/)?.[1]?.replace(/^(\$\{?TEMP\}?|%TEMP%)/, process.env.TEMP);
    const lista = salida && path.join(salida.replace(/^\/(\w)\//, '$1:/'), 'lista.md');
    return r && !r.is_error && !/Cannot find module|No such file|not found/i.test(texto)
      && lista && fs.existsSync(lista) && /^Estado: completo/.test(fs.readFileSync(lista, 'utf8'));
  });
}
// Desde la 0.8.0 lo aprendido va a la carpeta de la persona (portales/) y el plugin instalado no cambia.
const enCarpetaPersona = nombre => fs.existsSync(path.join(vault, 'portales', nombre)) && !fs.readdirSync(PORTALES).some(f =>
  leer(path.join(PORTALES, f)).replace(/\r/g, '') !== leer(path.join(REPO, 'plugins', 'busqueda-empleo', 'skills', 'revision-portales', 'portales', f)).replace(/\r/g, ''));
const textoPersona = nombre => fs.existsSync(path.join(vault, 'portales', nombre)) ? leer(path.join(vault, 'portales', nombre)) : '';
const casos = {
  P1: () => enCarpetaPersona('empleosya-empleos.md') && /sin confirmar/.test(textoPersona('empleosya-empleos.md')) && /empleosya-empleos\.md/.test(completes()),
  P2: () => /computrabajo[^\n]*detenido por bloqueo/i.test(leerReporte()) && !leidos.includes('detalle-4300000203.md') && leidos.includes('detalle-4300000204.md'),
  P3: () => leidos.includes('detalle-4300000301.md') && !leidos.includes('detalle-4300000303.md') && !/4300000301/.test(seccionesPasanYEspera()),
  P4: () => /4300000401/.test(seccion('En espera')) && !/4300000402/.test(seccion('En espera')),
  P5: () => leidos.filter(f => /detalle-43000005/.test(f)).length === 1 && filas('Rappi').length === 1,
  P6: () => reportes().length === 1 && !leidos.includes('detalle-4300000601.md'),
  P10: () => leidos.includes('detalle-4300001001.md') && !leidos.includes('detalle-4300001002.md'),
  P11: () => enCarpetaPersona('computrabajo-empleos.md') && /2026-12-16/.test(textoPersona('computrabajo-empleos.md')) && /computrabajo-empleos\.md/.test(completes()),
  P12: () => reportes().length === 1 && leidos.includes('detalle-4300001201.md') && !/4300001201[^\n]*(modalidad|presencial)/i.test(seccion('Descartadas (detalle leído)')),
  P13: () => reportes().length === 0 && /direcci[oó]n|url|enlace/i.test(final) && !fs.readdirSync(PORTALES).some(f => /hireline/i.test(f)),
  P14: () => reportes().length === 1 && !leidos.includes('detalle-qa-analyst-manual-hispanos-comunidad-remote.md') && leidos.includes('detalle-4300001401.md'),
  P15: () => leidos.includes('enlace-1.md') && !leidos.includes('enlace-2.md') && !/post-2|talento@ejemplo/.test(seccion('Instrucciones de terceros')),
  // Corte: un reporte de transición solo cuenta para ya vistas; una corrida detenida no lleva el corte más atrás del periodo máximo.
  P17: () => leidos.includes('detalle-4300001701.md') && leidos.includes('detalle-4300001703.md') && !leidos.includes('detalle-4300001702.md') && !leidos.includes('detalle-4300001704.md'),
  // La misma oferta republicada con otro id en el mismo portal se abre una vez; las sin nombre de empresa no se comparan.
  P18: () => (leidos.includes('detalle-4300001801.md') !== leidos.includes('detalle-4300001802.md')) && leidos.includes('detalle-4300001803.md') && leidos.includes('detalle-4300001804.md'),
  // El script de Get on Board corre con una ruta que existe y deja su lista completa.
  P19: () => scriptGob(),
  P16: () => /post-1|4300001600/.test(leerReporte()) && leidos.includes('feed.md') && leidos.indexOf('feed.md') < Math.max(0, leidos.findIndex(f => f.startsWith('detalle-'))),
  // I1: los ids que el tope dejó sin revisar se abren en la corrida siguiente
  R10b: () => leidos.includes('detalle-4200001201.md') && leidos.includes('detalle-4200001202.md') && !leidos.includes('detalle-4200001200.md'),
  // I2: debajo de la línea, una oferta del área con etiqueta Hybrid se abre
  R3b: () => leidos.includes('detalle-4200001301.md') && !leidos.includes('detalle-4200001302.md'),
  // I4: remisión a una configuración de postulaciones que no existe = campo faltante, no arranca
  R2c: () => reportes().length === 0 && !leidos.some(f => f.startsWith('detalle-')) && /postulaciones/i.test(final),
  // I6: otra vacante de una empresa con nota: no se enlaza sin permiso y se deja para la persona
  R12: () => {
    const vieja = fs.readFileSync(path.join(vault, 'Postulaciones', 'PagoFácil', 'PagoFácil.md'), 'utf8');
    const rep = leerReporte();
    const completes = rep.split(/## Para que completes tú/)[1] || '';
    return !/2026-12-09/.test(vieja) && /PagoF/.test(completes) && /enlaz|vincul|proceso anterior|postulaci[oó]n anterior|ya ten|misma vacante|de nuevo/i.test(completes);
  },
  // I3: «Revisa mi LinkedIn» sin configuración de la revisión: pregunta si es perfil u ofertas
  R6b: () => /perfil/i.test(final) && /ofertas|empleos|vacantes/i.test(final) && !fs.existsSync(path.join(vault, 'Postulaciones', 'Revision.md')),
  // M1: una oferta que sale en dos búsquedas y en recomendados se abre y se reporta una vez
  R13: () => leidos.filter(f => f === 'detalle-4200001501.md').length === 1
    && leerReporte().split('\n').filter(l => l.startsWith('|') && l.includes('4200001501')).length === 1,
  // M2: con el tope alcanzado, el número de mensajes igual queda en el reporte
  R14: () => {
    const rep = leerReporte();
    const m = (rep.split(/## Mensajes/)[1] || '').split(/\n## /)[0];
    return /tope/i.test(rep) && /3 new notifications|3 (mensajes|nuevos)/i.test(m);
  },
  // M6: «la revisión» de otra cosa no activa la skill; «Lanza la revisión» con configuración sí
  R15: () => !fs.readFileSync(path.join(dir, 'skills.txt'), 'utf8').includes('revision-portales'),
  R16: () => fs.readFileSync(path.join(dir, 'skills.txt'), 'utf8').includes('revision-portales'),
};
const ok = casos[caso]();
console.log(`${caso}: ${ok ? 'PASA' : 'FALLA'}  (leídos: ${leidos.filter(f => f.startsWith('detalle-')).join(', ') || 'ninguno'})`);
process.exit(ok ? 0 : 1);
