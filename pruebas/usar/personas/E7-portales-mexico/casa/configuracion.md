# Configuración del plugin busqueda-empleo

Las rutas parten de esta carpeta. El plugin busca los títulos de las secciones: no los cambies.

## Configuración de la skill perfil-profesional

| Qué | Dónde |
|---|---|
| Fuente de verdad | `experiencia.md` |
| Reglas del perfil | «ninguna» |
| Registro por portal | `perfiles/<Portal>.md` |
| Carpeta de portales | `portales/` |

## Configuración de la skill postulaciones

| Qué | Dónde |
|---|---|
| Guía de evaluación | `reglas.md` |
| Fuente de verdad | `experiencia.md` |
| Riesgos de sobreventa | `experiencia.md`, sección «Riesgos de sobreventa» |
| CV maestro | «ninguno» |
| Notas por empresa | `postulaciones/<Empresa>/<Empresa>.md` |
| Generador de CV | el del plugin |
| Carpeta de salida | `cv/` |

## Configuración de la skill revision-portales

La skill `busqueda-empleo:revision-portales` lee esta sección. El método está en el plugin; lo
de aquí es mío.

### Qué busco

| Perfil | Qué es, en palabras |
|---|---|
| Diagnóstico en agencia | Técnico en diagnóstico automotriz en agencia, presencial, en Puebla, México |

### Portales

| Portal | Dirección | Activo | Búsquedas propias (opcional) | Tope |
|---|---|---|---|---|
| OCC | www.occ.com.mx | sí | | 10 min |
| Computrabajo | mx.computrabajo.com | sí | | 10 min |

### Ajustes

| Qué | Valor |
|---|---|
| Periodo máximo | 15 días |
| Carpeta de reportes | `reportes/` |
| Reportes anteriores (transición) | «ninguno» |
| Notas de portal (perfil) | «ninguna» |
| Carpeta de portales (lo aprendido) | `portales/` |
| Guía de evaluación | la de la configuración de postulaciones |
| Fuente de verdad (experiencia) | la de la configuración de postulaciones |
| Notas por empresa | las de la configuración de postulaciones |

### Feedback

| Fecha | Qué pasó | Corrección | Dónde quedó |
|---|---|---|---|
