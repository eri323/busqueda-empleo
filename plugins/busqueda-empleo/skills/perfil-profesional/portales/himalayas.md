# Himalayas (himalayas.app)

Revisado: 2026-12-17, con la sesión de una persona en el navegador integrado. Lo que dice «sin confirmar» se dedujo y no se vio; corrígelo cuando lo veas.

## Modelo y audiencia

Portal de **empleo remoto** global, en inglés. La empresa busca candidatos en su «talent search» y el portal manda «Job matches» al candidato según rol, skills, seniority y permiso de trabajo. No es freelance. El público es mayormente de empresas que contratan en remoto en inglés (sin confirmar qué proporción acepta perfiles en español).

## Qué ve quien busca

Perfil público en `himalayas.app/@<username>`. **El título de la página pública toma el cargo y la empresa de la experiencia más reciente** («Nombre - Cargo - Empresa | Himalayas»): una experiencia vieja arriba es lo primero que se ve. Barra lateral: disponibilidad, ubicación, permiso de trabajo, web, portafolio, salario, redes, categorías de trabajo y skills. Debajo: Introduction, «What I'm looking for», bio, Experience, Education y Tech stack.

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Experience | Alto | Da el título de la página pública y es la evidencia principal |
| Introduction (150) | Alto | El portal dice que se muestra a reclutadores en la búsqueda de talento |
| Primary role · Open to roles | Alto | Matching y categorías visibles |
| Skills | Alto | Matching y lista visible en la barra lateral |
| Bio | Medio | Texto largo; «la más detallada, mejor match», según el portal |
| What are you looking for | Medio | Se ve en el perfil y en los resultados de búsqueda, según el portal |
| Experience level · Job types · Work authorization | Medio | Filtran los matches |
| Languages | Medio | «Some jobs ask for a language» |
| Website · Portfolio · Social links | Medio | Evidencia para el líder técnico; hoy salen como «Add …» vacíos en la vista pública |
| Tech stack | Bajo–medio | Lista de herramientas por categoría, visible en el perfil |
| Education | Bajo | Incluye certificaciones como entradas de educación |
| Salary · Equity · Company size | Bajo–medio | Salario visible en la barra lateral si se llena (sin confirmar si filtra) |
| ID verification | Bajo | Insignia con Stripe; incluida en Plus o 5 USD una vez |

## Límites (vistos el 2026-12-17)

- Introduction: **150** caracteres.
- Skills: el texto dice «1-10 skills», pero el portal guardó 11 sin error (2026-12-17). El catálogo es amplio: tiene NestJS, Playwright, API Testing, Claude Code, Laravel, Docker.
- Experience level y Job types (probado el 2026-12-17): son `span[role=checkbox]` con `aria-checked`, en orden (los 6 primeros son Entry, Mid, Senior, Manager, Director, Executive; los 6 siguientes, los Job types). `.click()` sobre el span los cambia y activa «Save changes».
- Skills por JS (probado el 2026-12-17): quitar con `.click()` en el botón de cada chip; agregar con `focus()` del input `placeholder="e.g. Next.js"`, teclear, esperar y `.click()` en el `[role=option]` visible con el texto exacto. Guardar con «Save changes»; sale el aviso «Your preferences have been updated!».
- Education (probado el 2026-12-17): modal con `school`, `schoolUrl`, `degree`, `field`, `grade`, `activities`, `description`, `startYear`, `endYear` y la casilla «I am currently studying at this institution». **Bug:** si Grade o Activities nunca se tocaron, «Update education» falla con «Invalid input: expected string, received null». Arreglo: escribir un carácter y borrarlo en cada uno. Borrar: «Delete education» → «Yes, delete».
- Tech stack (`/profile/tech-stack`, probado el 2026-12-17): tarjetas con check, agrupadas por categoría. Clic en la tarjeta la desmarca y la saca; aparece «Save changes» arriba. Por JS: `.click()` en el `span` del nombre funciona.
- Salary: anual, rango `talent.careerBaseSalary` / `talent.careerMaxSalary`, moneda elegible (hay COP). En público sale como «12k-15k USD».
- Languages: niveles Native, Fluent, Professional, Basic. Al elegir el idioma en `input[placeholder="Add a language"]` se abre un menú con los niveles. **No se ven en el perfil público** (visto el 2026-12-17); solo filtran.
- Experience level: varias casillas (Entry, Mid, Senior, Manager, Director, Executive).
- Job types: Full-time, Part-time, Contract, Temporary, Internship, Volunteer.
- Visibility: público y buscable · público no buscable · privado.
- Username = slug de la URL.

## Reglas

- Gratis para el candidato; plan Plus de pago (sin confirmar qué incluye además de la verificación de ID).
- «Add with AI» en Experience y Education: genera entradas con IA. No usar: inventa redacción sin fuente.

## Mecánica en el navegador

- Editor: `https://himalayas.app/profile/overview`, `/preferences`, `/tech-stack`, `/experience`, `/education`. Vista pública: `https://himalayas.app/@<username>`.
- Campos de Overview: `talent.username`, `talent.intro` (textarea). La bio no aparece como `textarea` con nombre (editor enriquecido, sin confirmar cuál).
- Formularios con componentes base-ui: los checkbox y radio tienen un `input` oculto y un `button` con `aria-checked`.
- **Experience (visto el 2026-12-17):** modal con Title (`input[name=title]`, 40), Employment type (Full-time, Part-time, Self-employed, Freelance, Contract, Internship, Apprenticeship, Temporary / fixed-term, Volunteer), Company name (combobox que sugiere empresas de su base con dominio: ojo, una sigla puede sugerir otra empresa con nombre parecido), **Company URL obligatoria** si la empresa no se eligió de la lista, Country, fechas, Skills y Description (`textarea[name=description]`, 400). La textarea no sale en `read_page`: enfocarla por JS (`focus()` + `select()`) y teclear. Escribir en el título y la descripción con teclado sí actualiza el valor.
- **Fechas (probado el 2026-12-17):** en la entrada vieja (creada antes), el editor mostraba un mes menos que la vista pública, y al guardar sin tocarlas se corrieron un mes. Elegir siempre mes y año a mano antes de «Update experience». Las entradas nuevas no tienen el desfase.
- **El formulario «Add experience» no se limpia:** trae los valores de la última experiencia guardada. Reemplazar cada campo (título con `ctrl+a`, empresa, URL, tipo, fechas, descripción).
- **País y skills por experiencia no se guardan** (probado al crear y al editar). No perder tiempo en ellos.
- Empresa nueva: escribir el nombre y elegir «+ Add <nombre>»; aparece la URL obligatoria. «Enter» dentro del buscador de país envía el formulario: elegir el país con clic.
- Los menús de mes y año: abrir el combobox, `find` del mes y `scroll_to` + clic. Si `find` da un `ref` fuera de vista, hacer clic por coordenada en la lista abierta.
- Releer en `/@<username>`: el título de la página debe cambiar a la experiencia actual.
- **Overview y Preferences (probado el 2026-12-17):** no hay autoguardado. Al editar aparece una barra fija con «Save changes» (dos botones con el mismo texto; sirvió el segundo). Bio y «What are you looking for» son editores tiptap (`.ProseMirror`): clic en el editor, comprobar `document.activeElement` antes de `ctrl+a` (si el foco no está, `ctrl+a` selecciona la página y lo tecleado se pierde), `Delete`, teclear y `Enter` entre párrafos. Introduction: `textarea[name="talent.intro"]` con `focus()` + `select()`. Al recargar, el editor tarda en montar: esperar antes de leer `.ProseMirror`.
