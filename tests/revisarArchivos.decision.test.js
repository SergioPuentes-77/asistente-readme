'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { revisarArchivos } = require('../servicio-local/src/revisarArchivos');

const MSG_1 = 'Se excluyó 1 archivo con datos secretos';
const MSG_2 = 'Se excluyeron 2 archivos con datos secretos';

// Resultados esperados: [id, entrada, esperado]
const filas = [
  // D-01: tabla de decisión R1, es de claves = Sí, tiene clave = Sí
  ['D-01',
    [{ ruta: '.env', contenido: 'DB_PASSWORD=abc123' }],
    { permitido: true, excluidos: ['.env'], bloqueos: [], mensaje: MSG_1 }],
  // D-02: tabla de decisión R1, es de claves = Sí, tiene clave = No (no importa)
  ['D-02',
    [{ ruta: '.env', contenido: 'PUERTO=3000' }],
    { permitido: true, excluidos: ['.env'], bloqueos: [], mensaje: MSG_1 }],
  // D-03: tabla de decisión R2, es de claves = No, tiene clave = Sí
  ['D-03',
    [{ ruta: 'config.php', contenido: 'API_KEY=XXXX-0000' }],
    { permitido: false, excluidos: [], bloqueos: [{ ruta: 'config.php', linea: 1 }], mensaje: '' }],
  // D-04: tabla de decisión R3, es de claves = No, tiene clave = No
  ['D-04',
    [{ ruta: 'README.md', contenido: '# Proyecto' }],
    { permitido: true, excluidos: [], bloqueos: [], mensaje: '' }],
  // D-05: combinación, un `.env` y un código con clave
  ['D-05',
    [{ ruta: '.env', contenido: 'API_KEY=1' }, { ruta: 'config.php', contenido: 'API_KEY=2' }],
    { permitido: false, excluidos: ['.env'], bloqueos: [{ ruta: 'config.php', linea: 1 }], mensaje: MSG_1 }],
  // D-06: combinación, dos archivos de claves (permitido = true, escenario 1 de HU-01)
  ['D-06',
    [{ ruta: '.env', contenido: 'API_KEY=1' }, { ruta: 'api/.env.local', contenido: 'PASSWORD=2' }],
    { permitido: true, excluidos: ['.env', 'api/.env.local'], bloqueos: [], mensaje: MSG_2 }],
  // D-07: combinación, dos archivos de código con clave, bloqueos en orden de entrada
  ['D-07',
    [{ ruta: 'a.js', contenido: 'API_KEY=1' }, { ruta: 'b.js', contenido: 'PASSWORD=2' }],
    { permitido: false, excluidos: [], bloqueos: [{ ruta: 'a.js', linea: 1 }, { ruta: 'b.js', linea: 1 }], mensaje: '' }],
  // D-08: límite, lista vacía
  ['D-08',
    [],
    { permitido: true, excluidos: [], bloqueos: [], mensaje: '' }],
  // D-09: límite, un archivo con claves en dos líneas
  ['D-09',
    [{ ruta: 'app.js', contenido: 'API_KEY=1\nx\nPASSWORD=2' }],
    { permitido: false, excluidos: [], bloqueos: [{ ruta: 'app.js', linea: 1 }, { ruta: 'app.js', linea: 3 }], mensaje: '' }],
];

for (const [id, entrada, esperado] of filas) {
  test(`${id}: revisarArchivos devuelve el resultado esperado`, () => {
    assert.deepStrictEqual(revisarArchivos(entrada), esperado);
  });
}

// Entradas inválidas: [id, entrada]; el esperado es TypeError
const filasInvalidas = [
  // D-10: partición inválida, `null`
  ['D-10', null],
  // D-11: partición inválida, texto en vez de lista
  ['D-11', 'config.php'],
  // D-12: partición inválida, objeto en vez de lista
  ['D-12', {}],
  // D-13: partición inválida, elemento `null` dentro de la lista
  ['D-13', [null]],
  // D-14: partición inválida, falta `contenido`
  ['D-14', [{ ruta: 'a.js' }]],
  // D-15: partición inválida, falta `ruta`
  ['D-15', [{ contenido: 'x' }]],
  // D-16: partición inválida, `ruta` no es texto
  ['D-16', [{ ruta: 5, contenido: 'x' }]],
  // D-17: partición inválida, `contenido` no es texto
  ['D-17', [{ ruta: 'a.js', contenido: 5 }]],
];

for (const [id, entrada] of filasInvalidas) {
  test(`${id}: revisarArchivos(${JSON.stringify(entrada)}) lanza TypeError`, () => {
    assert.throws(() => revisarArchivos(entrada), TypeError);
  });
}

// D-18: regla de seguridad (ADR-002), el resultado nunca incluye el valor de la clave.
// Corregida en la revisión: la versión de la IA solo probaba un archivo de código; ahora también
// hay un `.env` con clave, para comprobar que su contenido tampoco sale en el resultado.
test('D-18: el resultado no contiene el valor de ninguna clave (ni de código ni de .env)', () => {
  const resultado = revisarArchivos([
    { ruta: 'config.php', contenido: 'API_KEY=XXXX-0000' },
    { ruta: '.env', contenido: 'DB_PASSWORD=abc123' },
  ]);
  const texto = JSON.stringify(resultado);
  assert.strictEqual(texto.includes('XXXX-0000'), false);
  assert.strictEqual(texto.includes('abc123'), false);
});
