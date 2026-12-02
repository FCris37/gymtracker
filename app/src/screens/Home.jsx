import Header from "../components/Header";
import { DAYS, TYPE_COLORS } from "../data/workouts";
import { DAY_NAMES } from "../lib/dates";

export default function Home({ progress, doneThisWeek, active, onOpenDay, onResume }) {
  const now = new Date();
  const today = DAYS.find(d => d.weekday === now.getDay());
  const activeDay = active && DAYS.find(d => d.id === active.dayId);

  return (
    <>
      <Header title="GYM" accent="TRACKER"
        subtitle={`${DAY_NAMES[now.getDay()]}, ${now.toLocaleDateString("es-ES", { day: "numeric", month: "long" })}`} />
      <main className="scroll">
        <div className="progress-block">
          <div className="row-between muted small">
            <span>Objetivo: {progress.startKg} → {progress.goalKg} kg</span>
            <span>{progress.lost.toFixed(1)} kg perdidos</span>
          </div>
          <div className="bar"><div className="bar-fill" style={{ width: progress.pct + "%" }} /></div>
        </div>

        {activeDay && (
          <button className="card resume" onClick={onResume}>
            <span className="resume-icon">⏯</span>
            <div className="grow">
              <div className="bold">Entreno a medias: {activeDay.name}</div>
              <div className="muted small">Toca para continuar donde lo dejaste</div>
            </div>
          </button>
        )}

        {today && !activeDay && (
          <button className="card today-card" style={{ borderColor: TYPE_COLORS[today.type] }} onClick={() => onOpenDay(today)}>
            <div className="muted tiny upper">Hoy toca</div>
            <div className="today-title">{today.rest ? "Descanso 😴" : today.focus}</div>
            {!today.rest && (
              <div className="muted small">
                {doneThisWeek.has(today.id) ? "✅ Ya lo has hecho esta semana. ¡Bien!" : `${today.exercises.length} ejercicios · toca para empezar`}
              </div>
            )}
          </button>
        )}

        <div className="section-title">Esta semana · {doneThisWeek.size}/{DAYS.filter(d => !d.rest).length} entrenos</div>
        {DAYS.map(day => {
          const isToday = day.weekday === now.getDay();
          const done = doneThisWeek.has(day.id);
          return (
            <button key={day.id} onClick={() => onOpenDay(day)}
              className={"card day-row" + (isToday ? " today" : "")} style={{ borderLeftColor: TYPE_COLORS[day.type] }}>
              <div className="day-letter" style={{ color: TYPE_COLORS[day.type] }}>{day.label}</div>
              <div className="grow">
                <div className="day-name">{day.name}{isToday && <span className="today-pill">HOY</span>}</div>
                <div className="muted small">{day.focus}</div>
              </div>
              {done
                ? <span className="badge badge-done">✓ Hecho</span>
                : <span className={"badge badge-" + day.type}>{day.badge}</span>}
            </button>
          );
        })}
      </main>
    </>
  );
}
