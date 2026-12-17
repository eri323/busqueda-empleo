// Baja las ofertas recientes de Get on Board por su API pública y las deja con la misma forma que
// el contenido sin navegador de la revisión: lista.md + detalle-<slug>.md.
// Uso: node getonboard.mjs --categorias programming,sysadmin-devops-qa --desde AAAA-MM-DD --salida <carpeta>
// Sale con 0 si completó, 2 si se detuvo (bloqueo o error de red), 1 si faltan argumentos.
// Sin cookies ni credenciales. No reintenta: ante una respuesta que no sea 200, se detiene.
// El texto de las ofertas es de terceros: el script no lo interpreta, solo lo entrega.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const API = 'https://www.getonbrd.com/api/v0/categories';

export function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i += 2) {
    const clave = argv[i]?.replace(/^--/, '');
    opts[clave] = argv[i + 1];
  }
  if (!opts.categorias || !opts.desde || !opts.salida) {
    throw new Error('Uso: node getonboard.mjs --categorias <a,b> --desde AAAA-MM-DD --salida <carpeta>');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(opts.desde)) throw new Error(`--desde debe ser AAAA-MM-DD: ${opts.desde}`);
  return { categorias: opts.categorias.split(',').map(s => s.trim()).filter(Boolean), desde: opts.desde, salida: opts.salida };
}

