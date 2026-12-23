// node --test pruebas/postulaciones/cv.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const S = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../plugins/busqueda-empleo/skills/postulaciones/scripts');
const ejemplo = () => JSON.parse(fs.readFileSync(path.join(S, 'cv-ejemplo.json'), 'utf8'));
function correr(datos, extra = ['--sin-pdf']) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cv prueba ñ-'));
  fs.writeFileSync(path.join(d, 'datos.json'), typeof datos === 'string' ? datos : JSON.stringify(datos));
  const r = spawnSync(process.execPath, [path.join(S, 'cv.mjs'), path.join(d, 'datos.json'), path.join(d, 'salida'), ...extra], { encoding: 'utf8' });
  return { ...r, f: (ext) => path.join(d, 'salida', `CV_Ana_Ejemplo_Empresa${ext}`) };
}
// Lee el ZIP por su directorio central, como lo hace Word, y comprueba cada CRC.
function leerZip(f) {
  const b = fs.readFileSync(f), fin = b.length - 22, out = {};
  let c = b.readUInt32LE(fin + 16);
  for (let i = b.readUInt16LE(fin + 10); i > 0; i--) {
    assert.equal(b.readUInt32LE(c), 0x02014b50);
    const n = b.readUInt16LE(c + 28), pos = b.readUInt32LE(c + 42), nombre = b.toString('utf8', c + 46, c + 46 + n);
    const ini = pos + 30 + b.readUInt16LE(pos + 26) + b.readUInt16LE(pos + 28);
    const datos = zlib.inflateRawSync(b.subarray(ini, ini + b.readUInt32LE(c + 20)));
    assert.equal(zlib.crc32(datos), b.readUInt32LE(c + 16), nombre);
    out[nombre] = datos.toString('utf8'); c += 46 + n;
  }
  return out;
}

test('genera docx y html con el mismo contenido', () => {
  const r = correr(ejemplo());
  assert.equal(r.status, 0, r.stderr);
  const doc = leerZip(r.f('.docx'))['word/document.xml'], html = fs.readFileSync(r.f('.html'), 'utf8');
  for (const t of ['Ana Ejemplo', 'EXPERIENCIA PROFESIONAL', 'Qué problema había, qué hizo y qué cambió.', 'Inglés B1']) {
    assert.ok(doc.includes(t), t); assert.ok(html.includes(t), t);
  }
  assert.ok(!doc.includes('FORMACIÓN COMPLEMENTARIA'), 'una sección vacía no lleva título');
});
test('escapa el texto', () => {
  const d = ejemplo(); d.cv.perfil = 'C++ & <script>alert(1)</script> "x"';
  const r = correr(d);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(!fs.readFileSync(r.f('.html'), 'utf8').includes('<script>'));
  assert.ok(leerZip(r.f('.docx'))['word/document.xml'].includes('C++ &amp; &lt;script&gt;'));
});
test('un dato entre corchetes no sale en el CV', () => {
  const d = ejemplo(); d.cv.experiencia[0].bloques[0].vinetas.push('Atendí a [cuántos] clientes');
  const r = correr(d);
  assert.equal(r.status, 1); assert.match(r.stderr, /\[cuántos\]/);
});
test('las listas con un solo texto no se confunden con corchetes', () => {
  const d = ejemplo(); d.cv.experiencia[0].bloques[0].vinetas = ['Uso de array[] y listas'];
  assert.equal(correr(d).status, 0);
});
test('datos incompletos o mal formados: error claro', () => {
  const d = ejemplo(); delete d.cv.titular;
  assert.match(correr(d).stderr, /cv\.titular/);
  assert.equal(correr('{ mal').status, 1);
  const e = ejemplo(); e.archivo = '../fuera';
  assert.equal(correr(e).status, 1);
});
test('PDF de una página, contado por paginas.mjs', { skip: process.env.SIN_NAVEGADOR }, () => {
  const r = correr(ejemplo(), []);
  assert.equal(r.status, 0, r.stderr);
  const c = spawnSync(process.execPath, [path.join(S, 'paginas.mjs'), r.f('.pdf'), '1'], { encoding: 'utf8' });
  assert.equal(c.status, 0, c.stdout);
});
