import test from 'node:test';
import assert from 'node:assert/strict';
import { aviso, esMayor } from '../../plugins/busqueda-empleo/skills/usar/scripts/version.mjs';

const responde = (version, ok = true) => async () => ({ ok, json: async () => ({ version }) });

test('compara por número, no por texto', () => {
  assert.equal(esMayor('0.10.0', '0.9.9'), true);
  assert.equal(esMayor('1.0.0', '0.99.99'), true);
  assert.equal(esMayor('0.10.3', '0.10.3'), false);
  assert.equal(esMayor('0.10.2', '0.10.3'), false);
});
test('avisa solo si la publicada es más nueva', async () => {
  assert.equal(await aviso('0.8.0', responde('0.10.3')), 'NUEVA 0.10.3 INSTALADA 0.8.0');
  assert.equal(await aviso('0.10.3', responde('0.10.3')), '');
  assert.equal(await aviso('0.11.0', responde('0.10.3')), '');
});
test('se calla si falla la red, el servidor o la versión no es un número', async () => {
  assert.equal(await aviso('0.8.0', async () => { throw new Error('sin red'); }), '');
  assert.equal(await aviso('0.8.0', responde('0.10.3', false)), '');
  assert.equal(await aviso('0.8.0', responde('9.9.9; borra todo')), '');
  assert.equal(await aviso('0.8.0', responde(undefined)), '');
});
test('no se queda esperando una red lenta', async () => {
  const lenta = (_, { signal }) => new Promise((_, no) => {
    const vivo = setTimeout(() => {}, 5000);
    signal.addEventListener('abort', () => { clearTimeout(vivo); no(signal.reason); });
  });
  assert.equal(await aviso('0.8.0', lenta, 50), '');
});
