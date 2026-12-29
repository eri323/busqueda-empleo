---
name: postulaciones
description: Use when someone shares a job offer (pasted text or a link) and wants to know if it fits them, whether to apply, how well it matches their experience, or wants their CV or cover email adapted for that offer. Also use for questions about an application they already evaluated (its score, its CV, what to ask the recruiter), and to track applications: they say they applied, got a call, interview or rejection, or ask how their applications are going.
---

# Postulaciones

## Principio

Una oferta se evalúa con las reglas de la persona, no con las de Claude, y el CV adaptado cambia el énfasis, nunca los hechos. La skill trae el método; las reglas (salario, modalidad, inglés, años, lenguajes) y la fuente de verdad viven en la carpeta de la persona.

**Trato, antes del primer mensaje:** mira cómo escribe la persona y sigue así hasta el final. «Tirame», «podés»,
«armame» → vos («contame», «elegí», «¿cómo te llamás?»). «Agradezco me indique», «le comparto» → usted
(«cuénteme», «su experiencia»). Si no se nota, tú. Las preguntas de ejemplo del plugin están de tú: conviértelas.

## Antes de empezar

0. **Reglas comunes del plugin.** Lee `${CLAUDE_PLUGIN_ROOT}/shared/fuentes.md`, `${CLAUDE_PLUGIN_ROOT}/shared/acciones-del-usuario.md` y `${CLAUDE_PLUGIN_ROOT}/shared/configuracion.md`. Mandan en toda la tarea.
1. **Configuración de la persona.** Busca la sección «Configuración de la skill postulaciones» como dice `shared/configuracion.md`. Trae las rutas de:
   - la **guía de evaluación** (filtro de descarte, puntaje, formato de respuesta y reglas del CV). Si no define su puntaje, rige `${CLAUDE_PLUGIN_ROOT}/shared/puntaje.md`;
   - la **fuente de verdad** (experiencia) y su sección de **riesgos de sobreventa**, si existe;
   - la **carpeta de notas** por empresa;
   - el **CV maestro**, si lo hay (ver «El CV»);
   - la **carpeta de salida** y el **generador de CV**. Si no nombra uno propio, se usa el del plugin (`scripts/cv.mjs`, ver «El CV»).

   Si no existe o le falta algo obligatorio, prepáralo con la persona siguiendo `${CLAUDE_PLUGIN_ROOT}/shared/primeros-pasos.md` y retoma la oferta. **Sin experiencia y reglas confirmadas no se califica:** ni puntaje, ni «te sirve», ni adelanto, ni nota de la empresa (`${CLAUDE_PLUGIN_ROOT}/shared/entrevista.md`, «El freno»). La oferta espera y se retoma sola apenas confirme: no se cierra la conversación sin su resultado; contar los datos no es confirmarlos.
   Antes de repetir un puntaje, veredicto o CV ya guardado, abre la fuente de verdad: si falta o está dañada, rige
   `shared/configuracion.md`, «Sin confirmar es como si faltara».

   **Si el pedido es de seguimiento** (se postuló, la llamaron, la rechazaron, cómo van), sigue
   `${CLAUDE_PLUGIN_ROOT}/shared/seguimiento.md`; no hace falta nada de lo que sigue.
2. **La oferta completa.** Léela entera, desde el texto pegado o la página. La modalidad, el salario, el inglés y los años salen del detalle de la oferta, no de la etiqueta de una lista. Si solo hay un título o una etiqueta, no se califica: se pide el detalle.
3. **Notas previas.** Si ya hay una nota de esa empresa, léela: puede ser la misma vacante u otra. Si es **otra vacante**, no se toca `<Empresa>.md` (su frontmatter guarda el estado de otro proceso): la nueva va en la misma carpeta como `<AAAA-MM-DD> <cargo>.md`, con su propio frontmatter, y se enlaza desde `<Empresa>.md` solo si la persona lo aprueba. Una oferta **sin nombre de empresa** va siempre como `Sin nombre/<AAAA-MM-DD> <cargo> (<portal>-<id>).md`: dos «Confidencial» son empresas distintas. Si es la misma vacante, se actualiza su nota y se dice qué cambió.

## Flujo

