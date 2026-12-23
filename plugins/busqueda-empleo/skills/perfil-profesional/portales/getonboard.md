# Get on Board (getonbrd.com)

Revisado: 2026-12-13, con la sesión de una persona en el navegador integrado. Lo que dice «sin confirmar» se dedujo y no se vio; corrígelo cuando lo veas.

## Modelo y audiencia

Portal de **empleo solo tech** para Latinoamérica, con sede y mucho volumen en Chile. El candidato se postula a ofertas y la empresa también puede invitarlo («Invitaciones»). No es freelance. Muchas ofertas remotas están limitadas a un país («Remoto (Chile)»); las abiertas a toda la región dicen solo «Remoto».

La sección «Empleos para ti» recomienda ofertas a partir de las habilidades del perfil: sin habilidades, no recomienda nada.

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Habilidades (hasta 10) | Alto | El portal dice que sirven para que las empresas te encuentren, y alimentan «Empleos para ti» |
| Descripción profesional (una línea) | Alto | El rol en una línea; es lo primero que se lee del candidato (sin confirmar dónde lo ve la empresa) |
| Perfil profesional y experiencia laboral | Alto | Único texto libre de experiencia; se adjunta a cada postulación futura |
| CV adjunto (varios, por rol o idioma) | Alto | Se elige uno al postularse; la empresa lo descarga (sin confirmar) |
| Seniorities | Medio | Filtra qué ofertas te recomienda el portal |
| Nivel de inglés | Medio | Campo propio; muchas ofertas filtran por inglés (sin confirmar si es filtro de la empresa) |
| Visible para empresas · Recibir nuevos empleos | Medio | Interruptores en «Empleos para ti → Alertas». «Visible para empresas» deja que te encuentren; «Recibir nuevos empleos» son alertas de ofertas (sin confirmar si es por email) |
| Formación académica | Bajo–medio | Texto libre, se adjunta a postulaciones |
| Portafolio, GitHub, LinkedIn, video | Bajo–medio | Evidencia para el líder técnico; el video de 30 s «es altamente valorado», según el portal |
| Test de fit cultural | Bajo | Opcional |

## Límites (vistos el 2026-12-13)

- Descripción profesional: **255** caracteres, versión **ES** y **EN** aparte.
- Perfil profesional y experiencia laboral: **300 a 2.000**, ES y EN aparte (editor de texto enriquecido).
- Formación académica: **100 a 2.000**, ES y EN aparte.
- Habilidades: hasta **10**, de una **lista cerrada** (`/skill_levels`). Hay: QA Engineer, Functional QA, QA-Automation, Integration Testing, Unit Testing, Testing Frameworks, Postman, SoapUI, Jira, Jmeter, Confluence, React, Node.js, NestJS, Next.js, TypeScript, PostgreSQL, SQL, PHP, CodeIgniter, Laravel, Docker, Azure DevOps, GitHub Actions, CI/CD, REST API, Prompt Engineering, AI Tools, Scrum, Business Analyst, Software Analyst. **No existen:** Playwright, Supabase, Serenity, Cucumber, Vite, Claude. Sin confirmar si cada habilidad lleva nivel.
- Seniorities: Sin experiencia · Junior · Semi Senior · Senior · Expert (varias a la vez).
- Nivel de inglés: un solo valor (por ejemplo, «Intermedio (B1)»). El portal sugiere medirlo con EF SET.
- Teléfono: 16 caracteres, solo números y `+`.

## Reglas

- Gratis para el candidato (sin confirmar si hay plan pago para candidatos).
- Perfil público opcional en `getonbrd.com/p/<slug>`: se crea con «Crear mi perfil».
- Los textos «aplicarán para tus futuras postulaciones»: cambiarlos no toca las postulaciones ya enviadas (deducido del aviso).

## Mecánica en el navegador

- Editor: `https://www.getonbrd.com/webpros/edit`. Un solo formulario; cada bloque tiene su «Guardar todos los cambios».
- Campos: `webpro[description_es]` / `webpro[description_en]`, `webpro[professional_background_es|en]`, `webpro[academic_background_es|en]` (inputs ocultos detrás de un editor «lexxy»: escribir en el editor visible, no solo en el input), `webpro[seniority_ids][]`, `webpro[portfolio]`, `webpro[english_level]`.
- **Textos enriquecidos (probado el 2026-12-13):** asignar `editor.value = '<p>…</p>'` al `lexxy-editor` (`#trix-professional_es`, `#trix-professional_en`, `#trix-academic_background_es|en`) cambia lo que se ve, pero **no** actualiza el input oculto (`#professional_background_es`, etc.), y el formulario envía el input. Hay que asignar el mismo HTML a los dos. Teclear dentro del editor tampoco sincronizaba el input.
- **Guardar:** el formulario es uno solo (`data-turbo="false"`, POST normal). Hacer clic por `ref` no envió nada; funcionó llevar el botón a la vista (`scroll_to`) y hacer clic por coordenada. Tras guardar redirige a `/misempleos` con «Tu perfil ha sido guardado correctamente.». Releer en `/webpros/edit` leyendo el input oculto.
- Habilidades: modal en `/skill_levels` (formulario con `skill_level[tag_id]` y `skill_levels[]`). **Cada habilidad lleva nivel** (visto el 2026-12-13): `skill_level[level]` = `beginner` (Principiante), `elementary` (Básico), `intermediate` (Intermedio), `advanced` (Avanzado), `proficient` (Experto), más un enlace opcional a la certificación. Elegir una en la lista la guarda de una vez con «Sin especificar» y abre la ficha del nivel; «Volver» regresa a la lista sin nivel.
- Agregar habilidades (probado el 2026-12-13): en `#skills_chosen`, `mousedown` sobre `.chosen-search-input` y luego `mouseover` + `mouseup` sobre el `li` con el nombre exacto. Esperar a que el modal diga «Editar Habilidad», hacer clic en «Volver» y repetir. Escribir en el buscador no filtraba la lista.
- Seniorities: `select#webpro_seniority_ids` (Chosen); marcar las opciones y lanzar `chosen:updated`. Se guarda con el formulario principal.
- CVs: `https://www.getonbrd.com/resumes`. Subir el PDF lo hace el usuario.
- Interruptores en `/myjobs`, menú desplegable «Alertas»: «Visible para empresas» (`#visible-for-companies-switch-mobile`) y «Recibir nuevos empleos» (`#listening-to-offers-switch-mobile`; el id dice *listening to offers*, pero la etiqueta visible es otra).
- El login como profesional se entra por «Ingresar como profesional»; la sesión puede venir de LinkedIn.
