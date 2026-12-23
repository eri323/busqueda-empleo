# Get on Board: empleos

Get on Board (`getonbrd.com`) se lee por su API pública con un script, no con el navegador. Cada
punto trae la fecha en que se vio. Lo que no se vio va marcado «sin confirmar».

## Cómo se lee

- **Con `scripts/getonboard.mjs`**, sin navegador, sin sesión y sin cookies (2026-12-16):

  El comando exacto, con la ruta del plugin ya resuelta, está en `SKILL.md` («Get on Board en una
  corrida real»).

  La carpeta de salida es temporal, fuera del vault. Sale con 0 si completó y con 2 si se detuvo;
  la primera línea de `lista.md` dice el estado.
- **`CLAUDE_PLUGIN_ROOT` no estaba definida en el Bash de la sesión** (2026-12-17, app de
  escritorio): el comando se corrió con la ruta absoluta del plugin. Sin confirmar si está definida
  en otros entornos. Resuelto en la 0.7.1: el comando está en `SKILL.md`.
- El 2026-12-17 el script tardó 4 segundos, salió con 0 («completo») y trajo 105 ofertas de
  `programming`, `sysadmin-devops-qa` y `machine-learning-ai` publicadas desde el 2026-12-02.
- La salida tiene la forma del contenido sin navegador: `lista.md` hace de lista del portal y cada
  `detalle-<slug>.md` hace de detalle. Se usan igual que en cualquier portal: separar ya vistas,
  descartar sin abrir solo por el título y leer el detalle de las demás.
- Condiciones de uso de la API: desconocidas. No se encontró documentación oficial (`/api-docs`
  da 404, 2026-12-16).

## Búsquedas

- Las búsquedas son **categorías**, no palabras (2026-12-16): `programming`, `sysadmin-devops-qa`,
  `machine-learning-ai`, `data-science-analytics`, entre otras (`/api/v0/categories` las lista
  con su id).
- Un perfil de búsqueda se traduce a categorías: QA → `sysadmin-devops-qa`; desarrollo →
  `programming`; IA → `machine-learning-ai`. Si la configuración
  trae «búsquedas propias» para Get on Board, se usan esas.
- En el navegador, con sesión iniciada, la búsqueda por texto redirige a `/myjobs`; las categorías
  sí listan todo (2026-12-13).

## Lista

- El id es el slug de la oferta: `getonboard:<slug>` (2026-12-16).
- Un reporte hecho a mano desde la web puede traer el id numérico de la web en vez del slug, junto
  al enlace de la oferta: para reconocerla como ya vista se compara el slug contra ese enlace.
- La fecha viene con año (`published_at`). En la web, la lista muestra solo día y mes («Dec 05»):
  no sirve para la fecha de corte (error del 2026-12-13, que dio por reciente una oferta de 2025).
- El 2026-12-16 había unas 100 ofertas de los últimos 15 días entre `programming` y
  `sysadmin-devops-qa`; la mayoría de Chile.

## Detalle

- **La modalidad y el país salen del texto, no de los campos de la API.** De 17 ofertas marcadas
  `no_remote`, 5 decían «100 % remoto» en el texto (no se revisó caso por caso si era solo para un
  país). `remote_local` no dice de qué país; `remote_zone` vino vacío en las 93 ofertas recientes.
  (2026-12-16)
- En el texto, «Remoto (Chile)» o el párrafo «Política de trabajo remoto» dicen si el remoto es
  solo para un país; «Totalmente remoto… desde cualquier país» es el que sirve (2026-12-13).
- El 2026-12-17, de 23 detalles leídos, casi todos decían en el texto híbrido o presencial en Chile
  o pedían residir en Chile o Uruguay; 2 no decían modalidad ni país, y ahí la API decía `hybrid` y
  Chile. Esas quedan «por preguntar», no se descartan por el campo.
- El 2026-12-21 una oferta marcada `hybrid` y Chile en la API decía en el texto que la empresa es
  100 % remota, con gente en varios países de Latinoamérica: también `hybrid` puede estar errado.
- El detalle trae el número de postulaciones y el tiempo de respuesta de la empresa: se anotan
  como contexto.

## Empresa

- El detalle trae la ficha que la empresa dio al portal: descripción, sitio web (`web`) y país
  (2026-12-16). Se usa primero; lo demás de «Investigar la empresa» de `postulaciones` sigue igual.

## Ritmo y bloqueo

- El script pide una página a la vez, con una pausa de 1 segundo entre páginas, y no reintenta: un
  403, un 429 o un error de red lo detienen y la primera línea de `lista.md` lo dice.
- En el navegador, leer muchos detalles seguidos dio 403 (2026-12-13). Por eso no se usa el
  navegador para este portal.
