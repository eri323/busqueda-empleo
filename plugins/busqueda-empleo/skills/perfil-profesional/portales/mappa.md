# Mappa

Revisado: 2026-11-23, con la sesión de una persona en `app.mappa.ai` (panel del navegador integrado). Si algo
de aquí no coincide con lo que ves, manda lo que ves: actualiza este archivo.

## Qué es

Plataforma de reclutamiento para empleo remoto, sobre todo en Latinoamérica. Una IA cruza el perfil
con las vacantes y presenta a los candidatos al cliente. Se aplica por WhatsApp, y el filtro técnico
son notas de voz en inglés. Es un modelo de **empleo**: la empresa filtra candidatos.

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Título (`title`) | Alto | Sale bajo el nombre y como etiqueta del perfil. Es el único cargo visible arriba |
| Experiencia laboral | Alto | Con ella el portal calcula los años de experiencia («2.5 years · 1 role»), y es lo que lee el cliente |
| About me | Alto | Sin confirmar: no hay sección de aptitudes, así que lo más probable es que la IA tome las palabras clave de aquí y de las descripciones |
| Idiomas | Medio | Inglés es filtro en casi todas las vacantes |
| Portafolio | Medio | Enlaces que ve el cliente |
| Tests de comportamiento (5) | Sin confirmar | Mappa dice que son la base de su encaje («80 % más de probabilidad»: dato de ellos, sin verificar) |
| Educación y certificaciones | Bajo | No se vieron filtros por estos campos |

No hay sección de aptitudes ni de proyectos: las palabras clave tienen que ir dentro del texto.

## Límites

Nombre, título, empresa y cargo: 100 caracteres. About me: 4.000. Descripción de cada cargo: 4.000.
Idioma: Beginner · Intermediate · Advanced · Native.

## Cómo se busca

En `/jobs` filtran por: Job type, Job load, Experience, Location, Category. La vacante pide
`Category` (por ejemplo, «Programming & Tech», «Engineering»).

## Reglas

- Los datos de contacto (teléfono y correo) se ven en el perfil y los ve el cliente.
- Importar desde LinkedIn sobrescribe experiencia, educación e idiomas (sin confirmar si borra lo editado a mano).

## Mecánica en el navegador

- **About me** se edita en línea: botón «Edit» → `textarea[name=aboutMe]` → «Cancel» o guardar.
- **Datos del encabezado** (nombre, título, teléfono, país): botón «Edit» de la tarjeta → diálogo `[role=dialog]`, `input[name=title]`.
- **Experiencia**: clic en la tarjeta del cargo → diálogo con `title`, `company`, Industry (select),
  `textarea[name=description]`, mes y año de inicio y fin, casilla «Still in this role». «Add» crea uno nuevo.
- `Escape` cierra los diálogos sin guardar.
- Lo que funcionó al aplicar (2026-11-23):
  - Los textos y el `textarea` se llenan con `form_input`.
  - El About se guarda con el botón «Save» en línea, y sale el aviso «About me updated».
  - Los combobox (Industry, mes y año) son botones con un `<select>` oculto. `form_input` falla
    sobre ellos. Lo que funciona: el setter nativo de `HTMLSelectElement.value` más un evento
    `change` con burbujeo. Los meses van del 1 al 12; Industry usa un id numérico («Digital Health» = 2186).
  - «Still in this role» se marca con un clic, y deja deshabilitados los campos de fin.
- **Certificaciones: el mes se guarda uno antes** del que se elige: se elige mayo y se ve abril, y
  se elige enero de 2026 y se ve diciembre de 2025. Hay que guardar con el mes siguiente y releer.
  En Experiencia laboral no pasa.
- Inputs de texto en los diálogos: el setter nativo de `HTMLInputElement.value` más un evento `input`
  funciona igual que `form_input`.
- La experiencia que muestra el portal («2.5 years») no cambió al agregar un segundo cargo: parece
  contar desde el cargo más antiguo (sin confirmar).
- `/talent/applications` mostró los contadores en 0 aunque el dashboard sí lista las postulaciones.
