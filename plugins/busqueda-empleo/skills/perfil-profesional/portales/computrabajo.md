# Computrabajo (Colombia)

Revisado: 2026-12-12, con la sesión de una persona en el navegador (Claude in Chrome), solo la vista del editor de HV. Lo que dice «sin confirmar» se dedujo y no se vio: no se abrieron los formularios de edición ni la vista de empresa.

## Modelo y audiencia

Portal de **empleo generalista** en Colombia y LatAm: la empresa busca hojas de vida y el candidato se postula. Mucho volumen en cargos administrativos, operativos y comerciales; menos en tecnología de nivel medio o senior. Es dueño de **Pandapé**, el sistema de selección que usan muchas empresas: una postulación «en la web de la empresa» puede correr por aquí y traer el perfil de Computrabajo. Tiene Premium pago («Duplica tus inscripciones»).

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Cargo bajo el nombre | Alto | Lo primero que ve la empresa; se repite como título del resumen (sin confirmar si es catálogo o texto libre) |
| Resumen / presentación | Alto | Único texto libre del perfil; se corta con «ver más» a unos 100 caracteres en el editor |
| Experiencia | Alto | Cargo, empresa, fechas y descripción; la descripción también se corta con «ver más» |
| Salario deseado · lugares y áreas donde busca empleo | Medio | Filtros de la empresa (sin confirmar) |
| Conocimientos técnicos · habilidades interpersonales · otros | Medio | El portal dice que «las empresas buscan perfiles según sus conocimientos» |
| Estudios | Medio | Nivel, institución y fechas |
| Idiomas | Bajo–medio | Nivel en texto (Básico / Intermedio / …, sin confirmar) |
| Documento adjunto (CV) | **Alto** | **Se envía automáticamente a cada oferta en la que se postule** |
| Desplazamiento y movilidad | Bajo | Viajar, cambiar de residencia, licencias, vehículo |

## Límites (vistos el 2026-12-12, en `data-val-maxlengthfield-length`)

- Título breve del currículum (`JobTitle`): **100**. Texto libre con sugerencias; acepta un cargo que no esté en la lista.
- Descripción breve del perfil (`JobDescription`): **500**. Obligatoria.
- Funciones y logros de cada experiencia (`Description`): **500**.
- Información adicional (`AdditionalInfo`): **65.000**. La empresa la ve; sirve para pegar una HV larga.
- Salario mínimo (`MinimumSalary`): número entre 1.000.000 y 20.000.000, neto mensual.
- Área: máximo 3. Departamento: máximo 3, **sin opción de remoto**.
- Nivel de estudios: Primaria, Secundaria, Bachillerato, Carrera técnica, Carrera tecnológica, Carrera Profesional, Especialización, Maestría, Doctorado.

## Reglas

- Botones «Crea tu carta con IA» y «Talentview 3D» (evaluación psicométrica). No usarlos por la persona.
- Premium es de pago: decisión de la persona.

## Mecánica en el navegador

- Editor de HV: `https://candidato.co.computrabajo.com/candidate/cv/edit` (la URL `/candidate/cv` redirige ahí).
- `get_page_text` trae la HV con los textos cortados; el resto del texto está en un nodo oculto que `find` + `read_page` por ref sí lee.
- Los formularios de edición (experiencia, formación, conocimientos) ya están en el DOM, ocultos, con botones «Guardar» y «Eliminar». Ids: `jobdescriptionform`, `experienceform_<id>`, `educationform_<id>`; el de «añadir» es el que no trae valores.
- Cada sección se abre con su lápiz y se edita en un modal. Guardar recarga la página: **las variables JS se pierden** y hay que volver a cargar los textos.
- Textareas: asignar `value` por JS y disparar `input`/`change`/`keyup` habilita «Guardar». Cargo y empresa: escribir con `computer type`.
- Fechas: los `select` ocultos (`StartMonth`, `StartYear`, `EndMonth`, `EndYear`) se ponen por JS con `change`. El desplegable visible no se actualiza, pero guarda bien.
- Nivel de estudios: el `select` está oculto y no basta asignarlo por JS. Hay que abrir el desplegable visible y hacer clic en la opción.
- «Actualmente» / «Cursando actualmente»: radios Sí/No visibles. Con «Sí» desaparece «Hasta».
- Experiencia ya creada: trae la evaluación de la empresa que puso la persona; no tocarla.
- Conocimientos: la X de cada etiqueta **borra al instante, sin confirmar**. Por JS: `[data-skill-item]` (texto en `data-skill-item-text`) y su `[data-remove-skill]`.
- Añadir conocimientos: modal «Buscador de habilidades». **No usar Enter**: escribir rápido mezcla varios en una etiqueta y Enter puede elegir otra sugerencia («PHP» → «Phpmyadmin»). Escribir con `computer type`, esperar 2 s y hacer clic por JS en el `li[val]` cuyo texto coincide exacto. Para un término fuera del catálogo, el último `li` es el texto libre. Tras cada elección el modal crece y el input se mueve: volver a ubicarlo. Guardar al final.
- Catálogo: no hay «SQL» a secas (hay «Oracle sql», «Sql server», «Postgresql»); para IA solo «Inteligencia artificial».
- Información adicional vive en el mismo modal que el resumen y se reenvía al guardar.
