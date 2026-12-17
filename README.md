# busqueda-empleo

Plugin personal de Claude Code para la búsqueda de empleo. Trae tres skills:

- `perfil-profesional`: audita, puntúa y reescribe perfiles en portales de empleo y plataformas
  freelance (LinkedIn, Upwork, Ticjob, elempleo, Buscojobs, Genoma, Mappa y portales nuevos), y
  propone contenido para que reclutadores y clientes encuentren el perfil.
- `postulaciones`: investiga la empresa que publica (qué es, para quién contrata, sede, sector,
  reputación y señales de alerta), evalúa la oferta con la guía de la persona (filtro, puntaje, «en espera»),
  deja la nota de la empresa y, con su sí, adapta el CV sin inventar hechos y cuenta sus páginas.
- `revision-portales`: recorre portales de empleo solo leyendo (LinkedIn con su feed, Computrabajo,
  Get on Board por su API pública y cualquier portal nuevo, que aprende en la primera corrida),
  califica cada oferta con la guía de la persona y deja un reporte por corrida. Toma lo que se
  busca de la sección «Configuración de la skill revision-portales» del vault. Cómo se lee cada
  portal vive en `portales/<portal>-empleos.md`, y la skill lo corrige corrida a corrida.

Las notas de cada persona (fuentes, reglas, guía de ofertas, registros) viven en el vault de
Obsidian, no aquí. `postulaciones` toma las rutas de la sección «Configuración de la skill
postulaciones» del vault (guía, fuente de verdad, carpeta de notas, CV maestro si lo hay, generador de CV).

## Estructura

```
.claude-plugin/marketplace.json        marketplace local "eri323"
plugins/busqueda-empleo/
  .claude-plugin/plugin.json
  shared/                              reglas comunes: fuentes.md, acciones-del-usuario.md
  skills/perfil-profesional/           SKILL.md, criterios, contenido, métricas, pruebas, portales/
  skills/postulaciones/                SKILL.md, pruebas.md, scripts/paginas.mjs
  skills/revision-portales/            SKILL.md, pruebas.md, portales/, plantillas/, scripts/getonboard.mjs
pruebas/revision-portales/             vaults ficticios, contenido simulado, correr.sh y pruebas del script
```

## Probar e instalar

```
claude plugin validate .
claude --plugin-dir ./plugins/busqueda-empleo          # una sesión, sin instalar
claude plugin marketplace add .                        # instalar desde el marketplace local
claude plugin install busqueda-empleo@eri323
```

Con el marketplace local, el plugin se lee desde esta carpeta: los cambios se ven con
`/reload-plugins`, sin subir la versión.

Contar páginas de un CV: `node plugins/busqueda-empleo/skills/postulaciones/scripts/paginas.mjs <pdf> 2`
(sale con 0 si cabe, 1 si se pasa).

Bajar las ofertas recientes de Get on Board:
`node plugins/busqueda-empleo/skills/revision-portales/scripts/getonboard.mjs --categorias programming,sysadmin-devops-qa --desde AAAA-MM-DD --salida <carpeta>`
(sale con 0 si completó, 2 si se detuvo por bloqueo o error de red). Sus pruebas:
`node --test pruebas/revision-portales/getonboard.test.mjs`.

## Pendiente

- Abrir en Word un `.docx` generado por `postulaciones` (el generador real ya se probó: `78251ab`).
- Probar `paginas.mjs` con un PDF que guarde las páginas dentro de streams comprimidos (Word, otros
  generadores); los de Edge las guardan sin comprimir.
- Tarea programada para `revision-portales`, cuando la skill se haya usado a mano.
- Skill `contenido-profesional`, solo si se usa de verdad.
