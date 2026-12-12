# busqueda-empleo

Plugin personal de Claude Code para la búsqueda de empleo. Trae tres skills:

- `perfil-profesional`: audita, puntúa y reescribe perfiles en portales de empleo y plataformas
  freelance (LinkedIn, Upwork, Ticjob, elempleo, Buscojobs, Genoma, Mappa y portales nuevos), y
  propone contenido para que reclutadores y clientes encuentren el perfil.
- `postulaciones`: investiga la empresa que publica (qué es, para quién contrata, sede, sector,
  reputación y señales de alerta), evalúa la oferta con la guía de la persona (filtro, puntaje, «en espera»),
  deja la nota de la empresa y, con su sí, adapta el CV sin inventar hechos y cuenta sus páginas.
- `revision-linkedin`: recorre LinkedIn solo leyendo (búsquedas, recomendados, feed, número de
  mensajes) con el navegador integrado de la app, califica cada oferta con la guía de la persona
  y deja un reporte por corrida. Toma lo que se busca de la sección «Configuración de la skill
  revision-linkedin» del vault.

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
  skills/revision-linkedin/            SKILL.md, pruebas.md, portales/, plantillas/
pruebas/revision-linkedin/             vaults ficticios, contenido simulado y correr.sh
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

## Pendiente

- Abrir en Word un `.docx` generado por `postulaciones` (el generador real ya se probó: `78251ab`).
- Probar `paginas.mjs` con un PDF que guarde las páginas dentro de streams comprimidos (Word, otros
  generadores); los de Edge las guardan sin comprimir.
- Tarea programada para `revision-linkedin`, cuando la skill se haya usado a mano.
- Skill `contenido-profesional`, solo si se usa de verdad.