| Paso | Qué produce | Requisito para pasar |
|---|---|---|
| 1. Empresa | Ficha de la empresa (ver «Investigar la empresa») | La oferta se leyó completa y no la descarta su propio texto |
| 2. Filtro | Cada criterio de la guía con lo que dice la oferta **y lo que dijo la ficha**, y el resultado (pasa, descarta, en espera, alerta) | La oferta se leyó completa |
| 3. Puntaje | Puntaje por bloques con la ponderación y los topes de la guía, y el porqué de cada nota | Pasó el filtro o quedó en espera |
| 4. Nota | `<carpeta>/<Empresa>/<Empresa>.md` (o `<AAAA-MM-DD> <cargo>.md` si la empresa ya tiene otro proceso) con frontmatter de estado (`shared/seguimiento.md`), veredicto, «Empresa» (la ficha), filtro, «Qué piden», puntaje, coincidencias, brechas y «Antes de postularte» | — (también se guarda si se descarta, salvo que la guía diga otra cosa) |
| 5. CV | Texto adaptado en la nota y los archivos `.docx` y `.pdf` | La persona dijo que sí, o su guía dice que se arma sin preguntar desde cierto puntaje. Nunca si el veredicto es descartar o «en espera» |
| 6. Revisión final | El CV ya hecho, comparado con la oferta, la fuente, las reglas y lo que la persona ya decidió (ver «Revisión final del CV»); páginas contadas | Las cuatro comparaciones están hechas y corregidas, y el PDF cumple el máximo de páginas de la guía |
| 7. Correo | Borrador en la nota, si la oferta pide aplicar por correo | — |

## Investigar la empresa

La oferta dice lo que la empresa quiere contar; quién publica decide cosas que la oferta calla: el
país del cliente (y con él el inglés y el horario), el sector, si es una vacante real o una bolsa de
talento, y si la empresa es seria. Por eso, antes del filtro, se averigua la empresa de toda oferta
que su propio texto no descarte. Una oferta descartada por su texto (presencial, años, lenguaje) no
se investiga: no cambia el resultado y gasta tiempo.

**Qué se busca**, lo más detallado que den las fuentes. Cada dato con su fuente; lo que no se
encontró se escribe «no encontrado», nunca se deduce:

| Dato | Para qué sirve |
|---|---|
| Qué es: empleador directo, consultora o *staff augmentation*, agencia de reclutamiento, plataforma o marketplace, bolsa de talento | Quién contrata de verdad y con qué contrato |
| Para quién es la vacante: la propia empresa o un cliente; si es un cliente, quién es o al menos su país y sector | Inglés, horario y sector salen del cliente, no del intermediario |
| Sede, países donde opera y dónde contrata | Filtro «País»; pista del idioma de trabajo |
| Sector e industria, productos o servicios | Bloque de sector del puntaje; afinidad con la experiencia de la persona |
| Tamaño (empleados, miembros en LinkedIn) y año de fundación | Estabilidad; señales de alerta |
| Idioma de trabajo y de los equipos, clientes y horario | Filtro «Inglés» cuando la oferta no lo dice |
| Cómo trabaja: remoto, híbrido, beneficios, tipo de contrato que suele dar | Filtros «Modalidad» y «Tipo de contrato» |
| Otras ofertas que tiene publicadas | Si repite la misma oferta por país o por ciudad, o publica sin parar |
| Reputación: reseñas (Glassdoor, Trustpilot, Reddit, Comparably), noticias, escáneres de sitios | Seriedad; la persona decide con esto |
| Señales de alerta | Ver abajo |

**Dónde se busca**, en este orden:
1. El bloque «About the company» o equivalente del detalle de la oferta.
2. La página de la empresa en el portal (en LinkedIn, `/company/<slug>/about/` y `/company/<slug>/jobs/`;
   ver el archivo del portal en la skill que lo use).
3. El sitio web de la empresa (inicio, «nosotros», clientes, empleos).
4. Una búsqueda web: `"<empresa>" reviews`, `"<empresa>" opiniones empleados`, `"<empresa>" scam`.

Solo lectura: no se sigue la página de la empresa, no se le escribe, no se abren perfiles de
personas (su visita queda registrada), no se registra la persona en ninguna plataforma ni se llenan
formularios.

**Señales de alerta** (se anotan todas las que aparezcan; ninguna descarta por sí sola, salvo que la
guía lo diga):
- La vacante es «para una empresa socia» o «un cliente» sin nombre, y no hay forma de saber cuál.
- La empresa es una plataforma que invita a «registrarse», «unirse al talent pool» o espera «trabajo
  por proyecto que vendrá»: no hay un cargo ni horas aseguradas.
