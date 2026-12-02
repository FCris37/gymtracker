import { useState } from "react";
import { TYPE_COLORS } from "../data/workouts";
import { dayKcal } from "../data/diet";

export default function DietDayCard({ d, isToday, eaten, onToggleMeal }) {
  const [open, setOpen] = useState(isToday);
  const color = TYPE_COLORS[d.type];
  const total = dayKcal(d);
  const eatenKcal = isToday ? d.meals.reduce((s, m, i) => s + (eaten.includes(i) ? m.kcal : 0), 0) : 0;

  return (
    <div className={"card day-card" + (isToday ? " today" : "")} style={{ borderLeftColor: color }}>
      <button className="day-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <div className="day-letter" style={{ color }}>{d.label}</div>
        <div className="grow">
          <div className="day-name">{d.day}{isToday && <span className="today-pill">HOY</span>}</div>
          <div className="muted small">{d.note}</div>
        </div>
        <div className="right">
          <div className="kcal" style={{ color }}>{isToday ? `${eatenKcal}/${total}` : total}</div>
          <div className="muted tiny">kcal</div>
        </div>
        <div className="muted chevron">{open ? "▲" : "▼"}</div>
      </button>
      {open && (
        <div className="meals">
          {isToday && <div className="muted tiny meal-help">Toca una comida para marcarla como hecha</div>}
          {d.meals.map((m, i) => {
            const done = isToday && eaten.includes(i);
            const Tag = isToday ? "button" : "div";
            return (
              <Tag key={i} className={"meal" + (done ? " done" : "")} onClick={isToday ? () => onToggleMeal(i) : undefined}
                aria-pressed={isToday ? done : undefined}>
                <div className="meal-top">
                  <span className="meal-time">{m.time}</span>
                  {isToday && <span className="meal-check">{done ? "✓" : "○"}</span>}
                </div>
                <div className="meal-name">{m.name}</div>
                <div className="muted tiny">aprox. {m.kcal} kcal</div>
              </Tag>
            );
          })}
        </div>
      )}
    </div>
  );
}
