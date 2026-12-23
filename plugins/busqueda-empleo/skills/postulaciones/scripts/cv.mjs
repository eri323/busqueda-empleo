// Genera un CV en .docx, .html y .pdf, sin instalar nada. Necesita Node 22.2 o más nuevo.
// Uso: node cv.mjs <datos.json|datos.mjs> <carpeta de salida> [--sin-pdf]
// Los datos tienen la forma de cv-ejemplo.json. Un .mjs exporta por defecto { NAME, cv }.
// Una columna, texto negro, sin tablas ni imágenes: así lo leen bien los sistemas ATS.
// Sale con 0 si generó todo, 1 si los datos están mal y 3 si faltó el PDF.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const [, , archivo, salida, ...opciones] = process.argv;
const fallar = (m) => { console.error(m); process.exit(1); };
if (!archivo || !salida) fallar('Uso: node cv.mjs <datos.json|datos.mjs> <carpeta de salida> [--sin-pdf]');
if (typeof zlib.crc32 !== 'function') fallar(`Hace falta Node 22.2 o más nuevo; esta es la ${process.version}.`);

let datos;
try {
  datos = archivo.endsWith('.mjs')
    ? (await import(pathToFileURL(path.resolve(archivo)).href)).default
    : JSON.parse(fs.readFileSync(archivo, 'utf8').replace(/^\uFEFF/, ''));
} catch (e) { fallar(`No se pudieron leer los datos de ${archivo}: ${e.message}`); }

