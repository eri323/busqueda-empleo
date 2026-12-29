# Dónde están los datos de la persona (común a todas las skills del plugin)

Las rutas `shared/…` y `skills/…` parten de la carpeta del plugin: la misma de donde leíste este archivo.

El plugin trae el método. Los datos de cada persona viven en una carpeta suya: una carpeta normal, un
vault de Obsidian o una carpeta sincronizada. Donde una skill dice «vault», es esa carpeta.

## Cómo se le habla a la persona

En todas las skills, también en el primer mensaje si ya escribió algo:

- **Su trato:** si escribe de usted, de usted; si vosea, de vos; si tutea, de tú. Si no se nota, tú. Si cambia o se
  nota después, se sigue el suyo desde ahí. Antes de enviar cada mensaje, revisa que los verbos vayan todos en ese
  trato, sin mezclar:
  - vos («podés», «mirá», «dejalo»): «contame», «¿cómo te llamás?», «postulate»; no «cuéntame» ni «tú hiciste».
  - usted: «cuénteme», «¿cómo se llama?», «postúlese».
- **Sus palabras:** el documento se llama como ella lo llama (CV, currículum, hoja de vida); si no lo ha dicho, «CV».
  Igual con el cargo, el sueldo y el contrato: los términos de su país.
- **Su largo:** a quien contesta corto se le escribe corto. Sin palabras técnicas (plugin, skill, ruta, Markdown)
  para quien no las usa.

## Cómo se encuentra

En este orden, y se detiene en el primero que aparezca:

1. **Lo que diga la persona** en el mensaje.
2. **La carpeta actual:** un archivo con un título «Configuración de la skill …» o un
   `configuracion.md` de este plugin. Se busca solo por ese título en los `.md`; no se lee toda la carpeta.
3. **El indicador `~/.busqueda-empleo.md`,** en la carpeta de usuario del equipo. Una fila por persona:

   ```markdown
   # Plugin busqueda-empleo: dónde está cada persona

   | Persona | Carpeta | Archivos de configuración |
   |---|---|---|
   | <nombre> (principal) | <ruta absoluta> | configuracion.md |
   ```

   La fila «(principal)» es la de quien usa el equipo. Si el pedido es para otra persona, se usa la
   suya. **Nunca se usan los datos de una persona para otra.** Los archivos de configuración son rutas
   dentro de «Carpeta» y pueden ser varios, separados por ` · `.

Las rutas de la configuración que no son absolutas parten de esa carpeta. Si una ruta no existe, se
dice cuál y se pide la nueva: no se crea otro archivo vacío en su lugar.

Si falta la sección de una skill pero otra ya dice dónde está la fuente de verdad o la guía, se usa
esa: no se le pregunta dos veces a la persona.

## Qué necesita cada skill

| Skill | Obligatorio | Opcional |
|---|---|---|
| `perfil-profesional` | Fuente de verdad (experiencia) | Reglas del perfil (privacidad, temas vetados) |
| `postulaciones` | Fuente de verdad, guía de evaluación (reglas), carpeta de notas por empresa | CV maestro, generador propio, carpeta de salida, riesgos de sobreventa |
| `revision-portales` | Lo de `postulaciones`, «Qué busco» y carpeta de reportes | Portales, topes, carpeta de portales |

**Sin confirmar es como si faltara.** Si la experiencia o las reglas dicen `confirmada: no`, no se califica,
no se redacta y no se revisa nada: se retoma `shared/entrevista.md` donde quedó.

**Antes de usar la experiencia, ábrela en esta conversación.** Vale igual para lo ya hecho: si el archivo no
está, está vacío o está dañado, no se repiten puntajes, veredictos, textos ni CV guardados en notas anteriores,
ni se dice «el que ya tenías». Lo primero del mensaje es qué pasó; las notas se conservan. Si el archivo se movió,
se pide la ruta; si no, se vuelve a confirmar la experiencia con `shared/entrevista.md`, usando lo que quede solo
como punto de partida para preguntar. Está dañado si lo creó el plugin (tiene la forma de la plantilla) y le falta
la línea `confirmada:`, o si termina cortado. Un archivo dañado no es «uno que la persona ya mantenía».

**Si falta algo obligatorio, no termines ahí:** di qué falta, para qué sirve y ofrece prepararlo ahora
con `shared/primeros-pasos.md`. Si la persona acepta, se crea solo eso y se
retoma lo que había pedido. Si no acepta, no se inventa el dato ni la regla.

En una corrida sin nadie que responda, se dice qué falta y se detiene.

## Lo aprendido de cada portal

El plugin trae un archivo base por portal: cómo se lee, sus filtros y sus límites. Es conocimiento
general, sirve a cualquiera y **no lleva datos de ninguna persona**. Lo que se aprende al usarlo se
escribe en la «Carpeta de portales» de la configuración; si no se dice otra, `portales/` dentro de la
carpeta de la persona. No se escribe en la carpeta del plugin, porque se reemplaza al actualizar.

- **Al leer un portal:** primero el archivo base del plugin y después el de la carpeta de portales, si
  existe. Si se contradicen, manda lo que tenga la fecha más reciente.
- **Al escribir:** un portal con archivo base lleva en la carpeta de portales solo lo nuevo o lo
  corregido. Un portal que el plugin no trae lleva ahí su archivo completo.
- **Nombres:** `<portal>.md` para perfiles y `<portal>-empleos.md` para ofertas.
- **Si la carpeta de portales es la del propio plugin** (quien lo mantiene, en su repositorio), se
  corrige el archivo base directamente.
