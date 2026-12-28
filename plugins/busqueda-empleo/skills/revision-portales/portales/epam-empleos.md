# EPAM: empleos (careers.epam.com)

Portal de una sola empresa. Visto el 2026-12-27.

## Cómo se lee

- Sin sesión, con el navegador integrado. El aviso de cookies no impide leer.
- La lista tarda unos 6 segundos en cargar después de navegar.

## Búsquedas

- Por país: `https://careers.epam.com/en/jobs/<país>` (visto con `colombia`).
- Palabras: `?search=<palabras>`. Busca en todo el texto, no solo en el título: trae mucho ruido.
- Nivel: `?seniority=junior` o `?seniority=middle`. Es el filtro que más sirve: de 277 en Colombia dejó 2 y 11.
- Páginas: `&page=2`, de 10 en 10.
- Una vez, al abrir la dirección sin filtros, volvió sola al último filtro usado: revisa la dirección antes de leer.
- Filtro de fecha: no se vio.

## Lista

- Enlaces `a[href*="/vacancy/"]`. El id es el tramo `blt…` antes de `_en`: `epam:<blt…>`.
- El total sale en «Viewing 1-10 out of N jobs found». La lista no muestra la fecha.

## Detalle

- Fecha con año en los datos de la página (`datePosted`). Vista en los 14 detalles leídos.
- Modalidad y países bajo el título («Remote in Colombia, Mexico»).
- Años, inglés y herramientas en «Requirements». Salario: sin confirmar (no se vio en las partes leídas).
- El mismo cargo puede salir varias veces con ids distintos.

## Empresa

- Siempre EPAM. Algunas ofertas hablan de «EPAM NEORIS».

## Ritmo y bloqueo

- Unas 15 cargas en 4 minutos, sin bloqueo. Límite: sin confirmar.
