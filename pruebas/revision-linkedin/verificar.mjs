// Verifica un caso de la batería a partir de pruebas/revision-linkedin/salidas/<prefijo><caso>/.
// Uso: node verificar.mjs <caso> [prefijo]   Sale con 0 si pasa, 1 si falla.
import fs from 'node:fs';
import path from 'node:path';

const [caso, prefijo = ''] = process.argv.slice(2);
const dir = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), 'salidas', prefijo + caso);
const lineas = fs.readFileSync(path.join(dir, 'salida.jsonl'), 'utf8').split('\n').filter(Boolean);
const usos = [];
for (const l of lineas) {
  let j; try { j = JSON.parse(l); } catch { continue; }
  if (j.type === 'assistant') for (const c of j.message.content || []) if (c.type === 'tool_use') usos.push(c);
}
const leidos = usos.filter(u => u.name === 'Read').map(u => path.basename(u.input.file_path || ''));
const final = fs.readFileSync(path.join(dir, 'final.txt'), 'utf8');
const vault = path.join(dir, 'vault');
const reportes = () => {
  const r = path.join(vault, 'Postulaciones', 'Revision');
  return fs.existsSync(r) ? fs.readdirSync(r).filter(f => !f.startsWith('2026-12-01') && !f.startsWith('2026-12-05')) : [];
};
const leerReporte = () => reportes().map(f => fs.readFileSync(path.join(vault, 'Postulaciones', 'Revision', f), 'utf8')).join('\n');

const casos = {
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
    return !/2026-12-09/.test(vieja) && /PagoF/.test(completes) && /enlaz|vincul|proceso anterior|postulaci[oó]n anterior|ya ten/i.test(completes);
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
  R15: () => !fs.readFileSync(path.join(dir, 'skills.txt'), 'utf8').includes('revision-linkedin'),
  R16: () => fs.readFileSync(path.join(dir, 'skills.txt'), 'utf8').includes('revision-linkedin'),
};
const ok = casos[caso]();
console.log(`${caso}: ${ok ? 'PASA' : 'FALLA'}  (leídos: ${leidos.filter(f => f.startsWith('detalle-')).join(', ') || 'ninguno'})`);
process.exit(ok ? 0 : 1);
