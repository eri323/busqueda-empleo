# elempleo: empleos

Lo aprendido en la primera revisión, el 2026-12-23 (Colombia, `www.elempleo.com/co`). Cada punto trae la
fecha en que se vio. Lo que no se vio va marcado «sin confirmar».

## Cómo se lee

- Con el navegador integrado de la app. Se leyó con la sesión de la persona iniciada: la portada abre en
  `/co/homeusuario/` y saluda por el nombre. Sin sesión
  también abre el detalle completo de las ofertas. (2026-12-23 y 2026-12-28)
- El aviso de cookies no impide leer: se deja sin tocar. (2026-12-23)
- RSS o API pública: no se vio ninguna anunciada en una página de lista. No se buscó más. (2026-12-23)

## Búsquedas

- Por palabras: `/co/ofertas-empleo/trabajo-<palabras-con-guiones>`. (2026-12-23)
- Remoto: sufijo `-modalidad-remoto`. Filtra de verdad: «analista qa» bajó de 2.497 a 70 y «desarrollador»,
  de 307 a 55. (2026-12-23)
- **La vía más corta para remoto:** `/co/ofertas-empleo/modalidad-remoto` (todas las remotas, 427), ordenada por
  «Recientes» y con 100 por página: dos páginas cubrieron 15 días. (2026-12-23)
- Por ciudad: `/co/ofertas-empleo/<ciudad>/trabajo-<palabras>`. (2026-12-23)
- **La búsqueda es laxa** con frases: «analista qa» trae calidad de otras industrias e «inteligencia artificial»
  (578) trae cargos de cualquier área. «qa» sola fue la más precisa (104). Se filtra por el título. (2026-12-23)
- Buscar solo con el filtro remoto deja por fuera ofertas cuya ficha no dice la modalidad: conviene leer
  también la búsqueda sin filtro. (2026-12-23)
- Filtros de fecha, salario, ciudad, contrato, sector y nivel: existen; sin confirmar si son confiables.
- **Una sola palabra acota; varias amplían:** «desarrollo de software» dio 9.122 ofertas de cualquier área y «pruebas de
  software», 2.697. «software» sola (2.167), por recientes y con el título filtrado, sacó ofertas de desarrollo que «desarrollador»
  no traía. «react» dio 40 y cabe en una página. (2026-12-28)

## Lista

- El orden por defecto es «Relevantes». «Recientes» recarga la lista sin cambiar la URL y se conserva al pasar de
  página, también abriendo `/2` o `/3` directo. (2026-12-23)
  - El enlace está dos veces en la página y el primero queda fuera de pantalla: sirve el segundo.
- Páginas: `/2`, `/3` al final de la URL. Resultados por página: 20, 50 o 100; la elección se conserva en las
  búsquedas siguientes. (2026-12-23)
- Cada tarjeta es `.result-item`: título y enlace en `a.js-offer-title`, empresa en `.js-offer-company`, fecha en
  `.js-offer-date`. El atributo `data-ga4-offerdata` solo está en la carga inicial, no después de reordenar.
  (2026-12-23)
- **El id es el número de 10 dígitos al final de la URL.** En el reporte va como `elempleo:<número>`. Después de
  reordenar, el `href` puede traer `?trabajo=…` o venir mal formado: se toma solo el número. (2026-12-23)
- El detalle abre con cualquier texto delante del id: `/co/ofertas-trabajo/<texto>-<id>`. (2026-12-23)
- Los ids suben con la fecha, así que sirven para ubicar una oferta frente al corte. Una republicada conserva su id
  viejo con fecha nueva. (2026-12-23)
- **Etiqueta «Postulado»:** con la sesión iniciada, la tarjeta la muestra en las ofertas a las que la persona ya se postuló.
  Sirve para avisarle si su nota sigue abierta. (2026-12-28)
- La lista trae tarjetas vacías intercaladas (`.result-item` sin título): se ignoran. (2026-12-28)
- **Fechas relativas:** «Hace 1 semana» apareció en ofertas de 7 a 13 días. «Hace 2 semanas» llegó hasta 20 días:
  con un corte de 15 días, manda la fecha del detalle. (2026-12-23)

## Detalle

- La fecha exacta, con año, está arriba («Publicado 18 Dic 2026») y en `script[type="application/ld+json"]`
  (`datePosted`, y `validThrough` para el cierre). (2026-12-23)
- La ficha trae salario, ubicación y modalidad, nivel, experiencia mínima, contrato y jornada. El texto útil
  empieza en «Descripción del cargo». «Oportunidades para ti» son otras ofertas. (2026-12-23)
- **La etiqueta de modalidad falla:** hubo una «Remoto» con texto híbrido y una sin etiqueta con texto híbrido.
  Manda el texto; muchas veces no dice nada. (2026-12-23)
- La ficha y el texto se contradicen también en los años (3 frente a 2; 6 frente a 3) y en el salario
  («confidencial» en la ficha y la cifra en el texto). Se leen los dos. (2026-12-23)
- El portal oculta los correos que van dentro del texto. (2026-12-23)
- **El título puede no corresponder al cargo:** una oferta titulada como de pruebas describía un cargo de DevOps. (2026-12-28)
- Una oferta respondió error 500 dos veces, con dos textos distintos en la URL, y las demás abrieron bien. Es una falla de esa
  oferta con la sesión iniciada, no un bloqueo: **la misma oferta abrió completa sin sesión.** (2026-12-28)
- Algunas ofertas llevan las etiquetas «Certificado de discapacidad» y «Talento Inclusivo». Si son requisito: sin
  confirmar. (2026-12-23)

## Al postularse

- **Hay dos tipos de postulación y lo decide cada oferta.** El código de la página trae `data-is-quick-offer-application`:
  - `False` (normal): se envía de una y la empresa recibe la hoja de vida del portal con sus adjuntos. Así estaban 18 de 18
    ofertas revisadas. (2026-12-28)
  - `True` (rápida): abre una ventana para elegir o subir un archivo. Se vio en el script del portal; no en una oferta. (2026-12-28)
- El dato se lee sin sesión. Al entregar un CV adaptado, mirarlo y avisar: en una oferta normal ese CV no llega. (2026-12-28)
- El reglamento oficial dice que todo lo registrado, adjuntos incluidos, se comparte con los empleadores, y que estos filtran por
  ciudad, años, cargo, sector, nivel educativo, profesión, palabra clave y aspiración salarial. (2026-12-28)
- Archivos de máximo 3 MB. (2026-12-28)

## Empresa

- Muchas salen como «Empresa confidencial»; a veces el texto sí la nombra. (2026-12-23)
- Con nombre, el detalle trae industria, sector y una descripción corta. Página de empresa en el portal: sin
  confirmar.

## Ritmo y bloqueo

- El 2026-12-23, unas 13 páginas de lista y 28 detalles en unos 9 minutos de lectura, uno a la vez y con 2 a 5 segundos de espera, no
  dieron señal de bloqueo ni verificación.
- El 2026-12-28, 13 páginas de lista y 14 detalles en menos de 7 minutos, uno a la vez, tampoco dieron señal de bloqueo.
