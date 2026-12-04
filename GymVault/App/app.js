const KEY = "gymfuel.v1";
const $ = id => document.getElementById(id);
const blank = () => ({ profile: null, opts: { cutRate: 0.5, surplus: 10, adjust: 0 }, goal: "maintain", foods: [], log: {}, weights: {}, usage: {}, apiKey: "" });
let S = blank();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    const d = JSON.parse(raw);
    S = Object.assign(blank(), d && typeof d === "object" ? d : {});
  }
} catch (e) {
  // Do not overwrite damaged data on the next save: keep a copy the user can recover.
  try { localStorage.setItem(KEY + ".damaged", localStorage.getItem(KEY)); } catch (e2) {}
  setTimeout(() => alert("Saved data could not be read. A copy was kept; restore a backup on the Me tab if you have one."), 0);
}
for (const k of ["foods"]) if (!Array.isArray(S[k])) S[k] = [];
for (const k of ["log", "weights", "usage"]) if (!S[k] || typeof S[k] !== "object" || Array.isArray(S[k])) S[k] = {};
S.foods = S.foods.filter(FoodLib.okFood);

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch (e) { alert("Could not save on this device. Export a backup now."); return false; }
}
const todayStr = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const dec = v => { const s = String(v).trim().replace(",", "."); return s === "" ? NaN : Number(s); };
const r1 = x => Math.round(x * 10) / 10;
const fmtAmount = x => String(r1(x));

// Build elements with textContent only: food names come from outside sources.
function el(tag, text, cls) { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; }
function item(title, sub, ...buttons) {
  const row = el("div", undefined, "item"), box = el("div");
  box.append(el("div", title), el("div", sub, "dim"));
  row.append(box);
  for (const [label, fn] of buttons) { const b = el("button", label); b.onclick = fn; row.append(b); }
  return row;
}
const per100 = f => `100 g: ${Math.round(f.kcal)} kcal, P ${r1(f.protein)}, C ${r1(f.carbs)}, F ${r1(f.fat)}${f.estimated && !f.category ? " (kcal estimated)" : ""}`;
const macrosText = v => `P ${Math.round(v.protein)} g · C ${Math.round(v.carbs)} g · F ${Math.round(v.fat)} g`;

// Built-in foods (foods.js). Broken items are skipped; the app still works without the file.
const BUILTIN = FoodLib.prepare(typeof BUILTIN_FOODS !== "undefined" ? BUILTIN_FOODS : []);

function show(tab) {
  for (const s of ["today", "add", "me"]) $(s).hidden = s !== tab;
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  window.scrollTo(0, 0);
}
document.querySelectorAll("nav button").forEach(b => b.onclick = () => { show(b.dataset.tab); render(); });
$("goAdd").onclick = () => { show("add"); render(); };

function currentPlan() { return Calc.plan(S.profile, S.opts); }
function day() { if (!/^\d{4}-\d{2}-\d{2}$/.test($("day").value)) $("day").value = todayStr(); return $("day").value; }
function dayLabel(d) {
  const t = new Date(d + "T12:00:00");
  const name = t.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  return d === todayStr() ? "today, " + name : name;
}
// Target for the chosen goal, or null without a profile.
function goalNow() { const p = currentPlan(); return p.error ? null : p[S.goal] ? S.goal : "maintain"; }
function target() { const g = goalNow(); return g ? currentPlan()[g] : null; }
function entryName(e) {
  const f = e.food;
  return e.food.basis === "serving" ? `${f.name} × ${fmtAmount(e.servings)}` : `${f.name} (${fmtAmount(e.grams)} g)`;
}

