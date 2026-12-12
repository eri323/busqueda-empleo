---
actualizado: 2026-12-01
---
# Experiencia de Valentina Ruiz — fuente de verdad

Valentina Ruiz · Medellín, Colombia · valentina.ruiz@example.com · github.com/valeruiz-demo

## 1. Desarrolladora Full Stack — PagoFácil S.A.S. · ago 2026 – actualidad

**Contexto de la empresa (no es trabajo de Valentina):** PagoFácil vende tres productos a
cooperativas de ahorro.

| Producto | Qué hace | Stack |
|---|---|---|
| **Cobros** | Envía recordatorios de pago por WhatsApp Cloud API y lee saldos del core bancario de cada cooperativa | Node.js · Express · PostgreSQL |
| **Portal Asociado** | El asociado consulta su crédito y descarga extractos | React 18 · TypeScript |
| **Conciliador** | Cruza los pagos recibidos contra el extracto del banco | Python · PostgreSQL |

La integración con WhatsApp y con el core la hizo el equipo de plataforma antes de que llegara
Valentina.

**Lo que hizo Valentina (verificado en git):**
- Exportación de extractos en PDF en Portal Asociado: los asociados pedían el extracto por
  correo a soporte, que lo armaba a mano. Valentina hizo la descarga directa desde el portal
  (React + endpoint en Express). Soporte dejó de recibir esas solicitudes.
- Corrigió un bug en Cobros: los recordatorios salían duplicados cuando el job se reiniciaba;
  agregó una llave de idempotencia por cuota.
- Pantalla de historial de pagos en Portal Asociado con filtros por fecha y paginación del lado
  del servidor.
- Volumen: 180 commits y 64 PRs integrados entre agosto y noviembre de 2026.

## 2. Analista QA — Banco Andino (vía TestCorp) · mar 2024 – jul 2026

- Pruebas funcionales y de regresión de la app móvil y la banca web.
- Pruebas de APIs REST con Postman y validación de datos con SQL en Oracle.
- Diseño de casos desde historias de usuario y criterios de aceptación.
- Encontró que el cálculo de intereses de mora redondeaba hacia abajo en cuotas parciales; el
  defecto se corrigió antes de salir a producción.
- Volumen: 300+ casos por ciclo, 97 % de aprobación en el primer intento.

## 3. IA en el trabajo

- Usa GitHub Copilot y Claude Code a diario para desarrollar. El plugin de Claude Code que usa
  en PagoFácil lo creó otra persona del equipo; ella lo usa.
- Construyó por su cuenta **ResumeBot**, un proyecto propio: una API en Node que manda un PDF de
  hoja de vida a la API de OpenAI y devuelve los datos en JSON con un esquema fijo, validado con
  Zod antes de guardarlo.
- Escribe un `CLAUDE.md` por repositorio con las reglas que el agente no debe romper (por ejemplo,
  no tocar migraciones ya aplicadas) y revisa todo el código generado antes del PR.

## 4. Otros proyectos (no relacionados con desarrollo web)

- Bot de trading en Python con backtesting (proyecto personal, sin usuarios).
- App de recetas en Flutter (curso, 2023).
- Diseño gráfico freelance para dos tiendas de ropa (2022).

## 5. Educación y certificaciones

- Tecnóloga en Análisis y Desarrollo de Software — SENA · 2021 – 2023
- Ingeniería de Software en curso — Universidad de Antioquia · 2025 –
- **ISTQB Foundation Level (CTFL)** — 2025, vigente
- **Scrum Fundamentals Certified (SFC)** — 2024
- Curso de Docker (Platzi, 2025) — formación

## 6. Idiomas

Español nativo · inglés B1.

## 7. Riesgos de sobreventa

| No decir | Decir |
|---|---|
| «Integré WhatsApp» o «integré el core bancario» | Lo hizo el equipo de plataforma; ella trabajó en Cobros después |
| «Creé el plugin de Claude Code de la empresa» | Lo usa; lo creó otra persona |
| «Senior» | Junior: un poco más de cuatro meses como desarrolladora |
