---
name: usar
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/**), Read(~/.busqueda-empleo.md), Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/usar/scripts/version.mjs")
description: Use when someone wants to start using the busqueda-empleo job-search plugin, asks what it can do, how it works or where to begin, wants to set up or change their job-search configuration (experience file, rules, folder), or asks for help finding a job without saying which part. Not for a concrete request that another skill of the plugin already covers (a profile, a job offer, a portal sweep).
---

# Usar el plugin de búsqueda de empleo

Puerta de entrada: mira qué tiene lista la persona, prepara lo que falte y la lleva a la skill que
corresponde. Aquí no se audita, no se califica y no se escribe ningún CV: eso lo hace la otra skill.

Responde en el idioma en que escribe la persona. No supongas su país, su moneda, su profesión ni que
usa Obsidian.

## Flujo

1. **Busca su configuración** como dice `${CLAUDE_PLUGIN_ROOT}/shared/configuracion.md`.
2. **Si ya la tiene:** revisa si hay versión nueva (ver «Versión nueva»), dile en una o dos líneas qué está listo y qué falta, muestra el menú y pregunta
   qué quiere hacer. Una ruta que ya no existe se dice y se corrige con ella.
3. **Si no la tiene:** muestra la bienvenida de abajo y espera. Es lo primero que lee: no le antepongas nada,
   ni siquiera lo que revisaste o no pudiste leer. No crees nada hasta que responda.
4. **Con su respuesta,** sigue `${CLAUDE_PLUGIN_ROOT}/shared/primeros-pasos.md`: crea solo lo que
   necesita lo que pidió. Empieza por la entrevista (`${CLAUDE_PLUGIN_ROOT}/shared/entrevista.md`) y no
   pases al punto 5 hasta que la persona confirme su experiencia.
5. **Pasa a la skill elegida** con la herramienta Skill y termina ahí lo que pidió. No la hagas repetir
   el pedido ni los datos.

Si el mensaje ya trae el pedido (pega una oferta, dice qué portal), no muestres el menú: haz los pasos
1 y 4 y pasa a la skill.

## Menú

| Quiero… | Skill | Qué necesita |
|---|---|---|
| Mejorar mi perfil en LinkedIn, Upwork u otro portal, o ideas de publicaciones | `busqueda-empleo:perfil-profesional` | Experiencia |
| Saber si una oferta me sirve y armar el CV para esa oferta | `busqueda-empleo:postulaciones` | Experiencia y reglas |
| Que revises portales y me digas qué ofertas me sirven | `busqueda-empleo:revision-portales` | Experiencia, reglas, qué busco y un navegador: el integrado de la app de escritorio o el del computador con la extensión |
| Ver o cambiar mis datos, reglas o carpeta | Esta | — |

Con quien ya tiene configuración, el menú va solo: no repitas lo de los permisos ni lo del navegador.

## Bienvenida (primera vez)

Dila así, en el idioma de la persona, sin alargarla y sin el marco de cita (`>`). Pregunta **solo las dos cosas del final**.

> **Este plugin te ayuda a buscar empleo a partir de lo que has hecho de verdad, sin inventar nada.** Puede:
>
> 1. **Mejorar tu perfil** en LinkedIn, Upwork u otro portal.
> 2. **Decirte si una oferta te sirve** y adaptar tu hoja de vida para ella.
> 3. **Revisar portales de empleo** y dejarte un reporte con las ofertas que encajan contigo.
>
> Nunca se postula, envía mensajes, publica ni escribe contraseñas: eso lo haces tú.
>
> **Permisos que te va a pedir Claude**
> - Leer las instrucciones del plugin.
> - Leer y guardar archivos en la carpeta que elijas. Ahí quedan tus datos, no en el plugin.
> - Abrir los portales en el navegador, solo cuando los vayas a usar.
>
> Si niegas alguno, esa parte no funciona.
>
> **Navegador:** los perfiles y las ofertas de los portales se leen con uno de estos dos:
> - **El integrado en la app de escritorio de Claude (recomendado).** En su menú **⋯**, activa **Keep cookies**
>   («Conservar cookies») y compártelas entre sesiones si te da la opción. Así inicias sesión una sola vez en
>   cada portal. No lo hagas en un computador compartido.
> - **Tu Chrome o Edge, con la extensión Claude in Chrome,** si prefieres usar las sesiones que ya tienes abiertas.
>
> **Para empezar, dime:**
> 1. ¿Qué quieres hacer primero?
> 2. ¿En qué carpeta guardo tus datos? Te propongo `Documentos/Busqueda de empleo`.
>
> Después te hago una entrevista sobre tu experiencia: de ahí sale todo lo demás.

Los pasos completos del navegador (`${CLAUDE_PLUGIN_ROOT}/shared/navegador.md`) se explican cuando vaya a abrir
el primer portal, o si pregunta.

## Versión nueva

Solo con quien ya tiene configuración, una vez por conversación. Corre tal cual:

`node "${CLAUDE_PLUGIN_ROOT}/skills/usar/scripts/version.mjs"`

- **Si no imprime nada, falla, no hay Node o la persona niega el permiso:** sigue sin mencionarlo.
- **Si imprime `NUEVA <x> INSTALADA <y>`:** agrega esto al comienzo de tu respuesta, en su idioma, y sigue con lo que
  pidió. No la actualices tú ni esperes a que lo haga.

> Hay una versión nueva del plugin: tienes la <y> y ya salió la <x>. Para actualizar, corre esto en una terminal
> y después reinicia Claude Code:
>
> 1. `claude plugin marketplace update eri323`
> 2. `claude plugin update busqueda-empleo@eri323`

## Cambiar datos

Lee el archivo que toca, muestra el cambio exacto y escríbelo cuando lo apruebe. Un hecho nuevo va en
la experiencia; un criterio (salario, modalidad), en las reglas; una ruta, en la configuración.
