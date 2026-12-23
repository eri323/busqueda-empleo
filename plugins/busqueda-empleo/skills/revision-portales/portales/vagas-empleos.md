# Vagas (Brasil): empleos

Aprendido **a medias** el 2026-12-23 en `www.vagas.com.br`, sin sesión: se leyó la lista de una búsqueda y el
portal bloqueó antes de abrir un detalle. La página está en portugués.

## Cómo se lee

- Con el navegador integrado. La lista se lee **sin iniciar sesión** y sin responder el aviso de cookies.

## Búsquedas

- `/vagas-de-<palabras-con-guiones>` (`/vagas-de-analista-de-marketing`: 42 ofertas).
- **Ciudad:** `/vagas-de-<palabras>-em-sao-paulo` (22 de 42). Incluye alguna «100% Home Office».
- **Más nuevas primero:** `?ordenar_por=mais_recentes`.
- **Modalidad:** el panel enlaza `?m%5B%5D=100%25+Home+Office`, pero al abrirlo dio 403: sin confirmar.
- **Página 2:** por dirección dio 403. El botón «mostrar mais vagas» (`#maisVagas`): sin confirmar.
- No se vio filtro de fecha: se corta por la fecha de la tarjeta.

## Lista

- Cada tarjeta es `li.vaga`; el id está en `data-id-vaga` y en el enlace `/vagas/v<id>/<texto>`. En el reporte,
  `vagas:<id>`. 40 por página.
- Trae cargo, empresa, nivel, ciudad y fecha: «Ontem», «Há N dias» y después DD/MM/AAAA.

## Detalle

- Sin confirmar.

## Empresa

- «Confidencial» es una oferta sin nombre.

## Ritmo y bloqueo

- **Bloquea rápido:** 403 con «Just a moment...» tras unas 5 páginas seguidas en pocos minutos. No se sabe si fue
  por el ritmo o por el tipo de dirección. Abre primero los detalles que sirven, con pausa entre uno y otro, y
  deja los filtros para el final. (2026-12-23)
