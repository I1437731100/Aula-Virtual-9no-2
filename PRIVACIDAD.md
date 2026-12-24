# Política de privacidad del Aula Virtual 9no 2

## Alcance de la portada pública

La portada pública está destinada a comunicar orientaciones, recursos y avisos generales del aula. No es un sistema de expediente académico ni una aplicación de administración docente.

## Información que no debe publicarse

No incorporar al repositorio ni a la portada pública:

- Nombres completos, apodos vinculables o identificadores individuales de estudiantes.
- Fotografías, videos, voces u otros elementos que permitan identificar a menores.
- Cumpleaños, edades, teléfonos, direcciones o datos de contacto de estudiantes y familias.
- Asistencia individual, puntualidad, calificaciones, componentes evaluativos, incidencias de convivencia, salud o anotaciones disciplinarias.
- Listados nominales, clasificaciones, rachas, insignias o perfiles individuales.
- Credenciales, tokens, claves, secretos, cookies o identificadores persistentes de dispositivos.

Los datos agregados solo podrán publicarse cuando no permitan identificar razonablemente a una persona y exista una finalidad educativa legítima.

## Separación entre información pública y privada

La portada pública debe contener únicamente información general. Cualquier registro individual de carácter académico, familiar, disciplinario o de salud requiere un sistema separado, con autenticación real, autorización por rol, acceso mínimo, trazabilidad, retención limitada y copias de seguridad protegidas.

Ocultar elementos con CSS, atributos HTML o JavaScript no constituye control de acceso: el contenido sigue disponible para quien inspeccione el documento.

## Fotografías y consentimiento

Las fotografías de menores no deben almacenarse en repositorios públicos. Cualquier conservación o uso futuro exige autorización familiar verificable, aprobación institucional, finalidad definida, acceso restringido y un plazo de conservación. La autorización para una actividad no debe presumirse como autorización general para publicación abierta.

## Servicios externos y analítica

Las integraciones deben documentar qué datos reciben, con qué finalidad y durante cuánto tiempo. No enviar identificadores de dispositivo, información académica ni datos personales a servicios de analítica o terceros sin necesidad y autorización adecuadas. Las credenciales deben residir en secretos del proveedor, nunca en el HTML público ni en Git.

## Revisión antes de publicar

Antes de cada actualización:

1. Revisar el HTML, JavaScript, CSS, recursos y archivos adjuntos.
2. Buscar nombres, teléfonos, fechas de nacimiento, imágenes, identificadores y datos académicos.
3. Comprobar que no existan datos sensibles en elementos ocultos, comentarios, atributos, código fuente o historial reciente.
4. Verificar las políticas de seguridad del alojamiento y las respuestas HTTP.
5. Confirmar que las funciones interactivas no permiten manipular votos, consultar registros privados ni abusar de servicios externos.

## Estado de la revisión de seguridad

El 23 de diciembre de 2026 se retiraron de la versión actual de la portada los módulos con datos individuales, las fotografías vinculadas a estudiantes, los cumpleaños y los teléfonos personales. Se pausó el servicio público de votación mientras no exista un flujo con consentimiento y controles antifraude suficientes. Se endureció el Worker de noticias y se redujo la persistencia de registros operativos.

La retirada de archivos de la rama actual no elimina automáticamente los commits históricos ni los objetos que GitHub conserve. La visibilidad y la limpieza del historial de repositorios relacionados deben revisarse por separado desde la administración de GitHub.

**Regla de publicación:** ante la duda, mantener el dato fuera de la web pública.


## Preparación de la versión demostrativa pública

En la revisión del 23 de diciembre de 2026 se identificaron indicadores agregados del grupo en la portada pública (matrícula, asistencia acumulada, incidencias y logros), además del nombre concreto del centro y la identificación del grupo. Aunque no eran listados nominales, no son necesarios para demostrar el valor educativo del proyecto y pueden revelar información contextual del alumnado. La rama de preparación pública los retira y sustituye la identificación del centro y grupo por datos genéricos de demostración. También elimina fechas de publicación obsoletas y el indicador de sincronización que no aporta información al visitante.

La revisión estática del JavaScript externo encontró únicamente comportamiento de menú y función de compartir; no encontró uso de almacenamiento del navegador, cookies, llamadas de red, ejecución dinámica de código ni manipulación de HTML mediante innerHTML. La portada no contiene bloques de script inline. Estos resultados son comprobaciones estáticas del código revisado, no una prueba de penetración ni una certificación del sitio desplegado.

## Limitaciones que permanecen

- Los commits históricos del repositorio público pueden conservar versiones anteriores del contenido. Los cambios en la rama actual no purgan el historial.
- Deben verificarse los encabezados HTTP reales del alojamiento (CSP, HSTS, X-Content-Type-Options, Referrer-Policy y Permissions-Policy).
- Debe comprobarse la página desplegada en móvil y escritorio y revisar los enlaces externos antes de declararla lista.
- No se deben incorporar datos reales del alumnado ni del personal en futuras actualizaciones de la versión demostrativa.


## Hallazgo confirmado en el historial público

La revisión histórica realizada el 23 de diciembre de 2026 confirmó que versiones anteriores publicadas contenían datos compatibles con identificación de estudiantes, números de contacto, referencias a fotografías y registros académicos. La versión actual de main se ha anonimizado y no contiene los indicadores agregados retirados, pero el historial Git permanece público. Esta condición requiere una medida administrativa de contención y limpieza histórica antes de declarar el proyecto apto para promoción pública.
