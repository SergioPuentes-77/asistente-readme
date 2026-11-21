'use strict';

// Proyecto de clase ficticio: "Tienda La Esquina" (Neiva, Huila).
// Todos los nombres, teléfonos y claves son inventados.
const archivosSinteticos = [
  // Archivo de claves con ruta de Windows y finales \r\n: se excluye
  { ruta: 'tienda-la-esquina\\.env', contenido: 'DB_PASSWORD=ficticia123\r\nPUERTO=3000\r\n' },
  // Variante .env.local con texto vacío: se excluye
  { ruta: 'tienda-la-esquina/.env.local', contenido: '' },
  // Código con API_KEY ficticia en la línea 2, tilde, ñ y apóstrofo: bloqueo
  {
    ruta: 'tienda-la-esquina\\src\\configuración.js',
    contenido: '// Configuración de la tienda\r\nAPI_KEY=ABCD-FICTICIO-0000\r\nconst dueño = "Marta D\'Ávila";\r\n',
  },
  // Documento sin claves, con teléfono ficticio
  {
    ruta: 'tienda-la-esquina/README.md',
    contenido: '# Tienda La Esquina de Neiva\r\nContacto: Camila Peña, 300 000 0000\r\n',
  },
  // Valores en cero y ñ, sin claves
  {
    ruta: 'tienda-la-esquina/src/inventario.js',
    contenido: 'const existencias = 0;\r\nconst precioMínimo = 0;\r\nconst nota = "Año nuevo: sin descuento";\r\n',
  },
  // Texto vacío con tilde en el nombre
  { ruta: 'tienda-la-esquina/datos/vacío.txt', contenido: '' },
  // Apóstrofo y final de línea \n, sin claves
  {
    ruta: 'tienda-la-esquina/src/clientes/Peña_Muñoz.js',
    contenido: "const cliente = 'Jhon D\\'Ávila';\nconst teléfono = '300 000 0000';\nconst saldo = 0;\n",
  },
  // Final de línea \r suelto; comparación (no cuenta) y clave en minúsculas en la línea 3
  {
    ruta: 'tienda-la-esquina\\scripts\\conexión.js',
    contenido: "if (password == 'x') {}\rconst b = 0;\rdb_password=ficticia-no-real\r",
  },
];

// Resultado esperado, escrito a mano a partir de las reglas (no del código).
const resultadoEsperado = {
  permitido: false,
  excluidos: ['tienda-la-esquina\\.env', 'tienda-la-esquina/.env.local'],
  bloqueos: [
    { ruta: 'tienda-la-esquina\\src\\configuración.js', linea: 2 },
    { ruta: 'tienda-la-esquina\\scripts\\conexión.js', linea: 3 },
  ],
  mensaje: 'Se excluyeron 2 archivos con datos secretos',
};

module.exports = { archivosSinteticos, resultadoEsperado };
