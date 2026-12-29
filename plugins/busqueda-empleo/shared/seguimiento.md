# Seguimiento de postulaciones

Cuando la persona cuenta qué pasó con una vacante («ya me postulé», «me llamaron», «me rechazaron», «me
equivoqué») o pregunta cómo van sus postulaciones. El estado vive en la nota de cada vacante; no hay otra tabla
que mantener.

## Estados

| `estado:` | Cuándo |
|---|---|
| `evaluada` | Calificada, con o sin CV, y todavía no se postula |
| `en espera` | Falta confirmar algo antes de decidir |
| `descartada` | La descartó el filtro o la persona antes de postularse |
| `postulada` | La persona dice que ya la envió |
| `en proceso` | La empresa respondió: llamada, entrevista o prueba. La etapa va en `proximo_paso` |
| `oferta` | Le ofrecieron el cargo |
| `rechazada` | La empresa dijo que no, o cerró la vacante después de postularse |
| `retirada` | La persona se salió del proceso o no aceptó la oferta |

Frontmatter de cada nota de vacante: `estado`, `cargo`, `url` (si la hay), `actualizado` y, cuando se conocen,
`fecha_postulacion`, `proximo_paso` y `fecha_proximo_paso`. Una nota antigua con otra palabra («postulado», «CV
listo») se lee como el estado que le corresponde; se corrige solo cuando se actualice esa vacante.

## Cambiar un estado

- Solo con lo que la persona dice. Haber armado el CV o redactado el correo no es haberse postulado, y el
  silencio de la empresa no es un rechazo.
- Si la empresa tiene varias vacantes y no dice cuál, pregunta antes de escribir.
- Las fechas relativas («hoy», «el jueves») se guardan como fecha y se le repiten para que las corrija.
- Cada cambio deja una línea en la sección `## Seguimiento` de la nota: fecha y qué pasó.
- **Corrección** («me equivoqué»): se vuelve al estado anterior, se borra la línea equivocada y los campos que
  trajo, y se anota en la vacante correcta si la nombra.
- **Vacante que no se evaluó aquí:** crea la nota con empresa, cargo, fecha y estado, sin puntaje. No hace falta
  la experiencia ni la oferta completa para anotarla.
- Responde en una o dos líneas: vacante, estado nuevo y próximo paso.

## Resumen de varias vacantes

1. Lee el frontmatter de **todas** las notas de la carpeta de notas, también las `<fecha> <cargo>.md` y las de
   `Sin nombre/`. No se arma de memoria ni solo con las de esta conversación.
2. Agrupa en este orden y omite los grupos vacíos: **En curso** (`oferta`, `en proceso`, `postulada`), **Por
   decidir** (`evaluada`, `en espera`). De **Cerradas** (`rechazada`, `retirada`, `descartada`) di solo cuántas
   hay, salvo que las pida.
3. Una línea o fila por vacante: empresa, cargo, estado, puntaje si lo tiene, y próximo paso o días desde que se
   postuló. Primero lo que tiene fecha más cercana. Un próximo paso con fecha pasada se pregunta: «¿cómo te fue?».
4. No se inventan próximos pasos ni plazos de respuesta. Lo que no está en la nota se deja vacío.

Anotar y resumir funciona aunque la experiencia no esté confirmada, pero entonces el resumen va sin puntajes, sin
veredictos y sin rutas de CV (`configuracion.md`, «Sin confirmar es como si faltara»).