function renderToday() {
  const d = day(), entries = S.log[d] || [], t = target(), sum = $("summary");
  const total = Calc.total(entries);
  sum.replaceChildren();
  if (!t) {
    sum.append(el("p", "Open the Me tab and enter your details to get your targets.", "warn"));
    sum.append(el("div", `Eaten: ${Math.round(total.kcal)} kcal`));
  } else {
    const left = t.kcal - Math.round(total.kcal);
    sum.append(el("div", `${Math.abs(left)} kcal ${left >= 0 ? "left" : "over"}`, "big"));
    sum.append(el("p", { cut: "Goal: lose fat (deficit)", maintain: "Goal: maintenance", bulk: "Goal: build muscle (surplus)" }[goalNow()], "dim"));
    for (const [k, label, unit] of [["kcal", "Calories", "kcal"], ["protein", "Protein", "g"], ["carbs", "Carbs", "g"], ["fat", "Fat", "g"]]) {
      sum.append(el("div", `${label}: ${Math.round(total[k])} / ${t[k]} ${unit}`));
      const bar = el("div", undefined, "bar"), fill = el("i");
      fill.style.width = Math.min(100, t[k] ? total[k] / t[k] * 100 : 0) + "%";
      if (total[k] > t[k] * 1.05 && k !== "protein") fill.style.background = "var(--over)";
      bar.append(fill); sum.append(bar);
    }
  }
  $("log").replaceChildren(...entries.map(e => {
    const v = Calc.entry(e);
    return item(entryName(e), `${e.food.estimated ? "≈ " : ""}${Math.round(v.kcal)} kcal, P ${r1(v.protein)}, C ${r1(v.carbs)}, F ${r1(v.fat)}`,
      ["Remove", () => { const i = entries.indexOf(e); if (i >= 0) entries.splice(i, 1); if (!entries.length) delete S.log[d]; save(); render(); }]);
  }));
  if (!entries.length) $("log").append(el("div", "Nothing yet.", "dim"));
  $("weighin").value = S.weights[d] ?? "";
  const tr = Calc.trend(S.weights, todayStr());
  $("trend").textContent = tr === null
    ? "Weigh in at least 3 times a week for 2 weeks to see your trend."
    : `Trend: ${tr >= 0 ? "+" : ""}${tr.toFixed(2)}% per week. Targets: fat loss -0.5 to -1%, muscle gain +0.25 to +0.5%, maintenance about 0. If you are off for 2-3 weeks, change the correction on the Me tab by 100-150 kcal.`;
}

// ---------- Add food: header with calories left ----------
function leftAfter(extraKcal) {
  const t = target(), eaten = Calc.total(S.log[day()] || []).kcal + (extraKcal || 0);
  return t ? t.kcal - Math.round(eaten) : null;
}
function renderAddHead() {
  const d = day(), t = target(), total = Calc.total(S.log[d] || []), left = leftAfter(0);
  $("addLeft").textContent = t ? `${Math.abs(left)} kcal ${left >= 0 ? "left" : "over"}` : `${Math.round(total.kcal)} kcal eaten`;
  $("addLeft").style.color = t && left < 0 ? "var(--over)" : "";
  const isToday = d === todayStr();
  $("addDay").textContent = isToday ? "Adding to " + dayLabel(d) : "Adding to " + dayLabel(d) + " (not today)";
  $("addDay").className = isToday ? "dim" : "warn";
  $("addMacros").textContent = t
    ? `Protein ${Math.round(total.protein)}/${t.protein} g\nCarbs ${Math.round(total.carbs)}/${t.carbs} g\nFat ${Math.round(total.fat)}/${t.fat} g`
    : "Set your details on Me\nto see what is left";
  $("addMacros").style.whiteSpace = "pre-line";
}

