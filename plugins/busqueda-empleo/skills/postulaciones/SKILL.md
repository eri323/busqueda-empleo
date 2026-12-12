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
   - el **CV maestro**, si lo hay (ver «El CV»);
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
- **Solo lo que la fuente atribuye a la persona.** La fuente suele describir también los productos, el equipo y el entorno (qué hace cada sistema, con qué se integra, qué usa la empresa). Eso es contexto, no experiencia: al CV va solo lo que la fuente dice que hizo la persona. Si un producto «lee del sistema X» o «notifica por WhatsApp», no se escribe «integré X» ni «integré WhatsApp» salvo que la fuente diga que esa parte fue suya. En la duda, se pregunta o se deja fuera.
- **Con CV maestro, el CV sale de él.** El maestro es el CV completo de la persona, ya redactado y sin límite de largo: perfiles por enfoque, el orden de la experiencia por enfoque, a veces mínimos por faceta, y cada viñeta marcada con su faceta (`[QA]`, `[Dev]`, `[IA]`…), su fuerza (`P1` la más fuerte de su faceta, `P2` la siguiente, `P3` solo si la oferta la pide) y la sección de la fuente de donde sale. Las facetas ordenan el maestro; no deciden qué entra al CV. Para cada oferta:
  1. **Fechas.** Lee la línea `actualizado:` del maestro y la de la fuente, y cítalas en la nota. Si el maestro es anterior, dilo en la nota y en el chat («el CV maestro es del <fecha> y la fuente del <fecha>: puede faltarle algo nuevo»). Si no encuentras la fecha de alguno, escribe «no la encontré» y trata el maestro como posiblemente viejo; no afirmes que un archivo no tiene fecha sin haber leído su encabezado. Lo que la oferta pide y está en la fuente pero no en el maestro se redacta desde la fuente y se anota «para agregar al maestro».
  2. **Enfoque.** El cargo decide el enfoque. Si la oferta pide dos por igual, usa el perfil del maestro que nombre esos dos; si no hay, el del enfoque principal, y la nota lo dice. Del enfoque salen el titular, el perfil y el orden de la experiencia, nada más.
  3. **Qué entra.** Cruza cada cosa que pide la oferta (requisitos, deseables, funciones, sector, cómo trabaja la empresa) con las viñetas del maestro que la respaldan, sean de la faceta que sean, y deja ese cruce en la nota. Entran esas viñetas y, aunque la oferta no los nombre, los mínimos por faceta que fije el maestro (los cubren las `P1` de esa faceta). Lo que la oferta pide y el maestro no tiene va a «Brechas».
  4. **Recorte.** Si no cabe en el objetivo de páginas, sale primero lo que no conecta con la oferta ni con un mínimo, y después las `P2` que conectan menos. No salen una viñeta que responde a algo que pide la oferta, los mínimos ni las certificaciones: si no caben, se pasa al máximo de páginas y la nota dice por qué.
  5. **Sin reescribir.** Titular, perfil y viñetas se copian del maestro; solo se ajusta el énfasis (qué va primero, qué palabra de la oferta usar cuando la fuente la respalda), y cada cambio de palabra se anota.
  6. **Comprobar.** Todo lo que copies del maestro (titular, perfil, viñetas y habilidades) se comprueba contra su sección de la fuente. La frase que la fuente no respalda no entra al CV, aunque entre el resto de esa viñeta o ese perfil, y se anota para que la persona corrija el maestro.
  7. **Generador.** Su archivo base da el formato; el contenido (cargos, fechas, certificaciones) sale del maestro. Si difieren, manda el maestro y la nota lo dice.
