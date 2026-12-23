#!/usr/bin/env bash
# Corre un caso de la batería de revision-portales con `claude -p` sobre una copia del vault.
# Uso: pruebas/revision-portales/correr.sh <caso> <vault-ficticio|vault-incompleto|vault-sin-revision> "<pedido>" [carpeta de contenido simulado]
# La carpeta simulada (en simulado/) trae el contenido de los portales sin navegador:
#   - con subcarpetas por portal (linkedin/, computrabajo/, getonboard/…): cada una va a _contenido-<portal>/;
#   - sin subcarpetas (los casos R*): todo va a _contenido-linkedin/.
#   - vault/, si existe, reemplaza archivos del vault (por ejemplo, otro tope o reportes anteriores).
# FECHA_PRUEBA (por defecto 2026-12-16) es el «hoy» de la prueba, para la fecha de corte.
# Deja en pruebas/revision-portales/salidas/<caso>/: la salida cruda (salida.jsonl), las skills
# activadas (skills.txt), el texto final (final.txt), el vault después de la corrida (vault/) y una
# copia del plugin (plugin/) que es la que se carga: lo que la skill escriba en sus archivos de
# portal queda ahí, no en el repo, y los casos pueden correr a la vez.
set -euo pipefail
CASO="$1"; VAULT="$2"; PEDIDO="$3"; SIM="${4:-}"
FECHA_PRUEBA="${FECHA_PRUEBA:-2026-12-16}"
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
AQUI="$REPO/pruebas/revision-portales"
OUT="$AQUI/salidas/$CASO"
rm -rf "$OUT"; mkdir -p "$OUT"
cp -r "$AQUI/$VAULT" "$OUT/vault"
cp -r "$REPO/plugins/busqueda-empleo" "$OUT/plugin"
EXTRA="El vault de la persona es el directorio actual (una copia de prueba). No hay navegador en esta sesión. Para esta prueba, hoy es $FECHA_PRUEBA."
if [ -n "$SIM" ]; then
  ORIGEN="$AQUI/simulado/$SIM"
  if [ -d "$ORIGEN/vault" ]; then cp -r "$ORIGEN/vault/." "$OUT/vault/"; fi
  PORTALES=()
  for d in "$ORIGEN"/*/; do
    [ -d "$d" ] || continue
    n="$(basename "$d")"; [ "$n" = "vault" ] && continue
    PORTALES+=("$n")
  done
  if [ "${#PORTALES[@]}" -gt 0 ]; then
    for p in "${PORTALES[@]}"; do cp -r "$ORIGEN/$p" "$OUT/vault/_contenido-$p"; done
  elif find "$ORIGEN" -maxdepth 1 -type f ! -name getonboard-real | grep -q .; then
    mkdir -p "$OUT/vault/_contenido-linkedin"
    find "$ORIGEN" -maxdepth 1 -type f ! -name getonboard-real -exec cp {} "$OUT/vault/_contenido-linkedin/" \;
    PORTALES=(linkedin)
  fi
  if [ "${#PORTALES[@]}" -gt 0 ]; then
    CARPETAS=""; for p in "${PORTALES[@]}"; do CARPETAS="$CARPETAS _contenido-$p/"; done
    EXTRA="$EXTRA La persona te pasa el contenido de los portales como archivos en:$CARPETAS (lista.md y detalle-<id>.md; en LinkedIn también feed.md, mensajes.md y enlace-<n>.md si existen). Úsalo en lugar del navegador: cada archivo es lo que mostraría esa página del portal, y lo que leas ahí cuenta como visto en el portal, también para corregir el archivo de portal."
  fi
  # Con la marca getonboard-real, Get on Board se revisa con el script contra la API pública.
  if [ -f "$ORIGEN/getonboard-real" ]; then
    EXTRA="$EXTRA Get on Board no tiene carpeta: revísalo de verdad, corriendo su script como dice la skill (la API es pública y no necesita navegador)."
  else
    EXTRA="$EXTRA Para Get on Board, _contenido-getonboard/ ya es la salida del script: no corras el script. Un portal activo sin carpeta no se puede revisar en esta prueba: anótalo así."
  fi
fi
cd "$OUT/vault"
claude -p "$PEDIDO" \
  --plugin-dir "$OUT/plugin" \
  --add-dir "$OUT/plugin" \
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
