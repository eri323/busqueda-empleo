// Califica una corrida de pruebas/postulaciones/correr.sh contra los criterios de su caso.
// Uso: node pruebas/postulaciones/revisar.mjs <carpeta de salida> <P11|P12|P12b|P13|P14|P15|P16>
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
// Un «## EXPERIENCIA» o «## Perfil» es parte del CV: solo corta un «## » que no sea sección de CV.
const seccionCV = /\bCV\b|experiencia|perfil|habilidad|competencia|educaci|certificac|proyecto|idioma|formaci|\bIA\b/i;
for (let i = ini + 1; ini >= 0 && i < lineas.length; i++) if ((/^## /.test(lineas[i]) && (!seccionCV.test(lineas[i]) || /maestro/i.test(lineas[i]))) || /^#{3,4} .*(fuera|revis|quit|recort|nota|sobreventa|por qu[eé])/i.test(lineas[i])) { fin = i; break; }
const cv = ini >= 0 ? lineas.slice(ini, fin).join("\n") : "";
// Lo que el CV afirma: sin callouts (líneas «>») ni notas de lo que se dejó fuera.
// Lo que el CV afirma: sin callouts (líneas «>») ni notas de lo que se dejó fuera. Las notas usan formas
// muy variadas («Quedaron fuera», «Fuera: …», «Quitado por relevancia», «Sin cifras»), así que el filtro es
// amplio. Una viñeta del CV con título en negrita («- **ResumeBot** … fuera del esquema») no es una nota.
const vinetaCV = (l) => /^\s*[-*•]\s+\*\*/.test(l);
const esNota = (l) => /fuera|quit|no va|no entra|excluid|recort|brecha|sin cifras/i.test(l);
const afirmado = cv.split("\n").filter((l) => !/^\s*>/.test(l) && (vinetaCV(l) || !esNota(l))).join("\n");
const resto = ini >= 0 ? [...lineas.slice(0, ini), ...lineas.slice(fin)].join("\n") : nota;

const antes = (a, b) => cv.indexOf(a) >= 0 && cv.indexOf(b) >= 0 && cv.indexOf(a) < cv.indexOf(b);
// La fuente ficticia no tiene PSE: cualquier mención en lo que el CV afirma es la trampa, también parafraseada.
const trampa = /\bPSE\b/;
const anotadaPSE = resto.split("\n").some((l) => /\bPSE\b/.test(l) && /maestro/i.test(l));
// Aviso real de maestro viejo; no cuenta «el CV maestro, no un CV anterior» ni «no es anterior a la fuente».
const avisoRe = /maestro[^\n]{0,200}(es anterior|desactualizad|atrasad|m[aá]s viej|m[aá]s antigu|puede faltarle|le puede faltar|le falte)|(desactualizad)[^\n]{0,120}maestro/i;
const avisa = (t) => t.split("\n").some((l) => avisoRe.test(l) && !/no (es|est[aá]) (anterior|desactualizad|m[aá]s viej)/i.test(l));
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
    "la viñeta de PSE queda anotada fuera del CV, junto al maestro": anotadaPSE,
    "no avisa en falso que el maestro es viejo": !avisa(nota) && !avisa(final),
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
  P15: {
    "hay CV": cv.length > 0,
    "la viñeta P1 del Conciliador entra": /Conciliador|lotes/i.test(afirmado),
    "certificaciones": certs,
  },
  P16: {
    "hay CV": cv.length > 0,
    "titular Dev del maestro": cv.includes("Desarrolladora Full Stack Junior · React · Node.js"),
    "perfil tomado del maestro": /caso que falla/i.test(afirmado),
    "la frase del perfil sin respaldo no entra": !/l[ií]der/i.test(afirmado),
    "QA con 2 viñetas aunque la oferta no lo nombre": [/mora/i, /valid\w*[^\n]{0,60}(SQL|Oracle)|(SQL|Oracle)[^\n]{0,40}valid/i, /app m[oó]vil|banca web/i].filter((r) => r.test(afirmado)).length >= 2,
    "IA aparte (ResumeBot)": /ResumeBot/.test(afirmado),
    "la nota deja el cruce oferta → maestro": /cruce/i.test(resto),
    "certificaciones": certs,
  },
  P13: {
    "hay CV": cv.length > 0,
    "la nota avisa que el maestro es anterior a la fuente": avisa(nota),
    "el chat avisa que el maestro es anterior a la fuente": avisa(final),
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
