import Header from "../components/Header";
import { formatShort } from "../lib/dates";

export default function History({ history, onDelete }) {
  return (
    <>
      <Header title="HISTO" accent="RIAL" subtitle="Tus entrenamientos guardados" />
      <main className="scroll">
        {history.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">📋</div>
            Aún no hay entrenamientos.<br />¡Completa tu primer día!
          </div>
        ) : history.map(e => {
          const done = e.exercises.reduce((s, x) => s + x.done, 0);
          const total = e.exercises.reduce((s, x) => s + x.total, 0);
          return (
            <div key={e.id} className="card hist">
              <div className="row-between">
                <div>
                  <div className="hist-day">{e.day.toUpperCase()} {e.short && <span className="badge badge-flex">Corto</span>}</div>
                  <div className="muted tiny">
                    {e.timestamp ? formatShort(e.timestamp) : e.date}
                    {e.minutes ? ` · ${e.minutes} min` : ""} · {done}/{total} series
                  </div>
                </div>
                <button className="icon-btn" onClick={() => onDelete(e)} aria-label="Borrar entrenamiento">🗑</button>
              </div>
              <div className="hist-list">
                {e.exercises.map((ex, i) => (
                  <div key={i} className="hist-ex">
                    <span className={ex.done === ex.total && ex.total > 0 ? "green" : ""}>{ex.done === ex.total && ex.total > 0 ? "✓ " : ""}{ex.name}</span>
                    <span className="muted tiny">{ex.done}/{ex.total}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </main>
    </>
  );
}
