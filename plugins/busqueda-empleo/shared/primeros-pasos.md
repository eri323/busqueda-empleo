# Primeros pasos: crear lo que le falta a la persona

Las rutas `shared/…` y `skills/…` parten de la carpeta del plugin: la misma de donde leíste este archivo.

Se crea **solo lo que necesita lo que pidió**. Quien quiere mejorar su perfil no tiene que responder
por salario ni por portales. Se pregunta por partes cortas, y lo que ya dijo no se vuelve a preguntar.

## 1. La carpeta

- Si no la ha dicho, propón `Documentos/Busqueda de empleo` y espera su respuesta.
- Mira si ya existe y qué tiene. Nunca sobrescribas un archivo: si ya hay uno que sirve (una hoja de
  vida, una nota de experiencia), se usa ese y la configuración apunta a él.
- Si la carpeta está dentro de un repositorio de código, avísale: son datos personales y podrían
  terminar publicados.

## 2. La experiencia (siempre)

Es la fuente de verdad: lo que no esté ahí no entra en un perfil ni en un CV.

1. **Pregunta qué tiene ya:** un CV (PDF o Word), el PDF de su perfil de LinkedIn («Más → Guardar en
   PDF»), notas, un portafolio, o nada. Un archivo suyo ahorra casi toda la entrevista.
2. **Saca los hechos** a `shared/plantillas/experiencia.md`. Lo que no se
   entiende o se contradice queda entre [corchetes].
3. **Entrevista solo por lo que falta,** máximo 3 preguntas por mensaje. Por cada trabajo: qué hacía
   el producto o la empresa, qué problema había, qué hizo **ella** y no el equipo, y qué cambió. Una
   cifra se anota solo si la persona la da. Sin experiencia laboral también se puede: estudios,
   prácticas, voluntariado y proyectos, contados como lo que son.
4. **Muestra el resultado y pide que lo confirme** antes de usarlo. Un CV viejo puede tener errores o
   exageraciones: pregunta por lo que no podría defender en una entrevista y anótalo en «Riesgos de
   sobreventa».

## 3. Las reglas (solo para evaluar ofertas o revisar portales)

Son las decisiones de la persona. No se copian de otra ni se suponen. Pregunta en dos mensajes:

1. Qué cargos busca · desde qué país y ciudad trabajaría · modalidad que acepta · salario mínimo con
   moneda y periodo, y si uno menor descarta o solo avisa.
2. Idiomas con su nivel real · tipo de contrato · qué la haría rechazar una oferta aunque lo demás
   sirva · cómo quiere el CV (páginas, foto o no, idioma).

Con eso llena `shared/plantillas/reglas.md`. Lo que no quiso responder queda como
«no descarta: preguntar». El puntaje no se pregunta: rige `shared/puntaje.md`,
y se le dice que lo puede cambiar.

## 4. Qué busco y portales (solo para revisar portales)

- «Qué busco» sale de las reglas: propónlo y que lo confirme.
- Pregunta qué portales usa. Ofrece los que el plugin ya conoce **y que sirven en su país**; cualquier
  otro se aprende en la primera corrida.
- Agrega a su configuración la sección de
  `skills/revision-portales/plantillas/configuracion.md`.
- Avisa antes de la primera corrida: leer un portal con el navegador puede ir contra sus condiciones de
  uso, y el riesgo es de su cuenta. Es su decisión.

## 5. Dejarlo guardado

1. Escribe `configuracion.md` en la carpeta con
   `shared/plantillas/configuracion.md`.
2. Escribe o actualiza `~/.busqueda-empleo.md` (formato en `shared/configuracion.md`). Si ya existe,
   agrega la fila sin tocar las demás. Si no se puede escribir, dilo: la configuración servirá solo
   al abrir Claude en esa carpeta.
3. Di en una línea qué archivos quedaron y dónde, y **sigue con lo que la persona había pedido**.

Si la conversación se corta, lo escrito sirve: la próxima vez se retoma desde lo que falte.
