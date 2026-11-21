'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { lineasConClave } = require('../servicio-local/src/revisarArchivos');

// Regla 2: [id, entrada, esperado]
const filas = [
  // B-01: partición válida, `API_KEY=valor` (ejemplo del criterio de aceptación)
  ['B-01', 'API_KEY=XXXX-0000', [1]],
  // B-02: partición válida, `PASSWORD=valor`
  ['B-02', 'PASSWORD=abc', [1]],
  // B-03: partición válida, minúsculas
  ['B-03', 'db_password=abc', [1]],
  // B-04: partición válida, con prefijo (`DB_PASSWORD`)
  ['B-04', 'DB_PASSWORD=abc123', [1]],
  // B-05: partición válida, espacios alrededor del `=`
  ['B-05', 'API_KEY = abc', [1]],
  // B-06: partición sin clave, código normal
  ['B-06', 'const a = 1;', []],
  // B-07: partición inválida, texto vacío
  ['B-07', '', []],
  // B-08: partición inválida, valor vacío
  ['B-08', 'API_KEY=', []],
  // B-09: partición inválida, valor solo con espacios (se considera vacío)
  ['B-09', 'API_KEY=   ', []],
  // B-10: partición inválida, comparación `==`, no es una clave
  ['B-10', "if (password == 'x') {}", []],
  // B-11: límite, valor de 1 carácter (primer valor válido)
  ['B-11', 'API_KEY=a', [1]],
  // B-12: límite, clave en la primera y en la última línea de 3
  ['B-12', 'API_KEY=1\nx\nPASSWORD=2', [1, 3]],
  // B-13: límite, clave solo en la línea 2 (la primera no tiene)
  ['B-13', 'x\nAPI_KEY=1', [2]],
  // B-14: límite, finales de línea de Windows `\r\n`
  ['B-14', 'a\r\nAPI_KEY=1\r\nb', [2]],
  // B-15: límite, final de línea `\r` suelto
  ['B-15', 'a\rAPI_KEY=1', [2]],
  // B-16: límite, salto de línea al final del texto
  ['B-16', 'API_KEY=1\n', [1]],
  // B-17: partición, dos claves en la misma línea cuentan una vez
  ['B-17', 'API_KEY=1 PASSWORD=2', [1]],
  // B-18: límite conocido (README), clave escrita con `:` no se detecta todavía
  ['B-18', 'password: abc', []],
  // B-19: agregado en la revisión, la regla solo define API_KEY y PASSWORD; otro nombre no cuenta
  ['B-19', 'TOKEN=abc', []],
  // B-20: agregado en la revisión, el nombre debe ser exacto, `API_KE=` no es `API_KEY=`
  ['B-20', 'API_KE=abc', []],
];

for (const [id, entrada, esperado] of filas) {
  test(`${id}: lineasConClave(${JSON.stringify(entrada)}) devuelve ${JSON.stringify(esperado)}`, () => {
    assert.deepStrictEqual(lineasConClave(entrada), esperado);
  });
}
