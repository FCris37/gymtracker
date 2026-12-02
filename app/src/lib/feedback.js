// Aviso al terminar el descanso: vibracion (Android) y un pitido corto.
let ctx;
export function beep() {
  try {
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const t = ctx.currentTime;
    [0, 0.25].forEach(offset => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, t + offset);
      g.gain.exponentialRampToValueAtTime(0.3, t + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.18);
      o.connect(g).connect(ctx.destination);
      o.start(t + offset);
      o.stop(t + offset + 0.2);
    });
  } catch {
    /* sin audio: no pasa nada */
  }
}

// iOS solo deja sonar audio si se ha creado tras un toque del usuario
export function unlockAudio() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
  } catch { /* nada */ }
}
