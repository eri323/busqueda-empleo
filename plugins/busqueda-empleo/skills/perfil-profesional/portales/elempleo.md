# elempleo.com (Colombia)

Revisado: 2026-11-13, con la sesión de una persona en el navegador integrado. Lo que dice «sin confirmar» se dedujo y no se vio.

## Modelo y audiencia

Portal de **empleo generalista** en Colombia (no solo IT): la empresa busca hojas de vida y el candidato se postula. Tiene membresías pagas (Bronze, Silver, Gold) que dan posición preferente en búsquedas. El panel muestra postulaciones, apariciones en búsquedas, visitas a la HV y registros en empresas.

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Profesión (perfil laboral) | Alto | Título bajo el nombre. Catálogo cerrado de títulos académicos (sin confirmar si filtra búsquedas) |
| Descripción del perfil | Alto | Único texto libre del perfil; se corta en la vista resumida (~400 caracteres) |
| Experiencia laboral | Alto | Cargo libre + **cargo equivalente** de catálogo (sin confirmar: probablemente el que filtra), empresa, sector, ciudad, fechas, logros |
| Años de experiencia · aspiración salarial | Medio | Filtros de la empresa (sin confirmar) |
| Habilidades clave | Medio | Texto libre con sugerencias, máx. 20 |
| Formación académica / complementaria | Medio | Filtro por nivel y título |
| Idiomas | Bajo–medio | Inglés con nivel |
| Archivos, redes | Bajo | Adjuntos opcionales |

## Límites (vistos el 2026-11-13)

- Descripción del perfil: **1.200** caracteres.
- Logros y responsabilidades por experiencia: **2.000**.
- Habilidades clave: **20**.
- Años de experiencia: select 0–36. Aspiración salarial: rangos fijos en millones (… $4,5 a $5,5 · $5,5 a $6 …).
- Profesión: typeahead de catálogo. «Desarrollador» no existe; sí «Tecnólogo en Sistemas», «Ingeniería De Software», «Técnico en desarrollo y mantenimiento de software».

## Reglas

- Casillas «dispuesto a mudarse» (`CanMove`) y «a viajar» (`CanTravel`) en el perfil.
- Botón «Mejorar con IA» en la descripción (3 consultas). No usarlo.

## Mecánica en el navegador

- HV: `https://www.elempleo.com/co/hoja-de-vida/`. La URL sin `www` la rechaza el panel; con `www` entra.
- Cada sección se edita en línea con su «Editar» (usar `find` + clic por ref). Recargar la página descarta lo no guardado.
- Campos del perfil: `#profileProfessions` (typeahead: escribir con `computer type`, no por JS), `textarea[name=Profile]`, `select[name="ExperienceYears.SelectedIds"]`, `select[name="Salaries.SelectedIds"]`.
- Experiencia: `Position`, `EquivalentPositionStructure.typehead`, `CompanyName`, `CompanySector.typehead`, `City.typehead`, `StartDate.*-month/-year`, `IsCurrentlyWorking`, `EndDate.*`, `textarea[name=Achievements]`.
- Banner de cookies abajo tapa parte de la pantalla.
- **Typeaheads** (cargo equivalente, sector, ciudad, institución, área de curso): escribir con `computer type` tras enfocar por JS; luego `.tt-suggestion` → `.click()` por JS funciona. **Elegir una sugerencia re-renderiza el formulario y borra los campos de texto ya llenados**: primero los typeaheads, después el resto.
- **Ciudad es obligatoria** en experiencia y en estudios complementarios («El campo "Ciudad" es requerido»).
- Guardar por JS (`button` con texto «Guardar …` dentro del form) funciona; con clic por coordenadas suele fallar porque la página se desplaza.
- Experiencia: el portal pasa cargo y empresa a minúsculas al guardar.
- Estudios: «Agregar estudio» hay dos; el primero es formación académica (`EducationLevels`, `BasicKnowledgeCores`, `EducationStatus`, `Degree`, `InstituteId.typehead`), el segundo complementarios (`NonFormalEducationType`, `Name`, `Institute`, `AreaId.typehead`, `CourseLoad`, `IsNotFinished`, `EducationDescription`).
- **Habilidades:** input `NewSkill` + botón `.js-btn-add-skill`, quitar con `.close:not(.plus)`. **Acotar el contenedor al bloque que contiene «Habilidades agregadas» y «Guardar habilidades»**: subir hasta el primer ancestro con `.js-btn-save` abarca la sección de redes y su `.close` borra LinkedIn (pasó el 2026-11-13).
- Redes: solo Facebook, X y LinkedIn (sin GitHub ni portafolio). Select `SocialNetworks.SelectedIds`, input `SharedUrl`, botón «+» y luego «Guardar redes sociales».
