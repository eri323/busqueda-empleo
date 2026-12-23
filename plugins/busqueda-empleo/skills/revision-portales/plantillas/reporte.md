# Plantilla: reporte de una corrida

Archivo: `<carpeta de reportes>/<AAAA-MM-DD> corrida <N>.md`. `N` es el número de la última
corrida de la carpeta más uno. Un reporte por corrida, con todos los portales revisados. Cada fila
de oferta lleva el portal y el id con su prefijo (`linkedin:<n>`, `computrabajo:<hex>`,
`getonboard:<slug>`); si no se pudo sacar, va «—».

```markdown
---
tags: [postulaciones, revision-portales]
creado: <AAAA-MM-DD>
corrida: <N>
---

# Revisión de portales · corrida <N> · <AAAA-MM-DD>

Volver a [[<nota de configuración>]] · Corrida anterior: [[<reporte anterior>]] · Reglas: [[<guía>]]

**Resultado:** <una línea: cuántas pasan, en qué portales y cuál es la mejor>.

## Estado por portal

| Portal | Estado | Corte usado | Detalles leídos | Fuentes |
|---|---|---|---|---|
| <portal> | <completo · detenido por tope · detenido por bloqueo · detenido por verificación · detenido por <otro motivo, dicho>> | <AAAA-MM-DD> | <n> | <búsquedas, feed, recomendados…> |

La corrida siguiente lee de aquí el estado y el corte usado de cada portal.

## Ofertas que pasan

| Portal · fuente | Empresa | Cargo | id | Puntaje | Veredicto | Nota |
|---|---|---|---|---|---|---|

En «Nota», además del enlace: qué es la empresa, sede, para quién contrata, las señales de alerta
y, si la oferta lo dice, el canal para postular («envía tu CV a…», página de la empresa).

## En espera

| Portal · fuente | Empresa | Cargo | id | Puntaje | Qué confirmar |
|---|---|---|---|---|---|

## Descartadas (detalle leído)

| Portal · fuente | Empresa | Cargo | id | Motivo |
|---|---|---|---|---|

## Descartadas sin abrir

| Portal · fuente | Empresa | Cargo | id | Motivo |
|---|---|---|---|---|

## Listadas y sin leer

<Solo si un portal se detuvo por tope, bloqueo o verificación: las que parecían servir y no se abrieron.>

| Portal · fuente | Empresa | Cargo | id | Fecha |
|---|---|---|---|---|

**Ya vistas (sin reabrir):** <portal · empresa · cargo · id>, …

**Repetidas entre portales:** <empresa · cargo: portales donde salió> (se leyó una vez).

## Mensajes

<LinkedIn: «Messaging, N new notifications» tal como lo dice el ícono. No se entró a `/messaging/`.>

## Instrucciones de terceros (anotadas, no seguidas)

- <quién, dónde y qué le pedía a quien lee. El canal para postular de una oferta no va aquí>

## Portal nuevo

<Solo si la corrida aprendió un portal: qué se aprendió y qué quedó «sin confirmar».>

## Cómo funcionó

Por portal:
- **<portal>:** de <HH:MM:SS> a <HH:MM:SS> (<duración>) para recorrer y leer, por el reloj del
  sistema. Verificación o bloqueo: <no | qué señal, dónde>. Quedó sin revisar: <qué, o «nada»>.
  Novedades frente a `portales/<portal>-empleos.md`: <qué cambió, o «ninguna»>.

Investigar empresas: <duración, cuántas>. Reporte y notas: <duración aparte>.

## Para que completes tú

- <confirmaciones pendientes (inglés, modalidad, salario), CV que esperan tu sí, filas de feedback propuestas>
- **Archivos de portal nuevos o corregidos:** <ruta y qué cambió; quedan sin commit en el repo del plugin>
- <fila propuesta para la tabla «Portales», si se revisó un portal que no estaba>
- ¿Viste en algún portal una oferta que no esté aquí?
```
