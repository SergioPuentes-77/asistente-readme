# Bitácora de uso de IA

Proyecto: Asistente de documentación (README) para proyectos de clase
Estudiante: Sergio Andrés Puentes González
Funcionalidad: HU-01 Excluir archivos con claves antes de enviar el proyecto a la IA
<<<<<<< HEAD
Asistente usado: Claude (Anthropic), modo agente

> Nota de transparencia: esta bitácora registra lo que ocurrió en la sesión de trabajo con el asistente, que
> escribió el contrato, las pruebas, el código y el refactor siguiendo el diseño del estudiante (ADR-001,
> ADR-002 y el documento de requisitos de la semana 3). Las decisiones de cada entrada se tomaron durante esa
> sesión. El estudiante debe leer el código y poder explicarlo.
=======
Asistente usado: Claude (Anthropic), modo chat
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

## Entradas

### Entrada 1

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** El asistente propuso escribir las pruebas con el ejecutor que ya trae Node (`node:test` y `assert`) y no con Jest.
- **Decisión:** Aceptada
- **Por qué:** El servicio local es Node.js (ADR-001). `node:test` viene incluido desde Node 18, no agrega dependencias y deja `npm test` como un solo comando.
<<<<<<< HEAD
- **Verificación:** `npm test` ejecutó las 12 pruebas con Node v22; en el commit en rojo se vieron las 12 fallar.
- **Commit relacionado:** c5c32ab, «Pruebas de HU-01, excluir archivos con claves (en rojo)»
=======
- **Verificación:** `npm test` ejecutó las 12 pruebas; en el commit en rojo se vieron las 12 fallar.
- **Commit relacionado:** «Pruebas de HU-01, excluir archivos con claves (en rojo)»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 2

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** «A partir del contrato del README, escribe las pruebas de HU-01 antes del código: casos normales, casos límite y el caso de error del escenario 2.» El asistente propuso 12 pruebas, entre ellas rutas de Windows, un archivo llamado `.environment.js`, una clave con valor vacío y la comparación `password == 'x'`.
- **Decisión:** Aceptada
- **Por qué:** Cubren el contrato completo: 4 casos normales, 2 de error (el escenario 2 del criterio y los datos inválidos) y 6 límite. Varios de los límite no estaban a la vista antes de escribir el código.
- **Verificación:** Se contaron las pruebas por tipo contra el contrato del README y se ejecutaron en rojo: 12 pruebas, 0 pasan, 12 fallan.
<<<<<<< HEAD
- **Commit relacionado:** c5c32ab
=======
- **Commit relacionado:** «Pruebas de HU-01, excluir archivos con claves (en rojo)»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 3

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** «Implementa `revisarArchivos` en `servicio-local/src/revisarArchivos.js` con el contrato del README y las 12 pruebas como contexto. Sin dependencias.» El asistente escribió una primera versión con una expresión regular `/(API_KEY|PASSWORD)\s*=\s*\S+/i`.
- **Decisión:** Aceptada con cambios
- **Por qué:** La primera versión pasó 11 de 12 pruebas. Fallaba la de `password == 'x'` porque la expresión tomaba el segundo `=` como valor de la clave. Se agregó `(?!=)` después del `=` y no se tocó ninguna prueba.
- **Verificación:** `npm test` pasó de 11 pruebas en verde y 1 en rojo a 12 en verde; `git diff` de la carpeta de pruebas quedó vacío.
<<<<<<< HEAD
- **Commit relacionado:** 59467f7, «Implementación de revisarArchivos para HU-01 (pruebas en verde)»
=======
- **Commit relacionado:** «Implementación de revisarArchivos para HU-01 (pruebas en verde)»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 4

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** El asistente consideró usar una librería de detección de secretos (por ejemplo secretlint o gitleaks) en lugar de la expresión regular.
- **Decisión:** Rechazada
- **Por qué:** Agrega una dependencia para detectar solo dos patrones. RNF-02 pide exactamente `API_KEY=` y `PASSWORD=`, y el proyecto no tiene presupuesto ni necesidad de más reglas.
- **Verificación:** La implementación con una expresión regular pasó las 12 pruebas y `package.json` no tiene dependencias.
<<<<<<< HEAD
- **Commit relacionado:** 59467f7
=======
- **Commit relacionado:** «Implementación de revisarArchivos para HU-01 (pruebas en verde)»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 5

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** El asistente propuso leer también el contenido de los `.env` para decir en qué línea está cada clave.
- **Decisión:** Rechazada
- **Por qué:** El escenario 1 de HU-01 pide excluir el archivo sin más, y el ADR-002 dice que nunca se guarda ni se muestra el valor de una clave. Leerlo no aporta nada al criterio.
- **Verificación:** La primera prueba incluye un `.env` con `DB_PASSWORD=abc123` y exige que no haya bloqueos; pasa.
<<<<<<< HEAD
- **Commit relacionado:** 59467f7
=======
- **Commit relacionado:** «Implementación de revisarArchivos para HU-01 (pruebas en verde)»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 6

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** El asistente propuso detectar también claves «por aleatoriedad» (cadenas largas que parecen contraseñas), no solo por el nombre.
- **Decisión:** Rechazada
- **Por qué:** Ni HU-01 ni RNF-02 lo piden, y daría falsos positivos que bloquearían envíos válidos. Queda como posible mejora si el cliente lo pide.
- **Verificación:** Se revisaron el criterio de aceptación y RNF-02: solo piden dos patrones. Ninguna de las 12 pruebas necesita esta regla.
<<<<<<< HEAD
- **Commit relacionado:** 59467f7
=======
- **Commit relacionado:** «Implementación de revisarArchivos para HU-01 (pruebas en verde)»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 7

