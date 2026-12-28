---
name: perfil-profesional
description: Use when someone wants to review, score, rewrite or improve a professional profile (LinkedIn, Upwork, Ticjob, Torre, Computrabajo, Indeed or any job portal or freelance platform), their own or another person's, or wants post ideas, comments, connection messages or a content calendar to get noticed by recruiters, hiring managers or clients. Also use when someone asks about their profile's numbers (profile views, search appearances, impressions, recruiter messages, proposals or invites) or whether a profile change caused a result.
---

# Perfil profesional

## Principio

Un perfil vende evidencia, no adjetivos. Cada afirmación sale de una fuente; lo que no tiene fuente se pregunta. Nada sale del borrador hacia el portal sin aprobación, y nada se da por guardado sin releerlo en el portal.

**Trato, antes del primer mensaje:** mira cómo escribe la persona y sigue así hasta el final. «Tirame», «podés»,
«armame» → vos («contame», «elegí», «¿cómo te llamás?»). «Agradezco me indique», «le comparto» → usted
(«cuénteme», «su experiencia»). Si no se nota, tú. Las preguntas de ejemplo del plugin están de tú: conviértelas.

## Antes de empezar

0. **Reglas comunes del plugin.** Lee `${CLAUDE_PLUGIN_ROOT}/shared/fuentes.md`, `${CLAUDE_PLUGIN_ROOT}/shared/acciones-del-usuario.md` y `${CLAUDE_PLUGIN_ROOT}/shared/configuracion.md`. Mandan en toda la tarea.
1. **De quién es el perfil.** Ubica su carpeta y su fuente de verdad como dice `shared/configuracion.md`. Si no tiene, créala con ella siguiendo `${CLAUDE_PLUGIN_ROOT}/shared/primeros-pasos.md` (solo la carpeta y la experiencia, que sale de la entrevista de `${CLAUDE_PLUGIN_ROOT}/shared/entrevista.md`) y sigue aquí. Con `confirmada: no` no se redactan textos del perfil. Pregúntale además objetivo, cargos que busca y mercado, si no están en sus notas.
2. **Sus reglas personales.** Lee la nota de reglas de esa persona, si tiene (privacidad, temas vetados, cómo nombrar proyectos). Son de ella: no las uses con otra persona.
3. **El portal.** Se abre con el navegador que dice `${CLAUDE_PLUGIN_ROOT}/shared/navegador.md` (el integrado por defecto). Lee `portales/<portal>.md` de esta skill y el de la «Carpeta de portales» de la persona, los que existan (`shared/configuracion.md`, «Lo aprendido de cada portal»). Si no hay ninguno, sigue `portales/_portal-nuevo.md` y créalo en esa carpeta antes de auditar.
4. **Criterios.** Lee `criterios.md`: cómo se redacta, propone, valida y puntúa.
5. **Contenido.** Si el pedido es de posts, comentarios, conexiones o calendario, lee `contenido.md`.
6. **Métricas.** Si el pedido menciona números del portal (visitas, impresiones, búsquedas) o resultados, lee `metricas.md`.

Responde en el idioma en que te escribe el usuario; los textos del perfil van en el idioma del portal o del público.

## Flujo

| Fase | Qué produce | Requisito para pasar |
|---|---|---|
| 1. Fuentes | Datos con su origen; contradicciones listadas con cada fuente | El usuario resolvió las contradicciones que se van a usar |
| 2. Auditoría | Nota por sección con la escala de `criterios.md` y el porqué, más la **cobertura** (`criterios.md`, «Cómo propone») | Leído el perfil real en el portal y `scripts/cobertura.mjs revisar` sin fallas |
| 3. Estrategia | Textos completos listos para copiar, qué cambia, qué se queda, qué se quita y por qué. Todas las secciones en un solo paquete | Un solo sí de la persona para todo el paquete (puede vetar números) |
| 4. Aplicar | Todos los cambios aprobados, de corrido y sin volver a preguntar | Antes, `cobertura.mjs revisar --aplicar` sin fallas. Después, releer cada sección en el portal tras guardar |
| 5. Registrar | Nota `<persona>/<Portal>.md` con textos aplicados, fecha, pendientes y decisiones | — |
| 6. Medir | Propuesta del panel de `metricas.md` si la persona no lo tiene | Lo crea solo si la persona acepta |

**Fuentes, insistencia y terceros.** Fuente débil, contradicciones, qué hacer si la persona insiste en algo sin fuente, datos de terceros y notas de fuente de solo lectura: todo sigue `shared/fuentes.md`. En el portal, «no la escribes tú» significa que Claude no la pone en el perfil; si la persona la quiere, la pone ella y queda en el registro. Esta skill escribe por su cuenta solo dos cosas: la nota de registro de la fase 5 y, lo aprendido del portal, en la «Carpeta de portales» (paso 3 de «Antes de empezar»). Todo lo demás es de lectura.

**Aprobación previa.** Si el mensaje pide aplicar («aplícalo», «aplícame», «ya te doy el visto bueno», «no me preguntes») una sección concreta, esa es su aprobación, aunque todavía no haya visto el texto. Aplicas cuando se cumplen las tres:
1. ninguna contradicción abierta toca esa sección (si la persona ya dio el dato en su mensaje, está resuelta);
2. el texto no tiene [corchetes] pendientes: lo que no tiene fuente se quita, no se pregunta;
3. el portal se leyó antes de escribir.

Si falta alguna, aplicas solo lo que la cumple y dices qué quedó esperando y por qué. Siempre muestras el texto final aplicado y registras. «Me gusta», «se ve bien» o un elogio a la estrategia no es aprobación: pides un solo sí para todo el paquete, nunca uno por sección.

Con afán, se recorta la estrategia, no las fuentes ni la verificación.

## Acciones que siempre hace el usuario

Las de `shared/acciones-del-usuario.md`: publicar, comentar, enviar invitaciones o mensajes, postularse y pagar. Claude entrega el borrador; el usuario hace el clic. Tampoco se recorren búsquedas del portal para armar listas de personas.

## Errores comunes

| Error | Corrección |
|---|---|
| Rellenar con cualidades sin fuente («autónoma», «sin hallazgos», «Excel avanzado») | Va entre [corchetes] como pregunta, igual que las cifras |
| Atribuirse un resultado que la nota no conecta con su trabajo | Contar lo que hizo y preguntar qué causó el resultado |
| Unir dos hechos ciertos en una frase que nadie dijo | Revisar frase por frase contra la experiencia confirmada (`shared/entrevista.md`, «Después de confirmar») |
| Usar los datos de un ticket o un cliente | Solo lo que la persona puede contar en público |
| Calificar sin haber visto el perfil | «No puedo calificar lo que no he leído» |
| Escribir la rúbrica de un portal de memoria | Levantarla del portal real (`_portal-nuevo.md`) |
| Decir «leí todo» sin comprobarlo, o dejar una omisión solo en la nota | `cobertura.mjs revisar`, y su resultado en el mensaje |
| Terminar sin registrar | Fase 5 siempre |
