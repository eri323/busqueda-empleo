# buscojobs.com.co (Colombia)

Revisado: 2026-11-16, con la sesión de una persona en el navegador integrado. Lo que dice «sin confirmar» se dedujo y no se vio.

## Modelo y audiencia

Portal de **empleo generalista** (red regional: Argentina, Perú, México, etc.). La empresa busca hojas de vida y el candidato se postula. El perfil muestra un **porcentaje de completitud** y cada sección suma un % fijo; el portal dice que las empresas valoran más los perfiles completos (sin confirmar si ordena búsquedas por eso).

## Qué pesa y para quién

| Sección | Peso | % que suma | Por qué |
|---|---|---|---|
| Experiencia laboral | Alto | +15 | Cargo (catálogo con opción de texto libre «Agregar»), área, nivel jerárquico y conocimientos de catálogo por puesto |
| Resumen | Alto | +5 | Único texto libre del perfil, columna lateral |
| Conocimientos | Alto | +10 | Catálogo; probablemente filtro de búsqueda (sin confirmar) |
| Perfil psicográfico | Medio | +15 | Test propio del portal; lo hace la persona |
| Estudios avanzados / básicos / cursos | Medio | +15 c/u | Nivel de catálogo, institución, área, ciudad |
| Preferencias laborales | Medio | +10 | Puestos, jornada, nivel, rubros, contrato, salario, destinos: parecen los filtros de la empresa (sin confirmar) |
| Idiomas | Bajo | +10 | Nivel hablado, leído y escrito por separado |
| Foto | Bajo | +10 | — |
| Referencias | Bajo | +5 | — |
| Archivos | Bajo | — | PDF, DOC, DOCX, máx. 4 MB |

## Límites (vistos el 2026-11-16)

- Resumen: **500** caracteres.
- Conocimientos por experiencia: **10** máximo.
- Tareas de experiencia: textarea sin límite visible (sin confirmar).
- Nivel de estudios avanzados: solo «Técnico Profesional», «Grado Terciario - Licenciaturas», «Postgrado - Master - Doctorado». **No existe «Tecnólogo»**.
- Estudios básicos: «Inicial - Primaria», «Secundaria».
- Nivel jerárquico: Independiente, Técnico, Profesional Junior, Auxiliar asistencial y otros, Profesional Senior, Profesional, Gerente/Director, Supervisor, Coordinador, Especialista, VP, Presidente, Gerente General.
- Contrato preferido incluye «Sena Etapa Productiva» y «Estudiante en Práctica».
- Catálogo de cargos: no tiene «Auxiliar administrativa» exacto (sí «Asistente Administrativa», «Administrativa/o», «Auxiliar de Archivo»).

## Reglas

- Casilla «Busco mi primer empleo» en Experiencia laboral: desmarcarla si hay experiencia.
- Visibilidad del perfil: control mínima ↔ máxima.

## Mecánica en el navegador

- HV: `https://www.buscojobs.com.co/app/postulante/mi-cv` (la pestaña responde 404 en el estado HTTP pero carga bien: es una app React).
- El árbol de accesibilidad no expone los botones de editar. **Clic en el título de la sección abre su modal** (también `element.click()` por JS sobre el nodo hoja con el texto del título).
- El scroll es de un contenedor interno: el panel lateral y la columna principal se desplazan aparte.
- Modales Semantic UI: `.ui.modal` visible; dropdowns `.ui.dropdown .item`; autocompletar `input.prompt` con resultados en `.results .result`.
- «CANCELAR» pide confirmar con «SI».
- Para agregar un segundo ítem (experiencia, idioma) se usa el botón «AGREGAR» del bloque. Clic en el título de un bloque con datos abre otro modal o edita.
- **Escribir:** `computer type` tras hacer clic real en el campo. El `focus()` por JS sirve en los autocompletados (`input.prompt`), pero en Referencias el texto no entró y hubo que hacer clic con coordenadas. Verificar siempre con `.value` antes de guardar.
- Autocompletar con texto libre: el último resultado es «<texto> Agregar»; hacer clic en él guarda el texto tal cual.
- Fechas: selector de año y luego de mes (`Ene`…`Dic`), con clic por JS en la celda. **Exige mes** en experiencia y estudios, y «Fecha de egreso» aparece y es obligatoria si la situación es «Completo» (el error dice «Fecha inicio» aunque falte la de egreso).
- Idiomas: los niveles son sliders (rc-slider). Clic en la etiqueta «Nativo» funciona; si no, arrastrar. El valor por defecto (Básico) se guarda bien.
- Dropdowns de preferencias: Niveles, Rubros y Destinos son multiselección (chips); Contrato, Jornada, Residencia y Viajar admiten una sola opción.
- **Puestos preferidos corta en 100 caracteres** sin avisar.
- La sección lateral «Conocimientos» se llena sola con los de las experiencias; admite 10 en total. Catálogo: no hay «Comunicación asertiva», «Trabajo en equipo» ni «Registro de datos» (usar «Digitación y/o Ingreso de Datos»). «Redacción», «Gestión archivística», Word, PowerPoint y Teams sí existen.
- Los cargos de experiencia se muestran en MAYÚSCULAS.
- El % de completitud se actualiza al recargar.
