# Registro de pruebas: tabla de casos y pruebas de la IA

Proyecto: Asistente de documentación (README) para proyectos de clase (servicio local, HU-01)
Estudiante: Sergio Andrés Puentes González
Fecha: 2026-11-21

> Nota sobre las herramientas: el proyecto es Node.js, no Python. En lugar de pytest se usa el ejecutor que trae Node
> (`node:test` con `node:assert/strict`) y se ejecuta con `npm test`. Equivalencias: `@pytest.mark.parametrize` es un
> arreglo de filas `[id, entrada, esperado]` con un `for` que crea un `test()` por fila (con un comentario por fila);
> `pytest.raises(TypeError)` es `assert.throws(..., TypeError)`; `git restore` se usa igual.

## 1. Tabla de casos

### Regla 1: `esArchivoDeClaves(ruta)`, ¿el archivo es de claves?

**Regla completa (el oráculo):** README, sección «Contrato de la función», regla 1: si el nombre del archivo (el último tramo de la ruta, con `/` o `\`) es exactamente `.env` o empieza con `.env.` (por ejemplo `.env.local`), es un archivo de claves. Desde la semana 6 (hallazgo H-01) no importan las mayúsculas, porque en Windows y macOS `.ENV` es el mismo archivo. Un nombre que solo se parece (`.environment.js`) no cuenta.

| Técnica | Partición o límite | Entrada | Esperado | Prueba que lo cubre |
|---|---|---|---|---|
| Partición válida | Nombre exacto `.env` | `'.env'` | `true` | esArchivoDeClaves.test.js · A-01 |
| Partición válida | Variante `.env.` + sufijo | `'.env.local'` | `true` | esArchivoDeClaves.test.js · A-02 |
| Partición válida | Mayúsculas (decisión de la semana 6) | `'.ENV'` | `true` | esArchivoDeClaves.test.js · A-03 |
| Partición válida | Variante en mayúsculas mezcladas | `'.Env.Production'` | `true` | esArchivoDeClaves.test.js · A-04 |
| Partición válida | Dentro de carpetas (Linux) | `'src/config/.env'` | `true` | esArchivoDeClaves.test.js · A-05 |
| Partición válida | Ruta de Windows con variante | `'src\\config\\.env.local'` | `true` | esArchivoDeClaves.test.js · A-06 |
| Partición no clave | Archivo de código | `'index.js'` | `false` | esArchivoDeClaves.test.js · A-07 |
| Partición no clave | Otro archivo oculto | `'.gitignore'` | `false` | esArchivoDeClaves.test.js · A-08 |
| Partición no clave | Termina en `.env` pero no se llama `.env` | `'config.env'` | `false` | esArchivoDeClaves.test.js · A-09 |
| Partición no clave | Carpeta llamada `.env`, el archivo se llama distinto | `'.env/index.js'` | `false` | esArchivoDeClaves.test.js · A-10 |
| Límite | Primer valor de la partición «empieza con `.env.`»: solo el prefijo | `'.env.'` | `true` | esArchivoDeClaves.test.js · A-11 |
| Límite | Primer valor fuera: `.env` + una letra sin punto | `'.envx'` | `false` | esArchivoDeClaves.test.js · A-12 |
| Límite | Un carácter menos que `.env` | `'.en'` | `false` | esArchivoDeClaves.test.js · A-13 |
| Límite | Nombre largo que solo se parece | `'.environment.js'` | `false` | esArchivoDeClaves.test.js · A-14 |
| Límite | Ruta vacía (nombre vacío) | `''` | `false` | esArchivoDeClaves.test.js · A-15 |

**Ambigüedades encontradas:** (1) Una carpeta llamada `.env` con archivos dentro (A-10): la regla solo habla del nombre del archivo, así que el archivo no se excluye; queda anotado como pendiente en `revision_seguridad.md`. (2) `.env.` sin nada después (A-11): la regla dice «empieza con `.env.`», así que cuenta como archivo de claves. (3) Si `ruta` no es un texto, la regla no dice qué pasa: no se prueba aquí; esa validación es de `revisarArchivos` (Regla 4).

### Regla 2: `lineasConClave(contenido)`, ¿en qué líneas hay una clave?

**Regla completa (el oráculo):** README, regla 2: una línea tiene una clave si contiene `API_KEY` o `PASSWORD` (mayúsculas o minúsculas, también como `DB_PASSWORD`), seguido de `=` y un valor. Una clave con valor vacío no cuenta (`API_KEY=`). Una comparación como `password == 'x'` no cuenta. La primera línea es la 1; los finales de línea `\n`, `\r\n` y `\r` no cambian el número. «Límite conocido»: una clave escrita con `:` todavía no se detecta.

| Técnica | Partición o límite | Entrada | Esperado | Prueba que lo cubre |
|---|---|---|---|---|
| Partición válida | `API_KEY=valor` (ejemplo del criterio de aceptación) | `'API_KEY=XXXX-0000'` | `[1]` | lineasConClave.test.js · B-01 |
| Partición válida | `PASSWORD=valor` | `'PASSWORD=abc'` | `[1]` | lineasConClave.test.js · B-02 |
| Partición válida | Minúsculas | `'db_password=abc'` | `[1]` | lineasConClave.test.js · B-03 |
| Partición válida | Con prefijo (`DB_PASSWORD`) | `'DB_PASSWORD=abc123'` | `[1]` | lineasConClave.test.js · B-04 |
| Partición válida | Espacios alrededor del `=` | `'API_KEY = abc'` | `[1]` | lineasConClave.test.js · B-05 |
| Partición sin clave | Código normal | `'const a = 1;'` | `[]` | lineasConClave.test.js · B-06 |
| Partición inválida | Texto vacío | `''` | `[]` | lineasConClave.test.js · B-07 |
| Partición inválida | Valor vacío | `'API_KEY='` | `[]` | lineasConClave.test.js · B-08 |
| Partición inválida | Valor solo con espacios (se considera vacío, ver ambigüedades) | `'API_KEY=   '` | `[]` | lineasConClave.test.js · B-09 |
| Partición inválida | Comparación `==`, no es una clave | `"if (password == 'x') {}"` | `[]` | lineasConClave.test.js · B-10 |
| Límite | Valor de 1 carácter (primer valor válido) | `'API_KEY=a'` | `[1]` | lineasConClave.test.js · B-11 |
| Límite | Clave en la primera y en la última línea de 3 | `'API_KEY=1\nx\nPASSWORD=2'` | `[1, 3]` | lineasConClave.test.js · B-12 |
| Límite | Clave solo en la línea 2 (la primera no tiene) | `'x\nAPI_KEY=1'` | `[2]` | lineasConClave.test.js · B-13 |
| Límite | Finales de línea de Windows `\r\n` | `'a\r\nAPI_KEY=1\r\nb'` | `[2]` | lineasConClave.test.js · B-14 |
| Límite | Final de línea `\r` suelto | `'a\rAPI_KEY=1'` | `[2]` | lineasConClave.test.js · B-15 |
| Límite | Salto de línea al final del texto | `'API_KEY=1\n'` | `[1]` | lineasConClave.test.js · B-16 |
| Partición | Dos claves en la misma línea cuentan una vez | `'API_KEY=1 PASSWORD=2'` | `[1]` | lineasConClave.test.js · B-17 |
| Límite conocido (README) | Clave escrita con `:` no se detecta todavía | `'password: abc'` | `[]` | lineasConClave.test.js · B-18 |
| Partición inválida (agregada al romper el código) | Otro nombre que no es `API_KEY` ni `PASSWORD` | `'TOKEN=abc'` | `[]` | lineasConClave.test.js · B-19 |
| Partición inválida (agregada al romper el código) | Nombre casi igual, una letra menos | `'API_KE=abc'` | `[]` | lineasConClave.test.js · B-20 |

**Ambigüedades encontradas:** (1) Un valor formado solo por espacios (B-09): la regla dice «valor vacío no cuenta»; decidí que los espacios no son un valor. (2) Dos claves en la misma línea (B-17): la regla habla de «líneas con clave», no de claves; decidí que una línea cuenta una sola vez. (3) `password=>x` (flecha de JavaScript) y palabras en español como `contraseña=`: la regla no las menciona; no se prueban y quedan como pendientes (H3 en `revision_seguridad.md`).

### Regla 3: `mensajeDeExcluidos(cantidad)`, aviso al usuario

**Regla completa (el oráculo):** README, regla 4 y escenario 1 de HU-01: con 1 archivo excluido el mensaje es «Se excluyó 1 archivo con datos secretos»; con N > 1, «Se excluyeron N archivos con datos secretos»; sin archivos excluidos, una cadena vacía.

| Técnica | Partición o límite | Entrada | Esperado | Prueba que lo cubre |
|---|---|---|---|---|
| Partición (ninguno) | 0 excluidos | `0` | `''` | mensajeDeExcluidos.test.js · C-01 |
| Partición (singular) | 1 excluido; límite inferior de la partición | `1` | `'Se excluyó 1 archivo con datos secretos'` | mensajeDeExcluidos.test.js · C-02 |
| Partición (plural) | 2 excluidos; primer valor del plural | `2` | `'Se excluyeron 2 archivos con datos secretos'` | mensajeDeExcluidos.test.js · C-03 |
| Partición (plural) | Valor intermedio | `3` | `'Se excluyeron 3 archivos con datos secretos'` | mensajeDeExcluidos.test.js · C-04 |
| Partición (plural) | Valor grande | `100` | `'Se excluyeron 100 archivos con datos secretos'` | mensajeDeExcluidos.test.js · C-05 |

**Ambigüedades encontradas:** la regla no dice qué pasa con una cantidad negativa o con decimales (por ejemplo `-1` o `1.5`). El código actual devuelve el plural en esos casos. Como el cliente no definió la regla, no se prueba y queda como pendiente para preguntarle; nunca se debe escribir el esperado a partir de lo que devuelve el código.

### Regla 4 (varias condiciones): `revisarArchivos(archivos)`, ¿se puede enviar el proyecto?

**Regla completa (el oráculo):** HU-01, escenarios 1 y 2, y reglas 1 a 4 del contrato. Por cada archivo: si es un archivo de claves, se excluye y no se lee su contenido; si no lo es, se revisa y cada línea con clave agrega un bloqueo con la ruta y el número de línea. `permitido` es `true` solo si no hay bloqueos. Los resultados salen en el orden de entrada. Nunca se devuelve el valor de la clave (ADR-002). Si la entrada no es una lista de `{ ruta, contenido }` con textos, lanza `TypeError`.

**Tabla de decisión** (las dos condiciones de cada archivo; con «es de claves = Sí» la segunda condición no importa, así que las reglas se simplifican de 4 combinaciones a 3 reglas):

| Condición / acción | R1 | R2 | R3 |
|---|---|---|---|
| ¿El nombre es de archivo de claves? | Sí | No | No |
| ¿El contenido tiene una línea con clave? | No importa | Sí | No |
| Se excluye el archivo | X | | |
| Se agrega un bloqueo (ruta y línea) | | X | |
| No pasa nada con ese archivo | | | X |

Las 4 combinaciones originales están en D-01 a D-04 (D-01 y D-02 comprueban que, para R1, la segunda condición no importa).

| Técnica | Partición o límite | Entrada | Esperado | Prueba que lo cubre |
|---|---|---|---|---|
| Tabla de decisión R1 | Es de claves = Sí, tiene clave = Sí | `[{ruta:'.env', contenido:'DB_PASSWORD=abc123'}]` | `{permitido:true, excluidos:['.env'], bloqueos:[], mensaje:'Se excluyó 1 archivo con datos secretos'}` | revisarArchivos.decision.test.js · D-01 |
| Tabla de decisión R1 | Es de claves = Sí, tiene clave = No (no importa) | `[{ruta:'.env', contenido:'PUERTO=3000'}]` | igual que D-01 | revisarArchivos.decision.test.js · D-02 |
| Tabla de decisión R2 | Es de claves = No, tiene clave = Sí | `[{ruta:'config.php', contenido:'API_KEY=XXXX-0000'}]` | `{permitido:false, excluidos:[], bloqueos:[{ruta:'config.php', linea:1}], mensaje:''}` | revisarArchivos.decision.test.js · D-03 |
| Tabla de decisión R3 | Es de claves = No, tiene clave = No | `[{ruta:'README.md', contenido:'# Proyecto'}]` | `{permitido:true, excluidos:[], bloqueos:[], mensaje:''}` | revisarArchivos.decision.test.js · D-04 |
| Combinación | Un `.env` y un código con clave | `.env` (`API_KEY=1`) y `config.php` (`API_KEY=2`) | `excluidos:['.env']`, `bloqueos:[{ruta:'config.php', linea:1}]`, `permitido:false`, mensaje singular | revisarArchivos.decision.test.js · D-05 |
| Combinación | Dos archivos de claves | `.env` y `api/.env.local` | `excluidos` con los dos en orden, mensaje plural «Se excluyeron 2…», `permitido:true` | revisarArchivos.decision.test.js · D-06 |
| Combinación | Dos archivos de código con clave | `a.js` (`API_KEY=1`) y `b.js` (`PASSWORD=2`) | `bloqueos` en el orden de entrada: `a.js` línea 1 y `b.js` línea 1; `permitido:false` | revisarArchivos.decision.test.js · D-07 |
| Límite | Lista vacía | `[]` | `{permitido:true, excluidos:[], bloqueos:[], mensaje:''}` | revisarArchivos.decision.test.js · D-08 |
| Límite | Un archivo con claves en dos líneas | `app.js` con `API_KEY=1\nx\nPASSWORD=2` | `bloqueos:[{ruta:'app.js', linea:1}, {ruta:'app.js', linea:3}]` | revisarArchivos.decision.test.js · D-09 |
| Partición inválida | `null` | `null` | `TypeError` | revisarArchivos.decision.test.js · D-10 |
| Partición inválida | Texto en vez de lista | `'config.php'` | `TypeError` | revisarArchivos.decision.test.js · D-11 |
| Partición inválida | Objeto en vez de lista | `{}` | `TypeError` | revisarArchivos.decision.test.js · D-12 |
| Partición inválida | Elemento `null` dentro de la lista | `[null]` | `TypeError` | revisarArchivos.decision.test.js · D-13 |
| Partición inválida | Falta `contenido` | `[{ruta:'a.js'}]` | `TypeError` | revisarArchivos.decision.test.js · D-14 |
| Partición inválida | Falta `ruta` | `[{contenido:'x'}]` | `TypeError` | revisarArchivos.decision.test.js · D-15 |
| Partición inválida | `ruta` no es texto | `[{ruta:5, contenido:'x'}]` | `TypeError` | revisarArchivos.decision.test.js · D-16 |
| Partición inválida | `contenido` no es texto | `[{ruta:'a.js', contenido:5}]` | `TypeError` | revisarArchivos.decision.test.js · D-17 |
| Regla de seguridad (ADR-002) | El resultado nunca incluye el valor de la clave (de código ni de `.env`) | `config.php` con `API_KEY=XXXX-0000` y `.env` con `DB_PASSWORD=abc123` | `JSON.stringify(resultado)` no contiene `XXXX-0000` ni `abc123` | revisarArchivos.decision.test.js · D-18 |

**Ambigüedades encontradas:** la regla no dice si `permitido` es `true` cuando solo hay archivos excluidos; el escenario 1 de HU-01 dice que sí (se excluye del envío y se continúa), y así se probó (D-01, D-06).

## 2. Pruebas de la IA descartadas o corregidas

**Prompt usado:** a la IA (una sesión separada de Claude, sin acceso al código) se le entregó solo la sección 1 de este
registro (reglas y tablas), pidiéndole pruebas con `node:test` por tablas, comentario por fila, esperados fijos y exactos,
`assert.throws` con `TypeError` y un fixture de datos sintéticos. Ver entradas 12 y 13 de `bitacora_ia.md`.

**Resultado de la primera ejecución:** la IA escribió 58 pruebas (15 de `esArchivoDeClaves`, 18 de `lineasConClave`, 5 de `mensajeDeExcluidos`, 18 de
`revisarArchivos` y 2 del fixture; commit `bab59f4`). Junto con las 16 de las semanas 5 y 6 sumaron 74 y pasaron todas a la primera. Eso no prueba que sean buenas, así que se revisaron una por una con las tres
preguntas (¿el esperado sale de la regla?, ¿fallaría si rompo el código?, ¿cubre algo que otra no cubre?).

**Revisión de la pregunta 1 (el esperado sale de la regla):** se contrastaron las 58 pruebas con la regla escrita en la sección 1.
Todas salen de la regla; ninguna se escribió a partir del código. Además se comprobó a mano el esperado del fixture
(línea 2 de `configuración.js` con `\r\n`; línea 3 de `conexión.js` con `\r` suelto).

| Prueba generada | Decisión | Por qué | En su lugar |
|---|---|---|---|
| D-18 (versión de la IA): probaba un solo archivo de código y repetía el `deepStrictEqual` de `bloqueos` que ya hace D-03 | Corregida | Débil y redundante en una parte: solo cubría la fuga del valor por `bloqueos`, no por un archivo `.env` | Ahora prueba un `config.php` y un `.env` juntos, y comprueba que ni `XXXX-0000` ni `abc123` aparecen en el resultado (commit `73d8b9d`) |
| Fixture, 2.ª prueba: «el resultado no contiene los valores de las claves» (busca textos en `JSON.stringify`) | Descartada | Redundante (pregunta 3): la 1.ª prueba compara el resultado completo con `deepStrictEqual`; si se colara un valor de clave, esa ya fallaría. Al romper el código con M12 en la primera ejecución, las dos fallaban a la vez | Se conserva solo la comparación completa del fixture; el caso de «no filtrar valores» queda en D-18 |
| B-18: `'password: abc'` espera `[]` | Conservada, con nota | El esperado sale del «Límite conocido» del README, pero fija una limitación, no una virtud | Si en el futuro se detectan claves con `:` (pendiente H2), esta prueba **debe cambiarse a propósito** porque cambia la regla, no para que pase |
| A-04 `.Env.Production` frente a A-03 `.ENV` | Conservada | Parecen repetidas, pero A-03 prueba el nombre exacto en mayúsculas y A-04 la variante con sufijo y mayúsculas mezcladas: son dos ramas de la regla | Nada |
| D-11 (`'config.php'`) y D-12 (`{}`) | Conservadas | Entran por la misma comprobación `Array.isArray`, pero son dos tipos de entrada inválida distintos de la tabla | Nada |
| Todas las demás (A-01 a A-15, B-01 a B-17, C-01 a C-05, D-01 a D-17 y la primera del fixture) | Conservadas | Esperado sale de la regla; en la sección 3 se ve que cada una protege al menos un cambio dañino | Nada |

**Faltaba un caso** que la IA no tenía y apareció al romper el código (sección 3, cambio M10): ninguna prueba exigía que un
nombre distinto de `API_KEY`/`PASSWORD` no cuente. Se agregaron B-19 (`TOKEN=abc`) y B-20 (`API_KE=abc`) (commit `88f844c`).

**Ambigüedades de las reglas que quedan:** cantidades negativas o decimales en `mensajeDeExcluidos` (hoy devuelve plural; el
cliente no definió la regla), carpeta llamada `.env`, `password=>x` y `contraseña=`. No se escribieron pruebas para ellas
porque no hay oráculo; se anotan para preguntarlas al cliente o al docente.

**Defectos reales encontrados por las pruebas nuevas:** ninguno. La suite pasó completa con el código de la semana 6;
los tres defectos reales de esta etapa del proyecto se encontraron en la revisión de seguridad de la semana 6 (H-01, H-02 y H-03).

**Decisión:** Conservada, Corregida o Descartada (según la columna «Decisión»).

## 3. Romper el código a propósito

Cada cambio se hizo uno a la vez en `servicio-local/src/revisarArchivos.js`, se ejecutó `npm test` y se deshizo con `git restore`.
La suite completa tiene 75 pruebas. La columna indica las pruebas de la semana 7 que fallaron (las de las semanas 5 y 6 también fallaron en varios casos). Los números de línea son los del archivo en el commit `88f844c`.

| Cambio introducido | Archivo y línea | ¿Alguna prueba falló? | Qué hice |
|---|---|---|---|
| M1: quitar `.toLowerCase()` | revisarArchivos.js:50 | Sí: A-03 y A-04 (3 fallos en total) | Nada: la suite protege las mayúsculas |
| M2: `startsWith('.env.')` por `startsWith('.env')` | revisarArchivos.js:51 | Sí: A-12 y A-14 (4 fallos) | Nada: los límites A-12 y A-14 protegen el punto |
| M3: numerar las líneas desde 0 (`indice` en vez de `indice + 1`) | revisarArchivos.js:63 | Sí: B-01 a B-05, B-11 a B-17, D-03, D-05, D-07, D-09 y el fixture (21 fallos) | Nada |
| M4: quitar `(?!=)` de la expresión regular | revisarArchivos.js:9 | Sí: B-10 y el fixture (3 fallos) | Nada |
| M5: `permitido` siempre `true` (la función devuelve siempre lo mismo) | revisarArchivos.js:103 | Sí: D-03, D-05, D-07, D-09 y el fixture (7 fallos) | Nada |
| M6: quitar el `continue` (se lee el contenido del `.env`) | revisarArchivos.js:95 | Sí: D-01, D-05, D-06 y el fixture (7 fallos) | Nada |
| M7: separador de ruta solo `/` (se ignora `\` de Windows) | revisarArchivos.js:6 | Sí: A-06 y el fixture (3 fallos) | Nada |
| M8: `\S+` por `\S*` (un valor vacío cuenta como clave) | revisarArchivos.js:9 | Sí: B-08 y B-09 (3 fallos) | Nada |
| M9: `cantidad === 1` por `cantidad <= 2` (2 archivos dicen «se excluyó») | revisarArchivos.js:76 | Sí: C-03, D-06 y el fixture (4 fallos) | Nada |
| M10: agregar `TOKEN` a la expresión regular | revisarArchivos.js:9 | **No**: 74 de 74 en verde | **Agregué el caso que faltaba:** B-19 (`TOKEN=abc`) y B-20 (`API_KE=abc`). Con B-19 la misma rotura ya falla (1 fallo; 75 pruebas en total) |
| M11: separador de líneas sin `\r` suelto | revisarArchivos.js:7 | Sí: B-15 y el fixture (3 fallos) | Nada |
| M12: devolver el contenido dentro de cada bloqueo | revisarArchivos.js:98 | Sí: D-03, D-05, D-07, D-09, D-18 y el fixture (10 fallos) | Nada |
| M13: devolver ruta y contenido en `excluidos` (fuga del `.env`) | revisarArchivos.js:94 | Sí: D-01, D-02, D-05, D-06, D-18 y el fixture (10 fallos) | Nada |

Todos los cambios se deshicieron con `git restore`; al final `git status` quedó limpio y `npm test` volvió a 75 de 75.

## 4. Datos de prueba

**Origen:** sintéticos, generados con IA (Claude, sesión separada) y revisados a mano; están en `tests/datos/proyectoSintetico.js` y se usan como
dato fijo («fixture») en `tests/proyectoSintetico.test.js`. Confirmo que no hay datos de personas reales: los nombres
(«Marta D'Ávila», «Camila Peña», «Jhon D'Ávila», «Peña_Muñoz») son inventados, los teléfonos son `300 000 0000` y las claves
(`ABCD-FICTICIO-0000`, `ficticia123`) son falsas. Contexto local: una tienda de barrio ficticia de Neiva, Huila.

**Casos difíciles incluidos:** tildes y ñ en nombres de archivo y en el contenido (`configuración.js`, `vacío.txt`, `Peña_Muñoz.js`,
«Año nuevo»), apóstrofo en nombres (`D'Ávila`), texto vacío (`.env.local` y `vacío.txt` sin contenido), valores en cero
(`existencias = 0`, `saldo = 0`), rutas de Windows con `\`, finales de línea `\r\n`, `\n` y `\r` suelto, y un `password == 'x'` que no es una clave.
Resultado esperado escrito a mano: 2 excluidos, 2 bloqueos (líneas 2 y 3) y `permitido: false`.