// ---------- Add food: list ----------
let cat = "All", chain = "", kind = "", limit = 40;
const CATS = ["All", "Recent", "Basics", "Greek home", "Meat", "Fast food", "Sweets", "My foods"];
function chip(label, on, fn) { const b = el("button", label); if (on) b.classList.add("on"); b.setAttribute("aria-pressed", on ? "true" : "false"); b.onclick = fn; return b; }
// Second row of chips: chains for Fast food, meat type for Meat, hidden otherwise.
function renderChips() {
  $("cats").replaceChildren(...CATS.map(c => chip(c, c === cat, () => { cat = c; chain = ""; kind = ""; limit = 40; renderFoods(); })));
  const sub = $("chains");
  let chips = [];
  if (cat === "Fast food") {
    const names = FoodLib.chains(BUILTIN);
    if (names.length) chips = [chip("All chains", !chain, () => { chain = ""; limit = 40; renderFoods(); }),
      ...names.map(n => chip(n, n === chain, () => { chain = n; limit = 40; renderFoods(); }))];
    sub.setAttribute("aria-label", "Chain");
  } else if (cat === "Meat") {
    chips = [chip("All", !kind, () => { kind = ""; limit = 40; renderFoods(); }),
      ...FoodLib.MEAT_KINDS.map(k => chip(k, k === kind, () => { kind = k; limit = 40; renderFoods(); }))];
    sub.setAttribute("aria-label", "Meat type");
  }
  sub.classList.toggle("wrap", cat === "Meat");  // 5 short chips: wrap so none is cut off
  sub.hidden = !chips.length;
  sub.replaceChildren(...chips);
}
function kcalLabel(f) {
  if (f.basis === "serving") return [String(Math.round(f.kcal)), " kcal / serving"];
  const p = f.portions && f.portions[0];
  return p ? [String(Math.round(f.kcal * p.grams / 100)), ` kcal / ${p.label}`] : [String(Math.round(f.kcal)), " kcal / 100 g"];
}
function foodRow(f) {
  const row = el("div", undefined, "food"), pick = el("button", undefined, "pick"), nm = el("div", undefined, "nm");
  row.dataset.key = FoodLib.keyOf(f);
  const title = el("div", f.name);
  if (f.estimated) title.append(el("span", "≈ estimate", "tag"));
  const u = S.usage[FoodLib.keyOf(f)];
  if (u && u.n > 1) title.append(el("span", `${u.n}×`, "tag used"));
  const sub = [f.nameGr && f.nameGr !== f.name ? f.nameGr : "", f.brand === chain ? "" : f.brand, f.category ? "" : (f.source || "my food")].filter(Boolean).join(" · ");
  nm.append(title);
  if (sub) nm.append(el("div", sub, "sub"));
  const [k, unit] = kcalLabel(f), kc = el("div", k, "kc");
  kc.append(el("small", unit.trim()));
  pick.append(nm, kc);
  pick.onclick = () => openSheet(f);
  row.append(pick);
  if (!f.category) {
    const x = el("button", "✕", "x"); x.setAttribute("aria-label", "Delete " + f.name + " from my foods");
    x.onclick = () => { if (!confirm(`Delete "${f.name}" from my foods?`)) return; const i = S.foods.indexOf(f); if (i >= 0) S.foods.splice(i, 1); save(); renderFoods(); };
    row.append(x);
  }
  return row;
}
function renderFoods() {
  renderChips();
  const all = BUILTIN.concat(S.foods);
  const list = FoodLib.search(all, { query: $("fq").value, category: cat, chain, kind, usage: S.usage });
  const box = $("foods");
  box.replaceChildren(...list.slice(0, limit).map(foodRow));
  if (!list.length) {
    const msg = cat === "Recent" ? "Foods you add will show here." : cat === "My foods" ? "Foods you save from USDA, barcode or a label show here." : "Nothing found. Try another word, Greek or English, or use the options below.";
    box.append(el("div", msg, "dim"));
  }
  $("more").hidden = list.length <= limit;
  $("more").textContent = `Show more (${list.length - limit})`;
  $("legend").textContent = `${BUILTIN.length} foods are built into the app and work offline. ≈ estimate = home recipe or typical values, real values vary.`;
}
$("fq").oninput = () => { limit = 40; renderFoods(); };
$("more").onclick = () => { limit += 40; renderFoods(); };

