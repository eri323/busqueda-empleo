#!/usr/bin/env bash
# Corre varias personas a la vez, 6 en paralelo. Uso: pruebas/usar/lote.sh <turnos> <persona>…
cd "$(dirname "$0")"; T="$1"; shift
printf '%s\n' "$@" | xargs -P 6 -I{} bash -c 'c=0; [[ {} == F11* ]] && c=3; CORTE=$c ./simular.sh {} '"$T"' >/dev/null 2>&1; echo "listo {}"'
