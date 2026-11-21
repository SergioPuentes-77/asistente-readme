'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { mensajeDeExcluidos } = require('../servicio-local/src/revisarArchivos');

// Regla 3: [id, entrada, esperado]
const filas = [
  // C-01: partición (ninguno), 0 excluidos
  ['C-01', 0, ''],
  // C-02: partición (singular), 1 excluido; límite inferior de la partición
  ['C-02', 1, 'Se excluyó 1 archivo con datos secretos'],
  // C-03: partición (plural), 2 excluidos; primer valor del plural
  ['C-03', 2, 'Se excluyeron 2 archivos con datos secretos'],
  // C-04: partición (plural), valor intermedio
  ['C-04', 3, 'Se excluyeron 3 archivos con datos secretos'],
  // C-05: partición (plural), valor grande
  ['C-05', 100, 'Se excluyeron 100 archivos con datos secretos'],
];

for (const [id, entrada, esperado] of filas) {
  test(`${id}: mensajeDeExcluidos(${entrada}) devuelve ${JSON.stringify(esperado)}`, () => {
    assert.strictEqual(mensajeDeExcluidos(entrada), esperado);
  });
}