// ---------- Add food: amount sheet ----------
let chosen = null;
function amount() {
  return chosen.basis === "serving" ? dec($("sServ").value) : dec($("sGrams").value);
}
function validAmount(a) { return chosen.basis === "serving" ? a > 0 && a <= 100 : a > 0 && a <= 5000; }
function openSheet(food) {
  chosen = food;
  const serving = food.basis === "serving", u = S.usage[FoodLib.keyOf(food)];
  $("sName").textContent = food.name;
  const bits = [food.nameGr && food.nameGr !== food.name ? food.nameGr : "", food.brand,
    serving ? `1 serving${food.servingG ? " ≈ " + Math.round(food.servingG) + " g" : ""}: ${Math.round(food.kcal)} kcal` : per100(food)];
  $("sSub").textContent = bits.filter(Boolean).join(" · ");
  $("sEst").textContent = FoodLib.estimateNote(food);
  $("sEst").hidden = !food.estimated;
  $("sGramsBox").hidden = serving; $("sServBox").hidden = !serving;
  if (serving) {
    $("sServ").value = fmtAmount(u && u.amount && u.amount <= 100 ? u.amount : 1);
  } else {
    const first = food.portions && food.portions[0];
    $("sGrams").value = fmtAmount(u && u.amount ? u.amount : first ? first.grams : 100);
    $("sPortions").replaceChildren(...(food.portions || []).map(p => {
      const b = chip(/\d\s*g\b/.test(p.label) ? p.label : `${p.label} · ${r1(p.grams)} g`, false, () => { $("sGrams").value = fmtAmount(p.grams); updateSheet(); });
      b.dataset.grams = p.grams; return b;
    }));
  }
  const src = $("sSource"); src.replaceChildren();
  if (food.source) {
    src.append("Source: " + food.source);
    if (typeof food.url === "string" && /^https:\/\//i.test(food.url)) {
      const a = el("a", "link"); a.href = food.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.style.color = "var(--dim)";
      src.append(" (", a, ")");
    }
  }
  $("sheet").hidden = false;
  updateSheet();
}
function updateSheet() {
  if (!chosen) return;
  const a = amount(), ok = validAmount(a);
  document.querySelectorAll("#sPortions button").forEach(b => b.classList.toggle("on", Number(b.dataset.grams) === a));
  $("sAdd").disabled = !ok;
  if (!ok) {
    $("sPreview").textContent = "—";
    $("sAfter").textContent = chosen.basis === "serving" ? "Enter servings (e.g. 1 or 0.5)." : "Enter grams (1-5000) or tap a portion.";
    $("sAdd").textContent = "Add";
    return;
  }
  const v = Calc.entry(chosen.basis === "serving" ? { food: chosen, servings: a } : { food: chosen, grams: a });
  $("sPreview").textContent = `${chosen.estimated ? "≈ " : ""}${Math.round(v.kcal)} kcal`;
  const left = leftAfter(v.kcal);
  $("sAfter").textContent = macrosText(v) + (left === null ? "" : ` · then ${Math.abs(left)} kcal ${left >= 0 ? "left" : "over"}`);
  $("sAdd").textContent = `Add ${Math.round(v.kcal)} kcal`;
}
function closeSheet() { $("sheet").hidden = true; chosen = null; }
$("sGrams").oninput = updateSheet;
$("sServ").oninput = updateSheet;
$("sMinus").onclick = () => { const a = dec($("sServ").value); $("sServ").value = fmtAmount(Math.max(0.5, (a > 0 ? Math.ceil(a * 2) / 2 : 1) - 0.5)); updateSheet(); };
$("sPlus").onclick = () => { const a = dec($("sServ").value); $("sServ").value = fmtAmount(Math.min(100, (a > 0 ? Math.floor(a * 2) / 2 : 0) + 0.5)); updateSheet(); };
$("sClose").onclick = closeSheet;
$("sheet").onclick = e => { if (e.target === $("sheet")) closeSheet(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("sheet").hidden) closeSheet(); });
for (const id of ["sGrams", "sServ"]) $(id).addEventListener("keydown", e => { if (e.key === "Enter") $("sAdd").click(); });

