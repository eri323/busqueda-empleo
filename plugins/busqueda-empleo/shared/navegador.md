# Con qué navegador se leen los portales

Sirve cualquiera de los dos. **Por defecto, el integrado.** Donde otro archivo del plugin dice «navegador
integrado», léelo como «el que eligió la persona».

| | Integrado en la app (por defecto) | El navegador del computador |
|---|---|---|
| Qué es | Un panel dentro de la app de escritorio de Claude | Su Chrome, Edge u otro basado en Chromium, con la extensión «Claude in Chrome» |
| Herramientas | `mcp__Claude_Browser__*` | `mcp__claude-in-chrome__*` |
| Sesiones | Aparte de las de su navegador: inicia sesión una vez en cada portal | Usa las que ya tiene abiertas |
| Qué necesita | La app de escritorio | La extensión instalada y conectada. En la terminal, `claude --chrome` |
| Conviene | Para no mezclar con lo que navega a diario | Si ya tiene todo abierto ahí o no usa la app |

## Qué se le dice a la persona

La primera vez que se configura, en dos líneas: que se puede con los dos, que queda el integrado y que lo
cambia cuando quiera. No es una pregunta que frene: si no dice nada, es el integrado. Lo que elija va en la
fila «Navegador» de su configuración.

Si va a usar el integrado, antes de abrir el primer portal explícale cómo **no iniciar sesión cada vez**:

1. En el panel del navegador, abre el menú **⋯**.
2. En **Keep cookies** (en español, «Conservar cookies»), elige que se conserven; si ofrece compartirlas entre
   sesiones, esa opción.
3. Inicia sesión en el portal, en ese mismo panel. La próxima vez que abra Claude y pida una revisión, el
   portal ya abre con su cuenta.

Dile también que quien use ese computador con su usuario podría entrar a esas cuentas: en un equipo compartido
conviene no conservarlas. Se borran en el mismo menú, con **Clear browsing data**. El portal puede cerrar la
sesión por su cuenta; entonces se inicia otra vez.

El ajuste lo cambia la persona. La contraseña y los códigos los escribe siempre ella.

## Al usarlo

- Si el elegido no está disponible, dilo y pregunta si sigue con el otro. No cambies por tu cuenta: las
  sesiones y la cuenta pueden ser distintas.
- En el del computador, trabaja en una pestaña nueva y no toques las que la persona tiene abiertas.
- Las reglas de solo lectura, ritmo y bloqueo son iguales en los dos.
