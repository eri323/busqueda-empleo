# Computrabajo: empleos

Lo aprendido en la revisión manual del 2026-12-14 (Colombia, `co.computrabajo.com`). Cada punto
trae la fecha en que se vio y, si aplica, la señal de que dejó de servir. Lo que no se vio va
marcado «sin confirmar».

## Cómo se lee

- Con el navegador integrado de la app, con la sesión de la persona iniciada. (2026-12-14)
- **Para saber si la sesión está iniciada hace falta ventana ancha** (se vio con 1366 px): arriba a la
  derecha sale el nombre de la persona. En ventana angosta el menú se oculta, y con la sesión
  iniciada «Ingresar» y «Cerrar sesión» están los dos en el HTML, ocultos: no sirven de señal.
  (2026-12-22)
- Hay un dominio por país: se usa el del país de la persona (Colombia: `co.computrabajo.com`).
  (2026-12-14)

## Búsquedas

- **Las búsquedas son `/trabajo-de-<palabras>`**, con las palabras separadas por guiones. El remoto
  se filtra con el sufijo `-en-remoto` (por ejemplo `/trabajo-de-desarrollador-en-remoto`).
  (2026-12-14)
- **La búsqueda es laxa:** «qa» trae «calidad» de cualquier industria (alimentos, manufactura). Se
  filtra por el título. (2026-12-14; el 2026-12-17 «qa» trajo 1.337 ofertas y su primera página no
  tuvo ninguna de software)
  - **«qa» son dos listas seguidas:** primero las coincidencias fuertes, de la más nueva a la más
    vieja (páginas 1 a 36 de 64), y desde la 37 vuelve a empezar por fecha con coincidencias
    débiles, casi todas de otras industrias. Las de software salieron en la primera parte, y varias
    no se habían visto en las búsquedas anteriores. (2026-12-21)
  - «analista qa» se comporta igual: la segunda lista empezó en la página 8 de 14. Con un corte
    reciente basta leer el comienzo de cada una de las dos listas, hasta que las tarjetas pasen el
    corte. (2026-12-22)
  - El 2026-12-27 «qa» fueron tres listas: páginas 1 a 34, 35 a 36 y desde la 37. La tercera era de laboratorio,
    inspectores y conductores.
- **«pruebas de software» fue la búsqueda con más ofertas nuevas de software;** «tester» mezcla
  «verificador» de otras áreas. (2026-12-21)
- **Las páginas son `?p=<N>`, con 20 tarjetas cada una.** El total sale en el título de la lista.
  (2026-12-21)
- **«programador» y «desarrollador» son sinónimos para el portal:** «programador en remoto» trajo la
  misma lista, en el mismo orden, que «desarrollador en remoto» (69 ofertas). Basta una de las dos.
  (2026-12-17)
- **La búsqueda «inteligencia artificial» no devolvió nada;** las ofertas de IA salieron en búsquedas
  de desarrollo y de pruebas. (2026-12-14, una sola prueba)
  - Con otra frase sí: «agentes de inteligencia artificial» dio 112 ofertas. Las de IA están en las páginas 1 y 2;
    desde la 3 son cargos comerciales. (2026-12-27)
- **«desarrollador» sin filtro trae ofertas que «desarrollador en remoto» no muestra:** 667, con la lista fuerte en
  las páginas 1 a 9. Mezcla «desarrollador comercial» y programadores de rutas o de mantenimiento. (2026-12-27)
- **«react» es corta y casi toda de software:** 26 ofertas en 2 páginas. (2026-12-27)
- Un perfil de búsqueda se traduce a 2 o 3 frases cortas con el cargo en las palabras que usa el
  portal («analista qa», «tester», «desarrollador»), con `-en-remoto` si el perfil es remoto. Si la
  configuración trae «búsquedas propias» para Computrabajo, se usan esas.

- **México (`mx.computrabajo.com`) funciona igual:** misma dirección de búsqueda, 20 tarjetas por página y el
  mismo final de id. Se leyó sin iniciar sesión. (2026-12-23)
  - `-remoto` (sin «en») trajo 149 ofertas y las tres primeras decían «Remoto», pero en Perú ese sufijo **no
    filtra**: usa `-en-remoto`. En México, `-en-remoto`: sin confirmar.
