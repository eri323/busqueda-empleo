# Portal que todavía no tiene archivo

Cuando la persona pide revisar un portal sin `<portal>-empleos.md` ni en el plugin ni en su «Carpeta
de portales», la corrida de ese
portal empieza por aprenderlo, con la sesión que la persona dejó iniciada en el navegador
integrado. Aprenderlo no cuenta en el tope: se mide aparte. Después se revisa como cualquier otro.

1. **Lee lo que ya existe.**
   - `${CLAUDE_PLUGIN_ROOT}/skills/perfil-profesional/portales/<portal>.md`, si existe: trata del
     perfil, pero puede decir cómo se entra, cómo se llama cada sección o si hay que iniciar sesión.
   - La nota del portal en la carpeta de la persona (carpeta «Notas de portal» de la configuración).

2. **Consigue la dirección.** En este orden: la columna «Dirección» de la tabla «Portales»; la nota
   del portal; el archivo de `perfil-profesional`. Si no aparece en ninguno, pídela **antes de
   arrancar** (no es una pregunta a mitad de corrida) y no la adivines. En portales con un dominio
   por país, usa el del país de la persona. Si la dirección es una URL de búsqueda ya armada, úsala
   tal cual.

   **Después, la sesión** (2026-12-19): abre esa dirección en el navegador integrado y mira si la
   sesión está iniciada, como dice el paso 7 de «Antes de empezar» en `SKILL.md`. Si pide entrar,
   espera a que la persona inicie sesión, o a que diga que el portal se lee sin ella, antes de
   seguir con el paso 3.

3. **Mira si el portal ofrece un canal público documentado** (una API o un RSS que el propio sitio
   anuncie). Si lo hay, anótalo en el archivo como opción para un script futuro; esta corrida se
   hace con el navegador. No pruebes direcciones internas al azar.

4. **Aprende la búsqueda en el portal real.**
   - Cómo se arma la URL de una búsqueda con palabras, categorías o filtros.
   - Qué filtros hay (remoto, fecha, categoría, país). Un filtro se da por bueno solo comparando lo
     que trae con y sin él: en Computrabajo, `pubdate=7` dio 6 ofertas donde había 26.
   - Cómo se pasa de página.

5. **Lee 1 o 2 detalles** para saber dónde están el id, la fecha con año (o relativa), la
   modalidad, la empresa y cómo se ve una oferta sin nombre de empresa.

6. **Arma el contenido de `<portal>-empleos.md`, en la «Carpeta de portales» de la persona,** con
   las secciones de los demás archivos de portal: «Cómo se lee», «Búsquedas», «Lista», «Detalle»,
   «Empresa» y «Ritmo y bloqueo». Cada dato con la fecha en que se vio y, si aplica, la señal de
   que dejó de servir. Lo que no viste va marcado «sin confirmar»: no completes el archivo con lo
   que crees saber del portal. El archivo se escribe al final, con el reporte: la edición pide el
   permiso de la persona; si no lo da, el texto completo va en el reporte.

7. **Revisa el portal** con ese contenido y la fecha de corte de primera corrida (hoy menos el
   periodo máximo).

8. **Avisa en el reporte.** En «Portal nuevo», qué se aprendió; en «Para que completes tú», que hay
   un archivo de portal nuevo para revisar, con su ruta, y la fila que se propone para la tabla
   «Portales» si el portal no estaba en ella.
