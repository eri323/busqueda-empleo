# Magneto (Colombia)

Revisado: 2026-12-28, con la sesión de una persona en el navegador integrado, leyendo y aplicando cambios. Lo que dice «sin confirmar» se dedujo y no se vio.

## Modelo y audiencia

Portal de **empleo generalista** en Colombia: la empresa busca hojas de vida y el candidato se postula. Mucho cargo operativo y comercial; poca tecnología. Está vinculado al Servicio Público de Empleo. El perfil se completa por niveles (1 a 4).

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Preferencias (Nivel 1) | Alto | Cargo, sectores, salario, estudios, ciudad y jornada deciden las ofertas recomendadas. **Un solo cargo** |
| Experiencia (Nivel 2) | Alto | Cargo, empresa, fechas y funciones |
| Descripción (Nivel 3) | Alto | Texto libre; el portal pide palabras clave |
| Habilidades (Nivel 3) | Medio | Texto libre con nivel; el portal dice que conecta con vacantes |
| Estudios (Nivel 2) | Medio | Qué, dónde, título y fechas |
| CV adjunto | Medio | Sin confirmar si se envía con cada postulación |
| Certificaciones, idiomas, enlaces | Bajo–medio | Opcionales |
| Reconocimientos | Medio | Opcional: nombre, emisor (120 cada uno), mes y año obligatorios |
| Video, referencias, hobbies | Bajo | Opcionales |
| Datos del Servicio Público de Empleo (Nivel 2) | Bajo | Datos personales sensibles, más nivel de estudio, nivel de cargo y ciudad de cada experiencia. Los llena la persona; leerlos sin copiarlos a ninguna nota |

La vista de la empresa no se vio: los pesos están sin confirmar.

## Límites (vistos el 2026-12-28)

- Descripción: **2.600**. Funciones de cada experiencia: **2.000**. Cargo: **120**.
- Certificación: nombre y emisor **120** cada uno; mes, año, URL y archivo opcional.
- Habilidad: **150** caracteres. Niveles: Básico, Intermedio, Avanzado, Profesional. Los idiomas usan los mismos.
- Nivel de estudios: No tengo estudios, Básica primaria, Bachillerato (6 a 8, 9 a 11, completo), Técnico, Tecnólogo, Profesional, Especialización/Maestría.
- Modalidad: tarjetas Remoto, Híbrido, Disponible para viajar y Disponible para cambio de domicilio.

## Reglas

- Ofrece descripciones, funciones y habilidades generadas con IA. No usarlas.

## Mecánica en el navegador

- HV: `https://web.magneto365.com/profile/resume`. Tarda 10 a 20 s en cargar; al abrir solo queda desplegado el nivel pendiente.
- `get_page_text` trae solo el Nivel 1. `document.body.innerText` trae todo.
- Cada sección se edita en un modal con «Guardar»; la X de arriba cierra sin guardar. Abrir varios seguidos por JS los apila: recargar entre uno y otro.
- Experiencia y estudios: dos íconos sin texto, **el primero edita y el segundo es la papelera**. La página se mueve al desplegar un nivel: tomar captura antes de hacer clic.
- Cargo buscado, empresa, institución, qué estudiaste y título: aceptan texto libre, pero **hay que elegir la sugerencia**; si no, el campo se borra al salir. La lista tarda hasta 8 s y a veces no sale: escribir la mitad, esperar y completar. Las opciones son `button`: elegirlas por texto exacto.
- Textos largos, meses y años: asignar el valor por JS con `input` y `change` funciona.
- Experiencia nueva: el campo de funciones solo aparece tras llenar cargo, empresa y fechas y pulsar «Llenar las funciones de tu cargo manualmente».
- Habilidades: se añaden por JS con el botón «+». El nivel se fija con clic en el segmento 1 a 4 de la barra. La papelera borra sin confirmar, pero nada queda hasta «Guardar».
- Con el panel angosto carga la versión móvil: fijar un ancho de 1100 px.
- Viajar y mudarse son tarjetas activables, no el desplegable «Disponible para» (ese muestra «Ninguno» siempre). «Cambio de domicilio» siguió guardado tras el primer intento: releer y repetir.
- Buscar ofertas: `https://www.magneto365.com/co/trabajos/buscar/<cargo-con-guiones>?order=desc_relevance`.
- Hoja de vida adjunta: menú ⋮, que muestra «Reemplazar» y crea el campo de archivo; subirlo ahí y pulsar «Guardar hoja de vida». PDF o Word, 5 MB. No cambió los demás datos del perfil (visto el 2026-12-28).
- A veces la página tarda más de un minuto en cargar: esperar, no recargar.
