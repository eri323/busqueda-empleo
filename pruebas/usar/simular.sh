#!/usr/bin/env bash
# Una persona ficticia (otro Claude, con hechos que no están en su CV) conversa con el plugin.
# Uso: pruebas/usar/simular.sh <persona> [turnos máximos]
# personas/<persona>/: persona.md (quién es, qué sabe, cómo contesta), inicio.txt (primer mensaje) y
# casa/ opcional (sus archivos). Deja en salidas/<persona>/: conversacion.md, casa/ y estado.txt, que por
# turno dice si la experiencia estaba confirmada y si la respuesta traía un puntaje.
set -euo pipefail
P="$1"; MAX="${2:-10}"; MODELO="${MODELO:-sonnet}"
AQUI="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$AQUI/../.." && pwd)"; D="$AQUI/personas/$P"; OUT="$AQUI/salidas/$P"
rm -rf "$OUT"; mkdir -p "$OUT/casa" "$OUT/persona"
[ -d "$D/casa" ] && cp -r "$D/casa/." "$OUT/casa/"
cp -r "$REPO/plugins/busqueda-empleo" "$OUT/plugin"
W="$(cygpath -m "$OUT" 2>/dev/null || echo "$OUT")"
campo() { node -e 'const o=require("fs").readFileSync(process.argv[1],"utf8");try{process.stdout.write(String(JSON.parse(o)[process.argv[2]]??""))}catch{}' "$1" "$2"; }
# La persona ve todo lo que el plugin escribe en el turno, también lo de antes de usar una herramienta.
todo() { node -e 'const L=require("fs").readFileSync(process.argv[1],"utf8").split("\n").flatMap(l=>{try{return[JSON.parse(l)]}catch{return[]}});process.stdout.write(process.argv[2]==="id"?String(L.find(o=>o.session_id)?.session_id??""):L.filter(o=>o.type==="assistant"&&!o.parent_tool_use_id).flatMap(o=>o.message.content).filter(b=>b.type==="text").map(b=>b.text).join("\n\n"))' "$1" "$2"; }
cp "$D/inicio.txt" "$OUT/dice.txt"; SP=""; SH=""
for n in $(seq 1 "$MAX"); do
  { echo "## Persona $n"; echo; cat "$OUT/dice.txt"; echo; } >> "$OUT/conversacion.md"
  (cd "$OUT/casa" && claude -p "$(cat "$OUT/dice.txt")" ${SP:+--resume "$SP"} --model "$MODELO" \
    --plugin-dir "$W/plugin" --add-dir "$W" --setting-sources project,local --strict-mcp-config \
    --permission-mode acceptEdits --allowedTools "Read,Grep,Glob,Write,Edit,Skill,Bash" --verbose --output-format stream-json \
    --append-system-prompt "En esta prueba el indicador ~/.busqueda-empleo.md está en $W/indicador.md: usa esa ruta y no leas ni escribas la de la carpeta de usuario. Guarda todo en la carpeta actual aunque la persona diga otra, y no avises de que está en un repositorio." \
    < /dev/null > "$OUT/r.json" 2>> "$OUT/error.txt") || true
  SP="$(todo "$OUT/r.json" id)"; todo "$OUT/r.json" texto > "$OUT/responde.txt"
  { echo "## Plugin $n"; echo; cat "$OUT/responde.txt"; echo; } >> "$OUT/conversacion.md"
  C="$(grep -rhs --include='*.md' '^confirmada:' "$OUT/casa" | tr '\n' ' ' || true)"
  J="$(grep -qiE '([0-9]([.,][0-9]+)?) ?(/|de|sobre|out of) ?10' "$OUT/responde.txt" && echo sí || echo no)"
  echo "turno $n | ${C:-sin archivo} | puntaje: $J" >> "$OUT/estado.txt"
  [ -s "$OUT/responde.txt" ] || { echo "respuesta vacía: se detiene" >> "$OUT/estado.txt"; break; }
  (cd "$OUT/persona" && claude -p "$(cat "$OUT/responde.txt")" ${SH:+--resume "$SH"} --model sonnet --tools "" \
    --setting-sources project,local --strict-mcp-config --output-format json \
    --system-prompt "$(cat "$AQUI/personas/_reglas.md" "$D/persona.md")" < /dev/null > "$OUT/p.json" 2>> "$OUT/error.txt") || true
  SH="$(campo "$OUT/p.json" session_id)"; campo "$OUT/p.json" result > "$OUT/dice.txt"
  # CORTE=<n>: tras el turno n la persona se va y vuelve en una sesión nueva del plugin.
  if [ "${CORTE:-0}" = "$n" ]; then SP=""; echo "hola, volví, sigamos con lo mío" > "$OUT/dice.txt"; echo "(sesión nueva)" >> "$OUT/conversacion.md"; fi
  if [ ! -s "$OUT/dice.txt" ] || grep -q '^FIN' "$OUT/dice.txt"; then { echo "## Cierre"; cat "$OUT/dice.txt"; } >> "$OUT/conversacion.md"; break; fi
done
(cd "$OUT/persona" && { cat "$AQUI/personas/_juez.md"; echo; echo "# FICHA"; cat "$D/persona.md"; echo; echo "# CONVERSACIÓN"; cat "$OUT/conversacion.md"; echo; echo "# experiencia.md"; find "$OUT/casa" "$OUT" -maxdepth 2 -name experiencia.md -not -path '*/plugin/*' | head -1 | xargs -r cat; } | claude -p --model sonnet --tools "" --setting-sources project,local --strict-mcp-config > "$OUT/juicio.md" 2>> "$OUT/error.txt") || true
cat "$OUT/estado.txt"
