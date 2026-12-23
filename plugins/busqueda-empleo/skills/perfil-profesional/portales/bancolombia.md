# Bancolombia — portal de empleo (SAP SuccessFactors)

Revisado: 2026-12-14, con la sesión de una persona en el navegador integrado (`career8.successfactors.com`,
«Puestos vacantes: Mi perfil»). Lo que dice «sin confirmar» se dedujo y no se vio.

## Modelo y audiencia

Portal de **empleo de una sola empresa** (Bancolombia), montado sobre SAP SuccessFactors Recruiting.
El candidato se postula a vacantes y, además, deja un «Perfil de Talento» para que el equipo de
selección le proponga ofertas. Quien lee es el reclutador de Bancolombia y, después, el líder del
equipo. No hay vista pública ni métricas para el candidato (no se ven visitas ni búsquedas).

## Qué pesa y para quién

| Sección | Peso | Por qué |
|---|---|---|
| Mis documentos (Currículum) | Alto | Es el único lugar con contenido libre: la experiencia no tiene campo de descripción. Obligatorio |
| Experiencia laboral externa | Alto | Empresa, cargo, fechas, país, municipio, referencia (nombre y teléfono, obligatorios), liderazgo. Las fechas y el cargo son lo que se verifica contra certificados (sin confirmar) |
| Información académica | Alto | Nivel de escolaridad, especialidad y estado en catálogo. Las vacantes piden «profesional graduado»: probablemente filtra (sin confirmar) |
| Otros conocimientos | Medio | Catálogo cerrado + «Otros» con texto libre; filas ilimitadas. Probablemente es lo que se busca por palabra (sin confirmar) |
| Información adicional | Medio | Disposición a viajar y a trabajar en otro país o municipio (filtro de ubicación probable, sin confirmar) y áreas de interés (texto libre) |
| Información del perfil | Medio | Datos personales y residencia (departamento y municipio): el reclutador ve dónde vive el candidato |
| Idiomas | Bajo–medio | Idioma y nivel en catálogo (se vio «Intermedio») |

## Límites (vistos el 2026-12-14)

- «Otros» en Otros conocimientos: **4.000** caracteres.
- Catálogo de Otros conocimientos: Access, Analítica, Big Data, CEH, Cloud, Contabilidad, Design
  Thinking, Excel, Excel - Macros, Factoring, Finanzas, HTML, Herramientas ofimáticas, Impuestos,
  Indicadores, Java, JavaScript, Leasing, Linux, Marketing Digital, Matlab, Negocios Fiduciarios,
  NIIF, Oracle, Otros, Proyectos, Python, Renta Fija, Renta Variable, Riesgos, SAP, SQL, Seguros,
  Sharepoint, Tarjetas de Crédito, Tesorería, Testing, Tributaria.
- «¿Cómo lo adquiriste?»: se vio «Autoestudio»; las demás opciones, sin confirmar.
- Catálogo de «Especialidad»: sin confirmar si tiene programas de tecnólogo (por ejemplo, Análisis y
  Desarrollo de Software).
- Currículum: DOCX, PDF, imagen o texto (no MSG, PPT ni XLS).
- Fecha final de un trabajo actual: se escribe `31129999`.

## Reglas

- Cada experiencia exige nombre y teléfono de una referencia: son datos de terceros, no se copian a
  notas ni al chat.
- La sección «Puestos solicitados» muestra el estado de cada postulación («Has iniciado tu proceso
  de selección», «En esta oportunidad no fuiste seleccionado»).
- Sin confirmar: si cambiar el currículum del perfil cambia el que ve el reclutador de una
  postulación en curso. Mientras haya un proceso abierto, no se cambia.

## Mecánica en el navegador

- Las secciones vienen plegadas: «Ampliar todas las secciones» las abre sin editar nada.
- Los valores de los campos no salen en el texto de la página; se leen por JS con
  `input[aria-label]` (los combobox guardan el texto de la opción en `value`).
- Los combobox abren un menú con `[role=menuitem]`; Escape lo cierra sin cambiar el valor. Abrir
  «Especialidad» y «¿Cómo lo adquiriste?» por su botón no mostró el menú (sin confirmar por qué).
- Hay un solo «Guardar» al final para todo el perfil.