- **Fecha:** 2026-11-07
- **Prompt o sugerencia:** «Con las pruebas en verde, refactoriza: nombres claros, elimina los valores mágicos y divide la función larga.» El asistente movió los textos y patrones a constantes y separó cinco funciones pequeñas.
- **Decisión:** Aceptada
- **Por qué:** La función hacía validar, buscar claves y armar el mensaje a la vez, con una expresión regular suelta. Con funciones pequeñas cada regla se lee sola.
<<<<<<< HEAD
- **Verificación:** `npm test` siguió en 12 pruebas en verde y `git diff 59467f7 -- servicio-local/test` salió vacío (no se modificó ninguna prueba).
- **Commit relacionado:** 7af2419, «Refactor: constantes con nombre y funciones pequeñas en revisarArchivos»

### Entrada 8 (semana 6)

- **Fecha:** 2026-11-14
- **Prompt o sugerencia:** «Eres revisor de seguridad de código. Lee solo este archivo... Revisa inyección, secretos, contraseñas, control de acceso, dependencias y robustez ante entradas maliciosas. Responde con tabla Id, línea, problema, categoría, severidad y arreglo; separa los hallazgos seguros de las sospechas y comprueba cada uno con node.» Lo recibió una segunda sesión de IA que solo vio `revisarArchivos.js`. Devolvió 8 hallazgos (H1 a H8) y 4 sospechas.
- **Decisión:** Aceptada con cambios
- **Por qué:** 3 hallazgos eran reales y de seguridad o robustez (`.ENV` en mayúsculas, saltos `\r`, objeto que cambia entre lecturas) y se corrigieron. Los demás se anotaron como pendientes: unos están fuera del contrato (claves con `:`) y otros fallan hacia el lado seguro o tienen impacto muy bajo. La IA no vio `.gitignore` ni `package.json`, y por eso no encontró el problema de `.env.example`.
- **Verificación:** Cada hallazgo se contrastó ejecutando la función con una entrada de abuso. La búsqueda de expresiones regulares lentas (que la IA descartó) se repitió con 200 000 espacios: menos de 1 ms. Detalle en `revision_seguridad.md`, sección 3.
- **Commit relacionado:** e816919, «Informe de revisión de seguridad»

### Entrada 9 (semana 6)

