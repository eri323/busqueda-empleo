// Pruebas de scripts/getonboard.mjs. Correr: node --test pruebas/revision-portales/getonboard.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs, aOferta, descargar, escribirSalida } from '../../plugins/busqueda-empleo/skills/revision-portales/scripts/getonboard.mjs';

// Una oferta como la devuelve la API (forma vista el 2026-12-16).
function job(slug, fechaISO, extra = {}) {
  return {
    id: slug,
    type: 'job',
    attributes: {
      title: `Cargo ${slug}`,
      description: '<p>Descripción</p>',
      functions: '<ul><li>Funciones</li></ul>',
      desirable: null,
      benefits: null,
      projects: null,
      remote_modality: 'fully_remote',
      countries: ['Remote'],
      min_salary: null,
      max_salary: null,
      published_at: fechaISO === null ? undefined : Date.parse(`${fechaISO}T12:00:00Z`) / 1000,
      applications_count: 7,
      response_time_in_days: { min: 1, max: 3 },
      company: { data: { id: 'empresa', type: 'company', attributes: { name: 'Empresa X', description: '<p>Hace software</p>', web: 'https://x.test', country: 'Chile' } } },
      ...extra,
    },
    links: { public_url: `https://www.getonbrd.com/jobs/${slug}` },
  };
}

// fetch falso: responde según categoría y página; cuenta las llamadas y guarda las URLs.
function falso(paginas, totalPages, { status = {} } = {}) {
  const f = async (url) => {
    f.llamadas++;
    f.urls.push(url);
    const [, cat] = url.match(/categories\/([^/]+)\/jobs/);
    const n = Number(url.match(/[?&]page=(\d+)/)[1]);
    const st = status[`${cat}:${n}`];
    if (st) return { ok: false, status: st, json: async () => ({}) };
    const data = (paginas[cat] || [])[n - 1] || [];
    return { ok: true, status: 200, json: async () => ({ data, meta: { page: n, per_page: 100, total_pages: totalPages[cat] ?? 1 } }) };
  };
  f.llamadas = 0;
  f.urls = [];
  return f;
}

test('aOferta: fecha, salario, empresa y texto sin HTML', () => {
  const o = aOferta(job('qa-x', '2026-12-10', { min_salary: 2000, max_salary: 2200, description: '<p>Probar <b>APIs</b></p>' }), 'programming');
  assert.equal(o.id, 'getonboard:qa-x');
  assert.equal(o.fecha, '2026-12-10');
  assert.equal(o.salario, 'USD 2000–2200');
  assert.equal(o.empresa, 'Empresa X');
  assert.equal(o.url, 'https://www.getonbrd.com/jobs/qa-x');
  assert.deepEqual(o.categorias, ['programming']);
  assert.equal(o.empresaFicha.web, 'https://x.test');
  assert.ok(!o.texto.includes('<'));
  assert.ok(o.texto.includes('Probar APIs'));
});

test('aOferta: sin salario queda null', () => {
  assert.equal(aOferta(job('a', '2026-12-10'), 'qa').salario, null);
});

test('aOferta: sin published_at queda con fecha null', () => {
  assert.equal(aOferta(job('sin-fecha', null), 'qa').fecha, null);
});

test('corta por fecha y no pide la página siguiente', async () => {
  const f = falso({ programming: [[job('a', '2026-12-15'), job('b', '2026-12-10'), job('c', '2026-12-01')]] }, { programming: 3 });
  const r = await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.deepEqual(r.ofertas.map(o => o.fecha), ['2026-12-15', '2026-12-10']);
  assert.equal(f.llamadas, 1);
  assert.equal(r.detenido, null);
});

test('pasa de página si la más vieja de la página es posterior al corte', async () => {
  const f = falso({ programming: [[job('a', '2026-12-15'), job('b', '2026-12-10')], [job('c', '2026-12-05')]] }, { programming: 2 });
  const r = await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.equal(f.llamadas, 2);
  assert.equal(r.ofertas.length, 3);
});

test('una oferta con fecha null no corta la paginación y se conserva', async () => {
  const f = falso({ programming: [[job('a', '2026-12-15'), job('sin', null)], [job('c', '2026-12-05')]] }, { programming: 2 });
  const r = await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.equal(f.llamadas, 2);
  assert.ok(r.ofertas.some(o => o.id === 'getonboard:sin' && o.fecha === null));
});

