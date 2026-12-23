# LinkedIn

Revisado y usado: 2026-11-08. Si algo de aquí no coincide con lo que ves, manda lo que ves: actualiza este archivo.

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Titular | Alto | Sale en búsquedas, comentarios e invitaciones. Recruiter lo filtra |
| Cargos y experiencia | Alto | Recruiter filtra por cargo; líder técnico busca evidencia |
| Aptitudes (hasta 100) | Alto | Todas cuentan en la búsqueda. Las 5 principales se ven bajo el Acerca de |
| Acerca de | Medio | No pesa mucho en la búsqueda; pesa en la decisión de escribir. Lo que importa va antes del «ver más» |
| Destacados | Medio | Primera prueba visible: portafolio, repo, mejor post |
| Proyectos | Medio | Evidencia sin salir al feed |
| Foto y banner | Medio | Primera impresión; el banner lleva el texto en el 60 % derecho (en celular la foto tapa la izquierda) |
| Educación, certificaciones, idiomas | Bajo–medio | Filtros puntuales (título, nivel de inglés) |
| Actividad | Medio | Visibilidad y prueba de criterio. Ver `contenido.md` |
| Open to work | Medio | Cargos (máx. 5) son preferencia privada; ubicación y modalidad sí se ven |

Términos estándar en inglés en aptitudes y cargos («Software Testing», no «Pruebas de software»): así filtran los reclutadores, también en Colombia.

## Límites

Titular 220 · Acerca de 2.600 · descripción de cargo 2.000 · 5 aptitudes por cargo · banner 1584 × 396 px.

## Perfil en otro idioma

- LinkedIn muestra una versión u otra según el **idioma de la interfaz de quien visita**, no su país.
- Solo se traducen nombre, titular y Acerca de por formulario propio; experiencia, proyectos y educación salen en el idioma principal si no se traducen.
- Crear: `/in/<slug>/edit/secondary-language/` → «Add language».
- Editar el Acerca de en inglés: `/in/<slug>/edit/forms/summary/new/?language=en&country=US&locale=en_US`. La pestaña activa tiene `aria-current=true`. Un formulario nuevo trae precargado el texto del perfil principal.
- El dueño siempre ve la versión principal en su perfil. Para verificar la otra, reabrir el formulario con `?language=en`.

## Mecánica en el navegador (lo que ha funcionado)

- Formularios de texto son `contenteditable`: foco por JS, luego `ctrl+a`, `Delete` y escribir. Releer `innerText` antes de guardar.
- Botón Guardar: el último botón con texto «Save» dentro del contenedor del diálogo:
  ```js
  const root=document.querySelector('[data-testid="dialog-content"]').parentElement.parentElement;
  const b=[...root.querySelectorAll('button')].filter(b=>b.innerText.trim()==='Save');
  b[b.length-1].click();
  ```
  Tras guardar puede abrirse una oferta de Premium (`premium-upsell`): no aceptar nada.
- Acerca de del perfil principal: `/in/<slug>/edit/forms/summary/new/`.
- Destacados: **no** abrir `/details/featured/add-featured-post/` directo (da 500). Entrar a `/details/featured/`, abrir el menú «Featured overflow menu» y elegir «Add a post» o «Add a link». Lo nuevo queda de primero. La vista previa de un enlace suele fallar la primera vez: «Try again».
- Idiomas en el typeahead: el nombre del idioma en inglés («Spanish»).
- Al guardar, si LinkedIn ofrece compartir el cambio con la red, va desactivado.
- Una vista recién editada puede mostrar caché mezclada; verificar con `?locale=es_ES` y `?locale=en_US`.
- Si la página escribe en el portapapeles durante clics simulados, avisar al usuario.
