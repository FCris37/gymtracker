export const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

// AAAA-MM-DD en hora local
export function dayKey(d = new Date()) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}

// Lunes 00:00 de la semana de la fecha dada
export function startOfWeek(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}

export function isThisWeek(ts, now = new Date()) {
  const start = startOfWeek(now).getTime();
  return ts >= start && ts < start + 7 * 864e5;
}

export function formatShort(ts) {
  return new Date(ts).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
}

export function formatDayMonth(ts) {
  return new Date(ts).toLocaleDateString("es-ES", { day: "numeric", month: "short" });
}

// Semanas seguidas (contando la actual si ya tiene alguno) con al menos un entreno
export function weekStreak(timestamps, now = new Date()) {
  const weeks = new Set(timestamps.map(t => startOfWeek(t).getTime()));
  let cursor = startOfWeek(now);
  if (!weeks.has(cursor.getTime())) cursor.setDate(cursor.getDate() - 7);
  let n = 0;
  while (weeks.has(cursor.getTime())) {
    n++;
    cursor.setDate(cursor.getDate() - 7);
  }
  return n;
}
