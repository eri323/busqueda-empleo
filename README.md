# busqueda-empleo

Plugin de Claude Code para la búsqueda de empleo. Sirve para cualquier persona, país y profesión:
empieza con `/busqueda-empleo:usar`. Trae cuatro skills:

- `usar`: punto de entrada. Dice qué hace el plugin, entrevista a la persona sobre lo que ha hecho,
  prepara lo que falte (carpeta, experiencia y reglas) y lleva a la skill que corresponde.
- `perfil-profesional`: audita, puntúa y reescribe perfiles en portales de empleo y plataformas
  freelance (LinkedIn, Upwork, Ticjob, elempleo, Magneto, Buscojobs, Genoma, Mappa y portales nuevos).
  Propone todos los cambios juntos y pide un solo sí; antes, `cobertura.mjs` comprueba que ninguna sección
  del portal ni dato de la experiencia quede sin decisión. También propone contenido para que reclutadores y clientes encuentren el perfil.
- `postulaciones`: investiga la empresa que publica (qué es, para quién contrata, sede, sector,
  reputación y señales de alerta), evalúa la oferta con la guía de la persona (filtro, puntaje, «en espera»),
  deja la nota de la empresa y, con su sí, adapta el CV sin inventar hechos y cuenta sus páginas. También anota
  el estado de cada postulación y resume cómo van (`shared/seguimiento.md`).
- `revision-portales`: recorre portales de empleo solo leyendo (LinkedIn con su feed, Computrabajo,
  OCC, Bumeran, InfoJobs, Jobberman, Trabajando, Himalayas, Get on Board por su API pública y cualquier portal
  nuevo, que aprende en la primera corrida; Vagas está a medias y Reed pide una verificación al entrar),
  califica cada oferta con la guía de la persona y deja un reporte por corrida. Toma lo que se
  busca de la sección «Configuración de la skill revision-portales» del vault. Cómo se lee cada
  portal vive en `portales/<portal>-empleos.md`, y la skill lo corrige corrida a corrida.

**La parte clave es la entrevista** (`shared/entrevista.md`): de ahí salen el perfil, el CV y el puntaje.
Se hace aunque la persona traiga un CV, y nada se califica ni se redacta hasta que ella confirma su
experiencia.

Los portales se leen con el navegador integrado de la app de escritorio (por defecto) o con el del
computador y la extensión Claude in Chrome (`shared/navegador.md`).

Los datos de cada persona viven en una carpeta suya (normal o de Obsidian), nunca en el plugin. El
archivo `~/.busqueda-empleo.md` dice dónde está. Si falta algo, la skill lo prepara con la persona.

| En el plugin | En la carpeta de la persona |
|---|---|
| Método, puntaje por defecto, plantillas, generador de CV | `experiencia.md`: sus hechos |
| Archivo base de cada portal | `reglas.md`: qué acepta y qué descarta |
| | `configuracion.md`: rutas, qué busca |
| | `portales/`: lo aprendido al usar cada portal, notas por empresa, reportes y CV |

**Para quien mantiene el plugin:** si la «Carpeta de portales» de tu configuración apunta a
`skills/revision-portales/portales/` de este repo, lo que aprenden tus corridas queda como cambio sin
commit y le llega a todos en la siguiente versión. Revisa el diff: ahí no van datos de nadie.

## Estructura

```
.claude-plugin/marketplace.json        marketplace "eri323"
plugins/busqueda-empleo/
  .claude-plugin/plugin.json
  shared/                              reglas comunes, configuración, entrevista, primeros pasos, puntaje y plantillas/
  skills/usar/                         SKILL.md, scripts/version.mjs
  skills/perfil-profesional/           SKILL.md, criterios, contenido, métricas, portales/, scripts/cobertura.mjs y secciones.js
  skills/postulaciones/                SKILL.md, scripts/cv.mjs, scripts/paginas.mjs
  skills/revision-portales/            SKILL.md, portales/, plantillas/, scripts/getonboard.mjs
pruebas/<skill>/                       casos, vaults ficticios y arneses (no se instalan con el plugin)
```

## Instalar

```
claude plugin marketplace add eri323/busqueda-empleo
claude plugin install busqueda-empleo@eri323
```

Después, en Claude Code: `/busqueda-empleo:usar`.

## Actualizar

Claude Code no actualiza solo los plugins de terceros. Hay dos formas:

- **Automática (recomendada).** Se activa una sola vez: escribe `/plugin` en Claude Code, entra a **Marketplaces**,
  elige `eri323` y activa la actualización automática.
- **Manual.** En una terminal, en este orden:

  ```
  claude plugin marketplace update eri323
  claude plugin update busqueda-empleo@eri323
  ```

Con cualquiera de las dos, la versión nueva carga al reiniciar Claude Code o con `/reload-plugins`.

`/busqueda-empleo:usar` avisa cuando hay una versión nueva, si ya tienes tu configuración y Node instalado. Para
saberlo lee el número de versión publicado en este repo; no envía tus datos.

## Desarrollar

```
claude plugin validate .
claude --plugin-dir ./plugins/busqueda-empleo          # una sesión, sin instalar
claude plugin marketplace add .                        # instalar desde esta carpeta
claude plugin install busqueda-empleo@eri323
```

Instalado así, el plugin se lee desde esta carpeta: los cambios se ven con
`/reload-plugins`, sin subir la versión.

Generar un CV (Node 22.2 o más nuevo, sin instalar nada): `node plugins/busqueda-empleo/skills/postulaciones/scripts/cv.mjs <datos.json> <carpeta>`.
Sus pruebas: `node --test pruebas/postulaciones/cv.test.mjs`.

Probar el aviso de versión nueva: `node --test pruebas/usar/version.test.mjs`.

Contar páginas de un CV: `node plugins/busqueda-empleo/skills/postulaciones/scripts/paginas.mjs <pdf> 2`
(sale con 0 si cabe, 1 si se pasa).

Bajar las ofertas recientes de Get on Board:
`node plugins/busqueda-empleo/skills/revision-portales/scripts/getonboard.mjs --categorias programming,sysadmin-devops-qa --desde AAAA-MM-DD --salida <carpeta>`
(sale con 0 si completó, 2 si se detuvo por bloqueo o error de red). Sus pruebas:
`node --test pruebas/revision-portales/getonboard.test.mjs`.

## Aportar

Manda un pull request. El repo es público y un pull request se ve desde que lo abres: no incluyas
nombres, correos, teléfonos, empresas donde alguien se postula ni CV reales. En las fichas de portal
va solo cómo funciona el portal. Una revisión automática busca correos, teléfonos, rutas, claves y
archivos binarios; los nombres de personas y empresas se revisan a mano.

## Pendiente

- Tarea programada para `revision-portales`, cuando la skill se haya usado a mano.
- Skill `contenido-profesional`, solo si se usa de verdad.
