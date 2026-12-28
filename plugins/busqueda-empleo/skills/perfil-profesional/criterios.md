# Criterios

Aplican a cualquier portal y persona. Cada `portales/<portal>.md` solo agrega pesos y límites.

## Cómo redacta

Un bloque de texto de perfil tiene esta forma, en este orden:

1. **Contexto:** qué problema resuelve y para quién («resuelvo la derivación de pacientes entre centros de una IPS»).
2. **Cómo:** las herramientas, dentro de la frase, no como lista suelta.
3. **Evidencia:** la cifra exacta con su fuente («120 casos por ciclo»).

El resumen (Acerca de, Overview, perfil profesional) tiene estas partes, en este orden:

1. **Una o dos frases:** qué hace hoy y qué la diferencia. Es lo que se ve antes del corte.
2. **Un párrafo por frente** (por ejemplo desarrollo, QA, IA), cada uno con la forma contexto → cómo → evidencia de arriba. No es una copia de la sección de experiencia: cuenta el problema que resolvió, no el cargo y las fechas.
3. **Lo que ofrece o busca**, y dónde ver la evidencia (portafolio, repo).

Las palabras clave sueltas van en la sección de aptitudes o skills del portal, no en una línea al final del resumen.

Además:
- **Solo lo que la persona sostiene en una entrevista.** Un idioma va a su nivel real: con B1, frases cortas y simples.
- **Localiza, no traduce.** Siglas locales pasan a su equivalente («IPS» → «hospital»). Cargos y aptitudes van con el término estándar que filtran los reclutadores («Software Testing»).
- **Oferta ≠ experiencia.** Lo que se ofrece pero no se ha vendido o hecho se escribe como oferta («ofrezco…»), nunca como historial.
- **Lo importante antes del corte** («ver más», primera línea del overview).
- Cualidades blandas («autónomo», «proactivo», «apasionado», «experto») solo si hay un hecho que las muestre; entonces va el hecho, no el adjetivo.

## Cómo propone

- El texto **completo** y listo para copiar, con el conteo frente al límite del portal.
- Si hay alternativas: máximo tres, una recomendada y por qué.
- Por sección: qué cambia, qué se queda, qué se quita y por qué.
- Lo que falta va entre [corchetes] como pregunta dentro del borrador.
- Preguntas solo de lo que no está en las fuentes. Las contradicciones, en tabla: dato · fuente A · fuente B · cuál usar.
- Una estrategia de más de una sección va en un documento aparte (artifact o nota) y se aprueba completa, en un solo mensaje.
- **Barrido completo antes de hablar.** Se lee todo el perfil y todos sus formularios (campos, límites, catálogos), se compara cada dato con la fuente de verdad y solo entonces se propone. Así no aparecen preguntas nuevas al aplicar.
- **Sección vacía con respaldo en la fuente: se propone.** Aunque el portal la llame opcional (reconocimientos, idiomas, enlaces). Si el logro es del equipo, se propone diciendo que es del equipo; no se descarta por eso. Lo que se deja fuera va en el mensaje a la persona con su motivo, no solo en la nota.
- **Cobertura, con script y antes de proponer.** Que «se leyó todo» no se afirma: se comprueba.
  1. (Los scripts están en `scripts/` de esta skill.) Despliega todo el perfil, corre `scripts/secciones.js` en la página y guarda lo que devuelve, tal cual, en una captura `.txt`.
  2. `node scripts/cobertura.mjs lista --portal <captura> --guia <portal.md> --fuente <experiencia> [--fuente <certificaciones>] --tabla <carpeta de la persona>/<Portal> - cobertura.md`. Crea una fila por cada sección y cada dato.
  3. Llena cada fila: `entra`, `se queda`, `duda`, `queda fuera`, `sin abrir` o `no aplica`, y dónde entra o por qué. Si no es seguro que algo cuente como experiencia, es `duda` y se le pregunta. `queda fuera` es solo lo que una regla suya prohíbe o lo que no tiene fuente.
  4. El mismo comando con `revisar`. Si sale INCOMPLETO, no se propone nada. Si pasa, **lo que imprime va en el mensaje, junto al paquete**.
  5. Con el sí de la persona y antes de aplicar, `revisar --aplicar`: no pasa si queda una duda o algo sin abrir.

  No se quitan filas ni se recorta la captura para que pase. El script ve que falta una fila, no que una decisión esté mal. Si no se puede correr Node, se dice y se arma la tabla a mano. Error real (2026-12-28): se descartó un reconocimiento de equipo y no se abrió un formulario, y las dos cosas quedaron solo en la nota.
- **Un solo paquete.** Tras el barrido del portal, todas las secciones con cambios van juntas en una lista numerada (también campos sueltos: niveles, tipos de empleo, idiomas, enlaces, tech stack). La persona aprueba todo o veta números en un mensaje. Con ese sí se aplica todo de corrido, sin volver a preguntar entre secciones. En el mismo paquete van las preguntas de datos que solo ella tiene (salario, acuerdos de confidencialidad). Errores reales: en Himalayas (2026-12-17) se hicieron unas diez rondas de «¿aplico X?» y la persona lo reclamó.

## Cómo valida

En historias (posts, overviews, el bug que encontró) los detalles de la escena también son datos: cómo lo encontró, qué hizo después, a quién se lo reportó, cómo era el flujo. Si la fuente no los dice, van entre [corchetes] o se cuenta solo lo que la fuente dice.

**Antes de proponer**, cada dato del texto pasa estas tres preguntas:
1. ¿De qué fuente sale? (sus notas, un repositorio, la persona en esta conversación). Sin fuente → corchetes.
2. ¿La fuente conecta el resultado con el trabajo de la persona? Si no → contar lo que hizo y preguntar la causa.
3. ¿Puede ir en público según las reglas de esa persona? (datos de pacientes o clientes, nombres de empresas cliente, números de ticket, NDA). Si no → se generaliza o se quita.

**Después de guardar:** releer la sección en el portal y compararla con el texto aprobado. Si el portal tiene versiones por idioma, verificar cada una.

## Cómo evalúa

| Nota | Significa |
|---|---|
| 0 | Vacío |
| 3 | Tiene algo, pero no ayuda o confunde |
| 5 | Completo pero genérico: podría ser de cualquiera |
| 7 | Específico y con las palabras clave correctas |
| 9 | Además tiene evidencia y se diferencia |
| 10 | Lo anterior y además lleva a la acción (contactar, visitar el portafolio) |

- Notas intermedias solo con una frase que diga entre qué dos niveles está.
- Sin haber leído la sección en el portal, no hay nota.
- La nota global es el promedio ponderado con los pesos de `portales/<portal>.md`, y se dice que es un diagnóstico, no una métrica del portal.
- Cada sección se lee con los ojos de las audiencias de ese portal:
  - reclutador: ¿encuentra en segundos el cargo, las palabras clave y la disponibilidad?
  - líder técnico: ¿ve evidencia de criterio y no solo herramientas?
  - cliente: ¿entiende qué problema le resuelve y por qué confiar?
- Resultados de la estrategia, solo con datos del portal (visitas, búsquedas, contactos). Sin datos, no se atribuye una mejora a un cambio.