$("sAdd").onclick = () => {
  if (!chosen) return;
  const a = amount();
  if (!validAmount(a)) return updateSheet();
  const food = FoodLib.snapshot(chosen), d = day();
  const entry = chosen.basis === "serving" ? { food, servings: a } : { food, grams: a };
  const key = FoodLib.keyOf(chosen), before = S.usage[key] ? Object.assign({}, S.usage[key]) : null;
  const wasUser = !chosen.category, savedBefore = S.foods.slice();  // only for a failed save
  (S.log[d] ||= []).push(entry);
  S.usage[key] = { n: (before ? before.n : 0) + 1, last: Date.now(), amount: a };
  if (wasUser) remember(chosen);
  if (!save()) { // roll back so the screen matches what is stored
    S.log[d].splice(S.log[d].indexOf(entry), 1); if (before) S.usage[key] = before; else delete S.usage[key]; S.foods = savedBefore; return;
  }
  const v = Calc.entry(entry), left = leftAfter(0);
  closeSheet();
  $("fq").value = ""; limit = 40;
  render();
  $("addLeft").classList.remove("flash"); void $("addLeft").offsetWidth; $("addLeft").classList.add("flash");
  toast(`Added ${entryName(entry)}: ${Math.round(v.kcal)} kcal.` + (left === null ? "" : ` ${Math.abs(left)} kcal ${left >= 0 ? "left" : "over"}.`), () => {
    const list = S.log[d] || [], i = list.indexOf(entry);
    if (i >= 0) list.splice(i, 1);
    if (!list.length) delete S.log[d];
    if (before) S.usage[key] = before; else delete S.usage[key];
    save(); render();
  });
};

let toastTimer = 0, undoFn = null;
function toast(text, undo) {
  $("toastText").textContent = text; undoFn = undo;
  $("undo").hidden = !undo; $("toast").hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { $("toast").hidden = true; undoFn = null; }, 7000);
}
$("undo").onclick = () => { const f = undoFn; undoFn = null; $("toast").hidden = true; clearTimeout(toastTimer); if (f) { f(); toast("Removed.", null); } };

// External foods (USDA, barcode, label) are kept in "my foods" once used; newer values replace older ones.
function remember(food) {
  const i = S.foods.findIndex(f => f.name === food.name && f.source === food.source);
  if (i >= 0) S.foods.splice(i, 1);
  S.foods.unshift(food);
}

$("search").onclick = async () => {
  const q = $("q").value.trim(), out = $("results");
  if (!q) return;
  out.textContent = "Searching...";
  try {
    const url = "https://api.nal.usda.gov/fdc/v1/foods/search?" + new URLSearchParams({ api_key: S.apiKey || "DEMO_KEY", query: q, dataType: "Foundation,SR Legacy", pageSize: "20" });
    const res = await fetch(url);
    if (res.status === 429) throw new Error("USDA limit reached. Add your free key on the Me tab or try later.");
    if (!res.ok) throw new Error("USDA error " + res.status + ". Check your key.");
    const foods = ((await res.json()).foods || []).map(Calc.fromUSDA).filter(Boolean);
    out.replaceChildren(...foods.map(f => item(f.name, per100(f), ["Pick", () => openSheet(f)])));
    if (!foods.length) out.textContent = "No usable result. Try simpler English words.";
  } catch (e) { out.textContent = e.message || "No connection."; }
};
$("q").addEventListener("keydown", e => { if (e.key === "Enter") $("search").click(); });

