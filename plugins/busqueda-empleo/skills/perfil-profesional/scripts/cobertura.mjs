// Comprueba que ninguna sección del portal ni dato de la experiencia quede sin decisión.
// Uso:
//   node cobertura.mjs lista   --portal <captura.txt> [--guia <portal.md>] --fuente <a.md> [--fuente <b.md>] --tabla <salida.md>
//   node cobertura.mjs revisar --portal <captura.txt> [--guia <portal.md>] --fuente <a.md> [--fuente <b.md>] --tabla <tabla.md> [--aplicar]
// «lista» crea la tabla con una fila por cada cosa y la decisión vacía; no pisa una tabla que ya existe.
// «revisar» vuelve a leer el portal y la fuente, y falla si falta una fila o una decisión. Con --aplicar también
// falla si quedan dudas o secciones sin abrir.
// La captura sale de secciones.js, que se corre en la página del portal.
// Sale con 0 si está completa, 1 si falta algo y 2 si los argumentos o los archivos están mal.
// Límite: ve que falta una fila, no que una decisión esté mal tomada.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const DECISIONES = ['entra', 'se queda', 'duda', 'queda fuera', 'sin abrir', 'no aplica'];
const HITO = /reconocimiento|premio|galard[oó]n|distinci[oó]n (?:por|de|a)\b|menci[oó]n de honor|\bbecas?\b|tarjeta profesional|matr[ií]cula profesional|\bT\.\s?P\.|\bpatente|ponencia|voluntariad[oa]|\baward|scholarship|volunteer/i;
const SECCION_LISTA = /educaci|estudio|certific|idioma|formaci|licencia|diploma|curso|education|language|obtenid/i;

