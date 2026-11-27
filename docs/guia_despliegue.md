# Guía de despliegue

Según el ADR-001, el sistema no se despliega en un servidor: se ejecuta en el equipo del desarrollador
(servicio local en Node.js). «Desplegar» significa dejar el servicio listo para correr en un equipo nuevo
y comprobar que funciona.

## Requisitos
- Node.js 18 o superior (se probó con la versión 22) y npm.
- Git.

## Pasos
1. Clonar: `git clone https://github.com/SergioPuentes-77/asistente-readme.git` y entrar a la carpeta.
2. Instalar las herramientas de desarrollo: `npm ci` (usa las versiones exactas de `package-lock.json`).
3. Comprobar que todo funciona: `npm test`. Deben pasar las 75 pruebas.
4. Revisar la calidad: `npm run lint` y `npm audit`.

## Pipeline
El archivo `.github/workflows/ci.yml` ejecuta las pruebas en cada `push` a `main` y en cada pull request.
La pestaña **Actions** de GitHub muestra la última ejecución; el trabajo «Pruebas» debe salir en verde.
El trabajo «Linter y auditoría» es informativo: no bloquea el pipeline, pero sus avisos se revisan.

## Versiones
Cada entrega estable se marca con una etiqueta de git (por ejemplo `v0.1.0`) para poder volver a ella:
`git tag v0.1.0` y `git push origin v0.1.0`.
