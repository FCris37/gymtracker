// Menu semanal. Las calorias del dia se calculan sumando las comidas (no se escriben a mano).
// type sigue al plan de entreno: strength = dia de entreno, rest = descanso, flex = dia flexible.

export const DIET = [
  {
    day: "Lunes", label: "L", type: "strength", note: "Día de entreno",
    meals: [
      { time: "☀️ Desayuno", name: "Avena (50 g) con leche + plátano + café", kcal: 380 },
      { time: "🍎 Media mañana", name: "1 fruta + yogur griego 0%", kcal: 180 },
      { time: "🍽️ Comida", name: "Pechuga de pollo (150 g) + arroz integral (60 g en seco) + ensalada", kcal: 520 },
      { time: "🥤 Merienda", name: "Yogur griego 0% + 1 kiwi", kcal: 150 },
      { time: "🌙 Cena", name: "Pollo a la plancha (150 g) + verduras salteadas + 1 tostada", kcal: 400 },
    ],
  },
  {
    day: "Martes", label: "M", type: "strength", note: "Día de entreno",
    meals: [
      { time: "☀️ Desayuno", name: "2 huevos revueltos + 2 tostadas integrales + café", kcal: 380 },
      { time: "🍎 Media mañana", name: "1 manzana + 20 g de nueces", kcal: 200 },
      { time: "🍽️ Comida", name: "Ternera magra (130 g) + patata cocida (200 g) + tomate", kcal: 530 },
      { time: "🥤 Merienda", name: "Yogur griego 0% + 1 kiwi", kcal: 150 },
      { time: "🌙 Cena", name: "Merluza al horno (150 g) + calabacín a la plancha + 1 tostada", kcal: 400 },
    ],
  },
  {
    day: "Miércoles", label: "X", type: "rest", note: "Día de descanso activo",
    meals: [
      { time: "☀️ Desayuno", name: "Tostadas con aguacate + 1 huevo pochado + café", kcal: 400 },
      { time: "🍎 Media mañana", name: "1 pera + 1 yogur natural", kcal: 160 },
      { time: "🍽️ Comida", name: "Salmón al horno (150 g) + pasta integral (60 g en seco) + espinacas", kcal: 550 },
      { time: "🥤 Merienda", name: "Yogur griego 0% con frutos rojos", kcal: 150 },
      { time: "🌙 Cena", name: "Pechuga de pavo (150 g) + champiñones salteados + ensalada", kcal: 380 },
    ],
  },
  {
    day: "Jueves", label: "J", type: "strength", note: "Día de entreno",
    meals: [
      { time: "☀️ Desayuno", name: "Avena (50 g) con leche + fruta troceada + café", kcal: 370 },
      { time: "🍎 Media mañana", name: "1 naranja + 20 g de almendras", kcal: 190 },
      { time: "🍽️ Comida", name: "Pollo al horno (150 g) + arroz integral (60 g en seco) + verduras", kcal: 520 },
      { time: "🥤 Merienda", name: "Yogur griego 0% + fruta", kcal: 150 },
      { time: "🌙 Cena", name: "Tortilla de 3 huevos con verduras + 1 tostada integral", kcal: 420 },
    ],
  },
  {
    day: "Viernes", label: "V", type: "strength", note: "Día de entreno",
    meals: [
      { time: "☀️ Desayuno", name: "2 huevos + 2 tostadas integrales + zumo natural", kcal: 420 },
      { time: "🍎 Media mañana", name: "1 yogur natural + 1 fruta", kcal: 150 },
      { time: "🍽️ Comida", name: "Dorada a la plancha (150 g) + quinoa con verduras (60 g en seco)", kcal: 500 },
      { time: "🥤 Merienda", name: "20 g de nueces + 1 fruta", kcal: 190 },
      { time: "🌙 Cena", name: "Pechuga de pollo con champiñones + espárragos + 1 tostada", kcal: 420 },
    ],
  },
  {
    day: "Sábado", label: "S", type: "flex", note: "Día flexible · Puedes permitirte algo más",
    meals: [
      { time: "☀️ Desayuno", name: "Tostadas con tomate, aceite y jamón + café", kcal: 380 },
      { time: "🍎 Media mañana", name: "Fruta + frutos secos", kcal: 200 },
      { time: "🍽️ Comida", name: "Comida social: elige proteína + verduras. Un postre pequeño está bien.", kcal: 600 },
      { time: "🥤 Merienda", name: "1 yogur natural", kcal: 80 },
      { time: "🌙 Cena", name: "Ensalada con atún, huevo duro, tomate y maíz + 1 tostada", kcal: 420 },
    ],
  },
  {
    day: "Domingo", label: "D", type: "rest", note: "Día de descanso",
    meals: [
      { time: "☀️ Desayuno", name: "Avena con leche + fruta troceada + canela", kcal: 360 },
      { time: "🍎 Media mañana", name: "1 naranja + 1 yogur griego 0%", kcal: 170 },
      { time: "🍽️ Comida", name: "Pollo al horno con patatas y pimientos + ensalada", kcal: 560 },
      { time: "🥤 Merienda", name: "Fruta + infusión", kcal: 100 },
      { time: "🌙 Cena", name: "Sopa de verduras casera + 1 huevo duro + 1 tostada integral", kcal: 380 },
    ],
  },
];

export const DIET_TIPS = [
  "Bebe 2,5-3 litros de agua al día",
  "60 g de arroz o pasta en seco = ~180 g cocido",
  "Las comidas son intercambiables entre días",
  "Un capricho el sábado no arruina nada",
  "Si tienes hambre a menudo o te notas sin energía, sube un poco las raciones: el plan es orientativo",
];

export function dayKcal(d) {
  return d.meals.reduce((s, m) => s + (Number(m.kcal) || 0), 0);
}

export function averageKcal() {
  return Math.round(DIET.reduce((s, d) => s + dayKcal(d), 0) / DIET.length);
}
