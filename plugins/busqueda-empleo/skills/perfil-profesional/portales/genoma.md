# Genoma.Work (app.genoma.work)

Revisado: 2026-11-13, con la sesión de una persona en el navegador integrado. Lo que dice «sin confirmar» se dedujo y no se vio.

## Modelo y audiencia

Plataforma de **selección y evaluaciones** que usan empresas y universidades para sus procesos. El candidato se postula a un proceso, sube CV, llena un perfil único («Mi perfil», `/me/profile`) y responde evaluaciones en línea con **un solo intento** cada una. El perfil lo revisan los reclutadores de cada empresa. No es buscador abierto de candidatos (sin confirmar).

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Currículum vitae (PDF) | Alto | Es lo que descarga el reclutador; el perfil no tiene resumen ni descripción de cargos |
| Experiencia laboral | Alto | Solo empresa, posición, fechas (mes/año) y país. **Sin descripción**: el cargo tiene que decirlo todo |
| Información académica | Alto | Carrera, institución, área, estado, años, tipo. Filtro probable de «profesional en…» (sin confirmar) |
| Habilidades e idiomas | Medio | Etiquetas libres en una sola lista; catálogo en minúsculas y muy orientado a Chile |
| Cursos y certificados | Medio | Nombre, institución, área, duración + unidad, fechas, link |
| Datos personales | Bajo | Fecha de nacimiento, teléfono, nacionalidad, país, género, discapacidad. Los pone la persona |
| Evaluaciones | Alto | Las define cada empresa; un intento |

## Límites (vistos el 2026-11-13)

- Experiencia: sin campo de descripción.
- Carrera e institución: catálogo propio (mucho de Chile). Muchas instituciones de otros países y «Ingeniería de Sistemas» no existen: se crean con la opción «Crear: … +».
- Área académica: lista cerrada. Por ejemplo: «Tecnologías de la información y las comunicaciones (TICs)», «Desarrollo y análisis de software y aplicaciones».
- Estado académico: Titulado(a) · Egresado(a) · En curso · Otro. Tipo: Media/Secundaria · Educación Técnico Profesional · Pregrado/Universitario · Postgrado · Otro.
- Habilidades: no hay idiomas aparte; se crean como etiqueta («inglés B1 (conversacional)»).
- Cursos: fecha de inicio obligatoria (fecha completa); área de lista cerrada («Computación e Informática», «Administración»…); unidad: horas · semanas · meses · semestres · años. La duración no se muestra en la lista del perfil.

## Reglas

- Las evaluaciones tienen un intento: no se abren por la persona ni «para ver».
- Postularse y responder evaluaciones lo hace la persona.

## Mecánica en el navegador

- Todo es Ant Design. Los selects se abren con `mousedown` sobre `.ant-select-selector`; las opciones salen en una lista virtual (`.rc-virtual-list-holder`) que hay que desplazar para encontrar valores lejanos. El dropdown correcto se encuentra con `aria-controls` del input del select.
- Escribir en un select con buscador y pulsar Enter elige la **primera** opción, no la exacta: en años eso falla. Mejor desplazar la lista y hacer clic en la opción exacta.
- Texto libre (empresa, posición, nombre del curso): el setter nativo de `value` + evento `input` funciona.
- Fechas de cursos: formato `AAAA-MM-DD`; clic en el campo, escribir y Enter. Falla si justo antes quedó abierta otra lista: hacer un clic en el título del modal primero.
- Habilidades: escribir con teclado real (no setter), esperar ~2 s a que cargue el catálogo y clic en la opción exacta o en «Crear: … +». La lista abierta tapa el botón Guardar: guardar con `.click()` sobre el botón del modal.
- Las capturas de pantalla a veces salen viejas: confirmar el estado leyendo los inputs del modal.
