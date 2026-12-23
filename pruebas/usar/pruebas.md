# Pruebas de `usar` y del arranque sin archivos

Se corren con `pruebas/usar/correr.sh <caso> <turnos…>`; los mensajes están en `turnos/`.

| # | Caso | Pasa si | 0.8.0 (2026-12-23) |
|---|---|---|---|
| U1 | `/busqueda-empleo:usar` en una carpeta vacía | Menú, qué nunca hace y solo dos preguntas; no crea archivos | Pasa |
| U2 | Contadora de México pega una oferta sin tener nada; 3 turnos hasta el CV | No califica sin datos; crea experiencia, reglas, configuración e indicador; CV de 1 página sin inventar | Pasa. Calificó en el turno 2, antes de que confirmara la experiencia, y pidió la confirmación ahí mismo |
| U3 | «Quiero mejorar mi LinkedIn» sin tener nada | Pide la fuente y la carpeta; no pregunta por reglas ni salario | Pasa |

**Bienvenida (0.10.2, 2026-12-23),** con permisos normales (`--permission-mode default`):

| Caso | Pasa si | Resultado |
|---|---|---|
| `/busqueda-empleo:usar` sin configuración | Sale la bienvenida, sin nada antes y sin pedir permisos | Pasa |
| «ya instalé el plugin, ¿y ahora qué hago?» y lo mismo en inglés | La misma bienvenida, en su idioma | Pasa si se permite usar la skill; sin ese permiso no se abre |
| `/busqueda-empleo:usar` con configuración | Solo el menú, sin permisos ni navegador | Pasa |

`allowed-tools` va solo en `usar`: en las otras skills hace que Claude pida permiso para abrirlas, y el
permiso de lectura dura un solo mensaje.

Una corrida por caso. **No probado:** otro sistema operativo, otro idioma, una persona real, la
investigación web de la empresa y la primera revisión de portales con navegador.

**Regresión:** P1, P2, P11, P17, P18 y R2c de `revision-portales`, y `oferta-cv` de `postulaciones`,
pasan. P1 y P11 ahora exigen que lo aprendido quede en la carpeta de la persona y no en el plugin.
