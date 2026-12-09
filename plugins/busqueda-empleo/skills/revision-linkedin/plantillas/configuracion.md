# Plantilla: configuración de la revisión

Se copia a la nota hub de la revisión en el vault de la persona (por ejemplo, la nota índice de
sus postulaciones o una nota propia de la revisión). La skill busca el título exacto de la
sección. Todo lo que está entre `<>` lo llena la persona; nada se inventa.

```markdown
## Configuración de la skill revision-linkedin

La skill `busqueda-empleo:revision-linkedin` lee esta sección. El método está en el plugin; lo
de aquí es mío.

### Búsquedas

| Nombre | Palabras clave | Periodo |
|---|---|---|
| <nombre corto> | <cargo, modalidad y país escritos en palabras, por ejemplo «… 100% remoto en <país>»> | 7 días |

### Ajustes

| Qué | Valor |
|---|---|
| Fuentes extra | Feed: sí · «Jobs recommended for you»: sí · Mensajes (solo el número): sí |
| Tope de tiempo | 10 minutos |
| Carpeta de reportes | `<ruta en el vault>` |
| Guía de evaluación | `<ruta>` o «la de la configuración de postulaciones» |
| Fuente de verdad (experiencia) | `<ruta>` o «la de la configuración de postulaciones» |
| Notas por empresa | `<ruta>/<Empresa>/<Empresa>.md` o «las de la configuración de postulaciones» |

### Feedback

| Fecha | Qué pasó | Corrección | Dónde quedó |
|---|---|---|---|
```

Campos obligatorios: al menos una búsqueda, «Carpeta de reportes», «Guía de evaluación» y «Fuente
de verdad». Si falta uno, la skill dice cuál y no arranca. «Tope de tiempo» y «Fuentes extra», si
faltan, toman los valores de la plantilla. La tabla de feedback es opcional.
