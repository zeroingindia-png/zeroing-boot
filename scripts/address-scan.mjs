// Reads public article and maker pages once and keeps their paragraphs, so a person can check facts. node scripts/address-scan.mjs <in.json> <out.json>
import { readFileSync, writeFileSync } from "node:fs";
const [, , IN, OUT] = process.argv, UA = "BootByZeroing/0.1 (+https://zeroingnow.com/boot/how.html; reads a few public pages once)";
const q = JSON.parse(readFileSync(IN, "utf8")).pages, out = {};
const T = (h) => h.replace(/<(script|style|noscript|nav|footer|svg)[\s\S]*?<\/\1>/gi, " ");
await Promise.all(Array.from({ length: 10 }, async () => { while (q.length) { const [n, u] = q.shift(); try { const r = await fetch(u, { headers: { "user-agent": UA, accept: "text/html" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) { out[n] = { u, e: r.status }; continue; } const h = (await r.text()).slice(0, 3e6), b = T(h);
  let p = [...b.matchAll(/<(p|h1|h2|h3|li)[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => m[2].replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&#8217;|&rsquo;/g, "'").replace(/\s+/g, " ").trim()).filter((x) => x.length > 40); if (p.join("").length < 400) p = [b.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 3500)];
  const mail = [...new Set([...h.matchAll(/[a-z0-9._+-]{2,40}@[a-z0-9-]+(?:\.[a-z]{2,10}){1,2}/gi)].map((x) => x[0].toLowerCase()))].filter((x) => !/\.(png|jpe?g|webp|svg|gif|js|css)$|sentry|example|shopify|wix/.test(x)).slice(0, 4), ig = [...new Set([...h.matchAll(/instagram\.com\/([a-z0-9._]{3,30})/gi)].map((x) => x[1].toLowerCase()))].slice(0, 4), links = [...new Set([...h.matchAll(/href=["'](https?:\/\/[^"'#]+)["']/gi)].map((x) => x[1]))].filter((x) => /blogs\/meet-the-makers\/|ifamartiststories\//.test(x)).slice(0, 60);
  out[n] = { u: r.url, t: p.join(" | ").slice(0, 3800), mail, ig, links }; } catch (e) { out[n] = { u, e: String(e.message).slice(0, 50) }; } } }));
writeFileSync(OUT, JSON.stringify(out, null, 1)); console.log(Object.keys(out).length);
