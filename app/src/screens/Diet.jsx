import Header from "../components/Header";
import DietDayCard from "../components/DietDayCard";
import YazioCard from "../components/YazioCard";
import { DIET, DIET_TIPS, averageKcal } from "../data/diet";
import { DAY_NAMES } from "../lib/dates";

export default function Diet({ eatenToday, onToggleMeal, kcal, kcalGoal, onImportKcal, onManualKcal, notify }) {
  const todayName = DAY_NAMES[new Date().getDay()];
  return (
    <>
      <Header title="PLAN DE" accent=" DIETA" accentColor="var(--green)" subtitle={`Media aprox. ${averageKcal()} kcal/día · Sin legumbres`} />
      <main className="scroll">
        <YazioCard kcal={kcal} goal={kcalGoal} onImport={onImportKcal} onManual={onManualKcal} notify={notify} />
        <div className="info-box">
          <div className="bold green">🎯 Menú orientativo</div>
          <div className="muted small">
            Ideas de comidas para cada día. Si no usas Yazio, abre el día de hoy y marca las comidas que hagas
            para llevar la cuenta. Las calorías son aproximadas.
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