- **Perú (`pe.computrabajo.com`) funciona igual,** sin iniciar sesión. (2026-12-23)
  - Remoto: `-en-remoto` filtra (8 ofertas). `-remoto` solo busca la palabra (24, presenciales).
  - Lugar: sufijo `-en-<departamento>`. `-en-lima` es todo el departamento y `-en-callao` va aparte. Por
    distrito, `-en-lima-en-<distrito>`: sin confirmar.
  - `pubdate` se queda corto igual que en Colombia: en Callao dio 14 y solo la primera página ya tenía 19.
- En México, `pubdate=7` sí bajó el total, de 7.765 a 1.318; si las trae todas, sin confirmar.

## Lista

- **El filtro de fecha `pubdate=7` no es confiable:** con él, «desarrollador en remoto» dio 6
  ofertas; sin él, salieron 26 de los últimos 7 días. No se usa: se filtra por el «Hace N días» de
  cada tarjeta, contado desde el día de la corrida. (2026-12-14)
  - Señal: con y sin `pubdate` sale el mismo número de ofertas.
- El id es el código hexadecimal al final de la URL de la oferta (por ejemplo
  `…-2F145B77EA6E23D261373E686DCF3405`). En el reporte va como `computrabajo:<los 16 primeros
  caracteres>`. (2026-12-14)
  - Los 16 caracteres finales fueron los mismos en todas las ofertas leídas: `61373E686DCF3405`.
    La URL del detalle abre con el id completo y cualquier texto delante:
    `/ofertas-de-trabajo/oferta-de-trabajo-de-<texto>-<id de 32 caracteres>`. (2026-12-17)
- **La fecha de la tarjeta y la del detalle pueden no coincidir:** una oferta que la lista mostraba
  «Hace 4 horas» decía en el detalle «9 de diciembre (actualizada)», y otra sin fecha visible en la
  lista era del 1 de diciembre. Para el corte manda la del detalle. (2026-12-17; volvió a pasar el
  2026-12-21: «Hace 8 horas» en la lista y «7 de diciembre» en el detalle)
- **Avisos de prueba del propio portal:** las ofertas de «CompuDev» son de una empresa que, según su
  ficha en el portal, creó el equipo interno de Computrabajo para control de calidad. No son
  vacantes: van a «Descartadas sin abrir». (2026-12-17) Sin confirmar: «Especialistas de
  Reclutamiento», «QA 2 Testing Co» y «CTBJ Compañía 500», todas con $295.000 y texto genérico,
  parecen del mismo tipo. El 2026-12-21 volvieron a salir «CTBJ Compañía 500» (6 avisos) y
  «CompuDevMemb», y uno de «JordiLand 67»; siguen sin confirmar.
- **Muchas ofertas son de agencias o temporales**, con la empresa como «Importante empresa del
  sector» o similar: son ofertas sin nombre de empresa. (2026-12-14)
- La misma oferta puede salir publicada dos veces con títulos parecidos (Especialistas de
  Reclutamiento, 2026-12-14): se abre una sola.

## Detalle

- **La modalidad está en un campo del detalle:** «Remoto» o «Presencial y remoto». Si no aparece,
  el portal no dice nada y lo probable es presencial: la oferta se evalúa igual y la modalidad
  queda para confirmar, según la guía. (2026-12-14)
  - **«Presencial y remoto» es una etiqueta, no la modalidad:** en esas ofertas el texto decía,
    según el caso, híbrido, presencial o nada. La modalidad se toma del texto. (2026-12-17)
  - Es lo más común en desarrollo: de 9 candidatas del 2026-12-17, 5 no traían el campo y 3 solo
    la etiqueta «Presencial y remoto», sin nada en el texto. Quedan todas «por preguntar».
- **El texto útil del detalle termina antes de «Ofertas similares» o «Acerca de <empresa>».** Lo que
  sigue es la ficha de la empresa (sirve para el paso de empresa) y otras ofertas. (2026-12-17)
