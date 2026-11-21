'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { esArchivoDeClaves } = require('../servicio-local/src/revisarArchivos');

// Regla 1: [id, entrada, esperado]
const filas = [
  // A-01: partición válida, nombre exacto `.env`
  ['A-01', '.env', true],
  // A-02: partición válida, variante `.env.` + sufijo
  ['A-02', '.env.local', true],
  // A-03: partición válida, mayúsculas (decisión de la semana 6, H-01)
  ['A-03', '.ENV', true],
  // A-04: partición válida, variante en mayúsculas mezcladas
  ['A-04', '.Env.Production', true],
  // A-05: partición válida, dentro de carpetas (Linux)
  ['A-05', 'src/config/.env', true],
  // A-06: partición válida, ruta de Windows con variante
  ['A-06', 'src\\config\\.env.local', true],
  // A-07: partición no clave, archivo de código
  ['A-07', 'index.js', false],
  // A-08: partición no clave, otro archivo oculto
  ['A-08', '.gitignore', false],
  // A-09: partición no clave, termina en `.env` pero no se llama `.env`
  ['A-09', 'config.env', false],
  // A-10: partición no clave, carpeta llamada `.env`, el archivo se llama distinto
  ['A-10', '.env/index.js', false],
  // A-11: límite, primer valor de «empieza con `.env.`»: solo el prefijo
  ['A-11', '.env.', true],
  // A-12: límite, primer valor fuera: `.env` + una letra sin punto
  ['A-12', '.envx', false],
  // A-13: límite, un carácter menos que `.env`
  ['A-13', '.en', false],
  // A-14: límite, nombre largo que solo se parece
  ['A-14', '.environment.js', false],
  // A-15: límite, ruta vacía (nombre vacío)
  ['A-15', '', false],
];

for (const [id, entrada, esperado] of filas) {
  test(`${id}: esArchivoDeClaves(${JSON.stringify(entrada)}) devuelve ${esperado}`, () => {
    assert.strictEqual(esArchivoDeClaves(entrada), esperado);
  });
}
