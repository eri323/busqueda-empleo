# Ticjob (ticjob.co)

Revisado: 2026-11-11, con la sesión de una persona en el navegador integrado. Lo que dice «sin confirmar» se dedujo y no se vio; corrígelo cuando lo veas.

## Modelo y audiencia

Portal de **empleo solo IT** en Colombia: la empresa reclutadora busca y filtra candidatos y el candidato se postula a ofertas. No es freelance. El portal cruza el perfil con las ofertas («Ofertas que coinciden contigo») usando roles y tecnologías.

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Título del perfil | Alto | Es la línea que sale debajo del nombre en la vista de la empresa |
| Roles | Alto | El portal cruza ofertas por rol; lista cerrada del portal |
| Desarrollo (tecnologías con nivel) | Alto | Filtro técnico principal; cada tecnología lleva nivel |
| Experiencia profesional | Alto | Cargo, empresa, sector, fechas y descripción. El reclutador ve la evidencia aquí |
| Disponibilidad | Alto | Sale arriba, junto al nombre («Disponibilidad indeterminada» si no se marca). Opciones: Busca un cambio · Abierto a ofertas · Freelance |
| Objetivo profesional | Medio | Único texto libre largo; se lee en la decisión de contactar |
| Preferencias (lugar, jornada, contrato, salario) | Medio | Filtros de la empresa. Salario actual y expectativa se ven en la previsualización (sin confirmar si los ve la empresa) |
| Rango de experiencia | Medio | «2 años - 5 años»: filtro de búsqueda (sin confirmar) |
| Hoja de vida adjunta (PDF) | Medio | La descarga la empresa; tiene que decir lo mismo que el perfil |
| Estudios, idiomas | Bajo–medio | Filtros puntuales |

## Límites (vistos el 2026-11-11)

- Título del perfil: **50** caracteres.
- Objetivo profesional («metas profesionales»): **350**.
- Roles: de 1 a **4**, de una lista cerrada (hay Fullstack, Esp. QA, Automatizador de pruebas, Esp. Inteligencia Artificial…).
- Tecnologías: hasta **7**, de una lista cerrada, con nivel J / I / S (Junior, Intermedio, Senior). NestJS, por ejemplo, no existe en la lista.
- Descripción de experiencia: sin contador; se guardaron 1.543 caracteres sin problema.
- Estudios: solo «terminado en» (año); un estudio en curso se guarda sin año.
- Salario: rangos fijos de $500.000.

## Reglas

- Status Visible / Invisible y «Ocultar mis datos» (oculta el contacto a las empresas).
- La cuenta es gratuita para el candidato (sin confirmar si hay planes pagos).

## Mecánica en el navegador

- Ver el perfil como lo ve la empresa: `https://ticjob.co/es/auth/view-profile?cvPreview=false` (texto completo con `get_page_text`).
- Resumen: `https://ticjob.co/es/auth/my-cv`.
- Editor: `https://ticjob.co/es/candidate-registration` → `button.next-step` («Continuar») envía el paso 0 (nombre, fecha, email) y lleva a `/es/auth/edit-my-cv`, una sola página con 5 pasos que se mueven con `div.next-step` / `div.prev-step` sin recargar. Nada se guarda hasta el botón final «Publicar mi hoja de vida online» (`a.next-step`), que navega fuera.
  1. Datos personales, **PDF adjunto** (`#member_cvFile_file`), LinkedIn, GitHub.
  2. Título (`#memberForm_member_cvTitle`), roles y tecnologías: checkboxes `input.skill-checkbox-input-visual` (value = id), nivel en radios `_skill_<id>_level` (1 J, 2 I, 3 S). Marcar una sub-tecnología marca sola la familia (JavaScript, PHP, SGBD).
  3. Contrato (`member.contractTypes`), jornada, ubicaciones, salario y disponibilidad. Los selects son desplegables propios: abrir `a.select-box` y hacer clic en `li[data-value=…] a`; cambiar solo el `<select>` no actualiza lo que se ve.
  4. Rango de experiencia, experiencias y objetivo. Editar: `a.edit-row` de la fila; guardar la fila: `a.update.button` («Añadir»). Fechas: `.date-input-months li` / `.date-input-years li` dentro del widget, y la casilla `..._endDate-current` para «actualmente». Sector: desplegable propio (22 Servicios IT, 28 Salud, 13 Enseñanza, 7 Banca).
  5. Estudios (`a.add-row-button` «Añade otro título»; ojo, el primer `a.add-row-button` del DOM es el de experiencias), idiomas y alerta de email: `#no_alert_checkbox` para no crear una alerta nueva.
- El portal cambia `•` por `-` y rompe `↔` (sale `?`): usar solo texto ASCII y acentos.
- La disponibilidad también se guarda aparte desde la franja inferior («Actualizar mi disponibilidad»).
- **Subir el PDF no funciona desde el navegador integrado**: no hay herramienta de archivos y la página no puede leer `127.0.0.1` (Failed to fetch). Lo sube el usuario con «Elige otro documento».
- El login redirige a `/es/login?targetPage=…`; el usuario inicia sesión en el panel.