- En «Ofertas similares» salen ofertas que ninguna de las búsquedas de la corrida trajo: una
  «Analista AQ», con el cargo mal escrito, no salió buscando «analista qa» (2026-12-17). Sin
  confirmar si pasa seguido.
  - Volvió a pasar varias veces el 2026-12-27. Cada similar es un elemento con `data-id` (el id de 32 caracteres), así
    que se puede separar lo ya visto sin abrirla.
- **«Ya aplicaste a esta oferta» está en el HTML de todas las ofertas como texto oculto.** El
  estado real es el botón visible: «Aplicar» o «Postulado». (2026-12-14)
  - En una oferta ya postulada, la frase sí sale en el texto visible (`innerText`), junto con
    «Postulado» y sin «Aplicar». (2026-12-21, visto en 2 ofertas)
  - La tarjeta de la lista también lo muestra, con la etiqueta «Postulado». Está en todas las
    tarjetas, oculta con la clase `hide` en las no postuladas. (2026-12-22, visto en 4 ofertas)
- **La fecha original, con año, está en los datos de la página** (`script[type="application/ld+json"]`,
  `JobPosting.datePosted`). Una oferta con «Hace 2 días (actualizada)» era del 2026-11-11. Para el corte
  sirve la visible; la original va en la fila. Visto en Perú; otros países, sin confirmar. (2026-12-23) El 2026-12-17 el detalle
  la daba en relativo («Ayer», «Hace 2 días») o con día y mes sin año («9 de diciembre»), siempre
  con «(actualizada)».

## CV adjunto y postulación

Según la ayuda oficial (`supportcenter.computrabajo.com`, leída el 2026-12-27; la de `soporte.` ya no abre):
- El archivo marcado en «Documentos adjuntos» se envía solo. Cambiarlo después **no actualiza** lo ya enviado; el perfil
  del portal, en cambio, la empresa lo ve siempre actualizado.
- Solo se puede postular una vez por aviso, aunque se elimine la candidatura. No se debe proponer eliminarla para corregir el CV.
- El orden es: subir el PDF de esa oferta, marcarlo y postularse. El portal no muestra qué archivo recibió cada empresa.
- Al postularse, la última pantalla pregunta con qué CV aplicar y viene marcado el anterior: se puede cambiar ahí
  (contado por un usuario, 2026-12-27). Sin confirmar si la candidatura queda registrada antes de esa pantalla.

## Empresa

- Cuando la oferta nombra la empresa, su página en el portal muestra seguidores y ofertas activas
  (2026-12-14). La ficha completa se arma con fuentes externas,
  como dice «Investigar la empresa» en `postulaciones`.
- El bloque «Acerca de <empresa>» al final del detalle trae la descripción que la empresa dio al
  portal, sus beneficios y, a veces, evaluaciones y salarios. Es la primera fuente de la ficha.
  (2026-12-17)
- Empresa sin nombre: no se investiga; se aplica lo que diga la guía de la persona.

## Ritmo y bloqueo

- **Bloqueo suave por volumen** (2026-12-14): con la sesión iniciada y sin login ni CAPTCHA, tras
  unas 45 lecturas seguidas el portal empezó a responder «no hay ofertas» a búsquedas que segundos
  antes tenían resultados, y dejó peticiones colgadas. Se recuperó a los pocos minutos navegando
  más despacio. La segunda pasada leyó una oferta a la vez, navegando, y no hubo bloqueo.
- Por eso: un detalle a la vez, navegando, con unos segundos entre lecturas. Ante la primera señal
  (búsqueda que se vacía, petición colgada), Computrabajo se detiene en esa corrida.
- El 2026-12-17, 29 detalles y unas 15 páginas de lista en 8 minutos, un detalle a la vez y
  navegando, no dieron ninguna señal de bloqueo.
- El 2026-12-21, 30 detalles (uno a la vez) y 95 páginas de lista en 8 min 47 s tampoco dieron
  ninguna señal de bloqueo.
- El 2026-12-22, 5 detalles y unas 76 páginas de lista en 3 min 40 s, navegando, tampoco.
- El 2026-12-27, 40 detalles y unas 90 páginas de lista en 8 min 51 s, navegando, tampoco.
