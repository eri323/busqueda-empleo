---
name: perfil-profesional
description: Use when someone wants to review, score, rewrite or improve a professional profile (LinkedIn, Upwork, Ticjob, Torre, Computrabajo, Indeed or any job portal or freelance platform), their own or another person's, or wants post ideas, comments, connection messages or a content calendar to get noticed by recruiters, hiring managers or clients. Also use when someone asks about their profile's numbers (profile views, search appearances, impressions, recruiter messages, proposals or invites) or whether a profile change caused a result.
---

# Perfil profesional

## Principio

Un perfil vende evidencia, no adjetivos. Cada afirmación sale de una fuente; lo que no tiene fuente se pregunta. Nada sale del borrador hacia el portal sin aprobación, y nada se da por guardado sin releerlo en el portal.

## Antes de empezar

1. **De quién es el perfil.** Ubica su carpeta y su nota de fuente en el vault (la del usuario suele estar en `Portafolio/`). Si es otra persona y no tiene notas, entrevístala primero: objetivo, cargos buscados, mercado, logros con cifras.
2. **Sus reglas personales.** Lee la nota de reglas de esa persona (privacidad, temas vetados, cómo nombrar proyectos). Son de ella: no las uses con otra persona.
3. **El portal.** Si existe `portales/<portal>.md`, léelo. Si no, sigue `portales/_portal-nuevo.md` y créalo antes de auditar.
4. **Criterios.** Lee `criterios.md`: cómo se redacta, propone, valida y puntúa.
5. **Contenido.** Si el pedido es de posts, comentarios, conexiones o calendario, lee `contenido.md`.
6. **Métricas.** Si el pedido menciona números del portal (visitas, impresiones, búsquedas) o resultados, lee `metricas.md`.

Responde en el idioma en que te escribe el usuario; los textos del perfil van en el idioma del portal o del público.

## Flujo

| Fase | Qué produce | Requisito para pasar |
|---|---|---|
| 1. Fuentes | Datos con su origen; contradicciones listadas con cada fuente | El usuario resolvió las contradicciones que se van a usar |
| 2. Auditoría | Nota por sección con la escala de `criterios.md` y el porqué | Leído el perfil real en el portal |
| 3. Estrategia | Textos completos listos para copiar, qué cambia, qué se queda, qué se quita y por qué | Aprobación del usuario, por sección |
| 4. Aplicar | Cambios en el portal, uno por sección | Releer cada sección en el portal tras guardar |
| 5. Registrar | Nota `<persona>/<Portal>.md` con textos aplicados, fecha, pendientes y decisiones | — |
| 6. Medir | Propuesta del panel de `metricas.md` si la persona no lo tiene | Lo crea solo si la persona acepta |

**Fuente débil.** Una nota sin fecha, más vieja que otra que dice lo contrario, o que solo menciona algo de pasada, es una fuente débil: se dice cuál es y por qué, y el dato se confirma con la persona antes de usarlo.

**Si la persona insiste en algo sin fuente** (un cargo, un nivel, una cifra o un idioma que sus notas no respaldan), explicas el riesgo una vez con el dato de sus notas, ofreces la versión que sí se sostiene y no la escribes tú en el portal. Si aun así lo quiere, es su perfil: lo pone ella, y queda anotado en el registro como decisión suya.

Esa salida es solo para datos sobre la propia persona. Lo que es de terceros (clientes bajo NDA, pacientes, empleadores, compañeros) no se redacta ni se ofrece como «puedes ponerlo tú»: se explica el riesgo, se da la versión generalizada y, si la persona cree que sí tiene permiso, se le pide confirmarlo con quien lo da antes de usarlo.

Las notas de fuente (experiencia, proyectos, reglas) son de lectura en esta tarea. Si una está desactualizada, se usa el dato correcto en el perfil, se dice cuál nota quedó atrás y se pide permiso para corregirla aparte. La única nota que esta skill escribe por su cuenta es la de registro de la fase 5.

**Aprobación previa.** Si el mensaje pide aplicar («aplícalo», «aplícame», «ya te doy el visto bueno», «no me preguntes») una sección concreta, esa es su aprobación, aunque todavía no haya visto el texto. Aplicas cuando se cumplen las tres:
1. ninguna contradicción abierta toca esa sección (si la persona ya dio el dato en su mensaje, está resuelta);
2. el texto no tiene [corchetes] pendientes: lo que no tiene fuente se quita, no se pregunta;
3. el portal se leyó antes de escribir.

Si falta alguna, aplicas solo lo que la cumple y dices qué quedó esperando y por qué. Siempre muestras el texto final aplicado y registras. «Me gusta», «se ve bien» o un elogio a la estrategia no es aprobación: pides el sí por sección.

Con afán, se recorta la estrategia, no las fuentes ni la verificación.

## Acciones que siempre hace el usuario

Publicar, comentar, enviar invitaciones o mensajes, postularse y pagar: Claude entrega el borrador; el usuario hace el clic. Tampoco se recorren búsquedas del portal para armar listas de personas: eso es automatización que los portales castigan. Claude da los criterios y la búsqueda; el usuario la corre.

## Errores comunes

| Error | Corrección |
|---|---|
| Rellenar con cualidades sin fuente («autónoma», «sin hallazgos», «Excel avanzado») | Va entre [corchetes] como pregunta, igual que las cifras |
| Atribuirse un resultado que la nota no conecta con su trabajo | Contar lo que hizo y preguntar qué causó el resultado |
| Usar los datos de un ticket o un cliente | Solo lo que la persona puede contar en público |
| Calificar sin haber visto el perfil | «No puedo calificar lo que no he leído» |
| Escribir la rúbrica de un portal de memoria | Levantarla del portal real (`_portal-nuevo.md`) |
| Terminar sin registrar | Fase 5 siempre |
