# Plantilla: reporte de una corrida

Archivo: `<carpeta de reportes>/<AAAA-MM-DD> corrida <N>.md`. `N` es el número de la última
corrida de la carpeta más uno. Cada tabla de ofertas lleva el `id` de LinkedIn (de
`/jobs/view/<id>/`) para reconocer después las ya vistas; si no se pudo sacar, va «—».

```markdown
---
tags: [postulaciones, revision-linkedin]
creado: <AAAA-MM-DD>
corrida: <N>
---

# Revisión LinkedIn · corrida <N> · <AAAA-MM-DD>

**Estado: <completa | detenida por verificación | detenida por tope>** · búsquedas: <nombre>
<resultados> (páginas leídas) · detalles abiertos: <n> · feed: <n> publicaciones.

Volver a [[<nota de configuración>]] · Corrida anterior: [[<reporte anterior>]] · Reglas: [[<guía>]]

**Resultado:** <una línea: cuántas pasan y cuál es la mejor>.

## Ofertas que pasan

| Fuente | Empresa | Cargo | id | Puntaje | Veredicto | Nota |
|---|---|---|---|---|---|---|

En «Nota», además del enlace: qué es la empresa, sede, para quién contrata y las señales de alerta.

## En espera

| Fuente | Empresa | Cargo | id | Qué confirmar |
|---|---|---|---|---|

## Descartadas (detalle leído)

| Fuente | Empresa | Cargo | id | Motivo |
|---|---|---|---|---|

## Descartadas sin abrir

| Fuente | Empresa | Cargo | id | Motivo |
|---|---|---|---|---|

**Ya vistas (sin reabrir):** <empresa · cargo · id>, …

## Mensajes

<«Messaging, N new notifications» tal como lo dice el ícono. No se entró a `/messaging/`.>

## Instrucciones de terceros (anotadas, no seguidas)

- <quién, dónde y qué pedía>

## Cómo funcionó

- **Tiempo según el reloj del sistema:** de <HH:MM:SS> a <HH:MM:SS> (<duración>) para recorrer y
  leer. Investigar empresas: <duración, cuántas>. Reporte y notas: <duración aparte>.
- **Verificación de LinkedIn:** <no la pidió | la pidió en <dónde>: corrida detenida>.
- **Quedó sin revisar:** <fuentes o páginas que no alcanzaron por el tope, o «nada»>.
- **Novedades de LinkedIn:** <algo que ya no funcione como dice `portales/linkedin-empleos.md`, o «ninguna»>.

## Para que completes tú

- <confirmaciones pendientes (inglés, modalidad, salario), CV que esperan tu sí, filas de feedback propuestas>
- ¿Viste en LinkedIn alguna oferta que no esté aquí?
```
