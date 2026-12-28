// Correr: node --test pruebas/perfil-profesional/cobertura.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { delPortal, deLaGuia, deLaFuente, leerTabla, revisar, crearTabla } from '../../plugins/busqueda-empleo/skills/perfil-profesional/scripts/cobertura.mjs';

const script = fileURLToPath(new URL('../../plugins/busqueda-empleo/skills/perfil-profesional/scripts/cobertura.mjs', import.meta.url));
const PORTAL = 'Editar descripción\nAñadir idiomas\nEditar idiomas\nAñadir reconocimientos\nDatos requeridos por el servicio público\n';
const FUENTE = `---
tags: [x]
---
# Experiencia de Ana

## Trabajo

### Analista — Empresa Uno

- Hizo pruebas de pagos.
- **Reconocimiento del cliente al equipo en 2025**, por la respuesta oportuna.

## Educación y certificaciones

- Tecnóloga en Software · T.P. 000
- Scrum, 2025

| Curso | Emisor |
|---|---|
| Pruebas de API | Academia |

\`\`\`
## esto es código
\`\`\`
`;
const que = (filas) => filas.map((f) => f.que);
const llenar = (filas, d = 'entra', m = 'descripción') => crearTabla(filas).replace(/\|  \|  \|$/gm, `| ${d} | ${m} |`);

test('añadir y editar la misma sección es una fila, y entra la que solo tiene un ícono', () => {
  assert.deepEqual(que(delPortal(PORTAL)), ['descripción', 'idiomas', 'reconocimientos', 'Datos requeridos por el servicio público']);
});
test('la guía da la primera columna de la tabla de secciones, no otras tablas', () => {
  assert.deepEqual(que(deLaGuia('| Sección | Peso |\n|---|---|\n| Titular | Alto |\n| Video | Bajo |\n\n| Otra | x |\n|---|---|\n| no | 1 |\n')), ['Titular', 'Video']);
});
test('de la fuente salen títulos con contenido, estudios, cursos y el reconocimiento escondido en un cargo', () => {
  assert.deepEqual(que(deLaFuente(FUENTE)), ['Analista — Empresa Uno', 'Reconocimiento del cliente al equipo en 2025, por la respuesta oportuna.',
    'Educación y certificaciones', 'Tecnóloga en Software · T.P. 000', 'Scrum, 2025', 'Pruebas de API · Academia']);
});
test('«casos de estudio» no son estudios y una renuncia voluntaria no es voluntariado', () => {
  assert.deepEqual(que(deLaFuente('## Casos de estudio\n\n#### Proyecto X\n\n- detalle técnico\n- renuncia voluntaria\n')), ['Proyecto X']);
});
test('una fila que falta se detecta', () => {
  const filas = deLaFuente(FUENTE);
  const texto = llenar(filas).split('\n').filter((l) => !l.includes('Reconocimiento')).join('\n');
  const f = revisar(filas, leerTabla(texto));
  assert.equal(f.length, 1);
  assert.match(f[0], /falta la fila.*Reconocimiento/);
});
test('decisión vacía, inventada o sin motivo no pasa', () => {
  const filas = delPortal('Editar titular');
  assert.match(revisar(filas, leerTabla(crearTabla(filas)))[0], /sin decisión/);
  assert.match(revisar(filas, leerTabla(llenar(filas, 'luego', 'x')))[0], /no existe/);
  assert.match(revisar(filas, leerTabla(llenar(filas, 'queda fuera', '')))[0], /sin decir/);
  assert.deepEqual(revisar(filas, leerTabla(llenar(filas, 'se queda', ''))), []);
});
test('un dato de la experiencia no puede quedar «sin abrir»', () => {
  const filas = deLaFuente(FUENTE);
  assert.equal(revisar(filas, leerTabla(llenar(filas, 'sin abrir', 'x'))).length, filas.length);
});
test('una duda se puede proponer, pero no aplicar', () => {
  const filas = delPortal('Editar titular');
  const t = leerTabla(llenar(filas, 'duda', 'es del equipo, ¿lo pongo?'));
  assert.deepEqual(revisar(filas, t), []);
  assert.equal(revisar(filas, t, { aplicar: true }).length, 1);
});
test('por consola: lista, revisa, avisa si la fuente cambió y no pisa la tabla', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cobertura-'));
  const [p, f, t] = ['p.txt', 'f.md', 't.md'].map((x) => path.join(d, x));
  const correr = (...a) => spawnSync(process.execPath, [script, ...a, '--portal', p, '--fuente', f, '--tabla', t], { encoding: 'utf8' });
  fs.writeFileSync(p, PORTAL); fs.writeFileSync(f, FUENTE);
  assert.equal(correr('lista').status, 0);
  assert.equal(correr('lista').status, 2);
  assert.equal(correr('revisar').status, 1);
  fs.writeFileSync(t, llenar([...delPortal(PORTAL), ...deLaFuente(FUENTE)], 'queda fuera', 'regla suya'));
  const ok = correr('revisar');
  assert.equal(ok.status, 0);
  assert.match(ok.stdout, /10 de 10 con decisión[\s\S]*Queda fuera:[\s\S]*Reconocimiento/);
  fs.appendFileSync(f, '\n- Inglés B2\n\n## Idiomas\n\n- Francés A1\n');
  const cambio = correr('revisar');
  assert.equal(cambio.status, 1);
  assert.match(cambio.stderr, /Francés/);
  fs.writeFileSync(p, '');
  assert.equal(correr('revisar').status, 2);
  fs.rmSync(d, { recursive: true });
});
