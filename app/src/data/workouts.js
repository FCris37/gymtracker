// Rutina semanal en casa (sin material).
// Cada ejercicio: sets = series, reps = objetivo (texto libre), timer = segundos de descanso
// tras marcar una serie (0 = sin descanso), video = id de YouTube, weight = registra kg.

const WARMUP = {
  icon: "🏃", name: "Calentamiento · Marcha en sitio", desc: "2 min levantando rodillas alto",
  sets: 1, reps: "2 min", timer: 0, video: null,
  tip: "Levanta las rodillas hasta la cadera y mueve los brazos. Es solo para activar el cuerpo.",
};
const WARMUP_SHORT = { ...WARMUP, desc: "1 min", reps: "1 min", tip: null };

export const DAYS = [
  {
    id: "lunes", label: "L", name: "Lunes", weekday: 1, type: "strength",
    focus: "Tren superior · Pecho, hombros y tríceps", badge: "Fuerza",
    exercises: [
      WARMUP,
      { icon: "💪", name: "Flexiones normales", desc: "Manos a anchura de hombros, cuerpo recto", sets: 4, reps: "8-12", timer: 60, video: "fwkpvFXJJPE", tip: "Baja hasta rozar el suelo. Cuerpo recto de cabeza a talones. No hundas las caderas." },
      { icon: "💪", name: "Flexiones inclinadas (hombros)", desc: "Pies en silla o sofá, manos en suelo", sets: 3, reps: "8-10", timer: 60, video: "pkiDDnglkGA", tip: "Cuanto más arriba los pies, más trabajan los hombros. Baja despacio." },
      { icon: "💪", name: "Flexiones diamante (tríceps)", desc: "Manos juntas formando un diamante", sets: 3, reps: "8-10", timer: 60, video: "WjdE5DLGDdo", tip: "Codos cerca del cuerpo. Baja despacio y empuja fuerte." },
      { icon: "🪑", name: "Dips en silla", desc: "Manos en el borde de la silla, baja el cuerpo", sets: 3, reps: "10-12", timer: 60, video: "2z8JmcrW-As", tip: "Espalda cerca de la silla. Baja hasta que los codos lleguen a 90°. Empuja fuerte." },
      { icon: "🧱", name: "Plancha frontal", desc: "Core contraído, cuerpo recto", sets: 3, reps: "30 seg", timer: 45, video: "xTpP37n8kSs", tip: "Aprieta el abdomen como si fueras a recibir un golpe. No levantes las caderas." },
    ],
    shortExercises: [
      WARMUP_SHORT,
      { icon: "💪", name: "Flexiones normales", desc: "Manos a anchura de hombros", sets: 3, reps: "8", timer: 60, video: "fwkpvFXJJPE", tip: "Baja hasta rozar el suelo. Cuerpo recto." },
      { icon: "🪑", name: "Dips en silla", desc: "Baja hasta 90° en codos", sets: 3, reps: "10", timer: 60, video: "2z8JmcrW-As", tip: "Empuja fuerte al subir." },
      { icon: "🧱", name: "Plancha frontal", desc: "Core contraído", sets: 3, reps: "20 seg", timer: 45, video: "xTpP37n8kSs", tip: "Aprieta el abdomen al máximo." },
    ],
  },
  {
    id: "martes", label: "M", name: "Martes", weekday: 2, type: "strength",
    focus: "Tren inferior · Piernas y glúteos", badge: "Fuerza",
    exercises: [
      WARMUP,
      { icon: "🦵", name: "Sentadilla", desc: "Pies a anchura de hombros, baja hasta paralelo", sets: 4, reps: "15", timer: 60, video: "aclHkVaku9U", tip: "Baja hasta que los muslos queden paralelos al suelo. Rodillas hacia fuera, no hacia dentro. Talones pegados al suelo." },
      { icon: "🚶", name: "Zancadas alternas", desc: "Paso largo, rodilla trasera casi al suelo", sets: 3, reps: "10 c/pierna", timer: 60, video: "eSlKErmf5WU", tip: "Tronco recto, mirada al frente. Rodilla delantera alineada con el pie, sin irse hacia dentro." },
      { icon: "🍑", name: "Puente de glúteos", desc: "Tumbado boca arriba, pies en el suelo, sube las caderas", sets: 3, reps: "15", timer: 45, video: "6JQflLWhKfg", tip: "Aprieta los glúteos arriba y aguanta 1 segundo. Baja despacio." },
      { icon: "🦵", name: "Sentadilla sumo", desc: "Pies más anchos que hombros, puntas hacia fuera", sets: 3, reps: "15", timer: 60, video: null, tip: "Baja despacio y empuja con los talones al subir. Trabaja más el interior del muslo." },
      { icon: "🦶", name: "Elevación de pantorrillas", desc: "De pie, sube de puntillas lo máximo posible", sets: 3, reps: "20", timer: 30, video: "TnsqBqlwSxg", tip: "Aguanta 1 segundo arriba. Baja despacio. Puedes apoyarte en la pared para el equilibrio." },
    ],
    shortExercises: [
      WARMUP_SHORT,
      { icon: "🦵", name: "Sentadilla", desc: "Pies a anchura de hombros", sets: 3, reps: "12", timer: 60, video: "aclHkVaku9U", tip: "Baja hasta paralelo al suelo." },
      { icon: "🚶", name: "Zancadas alternas", desc: "Paso largo", sets: 3, reps: "8 c/pierna", timer: 60, video: "eSlKErmf5WU", tip: "Tronco recto, mirada al frente." },
      { icon: "🍑", name: "Puente de glúteos", desc: "Tumbado boca arriba", sets: 3, reps: "12", timer: 45, video: "6JQflLWhKfg", tip: "Aprieta los glúteos arriba y aguanta 1 segundo." },
    ],
  },
  {
    id: "miercoles", label: "X", name: "Miércoles", weekday: 3, type: "rest",
    focus: "Descanso activo · Recuperación", badge: "Descanso", rest: true,
  },
  {
    id: "jueves", label: "J", name: "Jueves", weekday: 4, type: "strength",
    focus: "Core + Abdomen", badge: "Fuerza",
    exercises: [
      WARMUP,
      { icon: "🧱", name: "Plancha frontal", desc: "Core contraído, cuerpo recto", sets: 4, reps: "30 seg", timer: 30, video: "xTpP37n8kSs", tip: "Aprieta el abdomen al máximo. No levantes las caderas ni las dejes caer." },
      { icon: "📐", name: "Plancha lateral", desc: "20 seg cada lado", sets: 3, reps: "20 seg c/lado", timer: 30, video: null, tip: "Cuerpo recto de cabeza a talones. Cadera arriba, no la dejes caer." },
      { icon: "🔼", name: "Crunch en suelo", desc: "Manos tras las orejas, exhala al subir", sets: 4, reps: "15", timer: 30, video: "uALcooLa5Vs", tip: "No tires del cuello. El movimiento viene del abdomen, no de la cabeza." },
      { icon: "⛰️", name: "Mountain climbers", desc: "Rodillas al pecho alternando rápido", sets: 3, reps: "20", timer: 45, video: null, tip: "Caderas abajo, core apretado. Mueve las rodillas rápido sin perder la postura." },
      { icon: "🦵", name: "Elevación de piernas tumbado", desc: "Tumbado, sube y baja las piernas rectas", sets: 3, reps: "12", timer: 30, video: null, tip: "Espalda baja pegada al suelo. No dejes caer las piernas del todo antes de subir." },
      { icon: "🚲", name: "Bicicleta abdominal", desc: "Codo al lado contrario de la rodilla", sets: 3, reps: "20", timer: 30, video: null, tip: "Lento y controlado. No tires del cuello." },
    ],
    shortExercises: [
      WARMUP_SHORT,
      { icon: "🧱", name: "Plancha frontal", desc: "Core contraído", sets: 3, reps: "20 seg", timer: 30, video: "xTpP37n8kSs", tip: "Aprieta el abdomen." },
      { icon: "🔼", name: "Crunch en suelo", desc: "Exhala al subir", sets: 3, reps: "12", timer: 30, video: "uALcooLa5Vs", tip: "No tires del cuello." },
      { icon: "🚲", name: "Bicicleta abdominal", desc: "Codo al lado contrario", sets: 3, reps: "15", timer: 30, video: null, tip: "Lento y controlado." },
    ],
  },
  {
    id: "viernes", label: "V", name: "Viernes", weekday: 5, type: "strength",
    focus: "Cuerpo completo · Circuito quemagrasa", badge: "Fuerza",
    exercises: [
      WARMUP,
      { icon: "💪", name: "Flexiones normales", desc: "Agarre normal", sets: 3, reps: "10", timer: 45, video: "fwkpvFXJJPE", tip: "Baja despacio, empuja fuerte." },
      { icon: "🦘", name: "Sentadilla con salto", desc: "Baja despacio, sube con salto", sets: 3, reps: "10", timer: 45, video: null, tip: "Si estás muy cansado hazla sin salto. También vale." },
      { icon: "🚶", name: "Zancadas alternas", desc: "Paso largo, tronco recto", sets: 3, reps: "8 c/pierna", timer: 45, video: "eSlKErmf5WU", tip: "Rodilla trasera casi al suelo." },
      { icon: "🔄", name: "Burpees modificados", desc: "Sin salto si estás cansado", sets: 3, reps: "8", timer: 60, video: null, tip: "Baja al suelo, haz una flexión y levántate. Sin salto es igual de válido." },
      { icon: "🏃", name: "Rodillas al pecho · Alta intensidad", desc: "Marcha rápida levantando las rodillas al máximo", sets: 3, reps: "30 seg", timer: 30, video: null, tip: "Tan rápido como puedas. Los brazos acompañan el movimiento." },
      { icon: "🧱", name: "Plancha frontal", desc: "Para terminar", sets: 3, reps: "30 seg", timer: 30, video: "xTpP37n8kSs", tip: "Último esfuerzo, aprieta fuerte." },
    ],
    shortExercises: [
      WARMUP_SHORT,
      { icon: "💪", name: "Flexiones normales", desc: "Agarre normal", sets: 3, reps: "8", timer: 45, video: "fwkpvFXJJPE", tip: "Baja despacio." },
      { icon: "🦵", name: "Sentadilla", desc: "Sin salto", sets: 3, reps: "10", timer: 45, video: "aclHkVaku9U", tip: "Baja hasta paralelo." },
      { icon: "🔄", name: "Burpees modificados", desc: "Sin salto", sets: 3, reps: "6", timer: 60, video: null, tip: "A tu ritmo." },
    ],
  },
  {
    id: "sabado", label: "S", name: "Sábado", weekday: 6, type: "rest",
    focus: "Descanso completo", badge: "Descanso", rest: true,
  },
  {
    id: "domingo", label: "D", name: "Domingo", weekday: 0, type: "rest",
    focus: "Descanso completo · Recuperación", badge: "Descanso", rest: true,
  },
];

export const TYPE_COLORS = { strength: "#f97316", flex: "#38bdf8", rest: "#22c55e" };

export function getExercises(day, short) {
  if (!day || day.rest) return [];
  return short && day.shortExercises ? day.shortExercises : day.exercises;
}

export function youtubeUrl(ex) {
  if (ex.video) return "https://www.youtube.com/watch?v=" + ex.video;
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(ex.name + " técnica ejercicio");
}