- **Sin CV maestro, el CV sale de la fuente.** Un CV enviado a otra oferta nunca es la base: ya está recortado y redactado para esa oferta, y lo que le quitaron no vuelve. Si la persona tiene varios CV anteriores y ningún maestro, propón armar uno.
- **Cada viñeta cuenta el producto y el problema, no el volumen.** Forma: qué es el producto o el sistema (en pocas palabras), qué problema había, qué hizo la persona y qué cambió para quien lo usa. Las cifras de volumen (commits, PRs, casos de prueba, porcentajes) no hacen una viñeta por sí solas: van como dato de apoyo dentro de otra, o se dejan fuera. El reclutador no puede verificarlas y no dicen qué sabe hacer la persona.
- **La IA, igual:** qué problema resolvió con ella y con qué criterio la usa (contexto, revisión, límites), no cuánto la usa. Se distingue la IA en el proceso (agentes para desarrollar) de la IA en el producto (un LLM integrado), y lo que la persona construyó de lo que solo usa.
- **Las certificaciones no se recortan por espacio.** Ocupan una o dos líneas y el filtro de candidatos las busca. Van las vigentes y las vencidas con su año, como diga la fuente; las que están «en preparación» solo si la guía lo permite. Para que el CV quepa se recorta texto de las viñetas, no esta sección.
- **Relevancia antes que largo.** Cada línea tiene que tocar algo que pide la oferta o el perfil que la persona quiere mostrar. Lo que está en la fuente pero no tiene que ver con la oferta se queda fuera aunque sobre espacio, salvo los mínimos por faceta del maestro. Una página o dos es lo de menos: dos páginas con datos que la oferta pide valen; dos páginas de relleno, no.
- Con generador: un archivo de datos por empresa, generar, y después contar las páginas del PDF:
  `node "${CLAUDE_PLUGIN_ROOT}/skills/postulaciones/scripts/paginas.mjs" "<pdf>" <máximo>`
  (sale con 0 si cabe, 1 si se pasa). Si se pasa, se recorta lo menos relevante para esa oferta y se vuelve a generar. La letra y los márgenes no se reducen, salvo que la guía dé un mínimo: entonces se puede bajar hasta ese mínimo, y nunca más.
- Si la guía da un **objetivo** de páginas menor que el máximo (por ejemplo, objetivo 1 y máximo 2), se cuenta primero contra el objetivo. Solo se pasa al máximo si cumplir el objetivo obliga a quitar algo que la oferta pide y que está en la fuente de verdad; la nota dice qué no cupo en el objetivo.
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
| Poner en el CV lo que hace el producto como si lo hubiera hecho la persona («integré el HIS», «integré WhatsApp») | Solo lo que la fuente le atribuye; el resto es contexto |
| Viñetas de volumen: «202 commits», «250 casos», «98 %» | Producto, problema, lo que hizo, qué cambió; la cifra va de apoyo o no va |
| Recortar viñetas para llegar a una página y dejar 3 genéricas por cargo | Quitar primero secciones que la oferta no pide; lo que queda, con detalle |
| Quitar la sección de certificaciones para que el CV quepa en una página | Se recortan viñetas; las certificaciones se quedan |
| Partir del CV de otra oferta | Partir del CV maestro o, sin maestro, de la fuente |
| Copiar del maestro una frase (titular, perfil o viñeta) que la fuente no respalda | Se comprueba todo lo copiado contra su sección de la fuente |
| Dejar fuera una viñeta porque su faceta no es la del cargo («no lo pide la oferta» cuando sí lo pide) | Entra por lo que dice la oferta; los mínimos por faceta del maestro van siempre |
| Reescribir el titular o el perfil del maestro | Se copian; se ajusta el énfasis y cada cambio se anota |
| Decir que la fuente no tiene fecha sin leer su encabezado | Citar la línea `actualizado:` de cada archivo o escribir «no la encontré» |
| Usar un maestro más viejo que la fuente sin decirlo | Comparar las fechas y avisar en la nota y en el chat |
| «Uso agentes de IA a diario» sin más | Qué resolvió con ellos, con qué criterio, y qué construyó frente a qué usa |
