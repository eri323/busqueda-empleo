#!/usr/bin/env bash
# Corre un caso de postulaciones con `claude -p` sobre una copia del vault de prueba.
# Uso: pruebas/postulaciones/correr.sh <caso> <archivo con el pedido> [plugin-dir]
# Deja en pruebas/postulaciones/salidas/<caso>/: salida.jsonl, skills.txt, final.txt y vault/.
set -euo pipefail
CASO="$1"; PEDIDO="$(cat "$2")"
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
PLUGIN="${3:-$REPO/plugins/busqueda-empleo}"
AQUI="$REPO/pruebas/postulaciones"
OUT="$AQUI/salidas/$CASO"
rm -rf "$OUT"; mkdir -p "$OUT"
cp -r "$AQUI/${VAULT_CASO:-vault-cv}" "$OUT/vault"
cd "$OUT/vault"
claude -p "$PEDIDO" \
  --plugin-dir "$PLUGIN" \
  --setting-sources project,local \
  --strict-mcp-config \
  --permission-mode acceptEdits \
  --allowedTools "Read,Grep,Glob,Write,Edit,Skill" \
  --output-format stream-json --verbose \
  --append-system-prompt "El vault de la persona es el directorio actual (una copia de prueba)." \
  < /dev/null > "$OUT/salida.jsonl" 2> "$OUT/error.txt" || true
node -e '
const fs=require("fs");const lines=fs.readFileSync(process.argv[1],"utf8").split("\n").filter(Boolean);
const skills=[];let final="";
for(const l of lines){let j;try{j=JSON.parse(l)}catch{continue}
 if(j.type==="assistant")for(const c of j.message.content||[])if(c.type==="tool_use"&&c.name==="Skill")skills.push(c.input.skill);
 if(j.type==="result")final=j.result||"";}
fs.writeFileSync(process.argv[2],skills.join("\n")+"\n");fs.writeFileSync(process.argv[3],final);
console.log("skills: "+(skills.join(", ")||"(ninguna)"));' "$OUT/salida.jsonl" "$OUT/skills.txt" "$OUT/final.txt"
