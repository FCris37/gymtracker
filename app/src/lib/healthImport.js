// Importacion de calorias desde Apple Salud (donde las escribe Yazio) mediante un atajo de iPhone.
// El atajo copia al portapapeles un texto asi:
//   GYMTRACKER
//   2026-12-02T08:31:00+01:00;350
//   2026-12-02T14:05:00+01:00;612,5
// Una linea por cada muestra de "Energia alimentaria". Aqui se suman por dia.

export const SHORTCUT_NAME = "GymTracker";
export const SHORTCUT_URL = "shortcuts://run-shortcut?name=" + encodeURIComponent(SHORTCUT_NAME);

// "1.234,5 kcal" -> 1234.5 ; "350" -> 350 ; "612.5" -> 612.5
export function parseNumber(s) {
  let t = String(s).replace(/[^\d.,-]/g, "");
  if (!t) return NaN;
  const lastComma = t.lastIndexOf(","), lastDot = t.lastIndexOf(".");
  if (lastComma > lastDot) t = t.replace(/\./g, "").replace(",", ".");
  else if (lastDot > lastComma && lastComma >= 0) t = t.replace(/,/g, "");
  else if (lastComma < 0 && /^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  return parseFloat(t);
}

// Devuelve la fecha local AAAA-MM-DD de la muestra
function parseDay(s) {
  const t = s.trim();
  const iso = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const dmy = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/);
  if (dmy) {
    const y = dmy[3].length === 2 ? "20" + dmy[3] : dmy[3];
    return `${y}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
  }
  return null;
}

// Texto del portapapeles -> { "2026-12-02": 1650, ... }
export function parseHealthText(text) {
  if (!text || !/GYMTRACKER/i.test(text)) throw new Error("El portapapeles no tiene datos del atajo. Ejecuta primero el atajo.");
  const days = {};
  let samples = 0;
  for (const line of text.split(/\r?\n/)) {
    const parts = line.split(";");
    if (parts.length < 2) continue;
    const day = parseDay(parts[0]);
    const kcal = parseNumber(parts[1]);
    if (!day || isNaN(kcal) || kcal < 0 || kcal > 20000) continue;
    days[day] = (days[day] || 0) + kcal;
    samples++;
  }
  if (samples === 0) {
    if (/GYMTRACKER\s*$/i.test(text.trim())) return {}; // atajo correcto, pero sin comidas registradas
    throw new Error("No he entendido los datos copiados. Revisa los pasos del atajo.");
  }
  for (const k of Object.keys(days)) days[k] = Math.round(days[k]);
  return days;
}