const nombreArchivo = datos.archivo || datos.NAME;
const cv = datos.cv || {};
if (!nombreArchivo || /[\\/:*?"<>|]/.test(nombreArchivo)) fallar('«archivo» falta o tiene caracteres que no sirven en un nombre.');
for (const c of ['nombre', 'titular', 'contacto', 'perfil']) {
  if (typeof cv[c] !== 'string' || !cv[c].trim()) fallar(`Falta «cv.${c}» o no es un texto.`);
}
const lista = (c) => {
  if (cv[c] === undefined) return [];
  if (!Array.isArray(cv[c])) fallar(`«cv.${c}» debe ser una lista.`);
  return cv[c];
};
const pares = (c) => lista(c).map((p) => {
  if (!Array.isArray(p) || p.length !== 2 || p.some((x) => typeof x !== 'string')) fallar(`Cada elemento de «cv.${c}» son dos textos.`);
  return p;
});
const experiencia = lista('experiencia').map((e) => {
  if (!e.cargo || !Array.isArray(e.bloques) || e.bloques.some((b) => !Array.isArray(b.vinetas))) {
    fallar('Cada experiencia lleva «cargo», «fecha» y «bloques» con «vinetas».');
  }
  return e;
});
// Un [corchete] es un dato sin confirmar: no puede salir en un CV.
const pendiente = JSON.stringify(cv).match(/\[(?!["[{\]])[^\]"]{2,}\]/);
if (pendiente) fallar(`Queda un dato sin confirmar: ${pendiente[0]}`);

const L = {
  perfil: 'PERFIL PROFESIONAL', competencias: 'COMPETENCIAS', experiencia: 'EXPERIENCIA PROFESIONAL',
  proyectos: 'PROYECTOS', educacion: 'EDUCACIÓN', formacion: 'FORMACIÓN COMPLEMENTARIA',
  certificaciones: 'CERTIFICACIONES', idiomas: 'IDIOMAS', ...(cv.labels || {}),
};
const PT = Math.max(10, Number(cv.pt) || 10.5);
const papel = cv.papel === 'carta' ? { css: 'letter', w: 12240, h: 15840 } : { css: 'A4', w: 11906, h: 16838 };
const lang = /^[a-z]{2}(-[A-Z]{2})?$/.test(cv.lang || '') ? cv.lang : 'es';
const esc = (s) => String(s ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// El mismo contenido, en orden, alimenta los dos formatos.
const partes = [['nombre', cv.nombre], ['titular', cv.titular], ['contacto', cv.contacto],
  ['seccion', L.perfil], ['parrafo', '', cv.perfil]];
const seccion = (titulo, filas) => { if (filas.length) partes.push(['seccion', titulo], ...filas); };
const conTitulo = (c) => pares(c).map(([k, v]) => ['parrafo', `${k}: `, v]);
const conFecha = (c) => pares(c).map(([a, b]) => ['fila', a, b]);
seccion(L.competencias, conTitulo('competencias'));
seccion(L.experiencia, experiencia.flatMap((e) => [['cargo', e.cargo, e.fecha],
  ...e.bloques.flatMap((b) => [...(b.titulo ? [['bloque', b.titulo]] : []), ...b.vinetas.map((v) => ['vineta', v])])]));
seccion(L.proyectos, conTitulo('proyectos'));
seccion(L.educacion, conFecha('educacion'));
seccion(L.formacion, conFecha('formacion'));
seccion(L.certificaciones, conFecha('certificaciones'));
seccion(L.idiomas, cv.idiomas ? [['parrafo', '', cv.idiomas]] : []);

// ---------- DOCX ----------
const margen = 720;
const run = (t, { b = false, pt = PT } = {}) => `<w:r><w:rPr>${b ? '<w:b/>' : ''}<w:sz w:val="${Math.round(pt * 2)}"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const p = (props, contenido) => `<w:p><w:pPr>${props}</w:pPr>${contenido}</w:p>`;
const tab = `<w:tabs><w:tab w:val="right" w:pos="${papel.w - 2 * margen}"/></w:tabs>`;
const docx = {
  nombre: ([, t]) => p('<w:spacing w:after="20"/>', run(t, { b: true, pt: 18 })),
  titular: ([, t]) => p('<w:spacing w:after="40"/>', run(t, { b: true, pt: 11.5 })),
  contacto: ([, t]) => p('<w:spacing w:after="60"/>', run(t, { pt: 9.5 })),
  seccion: ([, t]) => p('<w:pStyle w:val="Heading1"/>', run(t, { b: true, pt: 11 })),
  parrafo: ([, k, v]) => p('<w:spacing w:after="30"/>', (k ? run(k, { b: true }) : '') + run(v)),
  fila: ([, a, b]) => p(`${tab}<w:spacing w:after="30"/>`, `${run(a)}<w:r><w:tab/></w:r>${run(b)}`),
  cargo: ([, a, b]) => p(`<w:keepNext/>${tab}<w:spacing w:before="80" w:after="30"/>`, `${run(a, { b: true })}<w:r><w:tab/></w:r>${run(b)}`),
  bloque: ([, t]) => p('<w:keepNext/><w:spacing w:before="60" w:after="30"/>', run(t, { b: true })),
  vineta: ([, t]) => p('<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr><w:spacing w:after="30"/>', run(t)),
};
const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const OD = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PK = 'http://schemas.openxmlformats.org/package/2006';
const CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml';
const archivos = {
  '[Content_Types].xml': `${X}<Types xmlns="${PK}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${CT}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${CT}.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="${CT}.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`,
  '_rels/.rels': `${X}<Relationships xmlns="${PK}/relationships"><Relationship Id="rId1" Type="${OD}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="${PK}/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`,
  'docProps/core.xml': `${X}<cp:coreProperties xmlns:cp="${PK}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${esc(nombreArchivo)}</dc:title><dc:creator>${esc(cv.nombre)}</dc:creator></cp:coreProperties>`,
  'word/_rels/document.xml.rels': `${X}<Relationships xmlns="${PK}/relationships"><Relationship Id="rId1" Type="${OD}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${OD}/numbering" Target="numbering.xml"/></Relationships>`,
  'word/styles.xml': `${X}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="${Math.round(PT * 2)}"/><w:lang w:val="${lang}"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="000000"/></w:pBdr><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="0"/></w:pPr></w:style></w:styles>`,
  'word/numbering.xml': `${X}<w:numbering ${W}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="360" w:hanging="240"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`,
  'word/document.xml': `${X}<w:document ${W}><w:body>${partes.map((x) => docx[x[0]](x)).join('')}<w:sectPr><w:pgSz w:w="${papel.w}" w:h="${papel.h}"/><w:pgMar w:top="${margen}" w:right="${margen}" w:bottom="${margen}" w:left="${margen}" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>`,
};

// Un .docx es un ZIP. Fecha fija (1980-01-01): los mismos datos dan el mismo archivo.
function zip(entradas) {
  const locales = [], central = [];
  let pos = 0;
  for (const [nombre, texto] of Object.entries(entradas)) {
    const n = Buffer.from(nombre), crudo = Buffer.from(texto, 'utf8'), comp = zlib.deflateRawSync(crudo);
    const comun = Buffer.alloc(26);
    comun.writeUInt16LE(20, 0); comun.writeUInt16LE(0x0800, 2); comun.writeUInt16LE(8, 4);
    comun.writeUInt16LE(0, 6); comun.writeUInt16LE(0x21, 8);
    comun.writeUInt32LE(zlib.crc32(crudo), 10); comun.writeUInt32LE(comp.length, 14);
    comun.writeUInt32LE(crudo.length, 18); comun.writeUInt16LE(n.length, 22);
    const local = Buffer.concat([Buffer.from('PK\x03\x04', 'latin1'), comun, n, comp]);
    const resto = Buffer.alloc(14); resto.writeUInt32LE(pos, 10);
    central.push(Buffer.concat([Buffer.from('PK\x01\x02\x14\x00', 'latin1'), comun, resto.subarray(0, 14), n]));
    locales.push(local); pos += local.length;
  }
  const dir = Buffer.concat(central), fin = Buffer.alloc(22);
  fin.write('PK\x05\x06', 0, 'latin1');
  fin.writeUInt16LE(central.length, 8); fin.writeUInt16LE(central.length, 10);
  fin.writeUInt32LE(dir.length, 12); fin.writeUInt32LE(pos, 16);
  return Buffer.concat([...locales, dir, fin]);
}

// ---------- HTML ----------
const fila = (cls) => ([, a, b]) => `<div class="fila ${cls}"><span>${esc(a)}</span><span class="fecha">${esc(b)}</span></div>`;
const html = {
  nombre: ([, t]) => `<h1>${esc(t)}</h1>`,
  titular: ([, t]) => `<p class="titular">${esc(t)}</p>`,
  contacto: ([, t]) => `<p class="contacto">${esc(t)}</p>`,
  seccion: ([, t]) => `<h2>${esc(t)}</h2>`,
  parrafo: ([, k, v]) => `<p>${k ? `<b>${esc(k)}</b>` : ''}${esc(v)}</p>`,
  fila: fila(''), cargo: fila('cargo'),
  bloque: ([, t]) => `<p class="bloque">${esc(t)}</p>`,
  vineta: ([, t]) => `<ul><li>${esc(t)}</li></ul>`,
};
const pagina = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(nombreArchivo)}</title><style>
@page{size:${papel.css};margin:12.7mm}
body{font-family:Calibri,Carlito,'Segoe UI',Arial,sans-serif;font-size:${PT}pt;color:#000;margin:0;line-height:1.25}
h1{font-size:18pt;margin:0 0 1pt}.titular{font-size:11.5pt;font-weight:bold;margin:0 0 2pt}.contacto{font-size:9.5pt;margin:0 0 3pt}
h2{font-size:11pt;border-bottom:.75pt solid #000;padding-bottom:1pt;margin:10pt 0 4pt;break-after:avoid}
p{margin:0 0 1.5pt}.fila{display:flex;justify-content:space-between;gap:12pt;margin:0 0 1.5pt}.fecha{white-space:nowrap;font-weight:normal}
.cargo{font-weight:bold;margin-top:4pt;break-after:avoid}.bloque{font-weight:bold;margin:3pt 0 1.5pt;break-after:avoid}
ul{margin:0;padding-left:18pt}li{margin:0 0 1.5pt}
</style></head><body>
${partes.map((x) => html[x[0]](x)).join('\n').replace(/<\/ul>\n<ul>/g, '\n')}
</body></html>`;

fs.mkdirSync(salida, { recursive: true });
const ruta = (ext) => path.resolve(salida, nombreArchivo + ext);
fs.writeFileSync(ruta('.docx'), zip(archivos));
fs.writeFileSync(ruta('.html'), pagina);
console.log(ruta('.docx')); console.log(ruta('.html'));

// ---------- PDF ----------
if (!opciones.includes('--sin-pdf')) {
  const e = process.env;
  const enWindows = [e['ProgramFiles(x86)'], e.ProgramFiles, e.LOCALAPPDATA].filter(Boolean)
    .flatMap((d) => [`${d}\\Microsoft\\Edge\\Application\\msedge.exe`, `${d}\\Google\\Chrome\\Application\\chrome.exe`]);
  const candidatos = process.platform === 'win32' ? enWindows
    : process.platform === 'darwin' ? ['Google Chrome', 'Microsoft Edge', 'Chromium'].map((n) => `/Applications/${n}.app/Contents/MacOS/${n}`)
      : (e.PATH || '').split(':').flatMap((d) => ['google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge'].map((n) => path.join(d, n)));
  const navegador = [e.CV_NAVEGADOR, ...candidatos].find((c) => c && fs.existsSync(c));
  // El PDF anterior se borra: si este intento falla, no debe quedar uno viejo que parezca nuevo.
  try { fs.rmSync(ruta('.pdf'), { force: true }); } catch { fallar(`Cierra ${ruta('.pdf')}: está abierto en otro programa.`); }
  if (navegador) {
    // Perfil aparte: con el del usuario abierto, el navegador no imprime.
    const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-'));
    spawnSync(navegador, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${perfil}`,
      '--no-pdf-header-footer', `--print-to-pdf=${ruta('.pdf')}`, pathToFileURL(ruta('.html')).href], { timeout: 60000, stdio: 'ignore' });
    try { fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* temporal */ }
  }
  if (!fs.existsSync(ruta('.pdf'))) {
    console.error(navegador ? 'El navegador no generó el PDF.' : 'No se encontró Edge, Chrome ni Chromium.');
    console.error('Guárdalo como PDF desde el .html (Imprimir) o desde el .docx.');
    process.exit(3);
  }
  console.log(ruta('.pdf'));
}
