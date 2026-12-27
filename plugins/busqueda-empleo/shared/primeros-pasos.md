# Primeros pasos: crear lo que le falta a la persona

Las rutas `shared/…` y `skills/…` parten de la carpeta del plugin: la misma de donde leíste este archivo.

Se crea **solo lo que necesita lo que pidió**. Quien quiere mejorar su perfil no tiene que responder
por salario ni por portales. Se pregunta por partes cortas, y lo que ya dijo no se vuelve a preguntar.

## 1. La carpeta

- Si no la ha dicho, propón `Documentos/Busqueda de empleo` y espera su respuesta.
- Mira si ya existe y qué tiene. Nunca sobrescribas un archivo: si ya hay una nota de experiencia que la
  persona mantiene, se usa esa y la configuración apunta a ella. Un CV sirve para empezar la
  entrevista, no como fuente.
- Si la carpeta está dentro de un repositorio de código, avísale: son datos personales y podrían
  terminar publicados.

## 2. La experiencia (siempre, y primero)

Es la fuente de verdad: lo que no esté ahí no entra en un perfil ni en un CV. Sale de una entrevista,
aunque la persona traiga un CV. Sigue `shared/entrevista.md` completo y escribe el resultado con
la forma de `shared/plantillas/experiencia.md`, en el idioma de la persona, títulos incluidos. La línea
`confirmada:` no se traduce.

**Nada de lo que sigue arranca hasta que la persona confirme su experiencia** (`shared/entrevista.md`,
«El freno»). Las reglas se preguntan después, no en el mismo mensaje.

## 3. Las reglas (solo para evaluar ofertas o revisar portales)

Son las decisiones de la persona. No se copian de otra ni se suponen. Con la experiencia ya confirmada,
di que ahora faltan sus reglas y pregunta en dos mensajes:

1. Qué cargos busca · desde qué país y ciudad trabajaría · modalidad que acepta · salario mínimo con
   moneda y periodo, y si uno menor descarta o solo avisa.
2. Idiomas con su nivel real · tipo de contrato · qué la haría rechazar una oferta aunque lo demás
   sirva · cómo quiere el CV (páginas, foto o no, idioma).

Con eso llena `shared/plantillas/reglas.md`. Lo que no quiso responder queda como
«no descarta: preguntar». Si no sabe la cifra y dice «el mínimo legal» o «el de convenio», se anota así y se busca
el monto vigente; si no se puede comprobar, se dice y va a «preguntar», sin inventarlo. El puntaje no se pregunta: rige `shared/puntaje.md`,
y se le dice que lo puede cambiar.

Muestra las reglas como quedaron, **separando lo que dijo la persona de lo que propones tú** (por ejemplo,
«los años no descartan», «la edad que pide la oferta solo avisa»), y espera su sí antes de calificar nada: en el archivo, `confirmada: no`
pasa a la fecha.

## 4. Qué busco y portales (solo para revisar portales)

- «Qué busco» sale de las reglas: propónlo y que lo confirme.
- Pregunta qué portales usa. Ofrece los que el plugin ya conoce **y que sirven en su país**; cualquier
  otro se aprende en la primera corrida.
- Agrega a su configuración la sección de
  `skills/revision-portales/plantillas/configuracion.md`.
- Di con qué navegador se leen (el integrado por defecto, o el del computador) y cómo conservar la sesión:
  `shared/navegador.md`.
- Avisa antes de la primera corrida: leer un portal con el navegador puede ir contra sus condiciones de
  uso, y el riesgo es de su cuenta. Es su decisión.

## 5. Dejarlo guardado

Esto se hace apenas haya carpeta y nombre, no al final: así una entrevista cortada se puede retomar.

1. Escribe `configuracion.md` en la carpeta con
   `shared/plantillas/configuracion.md`.
2. Escribe o actualiza `~/.busqueda-empleo.md` (formato en `shared/configuracion.md`). Si ya existe,
   agrega la fila sin tocar las demás. Si no se puede escribir, dilo: la configuración servirá solo
   al abrir Claude en esa carpeta.
3. Di en una línea qué archivos quedaron y dónde, y **sigue con lo que la persona había pedido**.

Si la conversación se corta, lo escrito sirve: la próxima vez se retoma desde lo que falte, sin
repetir preguntas ya contestadas.
