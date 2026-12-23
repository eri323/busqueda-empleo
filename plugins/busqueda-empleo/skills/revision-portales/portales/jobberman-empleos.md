# Jobberman (Nigeria): empleos

Visto el 2026-12-23 en `www.jobberman.com`, sin sesión: 9 listas y 6 detalles de contabilidad y administración
en Lagos. Lo que no se vio va marcado «sin confirmar». La página está en inglés.

## Cómo se lee

- Con el navegador integrado. Listas y detalles se leen **sin iniciar sesión**; postularse sí la pide.

## Búsquedas

- **Por área:** `/jobs/<area>` (vistas: `accounting-auditing-finance`, `admin-office`).
- **Ciudad:** `/jobs/<area>/lagos`, o `/jobs/lagos` sin área. Contabilidad: 240 en el país, 156 en Lagos.
- **Nivel:** `?experience=` con `no-experience`, `graduate-trainee`, `entry-level`, `mid-level`, `senior-level` o
  `executive-level`. En contabilidad en Lagos, `entry-level` bajó de 156 a 58.
- **Prácticas:** `/jobs/<area>/lagos/internship-graduate`.
- **Remoto:** `/jobs/remote` (117 ofertas). Junto con un área: sin confirmar.
- **Por palabra:** `/jobs?q=<palabra>&where=Lagos` pasa a `/jobs/lagos?q=<palabra>`. Es muy laxa («accountant» dio
  1.038): mejor por área.
- **Páginas:** `?page=<N>`, o `&page=<N>` si ya hay otro filtro. 16 tarjetas por página.
- No se vio filtro de fecha.

## Lista

- El id es el último bloque de 6 caracteres del enlace (`/listings/…-gmzrk4`). En el reporte, `jobberman:<id>`.
- Trae cargo, empresa, «Posted X ago», lugar, tipo de jornada y salario o «Confidential».
- **No viene por fecha:** primero las «Featured», después las edades suben y vuelven a bajar. No cortes en la
  primera vieja.
- **«2 weeks ago» puede pasar de 15 días:** dos así eran de 16. Cerca del corte, manda el detalle.

## Detalle

- **Fecha con año:** `script[type="application/ld+json"]`, `JobPosting.datePosted`. El `datePublished` del bloque
  `WebPage` es la hora de tu visita: no sirve.
- **No hay campo de presencial o híbrido:** sale del texto o queda para preguntar.
- El salario de arriba es una banda; la cifra exacta puede estar al final del texto.
- «Entry level» puede pedir de 2 a 4 años en el texto: manda el texto.
- A veces el texto pide rango de edad o vivir en cierta zona: va a «preguntar».

## Empresa

- «Anonymous employer» es una oferta sin nombre. «Jobberman (Third Party Recruitment)» es un cliente sin nombrar.
- El detalle solo trae nombre y sector. Página propia de la empresa: sin confirmar.

## Ritmo y bloqueo

- Sin señales de bloqueo con unas 20 páginas, una a la vez. El límite: sin confirmar.
