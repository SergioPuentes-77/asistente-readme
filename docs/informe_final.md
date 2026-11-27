# Informe final del proyecto integrador

Proyecto: Asistente de documentación (README) para proyectos de clase
Estudiante: Sergio Andrés Puentes González
Repositorio: https://github.com/SergioPuentes-77/asistente-readme
Fecha: 2026-11-27

Enlaces: `B` = https://github.com/SergioPuentes-77/asistente-readme/blob/main/ · `C` = https://github.com/SergioPuentes-77/asistente-readme/commit/

## 1. Resumen

Los proyectos de clase heredados llegan sin README útil: quien los recibe pierde horas para instalarlos y entenderlos, y a veces el README (o el código) trae claves pegadas. El proyecto propone un asistente que genera el README con IA y, antes de enviar nada a la IA, filtra en el propio equipo los archivos con claves. Se usó IA (Claude, de Anthropic) en las seis fases: fundamentos, requisitos, diseño, código, pruebas y operación. De las ocho historias de usuario del documento de requisitos se construyó una completa, HU-01 «excluir archivos con claves» (la de mayor prioridad por riesgo), con 75 pruebas automatizadas que pasan. La verificación encontró errores reales de la IA en cada fase: una expresión regular que bloqueaba código válido, un filtro que se saltaba con `.ENV` en mayúsculas, pruebas que no detectaban un cambio dañino y un pipeline sin permisos mínimos.

## 2. Problema y usuario

El usuario es un estudiante o desarrollador que recibe proyectos heredados (por ejemplo, un módulo de vehículos en Laravel o Angular/Ionic). Antes lo resolvía leyendo todo el código: «Pasé dos horas intentando levantar el proyecto porque nadie…» (N-01) y «Una vez vi una clave de la base de datos pegada en un README» (N-03). Necesita instalar y ejecutar rápido, entender cada módulo y no exponer claves. Evidencia: propuesta y banco de prompts (`docs/entregas/S2_Banco_y_Propuesta.docx`) y documento de requisitos con las citas del cliente (`docs/entregas/S3_Requisitos.docx`).

## 3. La IA en el ciclo de vida

