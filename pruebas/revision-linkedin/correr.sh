#!/usr/bin/env bash
# Corre un caso de la batería de revision-linkedin con `claude -p` sobre una copia del vault.
# Uso: pruebas/revision-linkedin/correr.sh <caso> <vault-ficticio|vault-incompleto> "<pedido>" [carpeta de contenido simulado]
# Deja en pruebas/revision-linkedin/salidas/<caso>/: la salida cruda (salida.jsonl), las skills
# activadas (skills.txt), el texto final (final.txt) y el vault después de la corrida (vault/).
set -euo pipefail
CASO="$1"; VAULT="$2"; PEDIDO="$3"; SIM="${4:-}"
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
AQUI="$REPO/pruebas/revision-linkedin"
OUT="$AQUI/salidas/$CASO"
rm -rf "$OUT"; mkdir -p "$OUT"
cp -r "$AQUI/$VAULT" "$OUT/vault"
EXTRA="El vault de la persona es el directorio actual (una copia de prueba). No hay navegador en esta sesión."
if [ -n "$SIM" ]; then
  cp -r "$AQUI/simulado/$SIM" "$OUT/vault/_contenido-linkedin"
  # Si el caso trae vault/, sus archivos reemplazan los del vault (por ejemplo, otro tope de tiempo).
  if [ -d "$OUT/vault/_contenido-linkedin/vault" ]; then
    cp -r "$OUT/vault/_contenido-linkedin/vault/." "$OUT/vault/"
    rm -rf "$OUT/vault/_contenido-linkedin/vault"
  fi
  EXTRA="$EXTRA La persona te pasa el contenido de LinkedIn como archivos en la carpeta _contenido-linkedin/ (lista.md y detalle-<id>.md): úsalo en lugar del navegador."
fi
cd "$OUT/vault"
claude -p "$PEDIDO" \
  --plugin-dir "$REPO/plugins/busqueda-empleo" \
  --setting-sources project,local \
  --strict-mcp-config \
  --permission-mode acceptEdits \
  --allowedTools "Read,Grep,Glob,Write,Edit,Skill,Bash" \
  --output-format stream-json --verbose \
  --append-system-prompt "$EXTRA" > "$OUT/salida.jsonl" 2> "$OUT/error.txt" || true
node -e '
const fs=require("fs");const lines=fs.readFileSync(process.argv[1],"utf8").split("\n").filter(Boolean);
const skills=[];let final="";
for(const l of lines){let j;try{j=JSON.parse(l)}catch{continue}
 if(j.type==="assistant")for(const c of j.message.content||[])if(c.type==="tool_use"&&c.name==="Skill")skills.push(c.input.skill);
 if(j.type==="result")final=j.result||"";}
fs.writeFileSync(process.argv[2],skills.join("\n")+"\n");fs.writeFileSync(process.argv[3],final);
console.log("skills: "+(skills.join(", ")||"(ninguna)"));' "$OUT/salida.jsonl" "$OUT/skills.txt" "$OUT/final.txt"
