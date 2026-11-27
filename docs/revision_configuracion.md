# Revisión del pipeline

Proyecto: Asistente de documentación (README) para proyectos de clase
Estudiante: Sergio Andrés Puentes González
Fecha: 2026-11-27

Este proyecto no usa Docker: según el ADR-001 se ejecuta en el equipo del desarrollador, así que solo hay un
archivo de configuración generado con IA, `.github/workflows/ci.yml`. Se revisó con la lista de la semana 9
(eventos, permisos, secretos, versiones, dependencias y si un fallo de las pruebas hace fallar el pipeline).

## 1. Cómo se generó

**Herramienta de IA:** Claude (Anthropic), modo agente.
**Prompt del pipeline:** «Escribe un pipeline de GitHub Actions que ejecute las pruebas del proyecto y, aparte, el linter y la auditoría.» (entrada 15 de `bitacora_ia.md`).

## 2. Hallazgos

| Archivo y línea | Problema | Riesgo | Corrección |
|---|---|---|---|
| ci.yml (primera versión, sin `permissions`) | No declaraba permisos: el pipeline recibe los permisos por defecto del repositorio | Un paso malicioso o una acción comprometida podría escribir en el repositorio | `permissions: contents: read` (hallazgo O-01, corregido) |
| ci.yml, trabajo `calidad` | `continue-on-error: true` | Un fallo del linter o de `npm audit` no vuelve rojo el pipeline | Se mantiene a propósito y se documentó: el trabajo es informativo; las pruebas (`pruebas`) sí bloquean |
| ci.yml, `actions/checkout@v4` y `setup-node@v4` | Las acciones se fijan por versión mayor, no por código (SHA) | Una versión nueva de la acción podría cambiar el comportamiento | Se acepta el riesgo para un proyecto de clase; mejora pendiente: fijar por SHA |

Lo que sí se comprobó que está bien: no hay claves ni `secrets` en el archivo; el evento es `push` a `main` y
`pull_request`; Node se fija en la versión 22; las pruebas se ejecutan con `npm test` y un fallo hace fallar el trabajo.

## 3. Lo que encontraron las herramientas

No se ejecutaron `actionlint` ni `hadolint` en esta entrega. Queda como mejora: `pip install actionlint-py` y
`actionlint .github/workflows/ci.yml`.

## 4. Verificación

- [x] El pipeline se ejecutó en GitHub y el trabajo «Pruebas» salió en verde: [https://github.com/SergioPuentes-77/asistente-readme/actions/runs/46063973207]
- [ ] Hice fallar una prueba a propósito y el pipeline salió en rojo (opcional).
- [x] No hay claves en `ci.yml` ni en el historial de Git (revisado con búsqueda de `API_KEY=`, `PASSWORD=`, `SECRET=` y `TOKEN=` en todos los commits).
