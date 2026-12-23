# Plantilla: configuración de la revisión

Se agrega al `configuracion.md` de la persona o a una nota propia de la revisión, no a una nota
índice: la skill le agrega la lista de reportes de cada corrida. La skill busca el título exacto de la
sección. Todo lo que está entre `<>` lo llena la persona; nada se inventa.

```markdown
## Configuración de la skill revision-portales

La skill `busqueda-empleo:revision-portales` lee esta sección. El método está en el plugin; lo
de aquí es mío.

### Qué busco

| Perfil | Qué es, en palabras |
|---|---|
| <nombre corto> | <cargo, nivel, modalidad y país, por ejemplo «QA funcional o manual, 100 % remoto, desde <país>»> |

### Portales

| Portal | Dirección | Activo | Búsquedas propias (opcional) | Tope |
|---|---|---|---|---|
| LinkedIn | linkedin.com | sí | <solo si la traducción de «Qué busco» no sirve en este portal> | 10 min |

### Ajustes

| Qué | Valor |
|---|---|
| Fuentes extra de LinkedIn | Feed: sí · «Jobs recommended for you»: sí · Mensajes (solo el número): sí |
| Navegador | integrado (o «el del computador», con la extensión) |
| Periodo máximo | 15 días |
| Carpeta de reportes | `<ruta en la carpeta de la persona, por ejemplo reportes/>` |
| Reportes anteriores (transición) | `<rutas de carpetas de reportes viejos>` o «ninguno» |
| Notas de portal (perfil) | `<ruta>` o «ninguna» |
| Carpeta de portales (lo aprendido) | `portales/` |
| Guía de evaluación | `<ruta>` o «la de la configuración de postulaciones» |
| Fuente de verdad (experiencia) | `<ruta>` o «la de la configuración de postulaciones» |
| Notas por empresa | `<ruta>/<Empresa>/<Empresa>.md` o «las de la configuración de postulaciones» |

### Feedback

| Fecha | Qué pasó | Corrección | Dónde quedó |
|---|---|---|---|
```

Campos obligatorios: al menos un perfil en «Qué busco», «Carpeta de reportes», «Guía de
evaluación» y «Fuente de verdad». Si falta uno, la skill dice cuál y no arranca.

Si faltan, toman el valor de la plantilla: «Navegador» (integrado), «Tope» (10 minutos por portal), «Periodo máximo»
(15 días), «Fuentes extra de LinkedIn» (todas: sí), «Activo» (sí) y «Carpeta de portales» (`portales/` en
la carpeta de la persona). «Reportes anteriores», «Notas de portal» y la tabla de feedback son opcionales.

«Búsquedas propias» se escriben en la forma del portal: palabras para LinkedIn o Computrabajo,
categorías para Get on Board. Si se dejan vacías, la skill traduce «Qué busco» con las reglas de
`portales/<portal>-empleos.md`.

Un portal que no esté en la tabla igual se puede pedir («revisa <portal>»): corre con «Qué busco» y
el tope por defecto, y al final la skill propone su fila en «Para que completes tú».
