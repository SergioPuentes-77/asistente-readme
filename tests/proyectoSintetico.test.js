'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { revisarArchivos } = require('../servicio-local/src/revisarArchivos');
const { archivosSinteticos, resultadoEsperado } = require('./datos/proyectoSintetico');

test('proyecto sintético: el resultado coincide con el esperado a mano', () => {
  assert.deepStrictEqual(revisarArchivos(archivosSinteticos), resultadoEsperado);
});

test('proyecto sintético: el resultado no contiene los valores de las claves', () => {
  const texto = JSON.stringify(revisarArchivos(archivosSinteticos));
  assert.strictEqual(texto.includes('ABCD-FICTICIO-0000'), false);
  assert.strictEqual(texto.includes('ficticia-no-real'), false);
  assert.strictEqual(texto.includes('ficticia123'), false);
});
