# OCC (México): empleos

Visto el 2026-12-23 en `www.occ.com.mx` con una sola búsqueda («contador»), sin sesión iniciada. Lo que no
se vio va marcado «sin confirmar».

## Cómo se lee

- Con el navegador integrado. La lista y el detalle se leen **sin iniciar sesión**. (2026-12-23)
- Sale un aviso para descargar la app encima de la lista; el texto se lee igual sin cerrarlo. (2026-12-23)

## Búsquedas

- `/empleos/de-<palabras>/`. El total sale arriba: «1,670 Empleos de contador». (2026-12-23)
- **Fecha:** `?tm=<días>`, con 0 (hoy), 1, 2, 3, 7, 14, 30 o 60. El menú muestra cuántas hay en cada uno y
  `tm=3` trajo ese mismo número (115). Para un corte de 15 días, `tm=14` se queda corto por uno: usa
  `tm=30` y filtra por la tarjeta. (2026-12-23)
- **Remoto:** `/empleos/de-<palabras>/tipo-home-office-remoto/`. Es el enlace del filtro «Modalidad»; decía
  20 de 1.670. Lo que trae esa página: sin confirmar.
- **Páginas:** `?page=<N>`, junto con `tm` si se usa. 22 tarjetas por página. (2026-12-23)

## Lista

- Cada tarjeta es `[data-vacancy-card]` y el id está en `data-id`. En el reporte, `occ:<id>`. (2026-12-23)
- Trae cargo, empresa, sueldo mensual o «Sueldo no mostrado por la empresa», ciudad y fecha relativa.
- **Las «Recomendada» se repiten en varias páginas:** la primera de la página 1 volvió a salir en la 2.
  Compara el id antes de abrir. (2026-12-23)

## Detalle

- `/empleo/oferta/<id>/`. (2026-12-23)
- La modalidad está en «Detalles → Espacio de trabajo», y al lado, contratación y horario. El texto manda si
  dice otra cosa.
- El texto útil termina en «ID: <n>». Después vienen ofertas de otras empresas.
- La fecha es relativa («Ayer»). Fecha con año: sin confirmar.

## Empresa

- «Empresa confidencial» es una oferta sin nombre. Hay muchas agencias de reclutamiento. (2026-12-23)
- Una empresa con nombre puede no decir nada de sí misma en el texto: la ficha sale de fuentes externas.

## Ritmo y bloqueo

- Sin señales de bloqueo con 5 páginas leídas. El límite: sin confirmar.
