# Auditoría de privacidad y preparación pública — Aula Virtual 9no 2

**Fecha:** 23 de diciembre de 2026
**Alcance:** index.html, app.js, PRIVACIDAD.md y .github/workflows/privacy-guard.yml.
**Tipo:** revisión estática de privacidad y seguridad de la información. No es una prueba de penetración.

## Resultado

La portada debe tratarse como una demostración en preparación hasta verificar el despliegue y resolver el riesgo del historial público. Esta rama prepara una versión más apropiada para visitantes.

## Hallazgos y correcciones propuestas en esta rama

| Hallazgo | Riesgo | Tratamiento |
|---|---|---|
| Indicadores agregados del grupo (matrícula, asistencia, incidencias y logros) | Exposición innecesaria de información contextual del alumnado | Retirados de la portada en esta rama |
| Nombre específico del centro y grupo | Identificación innecesaria del contexto escolar en una demo abierta | Sustituidos por etiquetas genéricas |
| Fechas de publicación antiguas | Información desactualizada | Sustituidas por etiquetas de versión demostrativa |
| Estado de sincronización en portada | Elemento interno sin valor para visitantes | Retirado de la navegación pública |
| Estado ARIA inicial del menú | Accesibilidad | Alineado con el menú cerrado |

## Controles observados

- app.js contiene la navegación del menú y la acción de compartir.
- En el JavaScript revisado no se observaron localStorage, sessionStorage, IndexedDB, cookies, fetch, XMLHttpRequest, WebSocket, innerHTML, eval ni new Function.
- El HTML carga JavaScript desde ./app.js y no contiene bloques de script inline.
- Existe una política CSP declarada mediante metaetiqueta y un workflow de privacidad.
- La política prohíbe datos identificables, expedientes y fotografías de menores.

## Riesgos pendientes — bloquean la declaración de publicación segura

1. **Historial Git:** el repositorio es público. Los cambios de esta rama no eliminan datos de commits anteriores ni copias externas. Debe revisarse el historial completo y, si procede, coordinar una reescritura de historial y la rotación de cualquier secreto expuesto.
2. **Encabezados HTTP:** la CSP en metaetiqueta no sustituye todos los encabezados del servidor. Verificar CSP, HSTS, X-Content-Type-Options, Referrer-Policy y Permissions-Policy en la respuesta desplegada.
3. **Despliegue:** comprobar el sitio real en Android y escritorio, enlaces, navegación, contraste, foco de teclado y comportamiento sin fuentes externas.
4. **Privacidad futura:** no añadir fotos, nombres, resultados, asistencia individual, calificaciones, horarios personales ni datos familiares a la demo.

## Decisión

No enlazar la versión actual como demostración definitiva hasta que el workflow pase, se revise el diff, se verifique el despliegue y se trate el riesgo del historial público. Mantener cualquier gestión individual fuera de esta portada estática.

## Alcance de la intervención

Esta rama modifica únicamente la portada pública, la política de privacidad y sus comprobaciones. No modifica ni elimina los repositorios educativos originales ni declara protegidos los datos históricos.