test('quita repetidas entre categorías', async () => {
  const f = falso({ a: [[job('mismo', '2026-12-10')]], b: [[job('mismo', '2026-12-10')]] }, { a: 1, b: 1 });
  const r = await descargar({ categorias: ['a', 'b'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.equal(r.ofertas.length, 1);
  assert.deepEqual(r.ofertas[0].categorias, ['a', 'b']);
});

test('se detiene ante un 403 sin reintentar ni seguir con otra categoría', async () => {
  const f = falso(
    { programming: [[job('a', '2026-12-15'), job('b', '2026-12-14'), job('c', '2026-12-13')]], qa: [[job('d', '2026-12-15')]] },
    { programming: 2, qa: 1 },
    { status: { 'programming:2': 403 } },
  );
  const r = await descargar({ categorias: ['programming', 'qa'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.deepEqual(r.detenido, { categoria: 'programming', pagina: 2, motivo: 'HTTP 403' });
  assert.equal(f.llamadas, 2);
  assert.equal(r.ofertas.length, 3);
});

test('un error de red también detiene', async () => {
  const f = async () => { throw new Error('ECONNRESET'); };
  const r = await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.equal(r.detenido.categoria, 'programming');
  assert.match(r.detenido.motivo, /ECONNRESET/);
});

test('la URL lleva per_page=100 y expand codificado', async () => {
  const f = falso({ programming: [[job('a', '2026-12-15')]] }, { programming: 1 });
  await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.match(f.urls[0], /\/api\/v0\/categories\/programming\/jobs\?per_page=100&page=1&expand=%5B%22company%22%5D$/);
});

test('parseArgs lee las tres opciones', () => {
  assert.deepEqual(parseArgs(['--categorias', 'programming,qa', '--desde', '2026-12-01', '--salida', 'x']), { categorias: ['programming', 'qa'], desde: '2026-12-01', salida: 'x' });
});

test('parseArgs exige --desde con formato AAAA-MM-DD', () => {
  assert.throws(() => parseArgs(['--categorias', 'qa', '--salida', 'x']));
  assert.throws(() => parseArgs(['--categorias', 'qa', '--desde', '16/12/2026', '--salida', 'x']));
});

test('escribirSalida deja lista.md con estado e ids, y un detalle por oferta', () => {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'gob-'));
  const o = aOferta(job('qa-x', '2026-12-10', { description: '<p>Probar APIs</p>' }), 'programming');
  escribirSalida({ ofertas: [o], detenido: null }, carpeta);
  const lista = fs.readFileSync(path.join(carpeta, 'lista.md'), 'utf8');
  assert.match(lista.split('\n')[0], /^Estado: completo/);
  assert.ok(lista.includes('getonboard:qa-x'));
  assert.ok(lista.includes('2026-12-10'));
  const detalle = fs.readFileSync(path.join(carpeta, 'detalle-qa-x.md'), 'utf8');
  assert.ok(detalle.includes('Probar APIs'));
  assert.ok(detalle.includes('https://x.test'));
});

test('escribirSalida dice dónde se detuvo', () => {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'gob-'));
  escribirSalida({ ofertas: [], detenido: { categoria: 'programming', pagina: 2, motivo: 'HTTP 403' } }, carpeta);
  const primera = fs.readFileSync(path.join(carpeta, 'lista.md'), 'utf8').split('\n')[0];
  assert.equal(primera, 'Estado: detenido (HTTP 403) en programming página 2');
});

// Revisión final 0.7.0: una respuesta 200 que no es la esperada detiene, no tumba el script.
test('un 200 con cuerpo que no es JSON detiene la descarga', async () => {
  const f = async () => ({ ok: true, status: 200, json: async () => { throw new SyntaxError('Unexpected token <'); } });
  const r = await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.equal(r.detenido.categoria, 'programming');
  assert.match(r.detenido.motivo, /respuesta inesperada/);
});

test('un 200 con data null detiene la descarga', async () => {
  const f = async () => ({ ok: true, status: 200, json: async () => ({ data: null, meta: null }) });
  const r = await descargar({ categorias: ['programming'], desde: '2026-12-02', fetchFn: f, pausaMs: 0 });
  assert.match(r.detenido.motivo, /respuesta inesperada/);
});

test('escribirSalida borra la salida anterior de la carpeta', () => {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'gob-'));
  fs.writeFileSync(path.join(carpeta, 'detalle-vieja.md'), 'de ayer');
  escribirSalida({ ofertas: [], detenido: null }, carpeta);
  assert.ok(!fs.existsSync(path.join(carpeta, 'detalle-vieja.md')));
});

test('el slug no puede sacar el detalle de la carpeta', () => {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'gob-'));
  const o = aOferta(job('../../fuera', '2026-12-10'), 'qa');
  escribirSalida({ ofertas: [o], detenido: null }, carpeta);
  assert.ok(!fs.existsSync(path.join(carpeta, '..', '..', 'fuera.md')));
  assert.ok(fs.readdirSync(carpeta).some(f => f.startsWith('detalle-') && !f.includes('/')));
});