| Módulo y fase | Qué hiciste con IA | Herramienta | Evidencia (enlace) | Cómo verificaste |
|---|---|---|---|---|
| 1. Fundamentos | Banco de 10 prompts evaluados (con iteraciones) y definición del problema y la herramienta prevista | Claude (chatbot) | `docs/entregas/S2_Banco_y_Propuesta.docx` | Cada prompt con su calidad de 1 a 5 y la razón; la idea del proyecto es mía y la IA ayudó con la redacción |
| 2. Requisitos | Historias de usuario con criterios de aceptación, requisitos no funcionales y trazabilidad | Claude | `docs/entregas/S3_Requisitos.docx`, `docs/entregas/S3_Bitacora.docx` | Cada requisito se cruzó con una cita del cliente; los sin cita pasaron a «Preguntas pendientes» (P-06) |
| 3. Diseño | Alternativas de arquitectura con matriz ponderada, diagramas C4, ADR-001 y ADR-002, modelo de datos y API | Claude | `docs/entregas/S4_Diseno_y_ADR.docx` | Se revisó cada puntaje de la matriz contra los atributos de calidad; los diagramas se reemplazaron al ver flechas mal dirigidas |
| 4. Código | Contrato, implementación de `revisarArchivos`, refactor, revisión de seguridad con una segunda IA y correcciones | Claude (modo agente y una sesión de revisión separada) | [`servicio-local/src/revisarArchivos.js`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/servicio-local/src/revisarArchivos.js), [`bitacora_ia.md`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/bitacora_ia.md), [`revision_seguridad.md`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/revision_seguridad.md), commits `59467f7`, `54668b0`, `ec1969e`, `dfc29d0` | Pruebas primero (rojo, verde, refactor); linter con reglas nativas; revisión independiente contrastada con pruebas de abuso |
| 5. Pruebas | Tablas de casos (particiones, límites y tabla de decisión), 58 pruebas generadas por la IA, datos sintéticos | Claude (sesión separada, sin ver el código) | [`registro_pruebas.md`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/registro_pruebas.md), carpeta [`tests/`](https://github.com/SergioPuentes-77/asistente-readme/tree/main/tests), commits `bab59f4`, `73d8b9d`, `88f844c` | Revisión de cada prueba con tres preguntas; 13 cambios dañinos introducidos a propósito, 12 detectados y 1 corregido con casos nuevos |
| 6. Operación | Pipeline de GitHub Actions, guía de despliegue y plan de operación | Claude | [`.github/workflows/ci.yml`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/.github/workflows/ci.yml), [`docs/guia_despliegue.md`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/docs/guia_despliegue.md), [`docs/plan_operacion.md`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/docs/plan_operacion.md), [`docs/revision_configuracion.md`](https://github.com/SergioPuentes-77/asistente-readme/blob/main/docs/revision_configuracion.md) | Revisión del pipeline con la lista de la semana 9; ejecución en la pestaña Actions (ver sección 5) |

Nota: las prácticas de código de las semanas 8 y 9 (ventas fiadas de la Tienda La Esquina, en Python) fueron ejercicios de clase sobre otro código; no forman parte de este proyecto y no se usan como evidencia. Esas semanas se aplicaron a este proyecto en el pipeline y en la revisión de su configuración.

## 4. Verificación: lo que la IA hizo mal y cómo lo encontraste

### Caso 1: una expresión regular que bloqueaba código válido

- **Fase:** código (semana 5).
- **Qué propuso la IA:** `/(API_KEY|PASSWORD)\s*=\s*\S+/i` para detectar claves.
- **Qué estaba mal:** tomaba el segundo `=` de `password == 'x'` como si fuera el valor de la clave, así que bloqueaba código válido.
- **Cómo lo detectaste:** la prueba «una comparación como password == 'x' no cuenta como clave» falló: pasaron 11 de 12.
- **Qué hiciste:** agregar `(?!=)` después del `=`, sin tocar ninguna prueba. Las 12 volvieron a verde. Commit [`59467f7`](https://github.com/SergioPuentes-77/asistente-readme/commit/59467f7); registro en la entrada 3 de la bitácora.

### Caso 2: un filtro de seguridad que se saltaba con mayúsculas

- **Fase:** código y revisión de seguridad (semana 6).
- **Qué propuso la IA:** comparar el nombre del archivo exactamente con `.env`.
- **Qué estaba mal:** un archivo `.ENV` (el mismo archivo en Windows y macOS) no se excluía, y una clave como `DB_URL=postgres://…` se habría enviado a la IA. Era la falla más grave (severidad alta).
- **Cómo lo detectaste:** una segunda sesión de IA, que solo recibió el código, la reportó; la reproduje ejecutando la función con `.ENV` (devolvía `permitido: true`) y escribí primero la prueba de abuso, que falló.
- **Qué hiciste:** comparar el nombre en minúsculas. Commit [`54668b0`](https://github.com/SergioPuentes-77/asistente-readme/commit/54668b0). También se corrigieron `\r` sueltos ([`ec1969e`](https://github.com/SergioPuentes-77/asistente-readme/commit/ec1969e)) y la doble lectura de datos ([`dfc29d0`](https://github.com/SergioPuentes-77/asistente-readme/commit/dfc29d0)). Detalle en `revision_seguridad.md`.

### Caso 3: pruebas generadas que parecían buenas y no lo eran

- **Fase:** pruebas (semana 7).
- **Qué propuso la IA:** 58 pruebas por tablas; todas pasaron a la primera.
- **Qué estaba mal:** que pasen no prueba que sean buenas. Al romper el código a propósito, un cambio (agregar `TOKEN` a la expresión regular) no hizo fallar ninguna prueba; además, la prueba D-18 solo cubría un archivo de código y otra del fixture era redundante.
- **Cómo lo detectaste:** 13 cambios dañinos, uno por uno, con `git restore` después de cada uno; 12 fueron detectados y 1 no.
- **Qué hiciste:** agregué los casos B-19 y B-20, reforcé D-18 y descarté la prueba redundante. Commits [`73d8b9d`](https://github.com/SergioPuentes-77/asistente-readme/commit/73d8b9d) y [`88f844c`](https://github.com/SergioPuentes-77/asistente-readme/commit/88f844c). Detalle en `registro_pruebas.md`, secciones 2 y 3.

### Caso 4: requisitos que el cliente no había pedido

- **Fase:** requisitos (semana 3).
- **Qué propuso la IA:** un primer borrador con requisitos y redacciones vagas que no salían de lo que dijo el cliente.
- **Cómo lo detectaste:** se exigió una cita del cliente por cada necesidad y requisito.
- **Qué hiciste:** se eliminó lo inventado; las características de calidad sin cita quedaron como pregunta pendiente P-06. Evidencia: `docs/entregas/S3_Requisitos.docx` y `docs/entregas/S3_Bitacora.docx` (no tiene commit: es un documento Word).

### Caso 5: un pipeline sin permisos mínimos

- **Fase:** operación (semana 10).
- **Qué propuso la IA:** un workflow de GitHub Actions sin la sección `permissions`.
- **Qué estaba mal:** el pipeline recibía los permisos por defecto del repositorio, más de los que necesita.
- **Cómo lo detectaste:** revisión del archivo con la lista de la semana 9 (eventos, permisos, secretos, versiones, dependencias).
- **Qué hiciste:** agregar `permissions: contents: read`. Registro en `docs/revision_configuracion.md`. Commit: el de la entrega final, «Entrega final: docs, pipeline e informe» (ver `git log` y la lista de commits del repositorio).

## 5. Estado final del sistema

- **Arquitectura:** aplicación local (ADR-001): servicio en Node.js en el equipo del desarrollador, y filtro de claves en el servicio antes de llamar a la IA (ADR-002). Documento de diseño: `docs/entregas/S4_Diseno_y_ADR.docx`.
- **Funcionalidades terminadas:** HU-01 (Must) completa: excluir archivos de claves y bloquear el envío si hay una clave en el código, con las funciones `revisarArchivos`, `esArchivoDeClaves`, `lineasConClave` y `mensajeDeExcluidos`. **No construidas:** HU-02, HU-03, HU-05 (Must) y HU-04, HU-06, HU-07, HU-08 (Should/Could). No hay interfaz ni conexión real con la IA.
- **Pruebas:** 75 pruebas (`npm test`, 75 de 75), que cubren las cuatro funciones con reglas de negocio. Última ejecución del pipeline: https://github.com/SergioPuentes-77/asistente-readme/actions
- **Pendientes:** las otras siete historias; detectar claves escritas con `:` (JSON/YAML) y otros nombres como `SECRET` o `TOKEN`; tope de tamaño de entrada; decidir si `.env.example` debe excluirse; fijar las acciones del pipeline por SHA. Están en `revision_seguridad.md`, sección 4.

## 6. Reflexión ética y legal

| Principio | Decisión en mi proyecto | Evidencia |
|---|---|---|
| Datos personales (Ley 1581 de 2012) | El sistema lee proyectos de clase, que pueden traer datos personales y claves. Se procesa en el equipo del desarrollador (ADR-001) y el filtro corre antes de enviar nada a la IA (ADR-002). El resultado solo guarda ruta y línea, nunca el valor de la clave. Las pruebas usan datos sintéticos (nombres inventados, teléfonos `300 000 0000`). | `tests/datos/proyectoSintetico.js`, prueba D-18 |
| Sesgo | La IA tiende a asumir pila y convenciones frecuentes (PHP, Angular/Ionic, README en inglés). El README generado se marca para revisar lo que no salió del código antes de guardarlo (HU-05) y quedan como preguntas pendientes los idiomas y lenguajes (P-01, P-02). | `docs/entregas/S3_Requisitos.docx` |
| Transparencia | Cada uso de IA está en la bitácora, con el prompt, la decisión y la verificación; el README del repositorio tiene una sección «Uso de IA». | `bitacora_ia.md`, `README.md` |
| Responsabilidad | Responde el estudiante autor: revisa y debe poder explicar cada línea. La IA no decide por sí sola: nada entra sin prueba y revisión. | `registro_pruebas.md`, `revision_seguridad.md` |
| Propiedad intelectual y política de uso | El código es del autor; la IA fue una herramienta y se declara. No se copiaron fragmentos de terceros. Al usar un servicio de IA externo, el contenido enviado queda sujeto a sus condiciones; por eso lo que contenga claves no se envía. | `bitacora_ia.md`, entradas 1 a 16 |

**Dilema principal.** Para avisar al usuario en qué línea del `.env` está cada clave habría que leer el archivo de claves. Eso aporta comodidad, pero obliga a abrir justo el contenido que el sistema debe proteger y contradice el ADR-002 (el valor de una clave no se guarda ni se muestra). Decisión: no leerlo; el archivo se excluye sin abrirlo (entrada 5 de la bitácora). Un segundo dilema fue detectar claves «por aleatoriedad» para atrapar más casos: se rechazó porque produciría falsos positivos que bloquearían envíos válidos, y el costo de bloquear de más recae en el usuario (entrada 6).

## 7. Aprendizajes

Ahora sé convertir una regla en pruebas con particiones, límites y tablas de decisión, y comprobar si esas pruebas sirven rompiendo el código a propósito. También aprendí a revisar con una segunda IA que no vio el código y a no dar por buena una prueba que pasa a la primera. Confié de más en dos cosas: en que las pruebas generadas protegían lo importante (no era así, faltaba un caso) y en que un filtro de seguridad «simple» cubría todas las formas de un nombre de archivo (`.ENV`). Haría distinto: pedir desde el principio las entradas de abuso, probar el linter y la auditoría de dependencias desde la semana 6 y construir más de una historia de usuario en lugar de profundizar solo en una.

## 8. Anexos

- Bitácora de uso de IA: https://github.com/SergioPuentes-77/asistente-readme/blob/main/bitacora_ia.md
- Documentos de cada módulo: https://github.com/SergioPuentes-77/asistente-readme/tree/main/docs (índice en `docs/README.md`)
- Informe de seguridad: `revision_seguridad.md` · Registro de pruebas: `registro_pruebas.md`
