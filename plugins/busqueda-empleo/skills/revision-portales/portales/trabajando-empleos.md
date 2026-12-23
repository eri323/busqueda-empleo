# Trabajando (Chile): empleos

Visto el 2026-12-23 en `www.trabajando.cl`, sin sesión: 2 búsquedas («vendedor», «cajero») y 6 detalles. Otros
países: sin confirmar.

## Cómo se lee

- Con el navegador integrado. Listas y detalles se leen **sin iniciar sesión**.
- Carga lento: espera de 3 a 5 segundos. Un detalle salió vacío a los 3 y completo a los 8: no es bloqueo.
- **El aviso de cookies solo tiene «Acepto»:** no se acepta. Tapa el botón «Aplicar filtros», así que los filtros
  se ponen en la dirección.

## Búsquedas

- `/trabajo-empleo/<palabra>`. Varias palabras: sin confirmar.
- **Región Metropolitana:** `?region=1` (vendedor: de 742 a 372). Otras regiones: sin confirmar.
- **Teletrabajo:** `&jornadas=9` (de 372 a 3). «Presencial» no existe como filtro.
- No hay filtro de fecha. Sueldo y comuna: sin confirmar.
- **Más ofertas:** el botón «Ver más empleos» agrega 15 en la misma página; la dirección no cambia.

## Lista

- El id es el número del enlace `/trabajo-empleo/<palabra>/trabajo/<id>-<texto>`. En el reporte,
  `trabajando:<id>`. `<palabra>` cambia según la búsqueda: compara solo el número.
- La lista abre sola el primer detalle al lado: si no lo escogiste, no lo cuentes como leído.
- Trae cargo, empresa, comuna, un fragmento y la fecha relativa.
- **Las «Destacada» salen arriba aunque sean viejas** (29 y 37 días), también con orden por fecha: no cortes ahí.

## Detalle

- La fecha es relativa («hace N días»). No se vio fecha con año.
- **La modalidad va en el mismo campo que la jornada.**
- «Experiencia desde N años» puede contradecir el texto (decía 1 año y el texto, 3 meses): manda el texto.
- El salario casi nunca está: 1 de 6. El portal habla de sueldo líquido: compáralo con el mínimo de la persona en
  la misma medida.

## Empresa

- «Empresa Confidencial» es una oferta sin nombre. El detalle trae «Acerca de <empresa>».

## Ritmo y bloqueo

- Sin señales de bloqueo con unas 10 páginas. El límite: sin confirmar.
