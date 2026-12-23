# InfoJobs (España): empleos

Visto el 2026-12-23 en `www.infojobs.net` con una sola búsqueda («contable»), sin sesión iniciada.

## Cómo se lee

- Con el navegador integrado. La lista y el detalle se leen **sin iniciar sesión**. (2026-12-23)
- Sale un aviso de cookies encima. El texto se lee igual sin responderlo; si estorba, que la persona elija, o
  «Rechazar y cerrar». Nunca «Aceptar». (2026-12-23)

## Búsquedas

- **Usa `/jobsearch/search-results/list.xhtml?keyword=<palabras>&page=<N>&sortBy=PUBLICATION_DATE`.** Con
  `page=2` mantuvo la búsqueda. (2026-12-23)
- **No pases de página con la dirección corta.** `/ofertas-trabajo/<palabra>` sirve para la primera, pero con
  `?page=2` pierde la búsqueda y trae ofertas de cualquier cosa (electricista, conductor).
  - Señal: el título pasa a «Ofertas de empleo en todas las ubicaciones». (2026-12-23)
- **Fecha:** `&sinceDate=_15_DAYS` o `_7_DAYS`. `_24_HOURS`: sin confirmar. (2026-12-23)
- **Provincia:** `&provinceIds=<id>` (Sevilla provincia, 43: de 207 ofertas a 5). El id de otra provincia sale
  escogiendo la sugerencia en la casilla de lugar y leyendo la URL. Por ciudad: sin confirmar. (2026-12-23)
- **Modalidad:** `&teleworkingIds=2` solo teletrabajo, `1` presencial. Híbrido: sin confirmar. (2026-12-23)
- Experiencia y salario: sin confirmar.

## Lista

- **La lista carga al bajar:** al abrir solo hay 5 ofertas en la página; bajando hasta el final salieron 13.
  Baja por partes antes de contar. Cuántas trae cada página: sin confirmar. (2026-12-23)
- El HTML ya trae la lista entera de esa página (se vieron 22) con `link`, `teleworking` y `publishedAt` de cada
  oferta, aunque solo se pinten 5. (2026-12-23)
- Con orden por fecha también salen destacadas arriba, que se repiten entre páginas. (2026-12-23)
- El id es lo que sigue a `/of-` en la URL, sin lo que va después de `?`. En el reporte, `infojobs:<id>`.

## Detalle

- Trae salario bruto **por año, por mes o por hora**, modalidad, contrato, experiencia mínima, estudios, idiomas y una lista de
  conocimientos. Si la regla de la persona es mensual, pasa los dos a la misma medida y dilo. (2026-12-23)
- **«Publicada de nuevo»** junto a la fecha: la oferta es más vieja de lo que dice. (2026-12-23)
- La fecha visible es relativa («Hace 5d»). Con año está en el HTML, en `publishedAt`; el primero es el de la
  oferta abierta y los demás, de «Ofertas similares». (2026-12-23)
- El campo «Estudios mínimos» puede contradecir el texto: manda el texto. (2026-12-23)

## Empresa

- El nombre sale debajo del cargo y el sector en su propio campo. (2026-12-23)

## Ritmo y bloqueo

- Sin señales de bloqueo con 4 páginas leídas. El límite: sin confirmar.
