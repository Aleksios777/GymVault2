// All formulas live here. Sources are listed in the vault, folder "Sources".
(function (root) {
  const ACTIVITY = [
    { v: 1.2,   label: "Desk job, no training" },
    { v: 1.375, label: "Light: gym 1-3 days/week" },
    { v: 1.55,  label: "Moderate: gym 3-5 days/week" },
    { v: 1.725, label: "Hard: gym 6-7 days/week" },
    { v: 1.9,   label: "Very hard + physical job" }
  ];
  const KCAL_PER_KG = 7700; // rough rule of thumb, only used to size the starting deficit
  const PROTEIN = { cut: 2.0, maintain: 1.6, bulk: 1.8 }; // g per kg

  function bmr(p) {
    return 10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === "male" ? 5 : -161);
  }
  function bmi(p) { return p.weight / Math.pow(p.height / 100, 2); }

  function validate(p) {
    if (!p) return "Fill in your details.";
    if (p.sex !== "male" && p.sex !== "female") return "Choose sex (the formula needs it).";
    if (!(p.age >= 18)) return "This app's formulas are for adults (18+). Under 18, ask a doctor or dietitian.";
    if (!(p.age <= 90)) return "Check your age.";
    if (!(p.height >= 120 && p.height <= 230)) return "Height must be in cm (120-230).";
    if (!(p.weight >= 35 && p.weight <= 250)) return "Weight must be in kg (35-250).";
    if (!ACTIVITY.some(a => a.v === p.activity)) return "Choose an activity level.";
    return null;
  }

  // opts: { cutRate: % body weight per week, surplus: % over maintenance, adjust: kcal correction }
  function plan(p, opts) {
    const error = validate(p);
    if (error) return { error };
    const o = Object.assign({ cutRate: 0.5, surplus: 10, adjust: 0 }, opts);
    const base = bmr(p);
    const maintenance = base * p.activity + o.adjust;
    const underweight = bmi(p) < 18.5;
    // Protein and fat use a reference weight when BMI is over 30, so they are not inflated.
    const refWeight = bmi(p) > 30 ? 25 * Math.pow(p.height / 100, 2) : p.weight;

    function macros(kcal, mode) {
      const protein = Math.round(PROTEIN[mode] * refWeight);
      const fat = Math.round(Math.max(0.25 * kcal / 9, 0.5 * refWeight));
      const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
      return { kcal: Math.round(kcal), protein, fat, carbs };
    }

    const deficit = p.weight * (o.cutRate / 100) * KCAL_PER_KG / 7;
    let cutKcal = maintenance - deficit, floored = false;
    if (cutKcal < base) { cutKcal = Math.min(base, maintenance); floored = true; }

    return {
      bmr: Math.round(base),
      bmi: Math.round(bmi(p) * 10) / 10,
      underweight, floored,
      maintain: macros(maintenance, "maintain"),
      cut: underweight ? null : macros(cutKcal, "cut"),
      bulk: macros(maintenance * (1 + o.surplus / 100), "bulk")
    };
  }

  // Values per 100 g scaled to the grams eaten.
  function scale(food, grams) {
    const k = grams / 100;
    return { kcal: food.kcal * k, protein: food.protein * k, carbs: food.carbs * k, fat: food.fat * k };
  }

  // Foods given per serving (fast food): values times the number of servings eaten.
  function scaleServings(food, servings) {
    return { kcal: food.kcal * servings, protein: food.protein * servings, carbs: food.carbs * servings, fat: food.fat * servings };
  }
  // A logged entry is {food, grams} (food per 100 g) or {food, servings} (food.basis "serving").
  function entry(e) {
    return e.food && e.food.basis === "serving" ? scaleServings(e.food, e.servings) : scale(e.food, e.grams);
  }
  function total(entries) {
    const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    for (const e of entries || []) { const v = entry(e); for (const k in t) t[k] += v[k]; }
    return t;
  }

  const num = x => (typeof x === "number" && isFinite(x)) ? Math.max(0, x)
    : (typeof x === "string" && x.trim() !== "" && isFinite(+x)) ? Math.max(0, +x) : null;

  function finish(name, source, kcal, protein, carbs, fat) {
    if (protein === null || carbs === null || fat === null) return null; // never invent a missing macro
    let estimated = false;
    if (kcal === null) { kcal = 4 * protein + 4 * carbs + 9 * fat; estimated = true; }
    if (protein + carbs + fat > 105 || kcal > 920) return null; // impossible per 100 g
    return { name, source, kcal, protein, carbs, fat, estimated };
  }

  function fromUSDA(f) {
    const get = id => {
      const n = (f.foodNutrients || []).find(x => x.nutrientId === id);
      return n ? num(n.value) : null;
    };
    const kcal = get(1008) ?? get(2048) ?? get(2047); // Foundation foods use 2047/2048
    return finish(String(f.description), "USDA " + f.fdcId, kcal, get(1003), get(1005), get(1004));
  }

  function fromOFF(code, product) {
    const n = product.nutriments || {};
    let kcal = num(n["energy-kcal_100g"]);
    if (kcal === null && num(n["energy-kj_100g"]) !== null) kcal = num(n["energy-kj_100g"]) / 4.184;
    const name = [product.product_name, product.brands].filter(Boolean).join(" - ") || code;
    return finish(name, "Open Food Facts " + code, kcal, num(n.proteins_100g), num(n.carbohydrates_100g), num(n.fat_100g));
  }

  // Weekly trend from weigh-ins {"YYYY-MM-DD": kg}. Needs 3+ in each of the last two weeks.
  function trend(weights, today) {
    const day = s => Date.parse(s + "T00:00:00Z") / 86400000;
    const now = day(today), a = [], b = [];
    for (const [d, kg] of Object.entries(weights || {})) {
      const age = now - day(d);
      if (age >= 0 && age < 7) a.push(kg); else if (age >= 7 && age < 14) b.push(kg);
    }
    if (a.length < 3 || b.length < 3) return null;
    const avg = x => x.reduce((s, v) => s + v, 0) / x.length;
    return (avg(a) - avg(b)) / avg(b) * 100; // percent per week
  }

  const api = { ACTIVITY, bmr, bmi, validate, plan, scale, scaleServings, entry, total, fromUSDA, fromOFF, trend };
  if (typeof module !== "undefined") module.exports = api; else root.Calc = api;
})(this);
