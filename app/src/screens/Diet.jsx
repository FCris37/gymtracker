import Header from "../components/Header";
import DietDayCard from "../components/DietDayCard";
import { DIET, DIET_TIPS, averageKcal } from "../data/diet";
import { DAY_NAMES } from "../lib/dates";

export default function Diet({ eatenToday, onToggleMeal }) {
  const todayName = DAY_NAMES[new Date().getDay()];
  return (
    <>
      <Header title="PLAN DE" accent=" DIETA" accentColor="var(--green)" subtitle={`Media aprox. ${averageKcal()} kcal/día · Sin legumbres`} />
      <main className="scroll">
        <div className="info-box">
          <div className="bold green">🎯 Cómo usarlo</div>
          <div className="muted small">
            Abre el día de hoy y marca cada comida al hacerla para llevar la cuenta de las calorías.
            Las cifras son aproximadas y se calculan sumando las comidas.
          </div>
        </div>
        <div className="section-title">Menú semanal · Toca para ver</div>
        {DIET.map(d => (
          <DietDayCard key={d.day} d={d} isToday={d.day === todayName} eaten={eatenToday} onToggleMeal={onToggleMeal} />
        ))}
        <div className="card tips">
          <div className="bold orange">💡 Reglas básicas</div>
          {DIET_TIPS.map((tip, i) => <div key={i} className="tip-line">{tip}</div>)}
        </div>
      </main>
    </>
  );
}
