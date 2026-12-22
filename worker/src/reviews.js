// Reviews, ratings, complaints and the first-visit form.
// House rules: hard criticism stays up; abuse is starred out; threats, slurs and other people's personal details are held back.
// Nothing here identifies a person: no accounts, no raw IP. A daily salted hash only limits how many posts one connection can make.

// The strict scoring system: six things every product is judged on, 1 to 5 each.
export const CRITERIA = [
  ["matches_page", "Matches what the page said", 0.25],
  ["quality", "Quality and how long it lasts", 0.2],
  ["value", "Worth the money", 0.2],
  ["label_info", "Label and information complete", 0.15],
  ["service", "Delivery, returns and replies", 0.1],
  ["maker", "Open about who made it", 0.1],
];
export const KINDS = ["review", "complaint", "tip"];
export const COMPLAINTS = ["not_delivered", "wrong_item", "damaged", "refund", "misleading_claim", "quality", "overcharged", "other"];
const ROLES = ["shopper", "brand", "creator"];

// Words starred out, not deleted, so the point of a rude but real complaint survives.
const ABUSE = ["fuck", "fucking", "shit", "bitch", "bastard", "asshole", "dick", "cunt", "motherfucker", "idiot", "moron", "stupid",
  "chutiya", "chutiye", "madarchod", "behenchod", "bhenchod", "bhosdi", "bhosdike", "gandu", "harami", "kutta", "kutti", "kamina", "randi", "saala", "saali", "lodu", "lavde", "lund"];
// Held back entirely: threats and slurs that target people or groups.
const HOLD = [/\b(kill|murder|rape|burn)\s+(you|him|her|them|the owner|the founder)\b/i, /\b(maar\s*dunga|jaan\s*se)\b/i,
  /\b(chamar|bhangi|katua|mulla|nigger|faggot|tranny)\b/i];
