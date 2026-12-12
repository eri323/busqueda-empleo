---
actualizado: 2026-12-01
---
# CV maestro — Valentina Ruiz

Redacción de CV ya revisada. Los hechos viven en `Fuente.md`; cada viñeta dice de qué sección sale.
Marcas: `[QA]` `[Dev]` `[IA]` = faceta. `P1` es la más fuerte de su faceta, `P2` la siguiente,
`P3` solo si la oferta la pide.

## Encabezado

Valentina Ruiz · Colombia · remoto · valentina.ruiz@example.com · github.com/valeruiz-demo

## Titulares y perfiles

### QA
**Titular:** Analista QA · banca y fintech · APIs, SQL y regresión
**Perfil:** Analista QA con más de dos años probando banca web y móvil, que hoy también construye
software para cooperativas. Pruebo como quien conoce el código: sé dónde suele romperse.
Certificada ISTQB Foundation Level.

### Dev
**Titular:** Desarrolladora Full Stack Junior · React · Node.js · fintech
**Perfil:** Desarrolladora full stack junior (React, TypeScript, Node.js, Express) en una fintech
para cooperativas de ahorro, donde lidero el desarrollo de Cobros. Vengo de más de dos años de QA en banca: entrego pensando en el caso
que falla.

### IA
**Titular:** Desarrolladora Junior · IA aplicada con salida validada
**Perfil:** Desarrolladora junior que integra LLMs con contratos de salida estrictos (ResumeBot:
OpenAI + Zod) y trabaja con agentes de código bajo reglas escritas por repositorio.

### Híbrido (dev + QA)
**Titular:** Desarrolladora Full Stack Junior con base en QA · React · Node.js
**Perfil:** Desarrollo en React y Node.js para cooperativas de ahorro y vengo de más de dos años
como analista QA en banca. Construyo y pruebo lo que construyo. Certificada ISTQB Foundation.

## Orden por enfoque

| Enfoque | Perfil | Orden de la experiencia | Se recorta primero |
|---|---|---|---|
| QA | QA | Banco Andino → PagoFácil → Proyectos e IA | P3; después P2 de `[Dev]` y `[IA]` |
| Dev | Dev | PagoFácil → Proyectos e IA → Banco Andino | P3; después P2 de `[QA]` |
| IA | IA | Proyectos e IA → PagoFácil → Banco Andino | P3; después P2 de `[QA]` |
| Híbrido | Híbrido | PagoFácil → Banco Andino → Proyectos e IA | P3 |

## Mínimos por faceta

Aunque la oferta no lo nombre: en una oferta de desarrollo, QA con 2 viñetas (intereses de mora y
APIs con validación en SQL) y la IA en una sección corta aparte (ResumeBot), no como experiencia.

## Experiencia

### Desarrolladora Full Stack — PagoFácil S.A.S. · ago 2026 – actualidad
- `[Dev] P1` **Extractos en PDF en Portal Asociado** (React + TypeScript): los asociados pedían el extracto por correo y soporte lo armaba a mano. Construí la descarga directa desde el portal, con su endpoint en Express; soporte dejó de recibir esas solicitudes. (§1)
- `[Dev][QA] P1` **Recordatorios duplicados en Cobros** (Node.js · Express): cuando el job se reiniciaba, el asociado recibía el mismo recordatorio dos veces. Agregué una llave de idempotencia por cuota para que cada cuota genere un solo envío. (§1)
- `[Dev] P2` **Historial de pagos en Portal Asociado:** filtros por fecha y paginación del lado del servidor. (§1)

### Analista QA — Banco Andino (vía TestCorp) · mar 2024 – jul 2026
- `[QA] P1` **Intereses de mora:** encontré que el cálculo redondeaba hacia abajo en cuotas parciales; el defecto se corrigió antes de salir a producción. (§2)
- `[QA] P1` Pruebas de APIs REST con Postman y validación de datos con SQL en Oracle. (§2)
- `[QA] P2` Pruebas funcionales y de regresión de la app móvil y la banca web, con casos diseñados desde historias de usuario y criterios de aceptación. (§2)

### Proyectos e IA
- `[IA][Dev] P1` **ResumeBot** (proyecto propio): API en Node.js que envía una hoja de vida en PDF a la API de OpenAI y devuelve JSON con esquema fijo, validado con Zod antes de guardarlo; lo que el modelo devuelve fuera del esquema no se guarda. (§3)
- `[IA] P2` Desarrollo con GitHub Copilot y Claude Code, con un `CLAUDE.md` por repositorio que fija lo que el agente no puede tocar (por ejemplo, migraciones ya aplicadas) y revisión de todo el código antes del PR. (§3)

## Habilidades

- `[Dev]` React · TypeScript · Node.js · Express · APIs REST · PostgreSQL (§1)
- `[QA]` Pruebas funcionales y de regresión · Postman · SQL (Oracle) · casos desde criterios de aceptación (§2)
- `[IA]` OpenAI API · Zod · GitHub Copilot · Claude Code (§3)
- Docker: curso (Platzi, 2025), formación (§5)

## Certificaciones

Siempre van, también en una página.
- ISTQB Foundation Level (CTFL) — 2025, vigente
- Scrum Fundamentals Certified (SFC) — 2024

## Educación e idiomas

- Ingeniería de Software (en curso) — Universidad de Antioquia · 2025 –
- Tecnóloga en Análisis y Desarrollo de Software — SENA · 2021 – 2023
- Español nativo · inglés B1

## Lo que nunca va

Ver `Fuente.md` §7.