$("lookup").onclick = async () => {
  const code = $("code").value.replace(/\D/g, ""), out = $("codeResult");
  if (code.length < 8) return out.textContent = "Type all the digits.";
  out.textContent = "Looking...";
  try {
    const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,brands,nutriments`);
    if (res.status === 404) return out.textContent = "Not found. Type it from the label below.";
    if (!res.ok) throw new Error("Open Food Facts error " + res.status);
    const data = await res.json();
    const food = data.product && Calc.fromOFF(code, data.product);
    if (!food) return out.textContent = "Not found or incomplete. Type it from the label below.";
    out.replaceChildren(item(food.name, per100(food), ["Pick", () => openSheet(food)]));
  } catch (e) { out.textContent = e.message || "No connection."; }
};

$("custom").onclick = () => {
  const name = $("cName").value.trim();
  const [kcal, protein, carbs, fat] = ["cKcal", "cP", "cC", "cF"].map(i => dec($(i).value));
  if (!name || ![kcal, protein, carbs, fat].every(x => x >= 0)) return alert("Fill in the name and all four numbers (0 is fine).");
  if (protein + carbs + fat > 100 || kcal > 920) return alert("These numbers are impossible per 100 g. Check the label.");
  const food = { name, source: "my label", kcal, protein, carbs, fat };
  remember(food); save();
  ["cName", "cKcal", "cP", "cC", "cF"].forEach(i => $(i).value = "");
  renderFoods(); openSheet(food);
};

Calc.ACTIVITY.forEach(a => { const o = el("option", a.label); o.value = a.v; $("activity").append(o); });
function fillMe() {
  const p = S.profile || {};
  for (const k of ["sex", "age", "height", "weight"]) $(k).value = p[k] ?? "";
  $("activity").value = p.activity ?? 1.55;
  $("cutRate").value = S.opts.cutRate; $("surplus").value = S.opts.surplus; $("adjust").value = S.opts.adjust || "";
  $("key").value = S.apiKey;
}
function renderPlans() {
  const box = $("plans"), p = currentPlan();
  box.hidden = !!p.error;
  if (p.error) return;
  box.replaceChildren(el("h2", "Tap your goal"), el("div", `BMR ${p.bmr} kcal, BMI ${p.bmi}`, "dim"));
  for (const [id, title] of [["maintain", "Maintenance"], ["cut", "Deficit (lose fat)"], ["bulk", "Surplus (build muscle)"]]) {
    const t = p[id];
    if (!t) { box.append(el("p", "Deficit is switched off: your BMI is under 18.5.", "warn")); continue; }
    const b = el("button", undefined, "goal" + (S.goal === id ? " on" : ""));
    b.append(el("div", `${title}: ${t.kcal} kcal`), el("div", `Protein ${t.protein} g, carbs ${t.carbs} g, fat ${t.fat} g`, "dim"));
    b.onclick = () => { S.goal = id; save(); renderPlans(); };
    box.append(b);
  }
  if (p.floored) box.append(el("p", "Deficit was limited so you do not go below your BMR.", "warn"));
}
$("saveMe").onclick = () => {
  const profile = { sex: $("sex").value, age: dec($("age").value), height: dec($("height").value), weight: dec($("weight").value), activity: Number($("activity").value) };
  const adjust = dec($("adjust").value || "0");
  const error = Calc.validate(profile) || (Math.abs(adjust) <= 1000 ? null : "Correction must be between -1000 and 1000.");
  $("meError").textContent = error || "";
  if (error) return $("plans").hidden = true;
  S.profile = profile;
  S.opts = { cutRate: Number($("cutRate").value), surplus: Number($("surplus").value), adjust };
  save(); renderPlans();
};
$("key").onchange = () => { S.apiKey = $("key").value.trim(); save(); };

$("saveWeight").onclick = () => {
  const d = day(), w = dec($("weighin").value);
  if ($("weighin").value.trim() === "") delete S.weights[d];
  else if (w >= 35 && w <= 250) S.weights[d] = w;
  else return alert("Weight in kg (35-250).");
  save(); render();
};

$("export").onclick = async () => {
  const name = `gymfuel-backup-${todayStr()}.json`;
  const copy = Object.assign({}, S, { apiKey: "" });
  const file = new File([JSON.stringify(copy, null, 2)], name, { type: "application/json" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch (e) {} return; }
  const a = el("a"); a.href = URL.createObjectURL(file); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
$("import").onchange = async () => {
  const file = $("import").files[0];
  if (!file) return;
  try {
    const d = FoodLib.checkBackup(JSON.parse(await file.text()));
    if (!d) throw 0;
    if (confirm("Replace the data on this phone with this backup?")) {
      S = Object.assign(blank(), d, { apiKey: S.apiKey }); save(); fillMe(); renderPlans(); render();
    }
  } catch (e) { alert("That is not a valid Gym Fuel backup."); }
  $("import").value = "";
};

function render() { renderToday(); renderAddHead(); renderFoods(); renderPlans(); if (chosen) updateSheet(); }
$("day").value = todayStr();
$("day").onchange = () => { day(); render(); };
// After midnight, move to the new day, unless another day was picked on purpose.
let seen = todayStr();
function checkDate() {
  const now = todayStr();
  if (now === seen) return;
  if ($("day").value === seen) $("day").value = now;
  seen = now; render();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkDate(); });
window.addEventListener("focus", checkDate);
setInterval(checkDate, 60000);
fillMe(); render();
if (!S.profile) show("me");
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