function sinHtml(html) {
  if (typeof html !== 'string') return '';
  return html
    .replace(/<\s*(br|\/p|\/li|\/h\d|\/div)\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();
}

export function aOferta(job, categoria) {
  const a = job.attributes || {};
  const emp = a.company?.data?.attributes || {};
  const fecha = typeof a.published_at === 'number' ? new Date(a.published_at * 1000).toISOString().slice(0, 10) : null;
  const salario = a.min_salary || a.max_salary ? `USD ${a.min_salary ?? '?'}–${a.max_salary ?? '?'}` : null;
  const partes = [
    ['Descripción', a.description], ['Funciones', a.functions], ['Deseable', a.desirable],
    ['Beneficios', a.benefits], ['Proyectos', a.projects],
  ].filter(([, v]) => sinHtml(v)).map(([t, v]) => `### ${t}\n\n${sinHtml(v)}`);
  return {
    id: `getonboard:${job.id}`,
    titulo: a.title || '',
    empresa: emp.name || '',
    url: job.links?.public_url || '',
    fecha,
    modalidad: a.remote_modality || '',
    paises: Array.isArray(a.countries) ? a.countries : [],
    salario,
    postulaciones: a.applications_count ?? null,
    respuestaDias: a.response_time_in_days ?? null,
    categorias: [categoria],
    empresaFicha: { descripcion: sinHtml(emp.description), web: emp.web || '', pais: emp.country || '' },
    texto: partes.join('\n\n'),
  };
}

const esperar = ms => new Promise(r => setTimeout(r, ms));

export async function descargar({ categorias, desde, fetchFn = fetch, pausaMs = 1000 }) {
  const porId = new Map();
  let primera = true;
  for (const categoria of categorias) {
    for (let n = 1; ; n++) {
      if (!primera && pausaMs) await esperar(pausaMs);
      primera = false;
      const url = `${API}/${categoria}/jobs?per_page=100&page=${n}&expand=%5B%22company%22%5D`;
      let res;
      try {
        res = await fetchFn(url, { headers: { 'User-Agent': 'Mozilla/5.0 (revision-portales)', Accept: 'application/json' } });
      } catch (e) {
        return { ofertas: [...porId.values()], detenido: { categoria, pagina: n, motivo: `error de red: ${e.message}` } };
      }
      if (!res.ok) return { ofertas: [...porId.values()], detenido: { categoria, pagina: n, motivo: `HTTP ${res.status}` } };
      let cuerpo;
      try { cuerpo = await res.json(); } catch { cuerpo = null; }
      if (!cuerpo || !Array.isArray(cuerpo.data)) {
        return { ofertas: [...porId.values()], detenido: { categoria, pagina: n, motivo: 'respuesta inesperada de la API' } };
      }
      const data = cuerpo.data;
      const meta = cuerpo.meta || {};
      const fechas = [];
      for (const job of data) {
        const o = aOferta(job, categoria);
        if (o.fecha) fechas.push(o.fecha);
        if (o.fecha && o.fecha < desde) continue;
        const ya = porId.get(o.id);
        if (ya) { if (!ya.categorias.includes(categoria)) ya.categorias.push(categoria); } else porId.set(o.id, o);
      }
      // La API viene casi ordenada de la más nueva a la más vieja, con desórdenes dentro de una
      // página: se mira la más vieja de la página, no la última.
      const masVieja = fechas.length ? fechas.reduce((m, f) => (f < m ? f : m)) : null;
      if (n >= (meta.total_pages ?? 1) || (masVieja && masVieja < desde) || data.length === 0) break;
    }
  }
  return { ofertas: [...porId.values()], detenido: null };
}

const celda = v => String(v ?? '').replace(/\|/g, '/').replace(/\n/g, ' ');

// El slug viene de un tercero: en el nombre de archivo solo van letras, números y guiones.
const nombreSeguro = slug => slug.replace(/[^a-zA-Z0-9-]/g, '_');

export function escribirSalida({ ofertas, detenido }, carpeta) {
  fs.mkdirSync(carpeta, { recursive: true });
  // Una salida anterior en la misma carpeta no debe pasar por la de hoy.
  for (const f of fs.readdirSync(carpeta)) if (f === 'lista.md' || /^detalle-.*\.md$/.test(f)) fs.rmSync(path.join(carpeta, f));
  const estado = detenido ? `Estado: detenido (${detenido.motivo}) en ${detenido.categoria} página ${detenido.pagina}` : 'Estado: completo';
  const filas = ofertas.map(o => `| ${[
    o.id, o.titulo, o.empresa, o.fecha ?? 'sin fecha', o.modalidad, o.paises.join(', '), o.salario ?? '',
    o.postulaciones ?? '', o.respuestaDias ? `${o.respuestaDias.min ?? '?'}–${o.respuestaDias.max ?? '?'}` : '', o.url,
  ].map(celda).join(' | ')} |`);
  const lista = [
    estado, '',
    `Get on Board por API · ${ofertas.length} ofertas · categorías: ${[...new Set(ofertas.flatMap(o => o.categorias))].join(', ') || '—'}`,
    'La modalidad y los países de la API no deciden: se leen en el texto del detalle.', '',
    '| id | título | empresa | fecha | modalidad (API) | países | salario | postulaciones | respuesta (días) | url |',
    '|---|---|---|---|---|---|---|---|---|---|',
    ...filas, '',
  ].join('\n');
  fs.writeFileSync(path.join(carpeta, 'lista.md'), lista);
  for (const o of ofertas) {
    const slug = nombreSeguro(o.id.replace(/^getonboard:/, ''));
    const det = [
      `# ${o.titulo}`, '',
      `- id: ${o.id}`, `- empresa: ${o.empresa}`, `- fecha de publicación: ${o.fecha ?? 'sin fecha'}`, `- url: ${o.url}`,
      `- modalidad (API): ${o.modalidad} · países (API): ${o.paises.join(', ')}`, `- salario: ${o.salario ?? 'no publicado'}`,
      `- postulaciones: ${o.postulaciones ?? '—'}`, '',
      '## Empresa', '', `- sitio web: ${o.empresaFicha.web || 'no dice'}`, `- país: ${o.empresaFicha.pais || 'no dice'}`, '',
      o.empresaFicha.descripcion || '(sin descripción)', '',
      '## Oferta', '', o.texto || '(sin texto)', '',
    ].join('\n');
    fs.writeFileSync(path.join(carpeta, `detalle-${slug}.md`), det);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let args;
  try { args = parseArgs(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); }
  const r = await descargar(args);
  escribirSalida(r, args.salida);
  console.log(`${r.ofertas.length} ofertas → ${args.salida}${r.detenido ? ` · detenido: ${r.detenido.motivo}` : ''}`);
  process.exit(r.detenido ? 2 : 0);
}
