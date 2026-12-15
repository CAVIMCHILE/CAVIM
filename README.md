# CAVIM — Catálogo Audiovisual Internacional de la Masonería

Aplicación web estática y PWA del catálogo. No requiere servidor de aplicación ni base de datos remota.

## Publicación
El sitio se publica gratuitamente con GitHub Pages desde la rama `main`, carpeta raíz (`/`).

## Instalación
- Android: abrir la dirección del sitio en Chrome y elegir «Instalar aplicación» o «Añadir a pantalla de inicio».
- iPhone/iPad: abrir la dirección en Safari, pulsar Compartir y elegir «Añadir a pantalla de inicio».

## Contenido y metodología
La edición inicial contiene 20 registros. Las fichas distinguen la relación con la masonería y la clasificación de su tratamiento ritual: R1 registro auténtico institucional; R2 testimonio directo; R3 recreación histórica; R4 ficción ritual; R5 fuentes rituales reproducidas; R6 simbolismo y referencias; N/A cuando no corresponde.

La inclusión de una obra no certifica la exactitud de todas sus afirmaciones. La disponibilidad de reproducción puede variar por país y fecha. B'nai B'rith se incluye únicamente como referencia comparativa de una asociación fraternal judía; no se presenta como obediencia masónica.

## Actualizar el catálogo
Editar `data.js`, conservar la estructura de los registros y asignar un identificador único. Después, confirmar los cambios en la rama `main`. Si cambia el código o los datos, incrementar el nombre de caché en `sw.js` para forzar la actualización en los dispositivos.

## Limitaciones
- El modo sin conexión queda disponible después de la primera visita con conexión.
- Los enlaces externos requieren Internet y su disponibilidad puede cambiar.
- El catálogo no aloja copias de las obras audiovisuales.
- Los registros deben ampliarse y revisarse continuamente; las observaciones de cada ficha indican límites de verificación cuando corresponde.