export const limpiar = (s) => s.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/[*_`~]|\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const clave = (s) => limpiar(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const id = (tipo, s) => tipo[0].toUpperCase() + createHash('sha1').update(`${tipo}:${clave(s)}`).digest('hex').slice(0, 7);
const corto = (s, n = 110) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const sinRepetir = (filas) => [...new Map(filas.filter((f) => clave(f.que)).map((f) => [f.id, f])).values()];

// «Añadir idiomas» y «Editar idiomas» son la misma sección.
export function delPortal(captura) {
  return sinRepetir(captura.replace(/^\uFEFF/, '').split(/\r?\n/).map((l) => limpiar(l)
    .replace(/^(?:a[ñn]adir|agregar|editar|modificar|completar|add|edit)\s+(?:(?:tus?|mis?|your)\s+)?/i, '')).filter(Boolean)
    .map((que) => ({ id: id('portal', que), tipo: 'Portal', que: corto(que) })));
}

// Primera columna de la tabla que empieza por «Sección» en la guía del portal.
export function deLaGuia(texto) {
  const filas = [];
  let dentro = false;
  for (const l of texto.split(/\r?\n/)) {
    if (!l.startsWith('|')) { dentro = false; continue; }
    const celda = l.split('|')[1].trim();
    if (/^secci[oó]n/i.test(celda)) dentro = true;
    else if (dentro && !/^:?-+:?$/.test(celda)) filas.push(limpiar(celda));
  }
  return sinRepetir(filas.map((que) => ({ id: id('guia', que), tipo: 'Guía', que: corto(que) })));
}

// De la fuente: cada título con contenido propio, cada elemento de educación, certificaciones e idiomas, y cada línea
// con un hito (reconocimiento, premio, beca, tarjeta profesional…) aunque esté dentro de otra sección.
export function deLaFuente(texto) {
  const lineas = texto.replace(/^\uFEFF/, '').split(/\r?\n/);
  const filas = [];
  const pila = [];
  let codigo = false, encabezado = false;
  const poner = (que, n) => filas.push({ id: id('fuente', que), tipo: 'Experiencia', que: corto(limpiar(que)), linea: n + 1 });
  let i = 0;
  if (lineas[0] === '---') { i = lineas.indexOf('---', 1) + 1; }
  for (; i < lineas.length; i++) {
    const l = lineas[i];
    if (/^\s*(```|~~~)/.test(l)) { codigo = !codigo; continue; }
    if (codigo) continue;
    const t = l.match(/^(#{1,6})\s+(.+)/);
    if (t) {
      const nivel = t[1].length;
      pila.length = nivel - 1;
      pila[nivel - 1] = t[2];
      const sig = lineas.slice(i + 1).find((x) => x.trim() && !/^-{3,}$/.test(x.trim())) ?? '';
      const hijo = sig.match(/^(#{1,6})\s/);
      if (nivel > 1 && !(hijo && hijo[1].length > nivel)) poner(t[2], i);
      continue;
    }
    const fila = l.startsWith('|');
    if (fila && /^\|[\s:|-]+\|?$/.test(l)) { encabezado = false; continue; }
    if (fila && !(lineas[i - 1] ?? '').startsWith('|')) { encabezado = true; }
    if (fila && encabezado) continue;
    const elemento = l.match(/^[-*]\s+(?:\[.\]\s+)?(.+)/)?.[1] ?? (fila ? l.split('|').slice(1, 3).map((c) => c.trim()).join(' · ') : null);
    const enLista = pila.some((p) => p && SECCION_LISTA.test(p.replace(/casos? de estudio|case stud(?:y|ies)/gi, '')));
    if (elemento && enLista) poner(elemento, i);
    else if (HITO.test(l)) poner((elemento ?? l).replace(/^\s*(?:[-*>]\s*)+/, ''), i);
  }
  return sinRepetir(filas);
}

export function leerTabla(texto) {
  const filas = new Map();
  for (const l of texto.split(/\r?\n/)) {
    const c = l.split('|').map((x) => x.trim());
    if (/^[PGF][0-9a-f]{7}$/.test(c[1] ?? '')) {
      const n = c.length - 1;
      filas.set(c[1], { que: c[3], decision: limpiar(c[4] ?? '').toLowerCase(), motivo: c.slice(5, n).join('|').trim() });
    }
  }
  return filas;
}

export function revisar(esperadas, tabla, { aplicar = false } = {}) {
  const fallas = [];
  for (const f of esperadas) {
    const r = tabla.get(f.id);
    const donde = `${f.tipo}: ${f.que}${f.linea ? ` (línea ${f.linea})` : ''}`;
    if (!r) fallas.push(`falta la fila → ${donde}`);
    else if (!r.decision) fallas.push(`sin decisión → ${donde}`);
    else if (!DECISIONES.includes(r.decision)) fallas.push(`decisión que no existe, «${r.decision}» → ${donde}`);
    else if (r.decision === 'sin abrir' && f.tipo === 'Experiencia') fallas.push(`«sin abrir» es solo para el portal → ${donde}`);
    else if (r.decision !== 'se queda' && !r.motivo) fallas.push(`«${r.decision}» sin decir dónde o por qué → ${donde}`);
    else if (aplicar && ['duda', 'sin abrir'].includes(r.decision)) fallas.push(`«${r.decision}» sin resolver → ${donde}`);
  }
  return fallas;
}

export function resumen(esperadas, tabla) {
  const con = (d) => esperadas.filter((f) => tabla.get(f.id)?.decision === d);
  const partes = [`Cobertura: ${esperadas.length} de ${esperadas.length} con decisión`,
    DECISIONES.map((d) => `${d} ${con(d).length}`).join(' · ')];
  for (const [d, titulo] of [['duda', 'Te pregunto'], ['sin abrir', 'No lo abrí'], ['queda fuera', 'Queda fuera']]) {
    if (con(d).length) partes.push(`\n${titulo}:`, ...con(d).map((f) => `- ${f.que}: ${tabla.get(f.id).motivo}`));
  }
  return partes.join('\n');
}

export function crearTabla(esperadas) {
  return ['| Id | De dónde | Qué es | Decisión | Dónde entra o por qué |', '|---|---|---|---|---|',
    ...esperadas.map((f) => `| ${f.id} | ${f.tipo}${f.linea ? `, línea ${f.linea}` : ''} | ${f.que} |  |  |`), ''].join('\n');
}

function principal(argv) {
  const salir = (m) => { console.error(m); return 2; };
  const uso = 'Uso: node cobertura.mjs lista|revisar --portal <captura.txt> [--guia <portal.md>] --fuente <a.md> [--fuente <b.md>] --tabla <tabla.md> [--aplicar]';
  const [modo, ...resto] = argv;
  const o = { fuente: [] };
  for (let i = 0; i < resto.length; i++) {
    if (resto[i] === '--aplicar') { o.aplicar = true; continue; }
    const k = resto[i].replace(/^--/, ''), v = resto[++i];
    if (!['portal', 'guia', 'fuente', 'tabla'].includes(k) || !v) return salir(uso);
    if (k === 'fuente') o.fuente.push(v); else o[k] = v;
  }
  if (!['lista', 'revisar'].includes(modo) || !o.portal || !o.tabla || !o.fuente.length) return salir(uso);
  let portal, guia, fuente;
  try {
    const leer = (f) => fs.readFileSync(f, 'utf8');
    portal = delPortal(leer(o.portal));
    guia = o.guia ? deLaGuia(leer(o.guia)) : [];
    fuente = sinRepetir(o.fuente.flatMap((f) => deLaFuente(leer(f))));
  } catch (e) { return salir(`No se pudo leer: ${e.message}`); }
  // Una captura o una fuente vacía daría «completo» sin haber leído nada.
  if (!portal.length) return salir('La captura del portal no trae ninguna sección.');
  if (o.guia && !guia.length) return salir('La guía no trae la tabla de secciones.');
  if (!fuente.length) return salir('La fuente no trae ningún dato.');
  const esperadas = [...portal, ...guia, ...fuente];
  if (modo === 'lista') {
    if (fs.existsSync(o.tabla)) return salir(`Ya existe ${o.tabla}: no se reemplaza.`);
    fs.writeFileSync(o.tabla, crearTabla(esperadas));
    console.log(`${esperadas.length} filas: ${portal.length} del portal, ${guia.length} de la guía y ${fuente.length} de la experiencia.`);
    return 0;
  }
  let tabla;
  try { tabla = leerTabla(fs.readFileSync(o.tabla, 'utf8')); } catch (e) { return salir(`No se pudo leer: ${e.message}`); }
  const fallas = revisar(esperadas, tabla, o);
  if (fallas.length) {
    console.error(`INCOMPLETO: ${fallas.length} de ${esperadas.length}\n${fallas.map((f) => `- ${f}`).join('\n')}`);
    return 1;
  }
  console.log(resumen(esperadas, tabla));
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) process.exitCode = principal(process.argv.slice(2));