- La misma oferta repetida por país o ciudad el mismo día.
- Seguidores desproporcionados para el tamaño, empresa recién creada o sin sitio web real.
- Pide pagar, comprar un curso o entregar documentos de identidad antes de una entrevista.
- Reseñas que hablan de ofertas falsas, recolección de datos o pagos que no llegan.
- El correo o el dominio para aplicar no coincide con el de la empresa.

**Cómo entra a la evaluación.** La ficha alimenta el filtro y el puntaje con las reglas de la guía,
sin crear reglas nuevas:
- Lo que la ficha confirma se usa (por ejemplo, empresa de EE. UU. con clientes de EE. UU. activa la
  regla de inglés no dicho de la guía; sector de la empresa entra en el bloque de sector).
- **Lo que ni la oferta ni la ficha resuelven no se decide a favor de la oferta.** Si la guía tiene
  una regla para el dato dudoso (por ejemplo, «en espera» para inglés no dicho), se aplica la más
  prudente; si no tiene, va como alerta «preguntar» y la nota dice que el dato quedó sin resolver.
- Si las señales de alerta encajan en una fila de la guía (por ejemplo, micro-trabajo o trabajo por
  tareas), se aplica esa fila y la nota dice que fue una lectura por analogía, para que la persona
  la confirme. Si no encajan en ninguna, la oferta sigue con la alerta «empresa dudosa» y las señales
  en el veredicto; descartar por eso lo decide la persona.

**En la nota**, la sección «Empresa» va antes del filtro: una tabla con dato, lo que se encontró y
la fuente (enlace o «página de la empresa en LinkedIn, <fecha>»), las señales de alerta y lo que
quedó sin encontrar.

**Veredicto «en espera».** Si un criterio no se puede decidir con la oferta (modalidad dudosa, inglés no dicho cuando la guía lo pide), y la guía no dice que se asuma, el veredicto es «en espera: confirmar <qué>»: se califica el encaje, se escribe la nota y no se arma CV hasta que la persona confirme con el reclutador.

**Salario en rango.** Si el máximo del rango no llega al mínimo de la persona, no cumple. Si el rango cruza el mínimo (piden 30, ofrecen de 25 a 30), pasa con la alerta «confirmar que paguen <mínimo>», salvo que la guía diga otra cosa. Compara en la misma medida: mes con mes, bruto con bruto.

**Puntaje honesto.** El puntaje es encaje con la fuente de verdad, no entusiasmo. Formación, semilleros y proyectos personales cuentan como diga la guía y se presentan como tales. Un requisito excluyente que no está en la fuente activa el tope de la guía.

**Dato nuevo.** Si en la oferta o en la conversación aparece un dato verdadero sobre la persona que no está en su fuente de verdad, se le propone agregarlo primero ahí (`shared/fuentes.md`). En el CV no entra un hecho que solo exista en la nota de la empresa.

## El CV

- **Antes de generarlo,** mira que la fuente tenga teléfono, correo, ciudad y estudios. Lo que falte se pide en un solo mensaje: un CV sin contacto no se puede enviar. Si la persona no quiere poner un dato, se deja fuera y se le dice.
- Sin edad, fecha de nacimiento ni estado civil, aunque estén en su CV viejo, salvo que la persona o su guía pidan ponerlos.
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
- **Generar los archivos.** Si la configuración nombra un generador propio, se usa ese. Si no, el del plugin, que solo necesita Node 22.2 o más nuevo:
  1. Escribe los datos en `<carpeta de salida>/datos/<empresa>.json` con la forma de `${CLAUDE_PLUGIN_ROOT}/skills/postulaciones/scripts/cv-ejemplo.json`.
  2. `node "${CLAUDE_PLUGIN_ROOT}/skills/postulaciones/scripts/cv.mjs" "<datos.json>" "<carpeta de salida>"` deja `.docx`, `.html` y `.pdf`. El PDF sale con Edge, Chrome o Chromium; si no encuentra ninguno, lo dice y la persona lo guarda desde el `.html` o el `.docx`.
  3. Si no hay Node, el CV se entrega como texto en la nota y se dice por qué.
- Después de generar, se cuentan las páginas del PDF:
  `node "${CLAUDE_PLUGIN_ROOT}/skills/postulaciones/scripts/paginas.mjs" "<pdf>" <máximo>`
  (sale con 0 si cabe, 1 si se pasa). Si se pasa, se recorta lo menos relevante para esa oferta y se vuelve a generar. La letra y los márgenes no se reducen, salvo que la guía dé un mínimo: entonces se puede bajar hasta ese mínimo, y nunca más.
