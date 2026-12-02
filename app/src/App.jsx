import { useCallback, useEffect, useMemo, useState } from "react";
import NavBar from "./components/NavBar";
import Timer from "./components/Timer";
import Toast from "./components/Toast";
import Confirm from "./components/Confirm";
import Home from "./screens/Home";
import Workout from "./screens/Workout";
import Diet from "./screens/Diet";
import History from "./screens/History";
import Stats from "./screens/Stats";
import { DAYS, getExercises } from "./data/workouts";
import { DEFAULT_SETTINGS, KEYS, exportData, importData, initialWeights, usePersistentState } from "./lib/storage";
import { dayKey, isThisWeek } from "./lib/dates";
import { unlockAudio } from "./lib/feedback";

function initSets(exercises) {
  const s = {};
  exercises.forEach((ex, i) => {
    s[i] = Array.from({ length: ex.sets }, () => ({ reps: ex.reps, weight: "", done: false }));
  });
  return s;
}

function countDone(sets) {
  return Object.values(sets || {}).reduce((n, arr) => n + arr.filter(s => s.done).length, 0);
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [viewDayId, setViewDayId] = useState(null);
  const [history, setHistory] = usePersistentState(KEYS.history, []);
  const [weights, setWeights] = usePersistentState(KEYS.weights, initialWeights);
  const [settings, setSettings] = usePersistentState(KEYS.settings, DEFAULT_SETTINGS);
  const [active, setActive] = usePersistentState(KEYS.active, null);
  const [dietLog, setDietLog] = usePersistentState(KEYS.diet, {});
  const [kcal, setKcal] = usePersistentState(KEYS.kcal, { days: {}, updatedAt: null });
  const [timer, setTimer] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const viewDay = DAYS.find(d => d.id === viewDayId) || null;

  // ------------------------------------------------------------ navegacion
  // El boton "atras" de Android vuelve al inicio en vez de cerrar la app
  useEffect(() => {
    const onPop = () => { setScreen("home"); setTimer(null); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function go(next) {
    if (next === screen) return;
    if (screen === "home" && next !== "home") window.history.pushState({ s: next }, "");
    else if (next !== "home") window.history.replaceState({ s: next }, "");
    if (next === "home" && screen !== "home") { window.history.back(); return; }
    setScreen(next);
  }

  const notify = useCallback(msg => setToast({ msg, id: Date.now() }), []);
  const closeToast = useCallback(() => setToast(null), []);
  const stopTimer = useCallback(() => setTimer(null), []);

  function ask(opts) {
    return new Promise(resolve => {
      setConfirm({ ...opts, resolve });
    });
  }
  function answer(ok) {
    confirm.resolve(ok);
    setConfirm(null);
  }

  // ------------------------------------------------------------ entreno
  function startWorkout(day, short = false) {
    setActive({ dayId: day.id, short, startedAt: Date.now(), sets: initSets(getExercises(day, short)) });
  }

  async function openDay(day) {
    unlockAudio();
    if (!day.rest && (!active || active.dayId !== day.id)) {
      if (active && countDone(active.sets) > 0) {
        const other = DAYS.find(d => d.id === active.dayId);
        const ok = await ask({
          title: "Tienes un entreno a medias",
          text: `Llevas ${countDone(active.sets)} series del ${other ? other.name : "otro día"}. Si empiezas el ${day.name}, se descartan.`,
          okLabel: "Empezar " + day.name, danger: true,
        });
        if (!ok) return;
      }
      startWorkout(day);
    }
    setViewDayId(day.id);
    go("workout");
  }

  function resume() {
    unlockAudio();
    setViewDayId(active.dayId);
    go("workout");
  }

  async function switchMode(short) {
    if (countDone(active.sets) > 0) {
      const ok = await ask({
        title: short ? "¿Cambiar a la rutina corta?" : "¿Cambiar a la rutina completa?",
        text: "Las series que llevas marcadas se perderán.", okLabel: "Cambiar", danger: true,
      });
      if (!ok) return;
    }
    setTimer(null);
    startWorkout(viewDay, short);
  }

  function setsChange(idx, updated) {
    setActive(a => ({ ...a, sets: { ...a.sets, [idx]: updated } }));
  }

  function setDone(seconds) {
    if (seconds > 0) setTimer({ id: Date.now(), endsAt: Date.now() + seconds * 1000, total: seconds });
  }

  function addTime(sec) {
    setTimer(t => t && ({ ...t, endsAt: t.endsAt + sec * 1000, total: t.total + sec }));
  }

  async function finishWorkout() {
    const day = viewDay;
    const exercises = getExercises(day, active.short);
    const done = countDone(active.sets);
    if (done === 0) {
      const ok = await ask({ title: "No has marcado ninguna serie", text: "¿Quieres guardarlo igualmente en el historial?", okLabel: "Guardar" });
      if (!ok) return;
    }
    const now = Date.now();
    const entry = {
      id: now, timestamp: now, dayId: day.id, day: day.name, type: day.type, short: active.short,
      minutes: Math.max(1, Math.round((now - active.startedAt) / 60000)),
      exercises: exercises.map((ex, i) => {
        const sets = active.sets[i] || [];
        return { name: ex.name, done: sets.filter(s => s.done).length, total: sets.length, data: sets };
      }),
    };
    setHistory(h => [entry, ...h]);
    setActive(null);
    setTimer(null);
    notify("✅ ¡Entrenamiento guardado!");
    go("home");
  }

  async function deleteHistory(entry) {
    const ok = await ask({ title: "¿Borrar este entrenamiento?", text: `${entry.day} · no se puede deshacer.`, okLabel: "Borrar", danger: true });
    if (ok) setHistory(h => h.filter(x => x.id !== entry.id));
  }

  // ------------------------------------------------------------ peso y ajustes
  const sortedWeights = useMemo(() => [...weights].sort((a, b) => new Date(a.date) - new Date(b.date)), [weights]);
  const progress = useMemo(() => {
    const { startKg, goalKg } = settings;
    const currentKg = sortedWeights.length ? sortedWeights[sortedWeights.length - 1].kg : null;
    const cur = currentKg ?? startKg;
    const lost = Math.max(0, startKg - cur);
    const pct = Math.min(100, Math.max(0, (lost / Math.max(0.1, startKg - goalKg)) * 100));
    return { startKg, goalKg, currentKg, lost, pct, left: Math.max(0, cur - goalKg) };
  }, [settings, sortedWeights]);

  function addWeight(kg) {
    const today = dayKey();
    setWeights(ws => [...ws.filter(w => dayKey(w.date) !== today), { date: new Date().toISOString(), kg }]);
    notify("⚖️ Peso guardado");
  }

  async function deleteWeight(w) {
    const ok = await ask({ title: "¿Borrar este registro de peso?", text: `${w.kg} kg`, okLabel: "Borrar", danger: true });
    if (ok) setWeights(ws => ws.filter(x => x.date !== w.date));
  }

  function saveSettings(s) {
    setSettings(prev => ({ ...prev, ...s }));
    notify("🎯 Objetivo actualizado");
  }

  function doExport() {
    const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gymtracker-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function doImport(file) {
    const ok = await ask({ title: "¿Restaurar copia?", text: "Se sustituirán los datos actuales de este móvil por los de la copia.", okLabel: "Restaurar", danger: true });
    if (!ok) return;
    try {
      importData(JSON.parse(await file.text()));
      window.location.reload();
    } catch (e) {
      notify("❌ " + (e.message || "Archivo no válido"));
    }
  }

  // ------------------------------------------------------------ dieta
  const today = dayKey();
  const eatenToday = dietLog[today] || [];
  function toggleMeal(i) {
    setDietLog(log => {
      const cur = log[today] || [];
      const next = cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i];
      // Solo se guardan las ultimas dos semanas
      const keep = Object.fromEntries(Object.entries(log).filter(([k]) => k >= dayKey(Date.now() - 14 * 864e5)));
      return { ...keep, [today]: next };
    });
  }

  // Calorias importadas de Apple Salud (Yazio). El dia mas antiguo del lote puede venir
  // incompleto, asi que no pisa un valor que ya teniamos.
  function importKcal(parsed) {
    const keys = Object.keys(parsed).sort();
    setKcal(k => {
      const days = { ...(k.days || {}) };
      keys.forEach((key, i) => {
        if (i === 0 && keys.length > 1 && days[key] != null) return;
        days[key] = parsed[key];
      });
      const limit = dayKey(Date.now() - 120 * 864e5);
      for (const key of Object.keys(days)) if (key < limit) delete days[key];
      return { days, updatedAt: new Date().toISOString() };
    });
    return keys.length;
  }
  function manualKcal(value) {
    setKcal(k => ({ days: { ...(k.days || {}), [dayKey()]: value }, updatedAt: new Date().toISOString() }));
  }

  // ------------------------------------------------------------ render
  const doneThisWeek = useMemo(
    // Las entradas de la version anterior no tienen dayId: se deduce por el nombre del dia
    () => new Set(history.filter(e => isThisWeek(e.timestamp || e.id))
      .map(e => e.dayId || (DAYS.find(d => d.name === e.day) || {}).id).filter(Boolean)),
    [history]
  );
  const workoutActive = viewDay && active && active.dayId === viewDay.id ? active : null;

  return (
    <div className="app">
      {screen === "home" && <Home progress={progress} doneThisWeek={doneThisWeek} active={active} onOpenDay={openDay} onResume={resume} />}
      {screen === "workout" && viewDay && (
        <Workout day={viewDay} active={workoutActive} onBack={() => go("home")} onSwitchMode={switchMode}
          onSetsChange={setsChange} onSetDone={setDone} onFinish={finishWorkout} />
      )}
      {screen === "diet" && <Diet eatenToday={eatenToday} onToggleMeal={toggleMeal} kcal={kcal} kcalGoal={settings.kcalGoal || DEFAULT_SETTINGS.kcalGoal}
        onImportKcal={importKcal} onManualKcal={manualKcal} notify={notify} />}
      {screen === "history" && <History history={history} onDelete={deleteHistory} />}
      {screen === "stats" && (
        <Stats history={history} weights={sortedWeights} settings={{ ...DEFAULT_SETTINGS, ...settings }} progress={progress} kcal={kcal}
          onAddWeight={addWeight} onDeleteWeight={deleteWeight} onSaveSettings={saveSettings}
          onExport={doExport} onImport={doImport} />
      )}

      {screen !== "workout" && <NavBar screen={screen} onChange={go} />}
      {timer && screen === "workout" && <Timer key={timer.id} endsAt={timer.endsAt} total={timer.total} onAdd={addTime} onStop={stopTimer} />}
      {toast && <Toast key={toast.id} msg={toast.msg} onDone={closeToast} />}
      {confirm && <Confirm {...confirm} onOk={() => answer(true)} onCancel={() => answer(false)} />}
    </div>
  );
}