const PHONE = /(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g;
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/g;
const LINK = /https?:\/\/\S+|www\.\S+/gi;

export function moderate(text) {
  let t = String(text || "").replace(/\s+/g, " ").trim().slice(0, 1500);
  const flags = [];
  if (HOLD.some((re) => re.test(t))) return { status: "held", text: t, flags: ["threat_or_slur"] };
  if (t.search(PHONE) >= 0 || t.search(EMAIL) >= 0) { flags.push("personal_details_removed"); t = t.replace(PHONE, "[number removed]").replace(EMAIL, "[email removed]"); }
  if (t.search(LINK) >= 0) { flags.push("link_removed"); t = t.replace(LINK, "[link removed]"); }
  const re = new RegExp("\\b(" + ABUSE.join("|") + ")\\b", "gi");
  if (re.test(t)) { flags.push("language_starred"); t = t.replace(re, (w) => w[0] + "*".repeat(w.length - 1)); }
  const letters = t.replace(/[^a-z]/gi, "");
  if (letters.length > 20 && letters.replace(/[^A-Z]/g, "").length / letters.length > 0.7) { t = t.toLowerCase(); flags.push("shouting_lowered"); }
  if (t.length < 12) return { status: "held", text: t, flags: [...flags, "too_short"] };
  return { status: "shown", text: t, flags };
}

// One score per product, out of 5, honest about how little is known: shrunk towards 2.5 until enough people have rated it,
// and pulled down by open complaints. Below 3 ratings it is shown as "not enough reviews yet".
export function trustScore(rows) {
  const rated = rows.filter((r) => r.kind === "review" && r.scores);
  const complaints = rows.filter((r) => r.kind === "complaint").length;
  const per = Object.fromEntries(CRITERIA.map(([k]) => [k, []]));
  for (const r of rated) { const s = typeof r.scores === "string" ? JSON.parse(r.scores) : r.scores; for (const [k] of CRITERIA) if (s[k] >= 1 && s[k] <= 5) per[k].push(s[k]); }
  const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const criteria = CRITERIA.map(([k, label, w]) => ({ key: k, label, weight: w, avg: avg(per[k]) && Math.round(avg(per[k]) * 10) / 10, n: per[k].length }));
  const n = rated.length;
  const raw = criteria.reduce((s, c) => s + (c.avg ?? 2.5) * c.weight, 0);
  const PRIOR = 5;
  let score = (raw * n + 2.5 * PRIOR) / (n + PRIOR);
  score -= Math.min(1.5, complaints * 0.25); // every complaint costs a quarter point, up to one and a half
  score = Math.max(1, Math.round(score * 10) / 10);
  return { score: n >= 3 ? score : null, ratings: n, complaints, criteria, note: n >= 3 ? "Weighted, shrunk towards the middle until many people rate it, and lowered by complaints." : "Not enough reviews yet to score fairly." };
}

const today = () => new Date().toISOString().slice(0, 10);
async function hashIp(req) {
  const ip = req.headers.get("cf-connecting-ip") || "0";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + "|boot|" + today()));
  return [...new Uint8Array(d)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const clean = (s, n) => String(s || "").replace(/[<>]/g, "").trim().slice(0, n);

export async function reviewsList(env, item) {
  if (!env.DB) return { reviews: [], trust: trustScore([]) };
  item = clean(item, 200);
  if (!item) return { error: "Say which product." };
  const all = await env.DB.prepare("SELECT id, kind, stars, scores, body, name, role, flags, helpful, reply, created FROM reviews WHERE item=? AND status='shown' ORDER BY helpful DESC, id DESC LIMIT 100").bind(item).all();
  const rows = (all.results || []).map((r) => ({ ...r, scores: r.scores ? JSON.parse(r.scores) : null, flags: r.flags ? JSON.parse(r.flags) : [] }));
  return { item, trust: trustScore(rows), reviews: rows, rules: "Hard criticism stays. Abuse is starred out. Threats, slurs and personal details are held back." };
}

export async function reviewAdd(env, b, req) {
  if (!env.DB) return { saved: false, note: "No database is connected." };
  const item = clean(b.item, 200), kind = KINDS.includes(b.kind) ? b.kind : "review", role = ROLES.includes(b.role) ? b.role : "shopper";
  if (!item) return { saved: false, error: "Say which product." };
  if (b.website) return { saved: true }; // a hidden field only bots fill in
  const ip = await hashIp(req);
  const n = await env.DB.prepare("SELECT COUNT(*) n FROM reviews WHERE ip_hash=? AND created >= ?").bind(ip, today()).first();
  if ((n?.n || 0) >= 5) return { saved: false, error: "That's five posts today from this connection. Please come back tomorrow." };
  const m = moderate(b.body);
  let scores = null, stars = null;
  if (kind === "review") {
    scores = {};
    for (const [k] of CRITERIA) { const v = Number(b.scores?.[k]); if (v >= 1 && v <= 5) scores[k] = Math.round(v); }
    if (Object.keys(scores).length < 3) return { saved: false, error: "Rate at least three of the six things." };
    stars = Math.round(Object.values(scores).reduce((x, y) => x + y, 0) / Object.keys(scores).length);
  }
  const flags = [...m.flags];
  if (kind === "complaint") flags.push("complaint:" + (COMPLAINTS.includes(b.complaint) ? b.complaint : "other"));
  if (role === "brand") flags.push("says_they_are_the_brand_not_verified");
  await env.DB.prepare("INSERT INTO reviews (item, kind, stars, scores, body, name, role, status, flags, ip_hash, created) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
    .bind(item, kind, stars, scores && JSON.stringify(scores), m.text, clean(b.name, 40) || null, role, m.status, JSON.stringify(flags), ip, new Date().toISOString()).run();
  return m.status === "shown"
    ? { saved: true, shown: true, flags, note: flags.length ? "Posted. We tidied it: " + flags.join(", ").replace(/_/g, " ") + "." : "Posted. Thank you." }
    : { saved: true, shown: false, note: m.flags.includes("too_short") ? "Too short to help anyone. Say a little more." : "Held back: it reads as a threat or a slur. Say what went wrong with the product instead." };
}

export async function reviewHelpful(env, b) {
  if (!env.DB) return { ok: false };
  await env.DB.prepare("UPDATE reviews SET helpful = helpful + 1 WHERE id=? AND status='shown'").bind(Number(b.id) || 0).run();
  return { ok: true };
}

// The first-visit form: four taps, no name or contact. It tells Boot what to build next month.
export async function intakeAdd(env, b) {
  if (!env.DB) return { saved: false };
  const pick = (v, ok) => (ok.includes(v) ? v : null);
  const cats = (Array.isArray(b.cats) ? b.cats : []).map((c) => clean(c, 30)).slice(0, 7).join(",");
  await env.DB.prepare("INSERT INTO intake (month, who, wants, cats, budget, lang, city_tier, created) VALUES (strftime('%Y-%m','now'),?,?,?,?,?,?,?)")
    .bind(pick(b.who, ["shopper", "brand", "creator", "curious"]), pick(b.wants, ["check", "find", "compare", "complain", "learn", "grow"]), cats || null,
      pick(b.budget, ["under500", "500-2000", "2000-5000", "5000plus"]), pick(b.lang, ["en", "hi", "ta", "bn", "mr", "other"]), pick(b.city_tier, ["metro", "city", "town", "abroad"]), new Date().toISOString()).run();
  return { saved: true };
}

export async function monthlyNeeds(env) {
  if (!env.DB) return { month: null };
  const g = async (col) => (await env.DB.prepare(`SELECT ${col} v, COUNT(*) n FROM intake WHERE month=strftime('%Y-%m','now') AND ${col} IS NOT NULL GROUP BY ${col} ORDER BY n DESC`).all()).results;
  const total = await env.DB.prepare("SELECT COUNT(*) n FROM intake WHERE month=strftime('%Y-%m','now')").first();
  const rv = await env.DB.prepare("SELECT kind, COUNT(*) n FROM reviews WHERE created >= date('now','start of month') GROUP BY kind").all();
  return { month: new Date().toISOString().slice(0, 7), answers: total?.n || 0, who: await g("who"), wants: await g("wants"), budget: await g("budget"), lang: await g("lang"), city_tier: await g("city_tier"), posts: rv.results };
}
