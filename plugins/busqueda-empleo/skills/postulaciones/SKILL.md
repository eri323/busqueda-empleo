---
name: postulaciones
description: Use when someone shares a job offer (pasted text or a link) and wants to know if it fits them, whether to apply, how well it matches their experience, or wants their CV or cover email adapted for that offer. Also use for questions about an application they already evaluated (its score, its CV, what to ask the recruiter).
---

# Postulaciones

## Principio

Una oferta se evalúa con las reglas de la persona, no con las de Claude, y el CV adaptado cambia el énfasis, nunca los hechos. La skill trae el método; las reglas (salario, modalidad, inglés, años, lenguajes) y la fuente de verdad viven en el vault de la persona.

## Antes de empezar

0. **Reglas comunes del plugin.** Lee `${CLAUDE_PLUGIN_ROOT}/shared/fuentes.md` y `${CLAUDE_PLUGIN_ROOT}/shared/acciones-del-usuario.md`. Mandan en toda la tarea.
1. **Configuración de la persona.** Busca en su vault la sección «Configuración de la skill postulaciones» (suele estar en la nota índice de postulaciones). Trae las rutas de:
   - la **guía de evaluación** (filtro de descarte, puntaje, formato de respuesta y reglas del CV);
   - la **fuente de verdad** (experiencia) y su sección de **riesgos de sobreventa**, si existe;
   - la **carpeta de notas** por empresa;
   - el **generador de CV** y la carpeta de salida, si los hay.

   Si no existe, pregunta esas rutas y propón crear la sección; sin guía de evaluación no se califica (no se inventan reglas). Sin generador, el CV se entrega como texto en la nota.
2. **La oferta completa.** Léela entera, desde el texto pegado o la página. La modalidad, el salario, el inglés y los años salen del detalle de la oferta, no de la etiqueta de una lista. Si solo hay un título o una etiqueta, no se califica: se pide el detalle.
3. **Notas previas.** Si ya hay una nota de esa empresa, léela: puede ser la misma vacante u otra. Si es **otra vacante**, no se toca `<Empresa>.md` (su frontmatter guarda el estado de otro proceso): la nueva va en la misma carpeta como `<AAAA-MM-DD> <cargo>.md`, con su propio frontmatter, y se enlaza desde `<Empresa>.md` solo si la persona lo aprueba. Si es la misma vacante, se actualiza su nota y se dice qué cambió.

## Flujo

| Paso | Qué produce | Requisito para pasar |
|---|---|---|
| 1. Filtro | Cada criterio de la guía con lo que dice la oferta y el resultado (pasa, descarta, en espera, alerta) | La oferta se leyó completa |
| 2. Puntaje | Puntaje por bloques con la ponderación y los topes de la guía, y el porqué de cada nota | Pasó el filtro o quedó en espera |
| 3. Nota | `<carpeta>/<Empresa>/<Empresa>.md` (o `<AAAA-MM-DD> <cargo>.md` si la empresa ya tiene otro proceso) con frontmatter de estado, veredicto, filtro, «Qué piden», puntaje, coincidencias, brechas y «Antes de postularte» | — (también se guarda si se descarta, salvo que la guía diga otra cosa) |
| 4. CV | Texto adaptado en la nota y, si hay generador, `.docx` y `.pdf` | La persona dijo que sí, o su guía dice que se arma sin preguntar desde cierto puntaje. Nunca si el veredicto es descartar o «en espera» |
| 5. Revisión | CV revisado contra los riesgos de sobreventa; páginas contadas | El PDF cumple el máximo de páginas de la guía |
| 6. Correo | Borrador en la nota, si la oferta pide aplicar por correo | — |

**Veredicto «en espera».** Si un criterio no se puede decidir con la oferta (modalidad dudosa, inglés no dicho cuando la guía lo pide), y la guía no dice que se asuma, el veredicto es «en espera: confirmar <qué>»: se califica el encaje, se escribe la nota y no se arma CV hasta que la persona confirme con el reclutador.

**Puntaje honesto.** El puntaje es encaje con la fuente de verdad, no entusiasmo. Formación, semilleros y proyectos personales cuentan como diga la guía y se presentan como tales. Un requisito excluyente que no está en la fuente activa el tope de la guía.

**Dato nuevo.** Si en la oferta o en la conversación aparece un dato verdadero sobre la persona que no está en su fuente de verdad, se le propone agregarlo primero ahí (`shared/fuentes.md`). En el CV no entra un hecho que solo exista en la nota de la empresa.

## El CV

- Sigue las reglas de CV de la guía: formato, colores, ubicación, idioma, máximo de páginas.
- Sale de la fuente de verdad: keywords de la oferta solo si están respaldadas; cifras solo las de la fuente.
- Con generador: un archivo de datos por empresa, generar, y después contar las páginas del PDF:
  `node "${CLAUDE_PLUGIN_ROOT}/skills/postulaciones/scripts/paginas.mjs" "<pdf>" <máximo>`
  (sale con 0 si cabe, 1 si se pasa). Si se pasa, se recorta lo menos relevante para esa oferta y se vuelve a generar; no se reduce la letra ni los márgenes.
- Lo que no se pudo revisar se dice (por ejemplo, el `.docx` no se abrió en Word).

## Lo que escribe esta skill

Solo la nota de la empresa y, con el sí de la persona, los archivos del CV. La guía, la fuente de verdad y las notas índice son de lectura (`shared/fuentes.md`). Postularse, enviar el correo y subir documentos lo hace la persona (`shared/acciones-del-usuario.md`).

## Errores comunes

| Error | Corrección |
|---|---|
| Calificar con la etiqueta de la lista («Remote», «Hybrid») | La modalidad sale del detalle |
| «No dice inglés, entonces no lo piden» | Seguir la regla de la guía para inglés no dicho; si no hay, alerta «preguntar» |
| Armar CV de una oferta descartada o en espera | Primero se resuelve el veredicto |
| Inflar el puntaje porque el cargo es atractivo | Cada bloque con su porqué y su fuente |
| Agregar al CV una herramienta que la oferta pide y la fuente no tiene | Va en «Brechas», no en el CV |
| Dar el PDF por bueno sin contar páginas | Correr `paginas.mjs` |