- **Fecha:** 2026-11-14
- **Prompt o sugerencia:** El hallazgo H1 de la revisión: `.ENV` no se excluye. Primero se escribió la prueba de abuso, que falló (en rojo), y luego se pidió la corrección al asistente de código.
- **Decisión:** Aceptada
- **Por qué:** Es el hallazgo más grave: en Windows y macOS `.ENV` es el mismo archivo que `.env`, y un archivo con `DB_URL=` (sin `API_KEY` ni `PASSWORD`) se habría enviado a la IA. La corrección es mínima: comparar el nombre en minúsculas.
- **Verificación:** La prueba «un archivo .ENV en mayúsculas también se excluye» pasó de rojo a verde; las 12 pruebas anteriores siguieron en verde y no se modificó ninguna de ellas (`git diff 8800075 -- servicio-local/test/revisarArchivos.test.js` sale vacío). Se agregó otra prueba para que `.ENVIRONMENT.js` no se excluya.
- **Commit relacionado:** 54668b0, «Fix H-01: excluir .env sin importar mayúsculas»

### Entrada 10 (semana 6)

- **Fecha:** 2026-11-14
- **Prompt o sugerencia:** Se usó una sesión de IA separada (subagente) solo para revisar, sin permiso de cambiar archivos. No hizo cambios de código, por eso no hubo rama ni diff que revisar. Además, el asistente intentó instalar ESLint 9 y el plugin de seguridad con `npm install`.
- **Decisión:** Rechazada (instalar) / Aceptada (revisión)
- **Por qué:** El entorno bloqueó el registro de npm (error 403 de la política de red). No se intentó saltar el bloqueo. Se dejó `eslint.config.js` y las versiones exactas en `package.json`, y se ejecutó el ESLint que ya había en el entorno con reglas nativas.
- **Verificación:** 0 avisos con las reglas nativas. El plugin `eslint-plugin-security` y `npm audit` quedan por ejecutar en el equipo del estudiante, y así se declara en `revision_seguridad.md`.
- **Commit relacionado:** 6e53ae0, «Linter con reglas de seguridad»
=======
- **Verificación:** `npm test` siguió en 12 pruebas en verde y `git diff` de la carpeta de pruebas salió vacío (no se modificó ninguna prueba).
- **Commit relacionado:** «Refactor: constantes con nombre y funciones pequeñas en revisarArchivos»
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

### Entrada 11 (semana 7)

- **Fecha:** 2026-11-21
- **Prompt o sugerencia:** «Para cada función con reglas, escribe la regla completa (el oráculo) y una tabla de casos con particiones de equivalencia, valores límite y una tabla de decisión para la función que combina condiciones.» El asistente propuso 4 reglas (`esArchivoDeClaves`, `lineasConClave`, `mensajeDeExcluidos` y `revisarArchivos`, que combina «es archivo de claves» con «tiene clave») y 56 filas.
- **Decisión:** Aceptada con cambios
- **Por qué:** Se revisó con las cinco preguntas de la semana. Los esperados salen del README (contrato de HU-01), no del código. Se anotaron como ambigüedades, sin inventar regla: cantidades negativas o decimales en el mensaje, carpeta llamada `.env`, `password=>x`, `contraseña=` y un valor de solo espacios (se decidió que cuenta como vacío). Las reglas que no existen no se probaron.
- **Verificación:** Cada fila se contrastó con la regla escrita en `registro_pruebas.md`, sección 1. Las pruebas del primer intento no usaron el código para decidir ningún esperado.
- **Commit relacionado:** bab59f4

### Entrada 12 (semana 7)

- **Fecha:** 2026-11-21
- **Prompt o sugerencia:** A una sesión separada de IA, sin acceso al código, se le entregó solo la sección 1 del registro: «Escribe pruebas con `node:test` por tablas, con un comentario por fila, esperados fijos y exactos, `assert.throws` con `TypeError` y sin modificar el código.» Escribió 58 pruebas y las 74 del proyecto pasaron a la primera.
- **Decisión:** Aceptada con cambios
- **Por qué:** Que pasen a la primera no prueba que sean buenas. Con las tres preguntas se corrigió D-18 (solo probaba un archivo de código) y se descartó una prueba redundante del fixture. Al romper el código, un cambio (agregar `TOKEN` a la expresión regular) no fue detectado, y se agregaron los casos B-19 y B-20.
- **Verificación:** Se rompió el código 13 veces, una a la vez, con `git restore` después de cada una: 12 cambios fallaron en la suite y 1 no (M10), que se corrigió. Al final, 75 de 75. Detalle en `registro_pruebas.md`, secciones 2 y 3. Ninguna prueba se ajustó para que pasara.
- **Commit relacionado:** bab59f4 (tal como la generó la IA), 73d8b9d (revisión), 88f844c (casos agregados)

