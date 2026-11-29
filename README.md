# busqueda-empleo

Plugin personal de Claude Code para la búsqueda de empleo. Hoy trae una sola skill:

- `perfil-profesional`: audita, puntúa y reescribe perfiles en portales de empleo y plataformas
  freelance (LinkedIn, Upwork, Ticjob, elempleo, Buscojobs, Genoma, Mappa y portales nuevos), y
  propone contenido para que reclutadores y clientes encuentren el perfil.

Las notas de cada persona (fuentes, reglas y registros) viven en el vault de Obsidian, no aquí.

## Estructura

```
.claude-plugin/marketplace.json        marketplace local "eri323"
plugins/busqueda-empleo/
  .claude-plugin/plugin.json
  skills/perfil-profesional/           SKILL.md, criterios, contenido, métricas, pruebas, portales/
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

## Pendiente (versiones 2 y 3)

- `shared/` con las reglas comunes, leídas con `${CLAUDE_PLUGIN_ROOT}/shared/…`.
- Skill `postulaciones`, con generador de CV.
- Skill `contenido-profesional`, solo si se usa de verdad.
