import ExerciseCard from "../components/ExerciseCard";
import { getExercises } from "../data/workouts";

export default function Workout({ day, active, onBack, onSwitchMode, onSetsChange, onSetDone, onFinish }) {
  const short = active ? active.short : false;
  const exercises = getExercises(day, short);
  const sets = active ? active.sets : {};
  const total = exercises.reduce((s, _, i) => s + (sets[i] || []).length, 0);
  const done = exercises.reduce((s, _, i) => s + (sets[i] || []).filter(x => x.done).length, 0);

  return (
    <>
      <header className="workout-head">
        <button className="back" onClick={onBack}>← Volver</button>
        <div className="workout-title">{day.name.toUpperCase()}</div>
        <div className="muted small">{day.focus}</div>
        {!day.rest && (
          <>
            {day.shortExercises && (
              <div className="mode-toggle">
                <button className={!short ? "on-orange" : ""} onClick={() => short && onSwitchMode(false)}>💪 Con energía · 45 min</button>
                <button className={short ? "on-blue" : ""} onClick={() => !short && onSwitchMode(true)}>😴 Cansado · 20 min</button>
              </div>
            )}
            <div className="row-between muted small mt8">
              <span>Series hechas</span><span>{done}/{total}</span>
            </div>
            <div className="bar thin"><div className="bar-fill" style={{ width: (total ? (done / total) * 100 : 0) + "%" }} /></div>
          </>
        )}
      </header>
      <main className="scroll workout-body">
        {day.rest ? (
          <div className="rest-box">
            <div className="rest-emoji">😴</div>
            <div className="rest-title">DÍA DE DESCANSO</div>
            <p className="muted">Tu cuerpo se recupera y se hace más fuerte cuando descansa.</p>
            <p className="muted">Si te apetece: un paseo de 30 min o 10-15 min de estiramientos suaves.</p>
          </div>
        ) : (
          <>
            {exercises.map((ex, i) => (
              <ExerciseCard key={(short ? "s" : "l") + i} ex={ex} sets={sets[i] || []}
                onChange={updated => onSetsChange(i, updated)} onSetDone={onSetDone} />
            ))}
            <button className="btn btn-primary btn-big" onClick={onFinish}>💪 Finalizar entrenamiento</button>
          </>
        )}
      </main>
    </>
  );
}