### Entrada 13 (semana 7)

- **Fecha:** 2026-11-21
- **Prompt o sugerencia:** «Genera datos de prueba sintéticos de una tienda de barrio en Neiva: nombres ficticios, teléfonos del tipo 300 000 0000, tildes, ñ, apóstrofo, texto vacío, valores en cero, rutas de Windows, finales de línea `\r\n` y `\r`, y un `.env` con claves ficticias. Escribe el resultado esperado a mano a partir de las reglas.»
- **Decisión:** Aceptada
- **Por qué:** Cumple lo pedido: contexto local, ningún dato real y casos difíciles. Se revisó a mano que las líneas esperadas (línea 2 de `configuración.js` con `\r\n` y línea 3 de `conexión.js` con `\r` suelto) salgan de las reglas.
- **Verificación:** El fixture está en `tests/datos/proyectoSintetico.js` y lo usa `tests/proyectoSintetico.test.js`. La prueba falla con los cambios dañinos M3, M4, M5, M6, M7, M9 y M11 (sección 3 del registro). Se revisó que los nombres y teléfonos sean inventados.
- **Commit relacionado:** bab59f4

## Resumen

| Decisión | Cantidad |
|---|---|
| Aceptadas | 5 |
| Aceptadas con cambios | 4 |
| Rechazadas | 3 |
| Mixtas (entrada 10) | 1 |

## Errores que atraparon las pruebas

1. **Error real de la primera versión.** La prueba «una comparación como password == 'x' no cuenta como clave» falló
   (esperaba `permitido: true` y recibió `false`). La expresión `\s*=\s*\S+` aceptaba el segundo `=` de `==` como
   si fuera el valor de la clave, así que el filtro habría bloqueado código válido. Se corrigió con `(?!=)` y
   volvieron a pasar las 12 pruebas.
2. **Comprobación adicional, en una copia que no se subió.** Se hicieron tres cambios dañinos para ver si las
   pruebas los detectaban: numerar las líneas desde 0 (fallan 3 pruebas), quitar la opción que ignora
   mayúsculas (falla 1) y excluir todo lo que empiece con `.env` (falla 1, la de `.environment.js`).
=======
| Aceptadas | 3 |
| Aceptadas con cambios | 1 |
| Rechazadas | 3 |

## Errores que atraparon las pruebas

La prueba «una comparación como password == 'x' no cuenta como clave» falló en la primera versión (esperaba
`permitido: true` y recibió `false`). La expresión `\s*=\s*\S+` aceptaba el segundo `=` de `==` como si fuera el
valor de la clave, así que el filtro habría bloqueado código válido. Se corrigió con `(?!=)` y volvieron a pasar
las 12 pruebas.
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323

## Reflexión final (5 a 8 líneas)

El asistente ayudó más al convertir el contrato en pruebas con casos límite que no estaban a la vista (rutas de Windows,
`.environment.js`, valor vacío, `==`) antes de escribir una sola línea de código. Las pruebas atraparon un error real
de la primera versión: la expresión regular trataba `password == 'x'` como una clave y habría bloqueado código válido.
Con las pruebas en verde el refactor fue seguro: cambiaron las constantes y las funciones, y los 12 resultados quedaron
iguales. Se rechazaron tres ideas que parecían más completas (una librería de secretos, leer el `.env` y detectar por
aleatoriedad) porque el diseño y el cliente solo pedían dos patrones. Lo que se haría diferente: pedir más casos de
error desde el principio, por ejemplo claves escritas con `:` como `"API_KEY": "abc"` en un JSON, que el patrón actual
<<<<<<< HEAD
no detecta, y leer la expresión regular con calma antes de ejecutarla, porque el error estaba justo ahí.
=======
no detecta, y leer la expresión regular con calma antes de ejecutarla, porque el error estaba justo ahí.
>>>>>>> 791a952af292382c47663db25f3fb3adafc62323