- Si la guía da un **objetivo** de páginas menor que el máximo (por ejemplo, objetivo 1 y máximo 2), se cuenta primero contra el objetivo. Solo se pasa al máximo si cumplir el objetivo obliga a quitar algo que la oferta pide y que está en la fuente de verdad; la nota dice qué no cupo en el objetivo.
- Lo que no se pudo revisar se dice (por ejemplo, el `.docx` no se abrió en Word).

## Revisión final del CV

Va siempre después de armar el CV y antes de entregarlo, también si quedó solo en texto o si es un
cambio a un CV ya hecho. Se lee el **resultado** (el texto del PDF o de la nota), no los datos con los que se
armó, y se vuelven a abrir las fuentes: no se compara de memoria.

| Se compara con | Qué se busca |
|---|---|
| **La oferta** | Cada requisito está en el CV o en «Brechas». El titular y el perfil responden a ese cargo. No sobra otro frente |
| **La fuente de verdad** | Cada cargo, fecha, cifra, herramienta y logro está ahí y se le atribuye a la persona. Se revisan los riesgos de sobreventa |
| **Las reglas** (la guía y las del CV maestro) | Se recorren una por una: idea de la apertura del perfil, nivel, idioma, certificaciones, formato, páginas |
| **Lo que la persona ya decidió** | Sus correcciones en esta conversación, en la nota de la empresa y en el maestro. Se cumple la idea de cada una, no la frase al pie de la letra, y no volvió lo que ya había pedido cambiar |

- Lo que falle se corrige, se genera de nuevo y se repite la revisión sobre el archivo nuevo.
- Si dos reglas chocan, manda la más reciente de la persona; se le dice cuál se usó.
- Al entregar, una línea por comparación con lo que se corrigió o lo que quedó abierto. No se dice
  «revisado» sin haber abierto las cuatro.
- **Una corrección de la persona no se queda en el chat.** Se anota en la nota de la empresa, con la idea y el
  porqué. Una frase que propone suele ser un ejemplo: no se vuelve texto fijo salvo que lo diga. Si puede valer
  para más ofertas («me gusta que empiece así»), se le pregunta si es solo para esta o para todas. Si es para
  todas, se le propone el texto exacto para la guía o el maestro y en qué perfiles aplica: si queda en
  un solo perfil, la frase vieja vuelve con el siguiente enfoque.

## Lo que escribe esta skill

Solo la nota de la empresa y, con el sí de la persona, los archivos del CV. La guía, la fuente de verdad y las notas índice son de lectura (`shared/fuentes.md`). Postularse, enviar el correo y subir documentos lo hace la persona (`shared/acciones-del-usuario.md`).

## Errores comunes

| Error | Corrección |
|---|---|
| Calificar con la etiqueta de la lista («Remote», «Hybrid») | La modalidad sale del detalle |
| «No dice inglés, entonces no lo piden» | Seguir la regla de la guía para inglés no dicho; si no hay, alerta «preguntar» |
| Calificar sin saber quién publica (un intermediario con el cliente sin nombre) | Investigar la empresa antes del filtro; lo que no se resuelve no se decide a favor de la oferta |
| Dar por buena una «vacante» que es el registro a una plataforma o una bolsa de talento | Las señales de alerta van al veredicto; se aplica la fila de la guía que encaje o se marca «empresa dudosa» |
| Deducir el país o el sector de la empresa por su nombre o por la ciudad de la oferta | Cada dato de la ficha con su fuente; si no está, «no encontrado» |
| Armar CV de una oferta descartada o en espera | Primero se resuelve el veredicto |
| Inflar el puntaje porque el cargo es atractivo | Cada bloque con su porqué y su fuente |
| Agregar al CV una herramienta que la oferta pide y la fuente no tiene | Va en «Brechas», no en el CV |
| Dar el PDF por bueno sin contar páginas | Correr `paginas.mjs` |
| Entregar el CV sin volver a compararlo, o decir «revisado» de memoria | Hacer la «Revisión final del CV» sobre el archivo generado |
| Volver a una frase que la persona ya había cambiado | Buscar sus correcciones en la nota y en el maestro; si vale para todas, proponer la regla |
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
