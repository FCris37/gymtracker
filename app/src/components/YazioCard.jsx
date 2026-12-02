import { useState } from "react";
import { SHORTCUT_NAME, SHORTCUT_URL, parseHealthText, parseNumber } from "../lib/healthImport";
import { dayKey, formatShort } from "../lib/dates";

const SHORT_DAYS = ["D", "L", "M", "X", "J", "V", "S"];

export default function YazioCard({ kcal, goal, onImport, onManual, notify }) {
  const [pasteBox, setPasteBox] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [manual, setManual] = useState(false);
  const [manualVal, setManualVal] = useState("");
  const [help, setHelp] = useState(false);

  const today = dayKey();
  const days = kcal.days || {};
  const todayKcal = days[today];
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { key: dayKey(d), label: SHORT_DAYS[d.getDay()], val: days[dayKey(d)] };
  });
  const withData = last7.filter(d => d.val != null);
  const avg = withData.length ? Math.round(withData.reduce((s, d) => s + d.val, 0) / withData.length) : null;
  const maxBar = Math.max(goal * 1.3, ...withData.map(d => d.val));

  function importText(text) {
    try {
      const parsed = parseHealthText(text);
      const n = onImport(parsed);
      setPasteBox(false);
      setPasteText("");
      notify(n ? `🍎 ${n} día(s) importados de Salud` : "🍎 Sin comidas registradas estos días");
    } catch (e) {
      notify("❌ " + e.message);
    }
  }

  async function paste() {
    try {
      const text = await navigator.clipboard.readText();
      importText(text);
    } catch {
      // Sin permiso para leer el portapapeles: se pega a mano en un cuadro de texto
      setPasteBox(true);
    }
  }

  function saveManual(e) {
    e.preventDefault();
    const v = parseNumber(manualVal);
    if (!isNaN(v) && v >= 0 && v < 20000) {
      onManual(Math.round(v));
      setManual(false);
      setManualVal("");
      notify("🍎 Calorías de hoy guardadas");
    }
  }

  const pctToday = todayKcal != null ? Math.min(100, (todayKcal / goal) * 100) : 0;
  const over = todayKcal != null && todayKcal > goal;

  return (
    <div className="card pad yazio">
      <div className="row-between">
        <div className="bold">🍎 Calorías de Yazio</div>
        <div className="muted tiny">{kcal.updatedAt ? "Actualizado " + formatShort(kcal.updatedAt) : "Sin datos todavía"}</div>
      </div>

      <div className="row-between mt8">
        <div>
          <span className="big-num" style={{ color: over ? "var(--red)" : "var(--green)" }}>{todayKcal ?? "—"}</span>
          <span className="muted small"> / {goal} kcal hoy</span>
        </div>
        {avg != null && <div className="right"><div className="bold">{avg}</div><div className="muted tiny">media 7 días</div></div>}
      </div>
      <div className="bar"><div className="bar-fill" style={{ width: pctToday + "%", background: over ? "var(--red)" : undefined }} /></div>
      {todayKcal != null && (
        <div className="muted tiny mt8">{over ? `Te has pasado ${todayKcal - goal} kcal` : `Te quedan ${goal - todayKcal} kcal`}</div>
      )}

      <div className="kcal-bars" aria-label="Calorías de los últimos 7 días">
        {last7.map(d => (
          <div key={d.key} className="kcal-col">
            <div className="kcal-track">
              {d.val != null && (
                <div className="kcal-fill" style={{ height: Math.max(4, (d.val / maxBar) * 100) + "%", background: d.val > goal ? "var(--red)" : "var(--green)" }} />
              )}
              <div className="kcal-goal" style={{ bottom: (goal / maxBar) * 100 + "%" }} />
            </div>
            <div className={"tiny " + (d.key === today ? "orange bold" : "muted")}>{d.label}</div>
          </div>
        ))}
      </div>

      <div className="row gap mt16">
        <a className="btn btn-ghost grow" href={SHORTCUT_URL}>1 · Ejecutar atajo</a>
        <button className="btn btn-primary grow" onClick={paste}>2 · Pegar datos</button>
      </div>

      {pasteBox && (
        <div className="mt8">
          <div className="muted tiny">Mantén pulsado el cuadro, elige «Pegar» y luego «Importar».</div>
          <textarea className="input paste-area" rows="3" value={pasteText} onChange={e => setPasteText(e.target.value)} placeholder="Pega aquí" />
          <div className="row gap mt8">
            <button className="btn btn-ghost grow" onClick={() => setPasteBox(false)}>Cancelar</button>
            <button className="btn btn-primary grow" onClick={() => importText(pasteText)}>Importar</button>
          </div>
        </div>
      )}

      <div className="row gap mt8">
        <button className="link-btn" onClick={() => setManual(m => !m)}>✏️ Escribir a mano</button>
        <button className="link-btn" onClick={() => setHelp(h => !h)}>❓ Cómo crear el atajo</button>
      </div>

      {manual && (
        <form className="row gap center-y mt8" onSubmit={saveManual}>
          <input className="input" type="text" inputMode="numeric" placeholder="kcal de hoy" value={manualVal}
            onChange={e => setManualVal(e.target.value)} aria-label="Calorías de hoy" />
          <button className="btn btn-primary" type="submit">Guardar</button>
        </form>
      )}

      {help && (
        <div className="help">
          <p><b>Antes:</b> en Yazio, ve a Perfil → Ajustes → Cuenta (o «Conexiones») → Apple Salud y permite que <b>escriba</b> la <b>energía alimentaria</b> (calorías). Los menús de Yazio pueden cambiar un poco.</p>
          <p><b>Crear el atajo</b> (una sola vez), en la app <b>Atajos</b> → «+»:</p>
          <ol>
            <li>Añade <b>Buscar muestras de Salud</b>. Toca «Tipo» y elige <b>Energía alimentaria</b>. Añade el filtro <b>Fecha de inicio · está en los últimos · 7 días</b>. Desactiva «Limitar».</li>
            <li>Añade <b>Repetir con cada</b> (usa las «Muestras de Salud»).</li>
            <li>Dentro del bucle, añade <b>Texto</b> y escribe: <code>Elemento repetido</code> → toca esa variable, elige <b>Fecha de inicio</b> y en formato de fecha <b>ISO 8601</b>; luego escribe <code>;</code> y añade otra vez <code>Elemento repetido</code> eligiendo <b>Valor</b>. Queda así: <code>[Fecha de inicio];[Valor]</code></li>
            <li>Después de «Fin de repetir», añade <b>Texto</b>: escribe <code>GYMTRACKER</code>, pulsa Intro y añade la variable <b>Resultados de repetición</b>.</li>
            <li>Añade <b>Copiar al portapapeles</b> (con ese texto).</li>
            <li>Opcional: <b>Mostrar notificación</b> «Copiado, vuelve a GymTracker».</li>
            <li>Ponle de nombre <b>{SHORTCUT_NAME}</b> (exactamente así) y guárdalo.</li>
          </ol>
          <p><b>Usarlo:</b> toca «1 · Ejecutar atajo», vuelve a esta app y toca «2 · Pegar datos». La primera vez el iPhone te pedirá permiso para leer Salud y para pegar. Trae los últimos 7 días, así que basta con hacerlo de vez en cuando.</p>
          <p className="muted">Truco: añade el atajo a tu pantalla de inicio o a la pantalla de bloqueo para lanzarlo con un toque.</p>
        </div>
      )}
    </div>
  );
}
