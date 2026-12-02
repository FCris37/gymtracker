import { useEffect, useState } from "react";

// Claves de localStorage. gymHistory5 y currentWeight vienen de la version anterior:
// se mantienen para no perder los datos ya guardados en el movil.
export const KEYS = {
  history: "gymHistory5",
  legacyWeight: "currentWeight",
  weights: "gymWeights",
  settings: "gymSettings",
  active: "gymActive",
  diet: "gymDietLog",
  kcal: "gymKcal",
};

export function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  try {
    if (value === undefined || value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* almacenamiento lleno o bloqueado: la app sigue funcionando en memoria */
  }
}

// useState que se guarda solo en localStorage
export function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    const v = read(key, undefined);
    return v === undefined ? (typeof initial === "function" ? initial() : initial) : v;
  });
  useEffect(() => { write(key, value); }, [key, value]);
  return [value, setValue];
}

// Primera vez con la version nueva: el peso suelto de la version anterior pasa al registro
export function initialWeights() {
  const legacy = parseFloat(localStorage.getItem(KEYS.legacyWeight));
  if (!isNaN(legacy) && legacy > 0) return [{ date: new Date().toISOString(), kg: legacy }];
  return [];
}

export const DEFAULT_SETTINGS = { startKg: 104, goalKg: 85, kcalGoal: 1800 };

export function exportData() {
  const data = { app: "gymtracker", version: 2, exportedAt: new Date().toISOString() };
  for (const [name, key] of Object.entries(KEYS)) {
    if (name === "legacyWeight") continue;
    data[name] = read(key, null);
  }
  return data;
}

export function importData(data) {
  if (!data || data.app !== "gymtracker") throw new Error("El archivo no es una copia de GymTracker");
  for (const [name, key] of Object.entries(KEYS)) {
    if (name === "legacyWeight" || !(name in data)) continue;
    write(key, data[name]);
  }
}
