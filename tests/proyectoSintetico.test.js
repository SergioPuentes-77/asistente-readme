'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { revisarArchivos } = require('../servicio-local/src/revisarArchivos');
const { archivosSinteticos, resultadoEsperado } = require('./datos/proyectoSintetico');

test('proyecto sintético: el resultado coincide con el esperado a mano', () => {
  assert.deepStrictEqual(revisarArchivos(archivosSinteticos), resultadoEsperado);
});
