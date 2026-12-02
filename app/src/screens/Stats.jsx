import { useRef, useState } from "react";
import Header from "../components/Header";
import WeightChart from "../components/WeightChart";
import { formatShort, isThisWeek, weekStreak } from "../lib/dates";

export default function Stats({ history, weights, settings, progress, kcal, onAddWeight, onDeleteWeight, onSaveSettings, onExport, onImport }) {
  const [kg, setKg] = useState(progress.currentKg ? String(progress.currentKg) : "");
  const [editing, setEditing] = useState(false);
  const [start, setStart] = useState(String(settings.startKg));
  const [goal, setGoal] = useState(String(settings.goalKg));
  const [kcalGoal, setKcalGoal] = useState(String(settings.kcalGoal));
  const fileRef = useRef(null);

  const stamps = history.map(e => e.timestamp || e.id);
  const kcalDays = Object.entries((kcal && kcal.days) || {}).filter(([k]) => new Date(k) >= new Date(Date.now() - 7 * 864e5));
  const kcalAvg = kcalDays.length ? Math.round(kcalDays.reduce((a, [, v]) => a + v, 0) / kcalDays.length) : "—";
  const tiles = [
    { val: history.length, label: "Entrenos totales", color: "var(--orange)" },
    { val: history.filter(e => isThisWeek(e.timestamp || e.id)).length, label: "Esta semana", color: "var(--blue)" },
    { val: weekStreak(stamps), label: "Semanas seguidas", color: "var(--green)" },
    { val: history.reduce((s, e) => s + e.exercises.reduce((a, x) => a + x.done, 0), 0), label: "Series hechas", color: "var(--yellow)" },
    { val: kcalAvg, label: "kcal/día (7 días)", color: "var(--green)" },
    { val: weights.length, label: "Pesajes", color: "var(--blue)" },
  ];

  function submitWeight(e) {
    e.preventDefault();
    const v = parseFloat(kg.replace(",", "."));
    if (!isNaN(v) && v > 20 && v < 400) onAddWeight(v);
  }
  function submitSettings(e) {
    e.preventDefault();
    const s = parseFloat(start.replace(",", ".")), g = parseFloat(goal.replace(",", "."));
    const k = parseInt(kcalGoal, 10);
    if (s > 0 && g > 0 && s !== g && k >= 800 && k <= 6000) { onSaveSettings({ startKg: s, goalKg: g, kcalGoal: k }); setEditing(false); }
  }

  return (
    <>
      <Header title="PRO" accent="GRESO" subtitle="Tu evolución de un vistazo" />
      <main className="scroll">
        <div className="section-title">Registrar peso</div>
        <form className="card pad" onSubmit={submitWeight}>
          <div className="row gap center-y">
            <input className="input weight-input" type="text" inputMode="decimal" value={kg}
              onChange={e => setKg(e.target.value)} aria-label="Peso en kg" placeholder="kg" />
            <span className="muted">kg</span>
            <button className="btn btn-primary" type="submit">Guardar</button>
            <div className="grow right">
              <div className="big-num green">{progress.lost.toFixed(1)}</div>
              <div className="muted tiny upper bold">kg perdidos</div>
            </div>
          </div>
          <div className="muted tiny mt8">Pésate siempre a la misma hora (mejor por la mañana, en ayunas). Si guardas dos veces el mismo día, vale el último.</div>
        </form>

        <div className="section-title">Evolución</div>
        <div className="card pad">
          <WeightChart weights={weights} goalKg={settings.goalKg} />
          <div className="row-between muted small mt8">
            <span>{settings.startKg} kg</span><span>{settings.goalKg} kg</span>
          </div>
          <div className="bar"><div className="bar-fill" style={{ width: progress.pct + "%" }} /></div>
          <div className="center small muted mt8">
            {progress.left > 0
              ? <>Te quedan <b className="orange">{progress.left.toFixed(1)} kg</b> para tu objetivo</>
              : <b className="green">🎉 ¡Objetivo conseguido!</b>}
          </div>
          {weights.length > 0 && (
            <div className="weights-list">
              {weights.slice(-5).reverse().map(w => (
                <div key={w.date} className="row-between small">
                  <span className="muted">{formatShort(w.date)}</span>
                  <span>{w.kg} kg <button className="icon-btn small-icon" onClick={() => onDeleteWeight(w)} aria-label="Borrar registro de peso">✕</button></span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="section-title">Resumen</div>
        <div className="tiles">
          {tiles.map(t => (
            <div key={t.label} className="card tile">
              <div className="big-num" style={{ color: t.color }}>{t.val}</div>
              <div className="muted tiny upper bold">{t.label}</div>
            </div>
          ))}
        </div>

        <div className="section-title">Ajustes</div>
        <div className="card pad">
          {editing ? (
            <form onSubmit={submitSettings}>
              <label className="field"><span>Peso inicial (kg)</span>
                <input className="input" type="text" inputMode="decimal" value={start} onChange={e => setStart(e.target.value)} /></label>
              <label className="field"><span>Peso objetivo (kg)</span>
                <input className="input" type="text" inputMode="decimal" value={goal} onChange={e => setGoal(e.target.value)} /></label>
              <label className="field"><span>Calorías al día (objetivo)</span>
                <input className="input" type="text" inputMode="numeric" value={kcalGoal} onChange={e => setKcalGoal(e.target.value)} /></label>
              <div className="row gap mt8">
                <button type="button" className="btn btn-ghost grow" onClick={() => setEditing(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary grow">Guardar</button>
              </div>
            </form>
          ) : (
            <div className="row-between">
              <span className="small">Objetivo: {settings.startKg} → {settings.goalKg} kg · {settings.kcalGoal} kcal/día</span>
              <button className="btn btn-ghost" onClick={() => setEditing(true)}>Cambiar</button>
            </div>
          )}
          <div className="divider" />
          <div className="muted tiny">Tus datos se guardan solo en este móvil. Haz una copia de vez en cuando por si cambias de móvil o borras el navegador.</div>
          <div className="row gap mt8">
            <button className="btn btn-ghost grow" onClick={onExport}>⬇ Copia de seguridad</button>
            <button className="btn btn-ghost grow" onClick={() => fileRef.current.click()}>⬆ Restaurar</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden
              onChange={e => { if (e.target.files[0]) onImport(e.target.files[0]); e.target.value = ""; }} />
          </div>
        </div>
        <div className="muted tiny center mt16">GymTracker v2</div>
      </main>
    </>
  );
}
