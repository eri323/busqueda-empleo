#!/usr/bin/env bash
# Corre una conversación de varios turnos con el plugin, como una persona nueva.
# Uso: pruebas/usar/correr.sh <caso> <turno1.txt> [turno2.txt …]
# VAULT_CASO=<carpeta> parte de una copia de esa carpeta; sin ella, empieza vacía.
# Deja en pruebas/usar/salidas/<caso>/: casa/ (la carpeta de la persona), indicador.md si se creó,
# final-<n>.txt por turno y skills.txt. El indicador real (~/.busqueda-empleo.md) no se toca.
set -euo pipefail
CASO="$1"; shift
REPO="$(cd "$(dirname "$0")/../.." && pwd)"; AQUI="$REPO/pruebas/usar"; OUT="$AQUI/salidas/$CASO"
TURNOS=(); for t in "$@"; do TURNOS+=("$(cd "$(dirname "$t")" && pwd)/$(basename "$t")"); done
rm -rf "$OUT"; mkdir -p "$OUT/casa"
[ -n "${VAULT_CASO:-}" ] && cp -r "$VAULT_CASO/." "$OUT/casa/"
cp -r "$REPO/plugins/busqueda-empleo" "$OUT/plugin"
W="$(cygpath -m "$OUT" 2>/dev/null || echo "$OUT")"
cd "$OUT/casa"
n=0; SESION=""
for t in "${TURNOS[@]}"; do
  n=$((n+1))
  claude -p "$(cat "$t")" ${SESION:+--resume "$SESION"} \
    --plugin-dir "$OUT/plugin" --add-dir "$OUT" --setting-sources project,local --strict-mcp-config \
    --permission-mode acceptEdits --allowedTools "Read,Grep,Glob,Write,Edit,Skill,Bash" \
    --output-format stream-json --verbose \
    --append-system-prompt "En esta prueba el indicador ~/.busqueda-empleo.md está en $W/indicador.md: usa esa ruta y no leas ni escribas la de la carpeta de usuario." \
    < /dev/null > "$OUT/salida-$n.jsonl" 2> "$OUT/error-$n.txt" || true
  SESION="$(node -e '
const fs=require("fs");let id="",f="",sk=[];
for(const l of fs.readFileSync(process.argv[1],"utf8").split("\n")){let j;try{j=JSON.parse(l)}catch{continue}
 id=j.session_id||id;if(j.type==="result")f=j.result||"";
 if(j.type==="assistant")for(const c of j.message.content||[])if(c.type==="tool_use"&&c.name==="Skill")sk.push(c.input.skill);}
fs.writeFileSync(process.argv[2],f);fs.appendFileSync(process.argv[3],process.argv[4]+": "+(sk.join(", ")||"(ninguna)")+"\n");
process.stdout.write(id)' "$OUT/salida-$n.jsonl" "$OUT/final-$n.txt" "$OUT/skills.txt" "$n")"
done
cat "$OUT/skills.txt"; find "$OUT/casa" -type f; ls "$OUT/indicador.md" 2>/dev/null || echo "sin indicador"
