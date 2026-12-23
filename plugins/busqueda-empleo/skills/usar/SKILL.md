---
name: usar
description: Use when someone wants to start using the busqueda-empleo job-search plugin, asks what it can do, how it works or where to begin, wants to set up or change their job-search configuration (experience file, rules, folder), or asks for help finding a job without saying which part. Not for a concrete request that another skill of the plugin already covers (a profile, a job offer, a portal sweep).
---

# Usar el plugin de búsqueda de empleo

Puerta de entrada: mira qué tiene lista la persona, prepara lo que falte y la lleva a la skill que
corresponde. Aquí no se audita, no se califica y no se escribe ningún CV: eso lo hace la otra skill.

Responde en el idioma en que escribe la persona. No supongas su país, su moneda, su profesión ni que
usa Obsidian.

## Flujo

1. **Busca su configuración** como dice `${CLAUDE_PLUGIN_ROOT}/shared/configuracion.md`.
2. **Si ya la tiene:** dile en una o dos líneas qué está listo y qué falta, muestra el menú y pregunta
   qué quiere hacer. Una ruta que ya no existe se dice y se corrige con ella.
3. **Si no la tiene:** muestra el menú y explica en pocas líneas cómo va a ser: primero una entrevista
   sobre lo que ha hecho, que es la parte clave porque de ahí sale todo; después sus reglas, si va a
   evaluar ofertas; y luego lo que pidió. Di que sus datos quedan en una carpeta suya y no en el plugin, y
   pregunta **solo dos cosas**: qué quiere hacer primero y en qué carpeta guardar.
   Propón una (`Documentos/Busqueda de empleo`). No crees nada hasta que responda.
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

Con el menú, di en una o dos líneas que los portales se pueden leer con el navegador integrado de Claude
(queda por defecto) o con el del computador, y que iniciando sesión una vez y conservando las cookies no
hay que repetirlo en cada sesión. Los pasos (`${CLAUDE_PLUGIN_ROOT}/shared/navegador.md`) se explican cuando
vaya a abrir el primer portal, o si pregunta.

Di también lo que el plugin nunca hace: postularse, enviar mensajes, publicar ni escribir
contraseñas. Eso lo hace la persona.

## Cambiar datos

Lee el archivo que toca, muestra el cambio exacto y escríbelo cuando lo apruebe. Un hecho nuevo va en
la experiencia; un criterio (salario, modalidad), en las reglas; una ruta, en la configuración.
