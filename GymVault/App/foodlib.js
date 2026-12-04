// Food search, checks and backup validation. No DOM here so it can be tested with node.
(function (root) {
  const MACROS = ["kcal", "protein", "carbs", "fat"];
  const CATEGORIES = ["Basics", "Greek home", "Fast food", "Meat", "Sweets"];
  // Meat sub-filters, worked out from the English and Greek name (no extra data field).
  // Checked in this order; the first match wins. English words match whole words ("ham" not "hamburger"),
  // Greek stems match the start of a word ("αρνί" but not "γαρνιτούρα").
  const MEAT_KINDS = [
    ["Chicken & turkey", ["chicken", "turkey", "poultry", "hen"], ["κοτοπουλ", "κοτα", "γαλοπουλ", "πουλερικ"]],
    ["Lamb", ["lamb", "mutton", "goat"], ["αρνι", "αρνα", "κατσικ", "προβατ", "αμνο"]],
    ["Pork", ["pork", "bacon", "ham", "prosciutto", "pancetta", "gammon"], ["χοιρ", "μπεικον", "ζαμπον", "προσουτο", "παντσετα", "γουρουν"]],
    ["Beef & veal", ["beef", "veal", "steak", "brisket", "sirloin", "ribeye"], ["μοσχ", "βοδιν", "βοειο", "βοδι"]],
  ].map(([kind, words, stems]) => [kind,
    new RegExp("(^|[^a-z])(" + words.join("|") + ")s?([^a-z]|$)"), new RegExp("(^|[^α-ω])(" + stems.join("|") + ")")]);

  // Lower case, no accents, final sigma = sigma. "Σουβλάκι" -> "σουβλακι".
  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/ς/g, "σ").replace(/\s+/g, " ").trim();
  }
  // Greek letters to Latin ("greeklish"), so "souvlaki" or "gemista" finds the Greek name.
  const PAIRS = [["ου", "ou"], ["αι", "ai"], ["ει", "ei"], ["οι", "oi"], ["μπ", "b"], ["ντ", "d"], ["γκ", "g"], ["γγ", "ng"], ["τσ", "ts"], ["τζ", "tz"]];
  const ONE = { α: "a", β: "v", γ: "g", δ: "d", ε: "e", ζ: "z", η: "i", θ: "th", ι: "i", κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", τ: "t", υ: "y", φ: "f", χ: "ch", ψ: "ps", ω: "o" };
  function latin(s) {
    let out = norm(s);
    for (const [g, l] of PAIRS) out = out.split(g).join(l);
    return out.replace(/[α-ω]/g, c => ONE[c] || c);
  }
  // Common alternate spellings, applied to the query.
  const loose = s => s.replace(/ch/g, "h").replace(/y/g, "i").replace(/[ei]+/g, "i").replace(/o+u?/g, "o").replace(/v/g, "b");

  const isObj = x => !!x && typeof x === "object" && !Array.isArray(x);
  const okNum = (x, max) => typeof x === "number" && Number.isFinite(x) && x >= 0 && x <= max;

  // A food as stored in the log or in "my foods". Old data has no basis (= per 100 g).
  function okFood(f) {
    if (!isObj(f) || typeof f.name !== "string" || !f.name.trim() || f.name.length > 300) return false;
    if (f.basis !== undefined && f.basis !== "100g" && f.basis !== "serving") return false;
    const max = f.basis === "serving" ? 5000 : 920;
    if (!MACROS.every(k => okNum(f[k], max))) return false;
    for (const k of ["source", "nameGr", "brand", "id", "category"]) if (f[k] !== undefined && f[k] !== null && typeof f[k] !== "string") return false;
    return true;
  }
  function okEntry(e) {
    if (!isObj(e) || !okFood(e.food)) return false;
    return e.food.basis === "serving" ? okNum(e.servings, 100) && e.servings > 0 : okNum(e.grams, 5000);
  }

  // Built-in list: skip broken items rather than break the app.
  function prepare(list) {
    const seen = new Set(), out = [];
    for (const f of Array.isArray(list) ? list : []) {
      if (!okFood(f) || typeof f.id !== "string" || seen.has(f.id) || !CATEGORIES.includes(f.category)) continue;
      if (f.basis !== "100g" && f.basis !== "serving") continue;
      seen.add(f.id);
      const portions = f.basis === "100g" && Array.isArray(f.portions)
        ? f.portions.filter(p => isObj(p) && typeof p.label === "string" && okNum(p.grams, 5000) && p.grams > 0) : [];
      const food = Object.assign({}, f, { portions, brand: typeof f.brand === "string" ? f.brand : "", nameGr: typeof f.nameGr === "string" ? f.nameGr : "", estimated: !!f.estimated });
      if (!(okNum(f.servingG, 5000) && f.servingG > 0)) delete food.servingG;
      out.push(index(food));
    }
    return out;
  }
  // Searchable text, computed once. Stored off the food so it is never saved.
  const HAY = new WeakMap();
  function index(f) {
    const words = [f.name, f.nameGr, f.brand].filter(Boolean).join(" ");
    const a = norm(words), b = latin(words);
    HAY.set(f, { a, b, c: loose(b) });
    return f;
  }
  function hay(f) { if (!HAY.has(f)) index(f); return HAY.get(f); }

  // 0 = no match. Higher is better: start of name > start of a word > anywhere.
  function score(f, query) {
    const q = norm(query);
    if (!q) return 1;
    const h = hay(f), tokens = q.split(" ");
    let s = 0;
    for (const t of tokens) {
      const tl = latin(t), tc = loose(tl);
      const at = (str, x) => { const i = str.indexOf(x); return i < 0 ? -1 : i === 0 ? 3 : /[\s(,\-/]/.test(str[i - 1]) ? 2 : 1; };
      const best = Math.max(at(h.a, t), at(h.b, tl), at(h.c, tc));
      if (best < 0) return 0;
      s += best;
    }
    return s;
  }

  // "Beef & veal", "Pork", "Lamb", "Chicken & turkey" or "" (unknown, only shown under "All").
  function meatKind(f) {
    const en = norm(f.name), gr = norm(f.nameGr);
    for (const [kind, words, stems] of MEAT_KINDS) if (words.test(en) || stems.test(gr + " " + en)) return kind;
    return "";
  }

  // Text for the "estimate" warning, based on where the numbers come from. "" when not estimated.
  function estimateNote(f) {
    if (!f || !f.estimated) return "";
    if (!f.category) return "≈ Estimate: kcal worked out from protein, carbs and fat (not given by the source).";
    if (f.category === "Greek home") return "≈ Estimate: home recipe. Oil and portion size change it, so treat it as a guide.";
    if (/recipe/i.test(f.source || "")) return "≈ Estimate: home recipe. Ingredients and portion size change it, so treat it as a guide.";
    return "≈ Estimate: typical values for this kind of food, not a specific recipe or brand. Treat it as a guide.";
  }

  // Key used for "recent" and "most used".
  const keyOf = f => f.id && f.category ? "b:" + f.id : "u:" + f.name + "|" + (f.source || "");

  // foods: list; opts: { query, category, chain, kind, usage }. kind = meat sub-filter (only with category "Meat"). Recently / often used come first.
  function search(foods, opts) {
    const o = Object.assign({ query: "", category: "All", chain: "", kind: "", usage: {} }, opts);
    const use = f => o.usage[keyOf(f)] || null;
    const out = [];
    for (const f of foods) {
      if (o.category === "Recent" && !use(f)) continue;
      if (o.category === "My foods" && f.category) continue;
      if (CATEGORIES.includes(o.category) && f.category !== o.category) continue;
      if (o.chain && f.brand !== o.chain) continue;
      if (o.kind && o.category === "Meat" && meatKind(f) !== o.kind) continue;
      const s = score(f, o.query);
      if (s) out.push({ f, s, u: use(f) });
    }
    const rank = u => u ? Math.min(u.n, 20) + (u.last || 0) / 1e12 : 0;  // count first, then most recent
    out.sort((x, y) => o.category === "Recent"
      ? (y.u.last || 0) - (x.u.last || 0)
      : (y.s - x.s) || (rank(y.u) - rank(x.u)) || x.f.name.localeCompare(y.f.name));
    return out.map(x => x.f);
  }

  function chains(foods) {
    return [...new Set(foods.filter(f => f.category === "Fast food" && f.brand).map(f => f.brand))].sort((a, b) => a.localeCompare(b));
  }

  // Copy of a food that goes into the day log, so later list updates do not change past days.
  function snapshot(f) {
    const keep = ["id", "name", "nameGr", "brand", "category", "basis", "kcal", "protein", "carbs", "fat", "servingG", "source", "estimated"];
    const out = {};
    for (const k of keep) if (f[k] !== undefined && f[k] !== "") out[k] = f[k];
    return out;
  }

  // Backup file check. Returns the cleaned data or null.
  function checkBackup(d) {
    if (!isObj(d) || !Array.isArray(d.foods) || !d.foods.every(okFood) || !isObj(d.log) || !isObj(d.weights)) return null;
    for (const [day, list] of Object.entries(d.log)) if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Array.isArray(list) || !list.every(okEntry)) return null;
    for (const [day, kg] of Object.entries(d.weights)) if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !okNum(kg, 250)) return null;
    const out = { foods: d.foods, log: d.log, weights: d.weights };
    if (d.profile === null || isObj(d.profile)) out.profile = d.profile;
    if (isObj(d.opts) && okNum(d.opts.cutRate, 2) && okNum(d.opts.surplus, 50) && typeof d.opts.adjust === "number" && Math.abs(d.opts.adjust) <= 1000)
      out.opts = { cutRate: d.opts.cutRate, surplus: d.opts.surplus, adjust: d.opts.adjust };
    if (["cut", "maintain", "bulk"].includes(d.goal)) out.goal = d.goal;
    if (d.usage !== undefined) {
      if (!isObj(d.usage)) return null;
      const u = {};
      for (const [k, v] of Object.entries(d.usage)) {
        if (!isObj(v) || !okNum(v.n, 1e6) || !okNum(v.last, 1e14)) return null;
        u[k] = { n: v.n, last: v.last };
        if (okNum(v.amount, 5000) && v.amount > 0) u[k].amount = v.amount;
      }
      out.usage = u;
    }
    return out;
  }

  const api = { norm, latin, score, search, chains, prepare, okFood, okEntry, keyOf, snapshot, checkBackup, CATEGORIES, meatKind, estimateNote, MEAT_KINDS: ["Beef & veal", "Pork", "Lamb", "Chicken & turkey"] };
  if (typeof module !== "undefined") module.exports = api; else root.FoodLib = api;
})(this);
