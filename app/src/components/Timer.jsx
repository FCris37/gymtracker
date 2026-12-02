import { useEffect, useState } from "react";
import { beep } from "../lib/feedback";

// Cuenta atras basada en la hora de fin: sigue siendo exacta aunque el movil
// frene la pagina con la pantalla apagada.
export default function Timer({ endsAt, total, onAdd, onStop }) {
  const [now, setNow] = useState(Date.now());
  const left = Math.max(0, Math.ceil((endsAt - now) / 1000));

  useEffect(() => {
    if (left <= 0) {
      beep();
      onStop();
      return;
    }
    const t = setTimeout(() => setNow(Date.now()), 250);
    return () => clearTimeout(t);
  }, [now, left, onStop]);

  const pct = total > 0 ? (left / total) * 100 : 0;
  return (
    <div className="timer" role="timer" aria-live="off">
      <div className="timer-bar" style={{ width: pct + "%" }} />
      <div>
        <div className="timer-label">⏱ DESCANSO</div>
        <div className="timer-value">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</div>
      </div>
      <button className="timer-btn" onClick={() => onAdd(15)} aria-label="Añadir 15 segundos">+15s</button>
      <button className="timer-btn" onClick={onStop} aria-label="Saltar descanso">Saltar</button>
    </div>
  );
}
