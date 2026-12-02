import { youtubeUrl } from "../data/workouts";

export default function ExerciseCard({ ex, sets, onChange, onSetDone }) {
  const doneCount = sets.filter(s => s.done).length;
  const complete = sets.length > 0 && doneCount === sets.length;
  const cols = ex.weight ? "32px 1fr 1fr 44px" : "32px 1fr 44px";

  function toggle(si) {
    const wasDone = sets[si].done;
    onChange(sets.map((s, i) => (i === si ? { ...s, done: !s.done } : s)));
    if (!wasDone) onSetDone(ex.timer);
  }
  function update(si, field, val) {
    onChange(sets.map((s, i) => (i === si ? { ...s, [field]: val } : s)));
  }
  function addSet() {
    const last = sets[sets.length - 1] || { reps: ex.reps, weight: "" };
    onChange([...sets, { reps: last.reps, weight: last.weight, done: false }]);
  }

  return (
    <div className={"card ex-card" + (complete ? " complete" : "")}>
      <div className="ex-head">
        <span className="ex-icon" aria-hidden="true">{ex.icon}</span>
        <div className="grow">
          <div className="ex-name">{ex.name}</div>
          <div className="muted small">{ex.desc} · {ex.sets}×{ex.reps}</div>
        </div>
        <a className="yt-btn" href={youtubeUrl(ex)} target="_blank" rel="noreferrer"
          aria-label={"Ver vídeo de " + ex.name}>▶ {ex.video ? "Vídeo" : "Buscar"}</a>
      </div>
      {ex.tip && <div className="tip">💡 {ex.tip}</div>}
      <div className="sets">
        <div className="set-row set-head" style={{ gridTemplateColumns: cols }}>
          <div>#</div><div>Hechas</div>{ex.weight && <div>kg</div>}<div>✓</div>
        </div>
        {sets.map((s, si) => (
          <div key={si} className={"set-row" + (s.done ? " done" : "")} style={{ gridTemplateColumns: cols }}>
            <div className="set-num">{si + 1}</div>
            <input className="input" type="text" value={s.reps} aria-label={`Repeticiones serie ${si + 1}`}
              onChange={e => update(si, "reps", e.target.value)} />
            {ex.weight && (
              <input className="input" type="text" inputMode="decimal" value={s.weight || ""} placeholder="kg"
                aria-label={`Peso serie ${si + 1}`} onChange={e => update(si, "weight", e.target.value)} />
            )}
            <button className="check" onClick={() => toggle(si)}
              aria-label={s.done ? `Desmarcar serie ${si + 1}` : `Marcar serie ${si + 1} hecha`}>
              {s.done ? "✓" : ""}
            </button>
          </div>
        ))}
        <div className="set-actions">
          <button className="btn-dashed" onClick={addSet}>+ Serie</button>
          {sets.length > 1 && (
            <button className="btn-dashed danger" onClick={() => onChange(sets.slice(0, -1))}>− Quitar última</button>
          )}
        </div>
      </div>
    </div>
  );
}
