# Plan de operación y mantenimiento

| Tema | Qué se hace | Quién |
|---|---|---|
| Monitoreo | No hay servidor que vigilar. El indicador es el pipeline de GitHub Actions: debe estar en verde. Si falla, se revisa antes de seguir. | Estudiante (autor) |
| Registros | El servicio solo puede registrar la **ruta y la línea** de una clave encontrada, nunca su valor (ADR-002). La prueba D-18 lo comprueba. | Estudiante |
| Dependencias | Una vez al mes y antes de cada entrega: `npm audit` y revisar las versiones de ESLint y su plugin. | Estudiante |
| Cambios | Todo cambio se hace con una prueba primero (rojo, verde, refactor) y un commit por arreglo. | Estudiante |
| Errores conocidos | Limitaciones anotadas: claves con `:` (JSON/YAML), `password=>x`, tope de tamaño, carpeta `.env/`. Están en `revision_seguridad.md`, sección 4. | Estudiante |
| Incidente: clave expuesta | Si alguna vez se sube una clave real: cambiarla de inmediato en el servicio que la emitió, quitarla del historial y anotarlo en `revision_seguridad.md`. | Estudiante |
| Si la IA deja de existir | El código es JavaScript sin dependencias de ejecución, con 75 pruebas y docstrings: se puede mantener sin la IA. Las decisiones están en los ADR y en la bitácora. | Estudiante |
| Reversión | Volver a una etiqueta estable con `git revert` o `git checkout <etiqueta>`. | Estudiante |
