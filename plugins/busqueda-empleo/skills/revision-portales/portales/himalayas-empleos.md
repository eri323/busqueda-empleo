# Himalayas: empleos

Himalayas (`himalayas.app`) es un portal de empleos remotos. Se lee con el navegador integrado de
la app. Cada punto trae la fecha en que se vio. Lo que no se vio va marcado «sin confirmar».

## Cómo se lee

- Con el navegador integrado; la sesión de la persona estaba iniciada en `/jobs` (2026-12-17). Las
  búsquedas y los detalles se leyeron igual con sesión. Algunas páginas de detalle muestran un
  botón para registrarse aunque haya sesión; no se toca.
- El pie del sitio enlaza una API pública (`/api`) y un RSS (`/rss`). **Sin confirmar:** no se
  probaron ni se leyeron sus condiciones de uso (2026-12-17).

## Búsquedas

- URL limpia por país y cargo (2026-12-17):
  `https://himalayas.app/jobs/countries/colombia/<slug>?sort=recent`, con `&page=N` para paginar.
- El buscador de la página sugiere búsquedas con IA y arma URLs con `pid`, `aiq` y `src=ai`
  (por ejemplo, «QA tester in Colombia» → `/jobs/countries/colombia/qa-tester?...&src=ai`). La URL
  limpia da la misma lista (2026-12-17).
- **Algunos slugs redirigen y la redirección borra `?sort`** (2026-12-17): `node-js-developer` →
  `nodejs-developer`, `frontend-developer` → `front-end-developer`, `backend-developer` →
  `backend-engineer`. Se usa el slug final con `?sort=recent`.
- Slugs que devolvieron ofertas el 2026-12-17: `qa-tester`, `qa-analyst`, `qa-engineer`,
  `software-tester`, `manual-tester`, `ai-tester`, `full-stack-developer`, `react-developer`,
  `php-developer`, `nodejs-developer`, `typescript-developer`, `front-end-developer`,
  `web-developer`, `backend-engineer`.
- Modal «Edit filters» (2026-12-17): orden (`relevant`, `recent`, `salaryAsc`, `salaryDesc`; elegir
  «recent» deja `?src=adv&sort=recent`), niveles de experiencia, tipos de contrato, «Include jobs
  without salary» y «Hide AI training roles» (apagado por defecto). **Sin confirmar:** el efecto de
  «Hide AI training roles», que no se probó con y sin él.

## Lista

- 20 tarjetas por página (2026-12-17).
- Cada tarjeta enlaza `/companies/<empresa>/jobs/<slug>`. El id es
  `himalayas:<empresa>/<slug>` (2026-12-17).
- Cada tarjeta trae un `<time datetime="...">` con fecha y año: de ahí sale la fecha, aunque el
  texto visible diga «2 days ago», «Listed 10 days ago», «Open 6+ mo» u «Ongoing role» (2026-12-17).
- **`sort=recent` no ordena estrictamente por fecha** (2026-12-17): en `full-stack-developer`
  salieron ofertas del 12-17 y del 12-12 en la página 2, y ofertas dentro del corte hasta la página
  3; las páginas 4 y 5 ya no traían ninguna. Se mira la fecha de cada tarjeta y se sigue de página
  hasta que una página entera quede antes del corte.
- El mismo desorden se vio en `backend-engineer` (2026-12-21): las páginas 3 y 4 traían ofertas más
  nuevas que la 2, y hubo ofertas dentro del corte hasta la página 5.
- El slug de la empresa puede cambiar entre corridas y el de la oferta seguir igual (2026-12-21). Si
  la empresa no aparece entre las ya vistas, se busca también por el slug de la oferta.
- Si la página 1 trae la lista completa, la página 2 sale vacía (`qa-tester`, 2026-12-21). No es un
  bloqueo si las páginas siguientes cargan normal.
- La misma oferta sale en varias búsquedas: se abre una vez.

## Detalle

- El texto de la oferta va bajo «Job description». El bloque lateral «About the job» trae «Apply
  before», «Posted on» o «Listed on» (con año), tipo de contrato, nivel, «Experience: N years
  minimum» cuando lo hay, salario, «Location requirements» (lista de países u «Open to candidates
  from all countries») y «Hiring timezones» (2026-12-17).
- El título de la página dice siempre «Remote (Work from Home)», también cuando el texto no dice la
  modalidad: la modalidad sale del texto (2026-12-17).
- Debajo vienen un resumen de la empresa y un bloque «About <empresa>» con tamaño, año y mercados
  (2026-12-17).

## Empresa

- Página de la empresa: `https://himalayas.app/companies/<empresa>` (2026-12-17). Trae descripción,
  número de ofertas abiertas, tamaño, año de fundación, director y mercados, cuando la empresa los
  llenó. Hay empresas con la página vacía (solo el sitio web): ahí se pasa al sitio y a la búsqueda
  web.

## Ritmo y bloqueo

- 2026-12-17: unas 90 páginas entre listas y detalles en unos 10 minutos, una a la vez. Sin 403,
  429, CAPTCHA ni páginas de acceso denegado.
- 2026-12-21: 64 páginas en unos 5 minutos, sin señales de bloqueo.
- **Sesión:** el texto de la página incluye «Sign up» y «Log in» en elementos ocultos aunque la
  sesión esté iniciada. Se confirma con una captura: el avatar arriba a la derecha (2026-12-21).
