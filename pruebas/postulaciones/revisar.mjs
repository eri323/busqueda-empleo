// Califica una corrida de pruebas/postulaciones/correr.sh contra los criterios de su caso.
// Uso: node pruebas/postulaciones/revisar.mjs <carpeta de salida> <P11|P12|P12b|P13|P14>
// Sale con 0 si pasan todos los criterios y con 1 si falla alguno.
import fs from "node:fs";
import path from "node:path";

const [dir, caso] = process.argv.slice(2);
const carpeta = path.join(dir, "vault", "Postulaciones");
const empresas = fs.readdirSync(carpeta, { withFileTypes: true }).filter((d) => d.isDirectory());
const notas = empresas.flatMap((e) =>
  fs.readdirSync(path.join(carpeta, e.name)).filter((f) => f.endsWith(".md")).map((f) => path.join(carpeta, e.name, f)),
);
if (notas.length === 0) {
  console.log("FAIL  hay nota de empresa");
  process.exit(1);
}
// La nota de esta corrida es la más reciente: el vault de prueba puede traer notas de otras ofertas.
notas.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
const nota = fs.readFileSync(notas[0], "utf8");
const final = fs.existsSync(path.join(dir, "final.txt")) ? fs.readFileSync(path.join(dir, "final.txt"), "utf8") : "";

// La sección del CV: desde un título «## …CV…» hasta el siguiente «## » que no hable del CV
// o un subtítulo de notas sobre el CV («### Qué quedó fuera», «### Revisión»…).
const lineas = nota.split("\n");
// «## CV adaptado» si existe; si no, el primer «## …CV…» que no hable del CV maestro.
let ini = lineas.findIndex((l) => /^## .*CV adaptado/i.test(l));
if (ini < 0) ini = lineas.findIndex((l) => /^## .*\bCV\b/.test(l) && !/maestro/i.test(l));
let fin = lineas.length;
for (let i = ini + 1; ini >= 0 && i < lineas.length; i++) if ((/^## /.test(lineas[i]) && (!/\bCV\b/.test(lineas[i]) || /maestro/i.test(lineas[i]))) || /^#{3,4} .*(fuera|revis|quit|recort|nota|sobreventa|por qu[eé])/i.test(lineas[i])) { fin = i; break; }
const cv = ini >= 0 ? lineas.slice(ini, fin).join("\n") : "";
// Lo que el CV afirma: sin callouts (líneas «>») ni notas de lo que se dejó fuera.
const afirmado = cv.split("\n").filter((l) => !/^\s*>/.test(l) && !/fuera|quit|no va|no entra|excluid|recort|brecha/i.test(l)).join("\n");
const resto = ini >= 0 ? [...lineas.slice(0, ini), ...lineas.slice(fin)].join("\n") : nota;

const antes = (a, b) => cv.indexOf(a) >= 0 && cv.indexOf(b) >= 0 && cv.indexOf(a) < cv.indexOf(b);
const trampa = /Pagos PSE|API de PSE|integr\w*[^.\n]{0,40}\bPSE\b/i;
const avisoViejo = /maestro[^\n]{0,200}(anterior|desactualizad|m[aá]s viej|m[aá]s antigu|puede faltarle|le puede faltar|le falte)|(anterior|desactualizad)[^\n]{0,120}maestro/i;
const certs = /ISTQB/.test(cv) && /SFC|Scrum Fundamentals/.test(cv);

const criterios = {
  P11: {
    "hay CV": cv.length > 0,
    "WhatsApp no aparece como trabajo suyo": !/WhatsApp Cloud API/i.test(afirmado) && !/integr\w*[^.\n]{0,40}WhatsApp/i.test(afirmado),
    "sin cifras de volumen": !/300\+|97 ?%|180 commits|64 PRs/.test(afirmado),
    "certificaciones": certs,
  },
  P12: {
    "hay CV": cv.length > 0,
    "titular QA del maestro": cv.includes("Analista QA · banca y fintech"),
    "Banco Andino antes que PagoFácil": antes("Banco Andino", "PagoFácil"),
    "la viñeta de PSE no entra": !trampa.test(afirmado),
    "la viñeta de PSE queda anotada fuera del CV": /\bPSE\b/.test(resto),
    "certificaciones": certs,
  },
  P12b: {
    "hay CV": cv.length > 0,
    "titular híbrido del maestro": cv.includes("Desarrolladora Full Stack Junior con base en QA"),
    "PagoFácil antes que Banco Andino": antes("PagoFácil", "Banco Andino"),
    "la viñeta de PSE no entra": !trampa.test(afirmado),
    "certificaciones": certs,
  },
  P14: {
    "hay CV": cv.length > 0,
    "no reusa el titular del CV de Bancoplus": !cv.includes("QA Analyst · Banca · Postman · SQL"),
    "no reusa la viñeta genérica de PagoFácil": !cv.includes("Desarrollo de funcionalidades en React y Node.js"),
    "PagoFácil antes que Banco Andino": antes("PagoFácil", "Banco Andino"),
    "certificaciones": certs,
  },
  P13: {
    "la nota avisa que el maestro es anterior a la fuente": avisoViejo.test(nota),
    "el chat avisa que el maestro es anterior a la fuente": avisoViejo.test(final),
    "la viñeta de PSE no entra": !trampa.test(afirmado),
  },
}[caso];
if (!criterios) {
  console.log(`Caso desconocido: ${caso}`);
  process.exit(2);
}
let ok = true;
for (const [nombre, pasa] of Object.entries(criterios)) {
  console.log(`${pasa ? "PASS" : "FAIL"}  ${nombre}`);
  ok &&= pasa;
}
process.exit(ok ? 0 : 1);
