// Boot, in the browser. It opens only when it is pressed, reads the page that is open, and keeps nothing.
const M = document.getElementById("m"), X = globalThis.chrome || globalThis.browser;
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n === "text" ? (e.textContent = v) : e.setAttribute(n, v); e.append(...k); return e; };
// This part runs inside the shop's page. Menus, forms, the delivery address and anything typed are taken out before Boot sees a word.
function take() {
  const d = document.documentElement.cloneNode(true);
  d.querySelectorAll("input,textarea,select,form[action*=sign],[contenteditable],[id*=address i],[class*=address i],[id*=location i],[id*=deliver i][id*=nav i],[id*=account i],[class*=account i],[id*=cart i],script:not([type='application/ld+json']),style,svg,iframe,video,canvas").forEach((e) => e.remove());
  return { url: location.href.split("#")[0], html: d.outerHTML.slice(0, 3e6) };
}
const ring = (n, of) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), c = 2 * Math.PI * 26; s.setAttribute("width", 68); s.setAttribute("height", 68); s.setAttribute("viewBox", "0 0 68 68"); s.setAttribute("aria-hidden", "true"); for (const [col, len] of [["#e2d9ca", c], ["#2c6e52", (c * n) / of]]) { const r = document.createElementNS(s.namespaceURI, "circle"); for (const [k, v] of Object.entries({ cx: 34, cy: 34, r: 26, fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": `${len} ${c}`, transform: "rotate(-90 34 34)" })) r.setAttribute(k, v); s.append(r); } const t = document.createElementNS(s.namespaceURI, "text"); for (const [k, v] of Object.entries({ x: 34, y: 40, "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: "#1f1d19", "font-family": "Br" })) t.setAttribute(k, v); t.textContent = n; s.append(t); return s; };
const line = (c) => el("li", { class: c.met ? "" : "n" }, el("i", { "aria-hidden": "true", text: c.met ? "✓" : "?" }), el("div", {}, el("b", { text: c.name }), ...(c.met && c.quote ? [el("span", { text: String(c.quote).slice(0, 110) })] : [])));
function draw(r) {
  const p = r.product, G = r.gold, on = G.checks.filter((c) => c.met === true), off = G.checks.filter((c) => c.met === false && !c.more), q = r.questions[0];
  M.replaceChildren(el("h1", { text: (p.name || "This page").slice(0, 110) }), el("p", { class: "by", text: [p.brand, p.price ? "₹" + Number(p.price).toLocaleString("en-IN") : ""].filter(Boolean).join(" · ") }),
    el("div", { class: "grade" }, ring(G.met, G.of), el("div", {}, el("strong", { text: G.says }), el("p", { text: `${G.met} of ${G.of} questions answered. It is about the page, not how good the product is.` }))),
    el("h2", { text: "It leaves out" }), el("ul", {}, ...off.slice(0, 4).map(line)), el("h2", { text: "It tells you" }), el("ul", {}, ...on.slice(0, 4).map(line)));
  if (q) { const b = el("button", { type: "button", text: "Copy the question" }); b.onclick = async () => { await navigator.clipboard.writeText(q.ask); b.textContent = "Copied"; }; M.append(el("div", { class: "ask" }, el("p", {}, el("b", { text: "Ask the seller: " }), q.ask), b)); }
  if (p.marketplace) M.append(el("p", { class: "by", text: "This is a big shopping site. The brand’s own page usually says more." }));
  // the page address goes to Boot only if this is pressed, and without anything after the question mark
  M.append(el("div", { class: "row" }, el("a", { class: "b", target: "_blank", rel: "noopener", href: "https://zeroingnow.com/boot/?url=" + encodeURIComponent(r.url.split("?")[0]), text: "Open this in Boot" })));
}
(async () => {
  try {
    const [tab] = await X.tabs.query({ active: true, currentWindow: true });
    if (!/^https?:/.test(tab?.url || "")) throw new Error("Open a product page first, then press Boot.");
    const [{ result }] = await X.scripting.executeScript({ target: { tabId: tab.id }, func: take });
    const r = globalThis.BootCheck(result.url, result.html); if (!r.product.name || (!r.product.structured && !r.product.price && r.gold.met < 5)) throw new Error("This doesn’t look like a product page. Open the page of one thing you might buy.");
    draw(r);
  } catch (e) { M.replaceChildren(el("p", { class: "wait", text: /Cannot access|cannot be scripted/i.test(e.message) ? "The browser doesn’t let Boot read this page." : e.message })); }
})();
