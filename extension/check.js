// Made by scripts/build-extension.mjs from worker/src. Do not edit here.
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // app/guides-core.js
  var require_guides_core = __commonJS({
    "app/guides-core.js"(exports, module) {
      (function(root) {
        "use strict";
        const norm = (t) => String(t ?? "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
        const STOP = new Set("a an and the of for with in on to by from at or set pack pcs piece pieces size one two three new our your this that is are be it its g gm kg ml l cm mm x".split(" "));
        const stem = (w) => /(ss|x|z|ch|sh)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w;
        const words = (t) => norm(t).split(/[^a-z0-9\u0900-\u097f]+/).filter(Boolean);
        const tokens = (t) => words(t).filter((w) => w.length > 1 && !STOP.has(w) && !/^\d+(ml|gms?|kg|mg|ltr|cm|mm|pcs?)?$/.test(w)).map(stem);
        const SYN = [
          ["kurta", "kurti", "\u0915\u0941\u0930\u094D\u0924\u093E", "\u0915\u0941\u0930\u094D\u0924\u0940", "kurtha"],
          ["saree", "sari", "\u0938\u093E\u0921\u093C\u0940", "saari"],
          ["dupatta", "stole", "\u0926\u0941\u092A\u091F\u094D\u091F\u093E", "chunni", "odhni"],
          ["pyjama", "pajama", "\u092A\u091C\u093E\u092E\u093E", "pyjamas"],
          ["lehenga", "\u0932\u0939\u0902\u0917\u093E", "lehnga"],
          ["salwar", "\u0938\u0932\u0935\u093E\u0930", "shalwar"],
          ["jhola", "tote", "bag", "\u092C\u0948\u0917", "\u091D\u094B\u0932\u093E"],
          ["sling", "crossbody"],
          ["wallet", "purse"],
          ["sunglass", "shade", "\u091A\u0936\u094D\u092E\u093E", "eyewear"],
          ["earring", "\u091D\u0941\u092E\u0915\u093E", "\u091D\u0941\u092E\u0915\u0947", "\u091D\u0941\u092E\u0915\u0940", "jhumka", "jhumki", "jhumke"],
          ["necklace", "\u0939\u093E\u0930", "haar"],
          ["bangle", "\u091A\u0942\u0921\u093C\u0940", "\u0915\u0921\u093C\u093E", "kada", "chudi"],
          ["ghee", "\u0918\u0940", "ghi"],
          ["chai", "tea", "\u091A\u093E\u092F"],
          ["coffee", "kaapi", "\u0915\u0949\u092B\u0940", "\u0915\u0949\u092B\u093C\u0940", "kapi"],
          ["haldi", "turmeric", "\u0939\u0932\u094D\u0926\u0940"],
          ["honey", "\u0936\u0939\u0926", "shahad"],
          ["jaggery", "\u0917\u0941\u0921\u093C", "gur", "gud"],
          ["achaar", "\u0905\u091A\u093E\u0930", "achar", "pickle"],
          ["masala", "\u092E\u0938\u093E\u0932\u093E", "spice"],
          ["atta", "\u0906\u091F\u093E", "flour"],
          ["namkeen", "\u0928\u092E\u0915\u0940\u0928", "snack", "chip"],
          ["mithai", "\u092E\u093F\u0920\u093E\u0908", "sweet"],
          ["chocolate", "\u091A\u0949\u0915\u0932\u0947\u091F", "choco", "cacao", "cocoa"],
          ["millet", "ragi", "bajra", "jowar"],
          ["muesli", "granola"],
          ["sabun", "soap", "\u0938\u093E\u092C\u0941\u0928"],
          ["tel", "oil", "\u0924\u0947\u0932"],
          ["moisturiser", "\u0915\u094D\u0930\u0940\u092E", "moisturizer", "cream", "lotion"],
          ["sunscreen", "\u0938\u0928\u0938\u094D\u0915\u094D\u0930\u0940\u0928", "sunblock", "spf"],
          ["facewash", "cleanser"],
          ["serum", "essence"],
          ["kajal", "\u0915\u093E\u091C\u0932", "kohl"],
          ["lip", "lipbalm"],
          ["shampoo", "\u0936\u0948\u0902\u092A\u0942", "\u0936\u0948\u092E\u094D\u092A\u0942", "shampu"],
          ["jewellery", "jewelry", "jewelery", "jewellry", "\u091C\u094D\u0935\u0947\u0932\u0930\u0940", "\u0917\u0939\u0928\u0947", "\u0917\u0939\u0928\u093E", "gehna"],
          ["bottle", "bottel", "botal", "\u092C\u094B\u0924\u0932"],
          ["pottery", "ceramic", "stoneware", "\u0938\u093F\u0930\u0947\u092E\u093F\u0915"],
          ["silver", "\u091A\u093E\u0902\u0926\u0940", "\u091A\u093E\u0901\u0926\u0940", "chandi"],
          ["embroidery", "embroidered", "\u0915\u0922\u093C\u093E\u0908"],
          ["deodorant", "deo"],
          ["diya", "lamp", "\u0926\u0940\u092F\u093E", "\u0926\u0940\u092A\u0915"],
          ["agarbatti", "\u0905\u0917\u0930\u092C\u0924\u094D\u0924\u0940", "incense", "dhoop"],
          ["candle", "\u092E\u094B\u092E\u092C\u0924\u094D\u0924\u0940"],
          ["mug", "cup", "\u0915\u092A", "\u0915\u0941\u0932\u094D\u0939\u0921\u093C", "kulhad"],
          ["thali", "plate", "\u0925\u093E\u0932\u0940"],
          ["katori", "\u0915\u091F\u094B\u0930\u0940", "bowl"],
          ["dhurrie", "durrie", "rug", "carpet"],
          ["chadar", "\u091A\u093E\u0926\u0930", "bedsheet", "bedcover"],
          ["cushion", "pillow"],
          ["towel", "\u0924\u094C\u0932\u093F\u092F\u093E", "gamcha"],
          ["notebook", "\u0915\u0949\u092A\u0940", "\u0921\u093E\u092F\u0930\u0940", "journal", "diary"],
          ["gift", "\u0924\u094B\u0939\u092B\u093C\u093E", "\u0909\u092A\u0939\u093E\u0930", "\u0917\u093F\u092B\u094D\u091F", "present", "tohfa"],
          ["cotton", "\u0938\u0942\u0924\u0940", "sooti", "suti", "mul", "mulmul"],
          ["silk", "\u0930\u0947\u0936\u092E", "\u0930\u0947\u0936\u092E\u0940", "\u0938\u093F\u0932\u094D\u0915", "resham"],
          ["wool", "\u090A\u0928\u0940", "\u090A\u0928", "woollen", "woolen"],
          ["brass", "\u092A\u0940\u0924\u0932", "pital"],
          ["copper", "\u0924\u093E\u0902\u092C\u093E", "tamba"],
          ["shirt", "\u0936\u0930\u094D\u091F", "\u0915\u092E\u0940\u091C\u093C"],
          ["perfume", "\u0907\u0924\u094D\u0930", "attar", "ittar"],
          ["leather", "\u091A\u092E\u0921\u093C\u093E"],
          ["toy", "\u0916\u093F\u0932\u094C\u0928\u093E", "\u0916\u093F\u0932\u094C\u0928\u0947", "khilona", "khilone"],
          ["doll", "\u0917\u0941\u0921\u093C\u093F\u092F\u093E", "gudiya"],
          ["shoe", "\u091C\u0942\u0924\u0947", "\u091C\u0942\u0924\u093E", "joote", "juta", "footwear", "loafer", "sneaker", "slip-on"],
          ["sandal", "\u0938\u0948\u0902\u0921\u0932", "\u0938\u0948\u0902\u0921\u093F\u0932", "\u091A\u092A\u094D\u092A\u0932", "chappal", "slipper", "slide", "flip"],
          ["jutti", "\u091C\u0942\u0924\u0940", "mojari"],
          ["cookware", "\u092C\u0930\u094D\u0924\u0928", "bartan", "patili", "kadai", "tawa", "utensil"],
          ["clay", "\u092E\u093F\u091F\u094D\u091F\u0940", "mitti", "earthen", "terracotta"],
          ["bamboo", "\u092C\u093E\u0902\u0938", "\u092C\u093E\u0901\u0938", "baans"],
          ["basket", "\u091F\u094B\u0915\u0930\u0940", "tokri"],
          ["curtain", "\u092A\u0930\u094D\u0926\u093E", "\u092A\u0930\u094D\u0926\u0947", "parda"],
          ["chair", "\u0915\u0941\u0930\u094D\u0938\u0940", "kursi"],
          ["quilt", "\u0930\u091C\u093E\u0908", "razai"],
          ["painting", "\u092A\u0947\u0902\u091F\u093F\u0902\u0917", "\u091A\u093F\u0924\u094D\u0930", "chitra", "artwork"],
          ["trip", "\u092F\u093E\u0924\u094D\u0930\u093E", "yatra", "tour", "travel", "journey"],
          ["pad", "\u092A\u0948\u0921", "napkin", "menstrual", "period"],
          ["shawl", "\u0936\u0949\u0932", "shaal", "pashmina"],
          ["paper", "\u0915\u093E\u0917\u093C\u091C\u093C", "\u0915\u093E\u0917\u091C", "kagaz"],
          ["coconut", "\u0928\u093E\u0930\u093F\u092F\u0932", "nariyal"],
          ["handloom", "\u0939\u0925\u0915\u0930\u0918\u093E", "handwoven"],
          ["blockprint", "block", "\u092C\u094D\u0932\u0949\u0915"],
          ["print", "printed", "\u092A\u094D\u0930\u093F\u0902\u091F", "\u091B\u092A\u093E\u0908"],
          ["khadi", "\u0916\u093E\u0926\u0940"],
          ["red", "\u0932\u093E\u0932", "lal"],
          ["blue", "\u0928\u0940\u0932\u093E", "\u0928\u0940\u0932\u0940", "neela", "neeli"],
          ["green", "\u0939\u0930\u093E", "\u0939\u0930\u0940"],
          ["yellow", "\u092A\u0940\u0932\u093E", "\u092A\u0940\u0932\u0940"],
          ["pink", "\u0917\u0941\u0932\u093E\u092C\u0940", "gulabi"],
          ["black", "\u0915\u093E\u0932\u093E", "\u0915\u093E\u0932\u0940"],
          ["white", "\u0938\u092B\u093C\u0947\u0926", "\u0938\u092B\u0947\u0926", "safed"],
          ["orange", "\u0928\u093E\u0930\u0902\u0917\u0940"],
          ["purple", "\u092C\u0948\u0902\u0917\u0928\u0940"],
          ["brown", "\u092D\u0942\u0930\u093E", "\u092D\u0942\u0930\u0940"]
        ].map((g) => g.map((w) => stem(norm(w))));
        const SYN_OF = /* @__PURE__ */ new Map();
        for (const g of SYN) for (const w of g) SYN_OF.set(w, g);
        function within(a, b, max) {
          if (Math.abs(a.length - b.length) > max) return false;
          let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
          for (let i = 1; i <= a.length; i++) {
            const cur = [i];
            let best = i;
            for (let j = 1; j <= b.length; j++) {
              cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
              if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev[j - 2] + 1);
              best = Math.min(best, cur[j]);
            }
            if (best > max) return false;
            prev = cur;
          }
          return prev[b.length] <= max;
        }
        const typoBudget = (w) => w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0;
        const WHOM = [["women", /(^|\s)(women'?s?|woman|womens|lad(?:y|ies)'?s?|girls?'?s?|female|महिला|महिलाओं|औरतों|लड़कियों|लड़की)(?=\s|$)/gi], ["men", /(^|\s)(men'?s?|mens|man|gents?'?s?|boys?'?s?|male|पुरुष|पुरुषों|मर्दों|लड़कों|लड़का)(?=\s|$)/gi], ["kids", /(^|\s)(kids?'?s?|child(?:ren)?'?s?|bab(?:y|ies)'?s?|toddlers?|infants?|बच्चों|बच्चे|बच्चा|शिशु)(?=\s|$)/gi]];
        function forWhom(it) {
          const n = norm(it.name);
          return /\b(women|woman|ladies|girl)/.test(n) ? "women" : /\b(men|man|gents|boy)('?s)?\b/.test(n) ? "men" : it.category === "Toys and kids" || /\b(kid|child|children|baby|toddler)/.test(n) ? "kids" : "";
        }
        const PEOPLE = /(^|\s)(mother|mom|mum|mummy|maa|dad|father|papa|parents?|sister|brother|wife|husband|girlfriend|boyfriend|gf|bf|friends?|boss|teacher|him|her|them|मां|माँ|मम्मी|पापा|पिता|बहन|भाई|पत्नी|पति|दोस्त)(?=\s|$)/gi;
        const FILLER = /(^|\s)(i|i'm|am|is|are|me|my|we|you|do|does|have|has|any|which|what|where|can|could|would|like|give|sell|that|of|want|need|looking|find|show|buy|get|best|good|nice|cheap|affordable|some|something|anything|things?|products?|online|please|budget|price|rs|rupees?|under|below|within|upto|up|than|less|max|maximum|के|लिए|का|की|को|में|कुछ|अच्छा|अच्छी|अच्छे|सस्ता|सस्ती|चाहिए|मुझे|रुपये|रुपए|रुपयों)(?=\s|$)/gi;
        function ask(raw) {
          let t = String(raw || "").trim(), max = 0, whom = "";
          const num = (n, k) => Math.round(Number(String(n).replace(/,/g, "")) * (k ? 1e3 : 1));
          t = t.replace(/(?:under|below|less than|within|upto|up to|max(?:imum)?|budget(?: of)?)\s*(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)\s*(k\b)?(?:\s*(?:rs|rupees?|\/-))?/i, (m, n, k) => {
            max = num(n, k);
            return " ";
          });
          if (!max) t = t.replace(/(?:₹|rs\.?\s*)?([\d,]+)\s*(k\b)?\s*(?:रुपये|रुपए|रु\.?|rs|rupees?)?\s*(?:से कम|के अंदर|के अन्दर|के नीचे|तक|se kam|ke andar|tak)/i, (m, n, k) => {
            max = num(n, k);
            return " ";
          });
          if (!max) t = t.replace(/(?:₹|\brs\.?)\s*([\d,]{2,})/i, (m, n) => {
            max = num(n);
            return " ";
          });
          if (!max && /^₹?\s*[\d,]{3,7}$/.test(t)) {
            max = num(t.replace("\u20B9", ""));
            t = "";
          }
          if (!max) t = t.replace(/(\S\s+)(\d{1,2},?\d{3}|[1-9]\d\d)$/, (m, a, n) => {
            const v = num(n);
            if (v < 100 || v % 50 && v % 100 !== 99) return m;
            max = v;
            return a;
          });
          t = t.replace(/(^|\s)(?:for\s+)?(?:an?\s+)?\d{1,2}(?:\s*(?:-|to)\s*\d{1,2})?\s*-?\s*(?:years?|yrs?|months?|साल|महीने)(?:\s*-?\s*olds?|\s*के)?(?=\s|$)/gi, () => {
            whom = "kids";
            return " ";
          });
          for (const [k, re] of WHOM) {
            re.lastIndex = 0;
            const u = ` ${t} `.replace(re, " ");
            if (u.trim() !== t.trim() && (u.trim() || whom)) {
              whom ||= k;
              t = u.trim();
            }
          }
          const who = PEOPLE.test(t);
          PEOPLE.lastIndex = 0;
          const gift = who || /(^|\s)(gifts?|gifting|presents?|birthday|anniversary|tohfa|तोहफ़ा|तोहफा|उपहार|गिफ्ट|जन्मदिन)(?=\s|$)/i.test(t);
          if (max || gift) {
            t = ` ${t} `;
            for (let i = 0; i < 2; i++) t = t.replace(PEOPLE, " ").replace(FILLER, " ").replace(/(^|\s)(gifts?|gifting|presents?|tohfa|तोहफ़ा|तोहफा|उपहार|गिफ्ट|birthday|anniversary|जन्मदिन|for|a|an|the|to)(?=\s|$)/gi, " ");
          }
          if (!max && !gift && t.trim().split(/\s+/).length > 1) {
            let u = ` ${t} `;
            for (let i = 0; i < 2; i++) u = u.replace(FILLER, " ").replace(/(^|\s)(for|a|an|the|to|with|from|made|in|india|indian)(?=\s|$)/gi, " ");
            if (u.trim()) t = u;
          }
          return { text: t.replace(/\s+/g, " ").trim(), max, gift, whom };
        }
        function expandQuery(q) {
          return tokens(q).map((w) => {
            const g = SYN_OF.get(w);
            return g ? [.../* @__PURE__ */ new Set([w, ...g])] : [w];
          });
        }
        const FIELDS = [["name", 3], ["brand", 3], ["category", 2], ["why", 1], ["price_note", 1], ["tags", 1], ["made", 2]];
        function fieldWords(it) {
          if (it.__fw) return it.__fw;
          const fw = FIELDS.map(([k, wt]) => [k === "tags" ? (it.tags || []).flatMap((t) => tokens(t.replace(/-/g, " "))) : tokens(it[k]), wt, k]);
          Object.defineProperty(it, "__fw", { value: fw, enumerable: false });
          return fw;
        }
        let VOCAB = null;
        const KNOWN = /* @__PURE__ */ new Map();
        function learn(items) {
          VOCAB = /* @__PURE__ */ new Set();
          KNOWN.clear();
          for (const it of items) for (const [ws] of fieldWords(it)) for (const w of ws) VOCAB.add(w);
        }
        function known(alts) {
          if (!VOCAB) return false;
          const k = alts.join("|");
          if (!KNOWN.has(k)) KNOWN.set(k, alts.some((a) => VOCAB.has(a)) || alts.some((a) => a.length >= 4 && [...VOCAB].some((w) => w.startsWith(a))));
          return KNOWN.get(k);
        }
        function matchScore(it, q, named = false) {
          const groups = Array.isArray(q) ? q : expandQuery(q);
          if (!groups.length) return 1;
          let total = 0;
          for (const alts of groups) {
            let best = 0;
            const sure = known(alts);
            for (const [ws, wt, field] of fieldWords(it)) {
              if (named && wt < 2) continue;
              for (const w of ws) alts.forEach((a, ai) => {
                const s = (w === a ? 3 : a.length >= (field === "brand" ? 5 : 3) && w.startsWith(a) ? 2 : !sure && typoBudget(a) && (a.length > 5 || a[0] === w[0]) && within(a, w, typoBudget(a)) ? 1 : 0) * (ai ? 0.8 : 1);
                if (s * wt > best) best = s * wt;
              });
            }
            if (!best) return 0;
            total += best + (alts.includes(kindWord(it)) ? 7 : 0);
          }
          return total;
        }
        const KIND_SETS = {
          wear: [
            ["saree", /\b(saree|sari)s?\b/],
            ["kurta", /\bkurt(a|i|as|is)\b/],
            ["dupatta", /\b(dupatta|stole|scarf|scarves|shawl)s?\b/],
            ["set", /\bco-?ord|\bset\b/],
            ["shirt", /\bshirts?\b/],
            ["dress", /\bdress(es)?\b/],
            ["top", /\b(top|tee|t-shirt|blouse)s?\b/],
            ["sandals", /\b(sandal|slide|slider|flip flop|chappal)s?\b/],
            ["shoes", /\b(shoe|loafer|sneaker|jutti|mojari|heel|wedge|slip-on)s?\b/],
            ["spectacles", /\bspectacles\b/],
            ["watch case", /\bwatch case\b/],
            ["tunic", /\b(tunic|kaftan|phiran|overshirt|jumper|jumpsuit)s?\b/],
            ["ensemble", /\bensembles?\b/],
            ["cloth", /\b(fabric|yarn)s?\b/],
            ["trousers", /\b(pant|pants|trouser|trousers|pyjama|pajama|shorts|skirt)s?\b/],
            ["jacket", /\b(jacket|coat|bundi|vest)s?\b/],
            ["bag", /\b(bag|tote|jhola|sling|backpack|clutch|pouch|crossbody)e?s?\b/],
            ["wallet", /\b(wallet|card holder|purse)s?\b/],
            ["belt", /\bbelts?\b/],
            ["sunglasses", /\b(sunglass|sunglasses|eyewear|glasses)\b/],
            ["jewellery", /\b(earring|necklace|bangle|ring|bracelet|jhumka|pendant)s?\b/]
          ],
          home: [
            ["cookware", /\b(tawa|patili|kadai|cooker|kalchatti|lagaan|chombu|cookware|pan|handi|skillet)s?\b/],
            ["furniture", /\b(chair|coffee table|desk|stool|magazine rack|bench|shelf)s?\b/],
            ["curtain", /\bcurtains?\b/],
            ["basket", /\bbaskets?\b/],
            ["coaster", /\bcoasters?\b/],
            ["table linen", /\b(napkin|runner|table cover|table mat|placemat)s?\b/],
            ["bottle", /\bbottles?\b/],
            ["cushion", /\b(cushion|pillow)s?\b/],
            ["rug", /\b(rug|dhurrie|durrie|carpet|mat)s?\b/],
            ["bedding", /\b(bedsheet|bed sheet|bedcover|quilt|razai|duvet|comforter)s?\b/],
            ["towel", /\b(towel|gamcha)s?\b/],
            ["mug", /\b(mug|cup|kulhad|tumbler|glass)s?\b/],
            ["tableware", /\b(plate|bowl|thali|katori|platter|tray|serveware|dinner)s?\b/],
            ["vase", /\b(vase|planter|pot)s?\b/],
            ["lamp", /\b(lamp|diya|lantern|light)s?\b/],
            ["candle", /\b(candle|incense|agarbatti|dhoop)s?\b/]
          ],
          paper: [["journal", /\b(journal|notebook|diary|sketchbook|planner)s?\b/], ["pen", /\b(pen|pencil)s?\b/]],
          food: [
            ["tea", /\b(tea|chai)s?\b/],
            ["coffee", /\b(coffee|cold brew|espresso|filter)\b/],
            ["chocolate", /\b(chocolate|cacao|cocoa)\b/],
            ["ghee", /\bghee\b/],
            ["honey", /\bhoney\b/],
            ["pickle", /\b(pickle|achaar|achar|chutney)s?\b/],
            ["spice", /\b(masala|spice|chilli|pepper|turmeric|haldi)s?\b/],
            ["snack", /\b(namkeen|chips|snack|bhujia|makhana|nuts?)\b/],
            ["sweet", /\b(mithai|laddoo|ladoo|barfi|sweet)s?\b/],
            ["breakfast", /\b(muesli|granola|oats|cereal|millet)s?\b/],
            ["spread", /\b(butter|spread|jam)s?\b/],
            ["bar", /\bbars?\b/],
            ["oil", /\boils?\b/]
          ],
          play: [["puzzle", /\bpuzzles?\b/], ["doll", /\bdolls?\b/], ["board game", /\b(board game|marbles|gilli|spinning top)\b/], ["book", /\bbooks?\b/], ["climber", /\b(pikler|tower|gym|slide|climber)\b/], ["toy", /\b(toy|vehicle|truck|slider|sorter|easel|set)s?\b/]],
          art: [["class", /\b(masterclass|class|workshop)\b/], ["painting", /\bpaintings?\b/], ["embroidery", /\b(rumal|handkerchief|wall hanging)s?\b/]],
          trip: [["trip", /\b(trip|traverse|escape|safari|journey|winter|walk|trail|tour|stay)s?\b/]],
          pet: [["chew", /\bchews?\b/], ["harness", /\bharness\b/], ["bed", /\b(bed|mat)\b/]],
          grow: [["seeds", /\bseeds?\b/], ["plant", /\bplants?\b/]],
          play2: [["harmonium", /\bharmonium\b/], ["drum", /\b(tabla|khol)\b/], ["yoga mat", /\byoga\b/], ["bat", /\bbats?\b/]],
          clean: [["cleaner", /\b(cleaner|detergent|dishwash\w*)\b/], ["wipes", /\b(towel|wipes?|sponge)\b/]],
          care: [["cloth pads", /\b(pads?|period|liner)s?\b/]],
          body: [
            ["sunscreen", /\b(sunscreen|sunblock|spf)\b/],
            ["cleanser", /\b(face ?wash|cleanser|cleansing)\b/],
            ["serum", /\bserums?\b/],
            ["gel", /\bgels?\b/],
            ["lip", /\blip\b/],
            ["make-up", /\b(kohl|kajal|lipstick|mascara|brow|lip oil|foundation|colour duo)s?\b/],
            ["mask", /\b(mask|scrub|ubtan|pack)s?\b/],
            ["moisturiser", /\b(moisturi[sz]er|cream|lotion|butter)s?\b/],
            ["shampoo", /\bshampoos?\b/],
            ["conditioner", /\bconditioners?\b/],
            ["hair oil", /\bhair oil\b/],
            ["soap", /\b(soap|sabun|bathing bar)s?\b/],
            ["body wash", /\b(body wash|shower gel)\b/],
            ["fragrance", /\b(perfume|deo|deodorant|attar|eau de|mist)s?\b/],
            ["oil", /\boils?\b/]
          ]
        };
        const SETS_FOR = { Clothing: ["wear"], Accessories: ["wear"], Home: ["home", "paper"], Stationery: ["paper", "home"], Food: ["food"], Skincare: ["body"], "Hair and body": ["body", "home"], "Toys and kids": ["play"], "Art and culture": ["art", "home"], "Experiences and services": ["trip"], Wellness: ["care"], Pets: ["pet"], Garden: ["grow"], "Music and sport": ["play2"], Cleaning: ["clean"] };
        function kindOf(it) {
          const sets = SETS_FOR[it.category] || Object.keys(KIND_SETS);
          for (const text of [it.name, it.price_note]) {
            const n = norm(text);
            if (!n) continue;
            for (const k of sets) for (const [kind, re] of KIND_SETS[k]) if (re.test(n)) return kind;
          }
          return "";
        }
        function kindWord(it) {
          if (it.__kw === void 0) Object.defineProperty(it, "__kw", { value: stem(kindOf(it).split(" ")[0]), enumerable: false });
          return it.__kw;
        }
        const COMMON = /* @__PURE__ */ new Set(["made-in-india", "for-me"]);
        function likeness(a, b) {
          if (a.category !== b.category) return 0;
          const ka = kindOf(a), kb = kindOf(b);
          let s = ka && ka === kb ? 5 : 0;
          const ta = new Set(tokens(a.name)), shared = tokens(b.name).filter((w) => ta.has(w));
          s += Math.min(new Set(shared).size, 3) * 1.5;
          s += (a.tags || []).filter((t) => !COMMON.has(t) && (b.tags || []).includes(t)).length * 0.5;
          return s;
        }
        const same = (a, b) => a === b || a.url && a.url === b.url;
        function similar(item, catalog, { others = 4, cheaper = 3 } = {}) {
          const scored = catalog.filter((c) => !c.gone && !same(c, item)).map((c) => ({ c, s: likeness(item, c) })).filter((x) => x.s >= 1.5).sort((x, y) => y.s - x.s || (x.c.price ?? 1e9) - (y.c.price ?? 1e9));
          const out = [], seen = /* @__PURE__ */ new Set();
          for (const { c } of scored) if (c.brand !== item.brand && !seen.has(c.brand)) {
            out.push(c);
            seen.add(c.brand);
            if (out.length >= others) break;
          }
          if (out.length < others) {
            for (const { c } of scored) if (c.brand !== item.brand && !out.includes(c)) {
              out.push(c);
              if (out.length >= others) break;
            }
          }
          const kind = kindOf(item);
          const low = item.price == null ? [] : scored.filter(({ c, s }) => c.price != null && c.price <= item.price * 0.9 && s >= 3 && (!kind || kindOf(c) === kind) && !out.includes(c)).map(({ c }) => c).slice(0, 12).sort((a, b) => a.price - b.price).slice(0, cheaper);
          return { others: out, cheaper: low };
        }
        const slug = (t) => norm(t).replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");
        function assignIds(catalog) {
          const used = /* @__PURE__ */ new Map();
          for (const it of catalog) {
            const base = slug(it.brand + " " + it.name) || "item";
            const n = (used.get(base) || 0) + 1;
            used.set(base, n);
            Object.defineProperty(it, "gid", { value: n === 1 ? base : base + "-" + n, enumerable: false, configurable: true });
          }
          learn(catalog);
          return catalog;
        }
        const PERISHABLE2 = /* @__PURE__ */ new Set(["Food", "Skincare", "Hair and body"]);
        function labelChecklist(category) {
          if (category === "Experiences and services") return { items: [
            ["Who runs it, with an address", "The person or company you are paying, not only a brand name."],
            ["What the price covers", "Stay, food, travel, permits, guide and taxes, and what it leaves out."],
            ["Dates, group size and how hard it is", "So you know who it suits, and who it doesn't."],
            ["Cancelling and refunds", "How much comes back, and by when, if you or they cancel."],
            ["Safety on the day", "First aid, insurance, women travellers, children, altitude."],
            ["Someone to call", "A phone number that works on the day itself."]
          ], licences: [], note: "Ask for the full price with taxes in writing before you pay anything." };
          const L = [
            ["Maker or marketer, with address", "Who is responsible for it, and where they are."],
            ["Country of origin", "Where it was made."],
            ["Net quantity", "How much you get: grams, millilitres, pieces or size."],
            ["MRP (inclusive of all taxes)", "The most anyone may charge for it."]
          ];
          if (PERISHABLE2.has(category)) L.push(["Best before or expiry", "Things that go off must show a date."]);
          L.push(["Customer care contact", "A phone, email or grievance officer to reach if something goes wrong."]);
          L.push(category === "Food" ? ["Full ingredient list", "Every ingredient, in order."] : PERISHABLE2.has(category) ? ["Full ingredient list", "Every ingredient, ideally with INCI names."] : ["Material", "What it's made of, e.g. 100% cotton."]);
          if (category === "Toys and kids") L.push(["Age it is for", "Small parts are a choking risk for a child under three."]);
          const lic = category === "Toys and kids" ? [["ISI mark", "Toys for children under 14 must carry it in India. Handicraft artisans registered with the government are exempt, so ask which applies.", "https://www.bis.gov.in/"]] : category === "Food" ? [["FSSAI licence number", "A 14-digit number you can look up.", "https://foscos.fssai.gov.in/"]] : PERISHABLE2.has(category) ? [["Cosmetic manufacturing licence", "A licence number you can look up.", "https://cdscoonline.gov.in/"]] : [];
          return { items: L, licences: lic, note: "Marketplace listings must show the seller, maker or importer, country of origin, MRP and a grievance contact (Consumer Protection (E-Commerce) Rules, 2020, and the Legal Metrology packaging rules)." };
        }
        const rupees = (n) => "\u20B9" + Number(n).toLocaleString("en-IN");
        function questionsFor(it) {
          const q = ["Who makes this, and where exactly is it made?"];
          if (it.mrp && it.price != null && it.mrp > it.price) q.push(`Did it actually sell at ${rupees(it.mrp)} before this discount? What was the lowest price in the last 30 days?`);
          if (it.category === "Food") q.push("What is the FSSAI licence number, and what is the best-before date of the batch you will send?");
          else if (PERISHABLE2.has(it.category)) q.push("Can you share the full ingredient list and the cosmetic manufacturing licence number?");
          else if (it.category === "Toys and kids") q.push("What age is it for, and does it carry the ISI mark? If not, is the maker a registered handicraft artisan?", "What wood, paint and finish is it? Is it safe if a child chews it?");
          else if (it.category === "Experiences and services") return ["What exactly does the price cover, taxes included, and what will I pay for separately?", "If I cancel, or you do, how much comes back and by when?", "How big is the group, how hard is it, and who is it not right for?", "Who leads it, and what happens if someone is hurt or falls ill?", "Who earns from this trip locally, and how much of it?"];
          else if (it.category === "Wellness") q.push("What is each layer made of, how do I wash and dry it, and how long does it last?");
          else q.push("What exactly is it made of, and how should I care for it?");
          if ((it.tags || []).includes("handloom")) q.push("Is it woven on a handloom? Does it carry the Handloom Mark, and which weavers made it?");
          q.push("What happens if it arrives damaged or isn't what the page showed?");
          return q;
        }
        function standardKnown(it) {
          const tags = it.tags || [];
          const k = [];
          if (tags.includes("made-in-india") && it.category !== "Experiences and services") k.push(["Origin", "Boot's catalogue lists it as made in India, from the brand's own site. Confirm with a live check."]);
          if (it.price != null) k.push(["Price", `A price of ${rupees(it.price)}${it.mrp && it.mrp > it.price ? ` against an MRP of ${rupees(it.mrp)}` : ""} was shown on the brand's site${it.seen ? ` on ${it.seen}` : ""}.`]);
          if (tags.includes("handloom")) k.push(["Craft", "Listed as handloom on the brand's site."]);
          if (tags.includes("ingredients-listed")) k.push(["Honesty", "The brand's page listed its ingredients when Boot last looked."]);
          const unknown = ["Origin", "Honesty", "Craft", "Design", "Culture", "Sustainability", "Price"].filter((g) => !k.some(([n]) => n === g));
          return { known: k, unknown };
        }
        function guideModel(it, catalog) {
          const disc = it.mrp && it.price != null && it.mrp > it.price ? Math.round((1 - it.price / it.mrp) * 100) : null;
          return {
            id: it.gid,
            name: it.name,
            brand: it.brand,
            category: it.category,
            kind: kindOf(it),
            what: it.why || "",
            price: it.price ?? null,
            mrp: it.mrp ?? null,
            discount: disc,
            price_note: it.price_note || "",
            seen: it.seen || "",
            url: it.url,
            source: it.brand_source || "",
            label: labelChecklist(it.category),
            questions: questionsFor(it),
            standard: standardKnown(it),
            similar: similar(it, catalog),
            image: it.image || "",
            from: !!it.from,
            gone: it.gone || "",
            gold: it.gold || null
          };
        }
        const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
        const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const dateText = (d) => {
          const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || "");
          return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : d || "";
        };
        const ICON_PATHS = {
          Pets: '<ellipse cx="12" cy="15.500" rx="4.200" ry="3.500"/><circle cx="6.500" cy="10.500" r="1.600"/><circle cx="10" cy="7.500" r="1.600"/><circle cx="14" cy="7.500" r="1.600"/><circle cx="17.500" cy="10.500" r="1.600"/>',
          Garden: '<path d="M12 20v-8"/><path d="M12 12c0-4 2.500-6 6.500-6 0 4-2.500 6-6.500 6z"/><path d="M12 14.500c0-3-2-4.800-5.500-4.800 0 3 2 4.800 5.500 4.800z"/>',
          "Music and sport": '<circle cx="8" cy="17" r="2.600"/><path d="M10.600 17V5l7 2.200v3"/>',
          Cleaning: '<path d="M9 9h6l1.500 11h-9z"/><path d="M10.500 9V5.500h4.500L17.500 4"/>',
          Skincare: '<path d="M9 3h6v3H9zM7 6h10v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M10 12h4"/>',
          "Hair and body": '<path d="M10 3h4v4h-4zM8 7h8l1 4v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9z"/>',
          Clothing: '<path d="M8 3l-5 4 3 3 2-1v12h8V9l2 1 3-3-5-4a4 4 0 0 1-8 0z"/>',
          Accessories: '<path d="M6 8h12l-1 13H7zM9 8V6a3 3 0 0 1 6 0v2"/>',
          Food: '<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
          Home: '<path d="M3 11l9-7 9 7M6 9v11h12V9"/><path d="M10 20v-5h4v5"/>',
          Stationery: '<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM9 3v18M12 8h4"/>',
          "Toys and kids": '<circle cx="8" cy="17" r="2.6"/><circle cx="16.5" cy="17" r="2.6"/><path d="M5.4 14.4H19V11h-5V7H8.500v4h-3z"/>',
          "Art and culture": '<path d="M4 20l9.500-9.500"/><path d="M12.500 6.500l5 5"/><path d="M14.500 8.500l3.700-3.700a1.700 1.700 0 0 1 2.400 2.400L17 11"/><path d="M4 20c0-3 1.300-4.600 3.300-4.600 1.500 0 2.200 1 2.200 2.200C9.500 19.300 7.500 20 4 20z"/>',
          "Experiences and services": '<path d="M12 21c4-4.700 6-8 6-10.700a6 6 0 0 0-12 0C6 13 8 16.300 12 21z"/><circle cx="12" cy="10.300" r="2.200"/>',
          Wellness: '<path d="M12 20c-4.600-3-7.200-5.800-7.200-9.200A4 4 0 0 1 12 8.300a4 4 0 0 1 7.200 2.500C19.200 14.200 16.600 17 12 20z"/>'
        };
        const icon = (cat, size = 22) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[cat] || '<circle cx="12" cy="12" r="8"/>'}</svg>`;
        const small = (u, w = 500) => !/^https:\/\//.test(u || "") ? "" : /\/cdn\/shop\/|cdn\.shopify\.com/.test(u) ? (() => {
          const x = u.replace(/([?&])(width|height)=\d+&?/g, "$1").replace(/[?&]$/, "");
          return x + (x.includes("?") ? "&" : "?") + "width=" + w;
        })() : u;
        const pic = (u, w, cls = "") => small(u, w) ? `<img${cls ? ` class="${cls}"` : ""} src="${esc(small(u, w))}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-ph>` : "";
        const level = (met, of) => {
          const s = of ? met / of : 0;
          return s >= 2 / 3 ? { n: 3, key: "lot", says: "Tells you a lot" } : s >= 0.5 ? { n: 2, key: "some", says: "Tells you some" } : { n: 1, key: "little", says: "Leaves a lot out" };
        };
        const bars = (n) => `<i class="lv lv${n}" aria-hidden="true"><b></b><b></b><b></b></i>`;
        const LACK = { maker: "maker's address", origin: "country of origin", town: "the place or people behind it", contact: "customer care contact", full_list: "full list of contents", amounts: "amounts or measurements", quantity: "net quantity", making: "how it is made", how: "how to use or care for it", suits: "who it suits", caution: "cautions", date: "shelf life", bold: "proof for a bold claim", green: "the practice behind a green claim", licence: "licence number", checked: "who tested it", price: "a clear price", mrp: "MRP with taxes", pressure: "no pressure lines", lowest30: "30-day lowest price", delivery: "delivery time or cost", returns: "returns", pay: "ways to pay", voices: "buyer reviews", credit: "a maker credited by name", grievance: "where a complaint goes", source: "where the material comes from", last: "how to store or repair it", pack: "what the packaging is", veg: "vegetarian or vegan", unit: "price per 100 g or piece", cancel: "how to cancel", refund: "when a refund arrives", who_pays: "who pays for a return", where: "where it is delivered", faq: "common questions" };
        const medal = (q) => {
          if (!q || q[0] / q[1] < 0.5) return "";
          const l = level(q[0], q[1]);
          return `<span class="md ${l.key}">${bars(l.n)}<span>${l.says}</span></span>`;
        };
        function miniCard(c, link) {
          return `<li><a class="mini wp" href="${esc(link(c))}">${c.image ? pic(c.image, 400) : `<span class="noph" aria-hidden="true">${icon(c.category, 52)}</span>`}<span class="mb">${esc(c.brand)}</span><span class="mn">${esc(c.name)}</span>${c.price != null ? `<span class="mp">${c.from ? "from " : ""}${rupees(c.price)}</span>` : ""}${medal(c.gold)}</a></li>`;
        }
        function guideHtml(m, mode) {
          const yes = (v) => v ? esc(v) : '<span class="ns">Not shown</span>';
          const priceRows = [
            ["Price", m.price != null ? (m.from ? "from " : "") + rupees(m.price) : m.price_note || null],
            ...m.price == null || m.category === "Experiences and services" ? [] : [["MRP", m.mrp != null ? rupees(m.mrp) : null]],
            ...m.price != null && m.price_note ? [["Pack or size", m.price_note]] : [],
            ["Seen on", m.seen ? dateText(m.seen) + ", on the brand's own site" : null]
          ];
          const std = m.standard;
          const go = `<div class="act"><a class="btn" href="${esc(m.url)}" target="_blank" rel="noopener">${m.gone ? "See" : "Buy from"} ${esc(m.brand)} \u2197</a>${mode.live}</div>`;
          return `<article class="guide">
<p class="crumb">${icon(m.category, 16)} <span>${esc(m.category)}</span></p>
${pic(m.image, 900, "gpic")}<h1>${esc(m.name)}</h1>
<p class="by">by <b>${esc(m.brand)}</b>${ownerNote(m.brand) ? ` \xB7 ${esc(ownerNote(m.brand))}` : ""}</p>
${m.gone ? `<p class="goneb">This page was not on the brand's shop when Boot looked on ${dateText(m.gone)}. See what's similar below.</p>` : m.price != null ? `<p class="gtop">${m.from ? "from " : ""}${rupees(m.price)}${m.mrp ? ` <span>MRP ${rupees(m.mrp)}</span>` : ""}${m.price_note ? ` <span>${esc(m.price_note)}</span>` : ""}</p>` : m.price_note ? `<p class="gtop"><span>${esc(m.price_note)}</span></p>` : ""}${go}
${m.gold && !m.gone && m.gold[0] / m.gold[1] < 0.4 ? `<section class="gs1"><h2>How much the page tells you</h2><p>Boot could read only part of this page, so it isn't rated. Look at the brand's own page for the details.</p></section>` : m.gold && !m.gone ? `<section class="gs1"><h2>How much the page tells you</h2><p class="gbig">${bars(level(m.gold[0], m.gold[1]).n)}<b>${level(m.gold[0], m.gold[1]).says}</b></p><p>${m.gold[0]} of ${m.gold[1]} questions answered${m.seen ? `. Read on ${dateText(m.seen)}` : ""}.</p>${m.gold[3] ? `<p>Not on the page: ${esc(m.gold[3].split(" ").map((k) => LACK[k] || k).slice(0, 6).join(", "))}${m.gold[3].split(" ").length > 6 ? ", and more" : ""}.</p>` : ""}<p class="note">The same questions for every brand. It is about the page, not how good the product is. <a href="../how.html#gold">How it works</a></p></section>` : ""}
${m.what ? `<section><h2>What it is</h2><p>${esc(m.what)}</p></section>` : ""}
<section><h2>The basics</h2><dl class="kv">${[["Brand", m.brand], [m.category === "Experiences and services" ? "Where" : "Made in", m.gold ? /\borigin\b/.test(m.gold[3]) || m.gold[0] / m.gold[1] < 0.4 ? null : "India" : std.known.some(([n]) => n === "Origin") ? "India" : null], ...m.gone ? [] : priceRows].map(([k, v]) => `<dt>${k}</dt><dd>${yes(v)}</dd>`).join("")}</dl>${m.discount != null ? `<p class="note">From 1 January 2027, online shops in India must show the lowest price of the last 30 days next to any discount.</p>` : ""}${m.source ? `<p class="note">Where this comes from: <a href="${esc(m.source)}" target="_blank" rel="noopener">${esc((/^https?:\/\/(?:www\.)?([^/]+)/.exec(m.source) || [0, "source"])[1])} \u2197</a></p>` : ""}</section>
${m.similar.others.length ? `<section><h2>Similar, from other makers</h2><ul class="minis">${m.similar.others.map((c) => miniCard(c, mode.link)).join("")}</ul></section>` : ""}
${m.similar.cheaper.length ? `<section><h2>Lower price, similar kind</h2><p class="note">Compare the size, material and label before you choose.</p><ul class="minis">${m.similar.cheaper.map((c) => miniCard(c, mode.link)).join("")}</ul></section>` : ""}
<details class="fold"><summary>Questions to ask the seller</summary><ol class="qs">${m.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol></details>
<details class="fold"><summary>What to check on the label</summary><ul class="chk">${m.label.items.map(([n, w]) => `<li><b>${esc(n)}</b><span>${esc(w)}</span></li>`).join("")}${m.label.licences.map(([n, w, u]) => `<li><b>${esc(n)}</b><span>${esc(w)} <a href="${esc(u)}" target="_blank" rel="noopener">Look it up \u2197</a></span></li>`).join("")}</ul><p class="note">${esc(m.label.note)}</p></details>
<details class="fold"><summary>Against the Zeroing standard</summary>${std.known.length ? `<ul class="known">${std.known.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join("")}</ul>` : ""}<p>Not known yet: ${std.unknown.map(esc).join(", ")}. Boot reads the brand's page live and quotes what it finds.</p></details>
<p class="note">Prices as shown on the brand's own website on the date given. Boot earns nothing from any sale.</p>
</article>`;
        }
        const OWNERS = {
          "SoulTree": ["Owned by Lotus Herbals", "https://beautymatter.com/articles/lotus-herbals-acquires-100-stake-in-soultree"],
          "Ellementry": ["Part of Dileep Industries", "https://yourstory.com/smbstory/indian-handicrafts-products-kitchenware-online-ellementry"],
          "Manam Chocolate": ["Parent company: Almond House", "https://yourstory.com/ys-life/manam-indian-craft-chocolate-distinct-origins-almond-house"],
          "Bombay Sweet Shop": ["Part of Hunger Inc", "https://www.dsgcp.com/brands/hunger-inc"],
          "Okhai": ["A Tata Group initiative", "https://www.tata.com/newsroom/community/building-the-business-of-craft"],
          "Nicobar": ["Founded under Eicher Goodearth", "https://www.nicobar.com/blogs/press-story/where-culture-meets-commerce"],
          "Forest Essentials": ["Part of Est\xE9e Lauder (USA)", "https://www.businesswire.com/news/home/20260304943103/en"],
          "Kama Ayurveda": ["Majority owned by Puig (Spain)", "https://www.cosmeticsdesign-asia.com/Article/2022/09/15/puig-acquires-majority-stake-in-kama-ayurveda-to-drive-india-presence-and-global-wellness-offerings"],
          "Earth Rhythm": ["Majority owned by Nykaa (India)", "https://yourstory.com/2026/09/nykaa-completes-acquisition-additional-stake-earth-rhythm"],
          "Chumbak": ["Owned by G.O.A.T Brand Labs (India)", "https://apparelresources.com/business-news/retail/g-o-t-brand-labs-acquires-chumbak-along-four-d2c-brands/"],
          "Paul and Mike": ["Owned by Synthite (India)", "https://zeezest.com/food/paul-and-mike-founder-vikas-temani-in-an-interview-724"]
        };
        const LINKED = { "Indso": "Run by Zeroing's founder", "Ampor": "Works with Zeroing", "Vedi Kade": "Works with Zeroing", "Syzygy Living": "Works with Zeroing" };
        const art = (cat) => {
          const g = icon(cat, 24).replace(/^<svg[^>]*>|<\/svg>$/g, ""), dark = typeof matchMedia === "function" && matchMedia("(prefers-color-scheme:dark)").matches;
          return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="${dark ? "#2a2724" : "#ece6da"}"/><g transform="translate(43.2 43.2) scale(1.4)" fill="none" stroke="${dark ? "#8f877a" : "#857c6e"}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`).replace(/'/g, "%27");
        };
        const PHOTO = { Clothing: "clothes", Accessories: "carry", Home: "home", Food: "food", Skincare: "skin", "Hair and body": "body", "Art and culture": "art", Garden: "garden", "Music and sport": "play", "Experiences and services": "go" }, photo = (cat) => PHOTO[cat] ? `ph/${PHOTO[cat]}.webp` : art(cat);
        const mix = (t, day = 0) => {
          let h = (2166136261 ^ day) >>> 0;
          for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
          h ^= h >>> 15;
          h = Math.imul(h, 2246822519) >>> 0;
          return (h ^ h >>> 13) >>> 0;
        };
        const ownerNote = (brand) => OWNERS[brand] ? OWNERS[brand][0] : "";
        const api = { ask, OWNERS, LINKED, ownerNote, mix, art, norm, tokens, expandQuery, matchScore, kindOf, likeness, similar, slug, assignIds, labelChecklist, questionsFor, standardKnown, guideModel, rupees, within, esc, dateText, icon, guideHtml, miniCard, learn, forWhom, small, pic, level, bars, LACK, medal, photo };
        if (typeof module !== "undefined" && module.exports) module.exports = api;
        else root.BootCore = api;
      })(typeof self !== "undefined" ? self : exports);
    }
  });

  // .tmp/reader.js
  var ENT = { nbsp: " ", amp: "&", quot: '"', lt: "<", gt: ">", rsquo: "'", "#39": "'", "#8377": "\u20B9", "#x20b9": "\u20B9" };
  var decode = (s) => s.replace(/&(nbsp|amp|quot|lt|gt|rsquo|#39|#8377|#x20b9);/gi, (m, k) => ENT[k.toLowerCase()] ?? m);
  var attr = (tag, name) => {
    const t = tag.slice(0, 4e3), lower = t.toLowerCase(), key = name.toLowerCase();
    let i = 0;
    while ((i = lower.indexOf(key, i)) !== -1) {
      const before = i === 0 ? " " : lower[i - 1];
      let j = i + key.length;
      i = j;
      if (!/[\s"'<]/.test(before)) continue;
      while (j < t.length && /\s/.test(t[j])) j++;
      if (t[j] !== "=") continue;
      j++;
      while (j < t.length && /\s/.test(t[j])) j++;
      const q = t[j];
      if (q !== '"' && q !== "'") continue;
      const close = t.indexOf(q, j + 1);
      return close === -1 ? "" : t.slice(j + 1, close);
    }
    return "";
  };
  function tagsOf(html) {
    const out = [];
    const lower = html.toLowerCase();
    let i = 0, gt = 0;
    while ((i = html.indexOf("<", i)) !== -1) {
      if (html.startsWith("<!--", i)) {
        const c = html.indexOf("-->", i + 4);
        out.push({ name: "#comment", close: false, raw: "", start: i, end: c === -1 ? html.length : c + 3 });
        if (c === -1) break;
        i = c + 3;
        continue;
      }
      if (gt <= i) gt = html.indexOf(">", i + 1);
      if (gt === -1) break;
      const e = gt;
      const m = /^<\/?([a-zA-Z!][a-zA-Z0-9]*)/.exec(html.slice(i, i + 64));
      if (!m) {
        i++;
        continue;
      }
      const raw = html.slice(i, e + 1);
      const name = m[1].toLowerCase(), close = raw[1] === "/";
      out.push({ name, close, raw, start: i, end: e + 1 });
      i = e + 1;
      if (!close && SKIP.has(name) && !raw.endsWith("/>")) {
        const c = lower.indexOf("</" + name, i);
        i = c === -1 ? html.length : c;
      }
    }
    return out;
  }
  var SKIP = /* @__PURE__ */ new Set(["script", "style", "noscript", "svg", "template", "iframe"]);
  var CHROME = /* @__PURE__ */ new Set(["nav", "header", "footer", "aside"]);
  var clean = (s) => decode(s).replace(/\s+/g, " ").trim();
  function parse(html) {
    const tags = tagsOf(html);
    const meta = {}, heads = [], ld = [], products = [];
    let title = "", canonical = "", lang = "", imgs = 0, imgsNoAlt = 0;
    const text = [], body = [];
    let chrome = 0;
    let pos = 0, skipUntil = null, head = null, inTitle = false, inLd = false, ldStart = 0;
    for (const t of tags) {
      if (!skipUntil && t.start > pos) {
        const chunk = html.slice(pos, t.start);
        text.push(chunk);
        if (!chrome) body.push(chunk);
        if (head) head.text.push(chunk);
        if (inTitle) title += chunk;
      }
      pos = t.end;
      if (skipUntil) {
        if (t.close && t.name === skipUntil) {
          if (inLd) {
            inLd = false;
            try {
              const d = JSON.parse(html.slice(ldStart, t.start));
              for (const x of Array.isArray(d) ? d : d["@graph"] || [d]) {
                const ty = x && x["@type"];
                if (!ty) continue;
                ld.push(...[].concat(ty));
                if ([].concat(ty).some((y) => /^Product(Group)?$/.test(y)) && products.length < 5) products.push(x);
              }
            } catch {
            }
          }
          skipUntil = null;
        }
        continue;
      }
      if (SKIP.has(t.name) && !t.close && !t.raw.endsWith("/>")) {
        skipUntil = t.name;
        if (t.name === "script" && t.raw.toLowerCase().includes("application/ld+json")) {
          inLd = true;
          ldStart = t.end;
        }
        continue;
      }
      if (CHROME.has(t.name) && !t.raw.endsWith("/>")) chrome = Math.max(0, chrome + (t.close ? -1 : 1));
      if (t.name === "meta") {
        const k = (attr(t.raw, "name") || attr(t.raw, "property")).toLowerCase();
        if (k) meta[k] = decode(attr(t.raw, "content"));
      } else if (t.name === "img") {
        imgs++;
        if (!attr(t.raw, "alt").trim()) imgsNoAlt++;
      } else if (t.name === "link" && attr(t.raw, "rel").toLowerCase() === "canonical") {
        canonical = attr(t.raw, "href");
      } else if (t.name === "html" && !t.close) {
        lang = attr(t.raw, "lang");
      } else if (t.name === "title") {
        inTitle = !t.close;
      } else if (/^h[1-3]$/.test(t.name)) {
        if (!t.close) head = { name: t.name, text: [] };
        else if (head && head.name === t.name) {
          const h = clean(head.text.join(" "));
          if (h) heads.push([head.name, h]);
          head = null;
        }
      }
      text.push(" ");
      body.push(" ");
    }
    if (!skipUntil && pos < html.length) {
      text.push(html.slice(pos));
      if (!chrome) body.push(html.slice(pos));
    }
    return {
      title: clean(title),
      meta,
      heads,
      text: clean(text.join("")),
      body: clean(body.join("")),
      ld: [...new Set(ld)],
      imgs,
      imgsNoAlt,
      canonical,
      lang,
      products
    };
  }

  // worker/src/gi.gen.js
  var GI_ALL = ["Adamchini Chawal", "Adilabad Dokra", "Agates of Cambay", "Agra Durrie", "Agra Leather Footwear", "Agsechi Vayingim (Agassaim Brinjal)", "Ahmedabad Sodagari Block Print", "Ajara Ghansal Rice", "Alibag White Onion", "Aligarh Tala", "Allagadda Stone Carving", "Allahabad Surkha guava", "Alleppey Coir", "Alleppey Green Cardamom", "Almora Lakhori Mirchi", "Alphonso mango", "Ambaji White Marble", "Ambemohar Rice", "Amroha Dholak", "Andaman Karen Musley rice", "Andhra Pradesh leather puppetry", "Appemidi Mango", "Applique (khatwa) work of Bihar", "Araku Valley Arabica Coffee", "Arani Silk", "Aranmula Kannadi", "Arumbavur Wood Carvings", "Arunachal Orange", "Arunachal Pradesh Adi Apong", "Arunachal Pradesh Adi Kekir", "Arunachal Pradesh Adi Textile", "Arunachal Pradesh Angnyat Millet", "Arunachal Pradesh Apatani Textile", "Arunachal Pradesh Dao", "Arunachal Pradesh Galo Textile", "Arunachal Pradesh Handmade Carpet", "Arunachal Pradesh Khaw Tai", "Arunachal Pradesh Marua Apo", "Arunachal Pradesh Monpa Handmade Paper", "Arunachal Pradesh Monpa Textile", "Arunachal Pradesh Nyishi Textile", "Arunachal Pradesh Singpho Phalap", "Arunachal Pradesh Tai Khamti Textile", "Arunachal Pradesh Tangsa Textile Product", "Arunachal Pradesh Wancho Wooden Craft", "Arunachal Pradesh Yak Churpi", "Assam (orthodox)", "Assam Asharikandi Terracotta Craft", "Assam Bihu Dhol", "Assam Jaapi", "Assam Karbi Anglong Ginger", "Assam Majuli Manuscript Painting", "Assam Mishing Handloom Products", "Assam Pani Meteka Craft", "Atreyapuram Pootharekulu", "Attappady Aattukombu Avara", "Attappady Thuvara", "Authoor Vetrilai", "Bababudangiri Arabica Coffee", "Badlapur Jamun", "Bagh Prints of Madhya Pradesh", "Baghpat Home Furnishings", "Bagru Hand Block Print", "Bahadoli Jamun", "Bakhira Brassware", "Balaghat Chinnor", "Balaramapuram sarees and fine cotton fabrics", "Baluchari Saree", "Banaganapalle Mangoes", "Banaras Gulabi Meenakari Craft", "Banaras Hand Block Print", "Banaras Lal Bharwamirch (Red Pickle Chilli)", "Banaras Lal Peda", "Banaras Langda Aam", "Banaras Metal Casting Craft", "Banaras Metal Repouse Craft", "Banaras Mural Painting", "Banaras Pan (Betel Leaf)", "Banaras Shehnai", "Banaras Tabla", "Banaras Thandai", "Banaras Tirangi Barfi", "Banaras Wood Carving", "Banaras Zardozi", "Banaras brocades and sarees", "Banda Shazar Patthar craft", "Bandar Laddu", "Bangalore Blue Grapes", "Bangalore Rose Onion", "Banglar Muslin", "Banglar Rasogolla", "Bankura Panchmura Terracotta Craft", "Barabanki Handloom Product", "Bardhaman Mihidana", "Bardhaman Sitabhog", "Bareilly Cane and Bamboo", "Bareilly Zari Zardoji", "Basohli Painting", "Basohli Pashmina Woolen Products", "Bastar Dhokra", "Bastar Iron Craft", "Bastar Wooden Craft", "Beed Custard Apple", "Bell Metal Ware of Datia and Tikamgarh", "Bengal Dokra", "Bengal Patachitra", "Berhampur Patta (phoda kumbha) saree and joda", "Bhaderwah Rajmash", "Bhagalpur silk", "Bhagalpuri Zardalu", "Bhalia Wheat", "Bhandara Chinoor Rice", "Bharuch Sujani Weaving", "Bhavani Jamakkalam", "Bhiwapur Chilli", "Bhotia Dann of Uttarakhand", "Bikaner Kashidakari Craft", "Bikaner Usta Kala Craft", "Bikaneri Bhujia", "Blue Pottery of Jaipur", "Bobbili Veena", "Bodo Dokhona", "Bodo Eri Silk", "Bodo Gamsa", "Bodo Gongar Dunjia", "Bodo Gongona", "Bodo Jotha", "Bodo Jwmgra", "Bodo Keradapini", "Bodo Kham", "Bodo Khardwi", "Bodo Serja", "Bodo Sifung", "Bodo Thorkha", "Boka Chaul", "Bomkai saree and fabrics", "Borsuri Tur Dal", "Brass Broidered Coconut Shell Crafts of Kerala", "Budithi Bell and Brass Craft", "Bundelkhand Kathiya Gehu", "Byadagi chilli", "Cannanore Home Furnishings", "Central Travancore Jaggery", "Chakshesang Shawl", "Chamba Chappal", "Chamba Rumal", "Chamoli Wooden Ramman Mask", "Champa silk saree and fabrics", "Chanderi sarees", "Channapatna toys and dolls", "Chedibutta saree", "Chendamangalam Dhoties and Set Mundu", "Chengalikodan Nendran Banana", "Cheriyal Paintings", "Chettinad Kottan", "Chikmagalur Arabica Coffee", "Chiraigaon Karonda of Varanasi", "Chitrakoot Wooden Craft and Toys", "Chokuwa rice of Assam", "Chunar Balua Patthar", "Chunar Glaze Pottery", "Coimbatore Wet Grinder", "Coorg Arabica Coffee", "Coorg Green Cardamom", "Coorg orange", "Cumbum Panneer Thratchai", "Cuttack Rupa Tarakasi", "Dagdi Jowar of Jalna", "Dahanu Gholvad Chikoo", "Dalle Khursani", "Darjeeling Tea", "Devanahalli Pomello", "Dhalapathar Parda & Fabrics", "Dhaniakhali Saree", "Dharmavaram handloom pattu sarees and paavadas", "Dharwad Pedha", "Dhenkanal Magji", "Dindigul Locks", "Durgi Stone Carvings", "East India Leather", "Eathomozhy Tall Coconut", "Edayur Chilli", "Erode Manjal", "Etikoppaka Toys", "Farrukhabad Prints", "Firozabad Glass", "Gadwal sarees", "Gamosa of Assam", "Ganjam Kewda Flower", "Ganjam Kewda Rooh", "Ganjifa Cards of Mysore", "Garad saree", "Gharchola Craft of Gujarat", "Ghazipur Wall-hanging", "Gir Kesar Mango", "Goa Cashew (Kaju or Caju)", "Goa Mankurad Mango", "Goan Bebinca", "Goan Khaje", "Gobindobhog Rice", "Gond Painting of Madhya Pradesh", "Gopalpur Tussar Fabrics", "Gorakhpur Terracotta", "Gujarat Suf Embroidery", "Gulbarga Tur Dal", "Guledgudd Khana", "Guntur Sannam Chilli", "Gwalior Handmade Carpet", "Habaspuri saree and fabrics", "Hadagali Malligae", "Hand Made Carpet of Bhadohi", "Harmal Chilli", "Hathras Hing", "Himachali Chulli Oil", "Himachali Kala Zeera", "Hupari Silver Craft", "Hyderabad Haleem", "Hyderabad Lac Bangles", "Idu Mishmi Textiles", "Ilkal sarees", "Indi Limbe", "Jabalpur Stone Craft", "Jaderi Namakatti", "Jalesar Dhatu Shilp", "Jalgaon Banana", "Jalgaon Bharit Brinjal", "Jalna Sweet Orange", "Jamnagari Bandhani", "Jaunpur Imarti", "Jhabua Kadaknath Black Chicken Meat", "Jodhpur Bandhej Craft", "Joha rice of Assam", "Joynagar Moa", "Kachai Lemon", "Kachchh Shawls", "Kachchhi Kharek", "Kaipad Rice", "Kaji Nemu", "Kalanamak Rice", "Kallakurichi Wood Carving", "Kalonunia Rice", "Kalpi Handmade Paper", "Kamalapur Red Banana", "Kancheepuram Silk", "Kandangi saree", "Kandhamal Haladi", "Kangra Paintings", "Kangra Tea", "Kani Shawl", "Kannauj Perfume", "Kanniyakumari Clove", "Kanpur Saddlery", "Kanthalloor Vattavada Veluthulli", "Kanyakumari Matti Banana", "Kapadaganda: Dungaria Kondh Embroidery Shawl", "Kari Ishad Mango", "Karnataka Bronzeware", "Karuppur Kalamkari Paintings", "Karvath Kati sarees and fabrics", "Kasaragod sarees", "Kashmir Pashmina", "Kashmir Saffron", "Kashmir Sozani Craft", "Kashmir Walnut Wood Carving", "Kashmir paper machie", "Kashmiri Hand Knotted Carpet", "Kasti Coriander", "Kasuti embroidery", "Katarni Rice", "Kathputlis of Rajasthan", "Kavdi Maal of Tuljapur", "Kendrapara Rasabali", "Khandua saree and fabrics", "Khasi Mandarin", "Khola Chilli", "Khurja Pottery", "Kinhal toys", "Kinnauri Shawl", "Kodaikanal Malai Poondu", "Kodungallur Pottuvellari", "Kolhapur Jaggery", "Kolhapuri Chappal", "Kolkatti Jewellery", "Konark stone carving", "Kondapalli bommallu", "Koraput Kalajeera Rice", "Korial saree", "Kota Doria", "Kotpad Handloom fabrics", "Kovai Kora cotton sarees", "Kovilpatti Kadalai Mittai", "Kullu Shawl", "Kumaon Chyura Oil", "Kunthalgiri Khawa", "Kutch Ajrakh", "Kutch Bandhani", "Kutch Embroidery", "Kutch Rogan Craft", "Kuthampally Dhoties and Set Mundu", "Kuthampully sarees", "Kuttiattoor Mango", "Ladakh Raktsey Karpo Apricot", "Ladakh Seabuckthorn", "Ladakh Shingskos", "Lahauli Knitted Socks and Gloves", "Lakadong Turmeric", "Lasalgaon Onion", "Leather Toys of Indore", "Lucknow Chikan Craft", "Lucknow Zardozi", "Machilipatnam Kalamkari", "Maddalam of Palakkad", "Madhubani paintings", "Madur kathi", "Madurai Malli", "Madurai Sungudi", "Magahi Paan", "Mahabaleshwar Strawberry", "Mahabalipuram Stone Sculpture", "Maheshwari Saree and fabrics", "Mahoba Desawari Pan", "Mahoba Gaura Patthar Hastashlip", "Mainpuri Tarkashi", "Majuli Mask of Assam", "Makrana Marble", "Malabar pepper", "Malda Fazli mango", "Malda Khirsapati (Himsagar) mango", "Malda Laxman Bhog mango", "Manamadurai Pottery", "Manapparai Murukku", "Mangalagiri sarees and fabrics", "Mangalwedha Jowar", "Mango Malihabadi Dusseheri", "Manjusha Art", "Marathwada Kesar Mango", "Marayoor Jaggery", "Marcha Rice", "Marthandam Honey", "Mata ni Pachhedi", "Mathura Sanjhi Craft", "Mau saree", "Meerut Scissors", "Meghalaya Chubitchi", "Meghalaya Garo Textile", "Meghalaya Lyrnai Pottery", "Memong Narang", "Miraj Sitar", "Miraj Tanpura", "Mirzapur Handmade Dari", "Mirzapur Pital Bartan", "Mithila Makhana", "Mizo Chilli", "Mizo Ginger", "Mizo Puanchei", "Moirang Phee", "Molakalmuru sarees", "Molela Clay Work", "Monsooned Malabar Arabica Coffee", "Monsooned Malabar Robusta Coffee", "Moonj Craft of Uttar Pradesh", "Moradabad Metal Craft", "Morena Gajak", "Muga silk of Assam", "Munsyari Razma", "Mushqbudji Rice", "Muzaffarnagar Gur", "Myladi Stone Carvings", "Myndoli Banana", "Mysore Agarbathi", "Mysore Malligae", "Mysore Rosewood Inlay", "Mysore Sandal soap", "Mysore Sandalwood Oil", "Mysore Traditional Paintings", "Mysore betel leaf", "Mysore silk", "Nachiarkoil kuthuvilakku", "Naga Cucumber", "Naga Mircha", "Naga Tree Tomato", "Nagina Wood Craft", "Nagpur Orange", "Nagri Dubraj", "Nainital Mombatti", "Nakshi Kantha", "Nandurbar Amchur", "Nandurbar Mirchi", "Nanjanagud Banana", "Narasapur Crochet Lace Products", "Narasinghapettai Nagaswaram", "Narayanpet handloom sarees", "Nashik Grapes", "Nashik valley wine", "Nathdwara Pichhwai Painting", "Navalgund Durries", "Navapur Tur Dal", "Navara rice", "Nayagarh Kanteimundi Brinjal", "Negamam cotton saree", "Nilambur Teak", "Nilgiri (orthodox)", "Nirmal furniture", "Nirmal paintings", "Nirmal toys and craft", "Nizamabad Black Pottery", "Odisha Khajuri Guda", "Odisha Rasagola", "Onattukara Ellu", "Ooty Varkey", "Orissa Ikat", "Orissa Pattachitra", "Painting of Lanjia Saura, Odisha", "Paithani sarees and fabrics", "Palakkadan Matta rice", "Palani Panchamirtham", "Panchincholi Tamarind", "Pashmina Wool of Ladakh", "Patan patola", "Patchwork of Rampur", "Pattamadai Mat", "Payyannur Pavithra Ring", "Pembarthi Metal Craft", "Pen Ganesh Idol", "Pethapur Printing Blocks", "Pilibhit Bansuri", "Pilkhuwa Hand Block Print", "Pipli Applique Work", "Pochampally sari", "Pokaran Pottery", "Pokkali Rice", "Ponduru Khadi", "Pratapgarh Aonla", "Puneri Pagadi", "Purandar Fig", "Purulia Chau Mask", "RajKot Patola", "Rajouri Chikri Wood Craft", "Ramban Anardana", "Ramban Sulai Honey", "Ramgarh Nainital Aadu", "Ramnagar Bhanta", "Ramnagar Nainital Litchi", "Ramnathapuram Mundu Chilli", "Rangwali Pichhoda of Kumaon", "Rataul Mango", "Ratlam Riyawan Lahsun", "Ratlami Sev", "Rewa Sunderja Mango", "Saharanpur Wood Craft", "Salem Sago", "Salem Venpattu", "Salem fabric", "Sambalpuri bandha saree and fabrics", "Sambhal Bone Craft", "Sambhal Horn Craft", "Sandur Lambani Embroidery", "Sanganeri hand block printing", "Sangli Raisins", "Sangli Turmeric", "Sankheda Furniture", "Santiniketan Leather Goods", "Santipore saree", "Sarthebari Metal Craft", "Sat Shiro Bheno", "Sawantwadi Ganjifa Cards", "Sawantwadi Wooden Craft", "Screw Pine Craft of Kerala", "Shahi Litchi of Bihar", "Shantiniketan Batik", "Shaphee Lanphee", "Sharbati Gehu", "Sholavandan Vetrilai", "Siddipet Gollabama", "Sikki Grass Products of Bihar", "Sikkim Large Cardamom", "Silao Khaja", "Silver Filigree of Karimnagar", "Similipal Kai Chutney of Odisha", "Sindhudurg and Ratnagiri Kokum", "Sirarakhong Hathei chilli", "Sirsi Supari", "Sirumalai Hill Banana", "Sohrai \u2013 Khovar Painting", "Sojat Mehndi", "Solapur Pomegranate", "Solapur Terry Towel", "Solapuri chaddar", "Srikalahasthi Kalamkari", "Srivilliputtur Palkova", "Sujini embroidery work of Bihar", "Sundarban Honey", "Surat Sadeli Craft", "Surat Zari Craft", "Swamimalai Bronze Icons", "Tamenglong Orange", "Tandur Redgram", "Tangail saree of Bengal", "Tangaliya Shawl", "Telia Rumal", "Temple Jewellery of Nagercoil", "Tezpur Litchi", "Thaikkal Rattan Craft", "Thanjavur Art Plate", "Thanjavur Doll", "Thanjavur Netti Works", "Thanjavur Paintings", "Thanjavur Veenai", "Tharu Embroidery", "Thewa Art Work", "Thirubuvanam silk sarees", "Tirukanur Papier Mache Craft", "Tirupathi Laddu", "Tirur Betel Leaf", "Toda Embroidery", "Tripura Matabari Peda", "Tripura Pachra-Rignai", "Tripura Queen Pineapple", "Tripura Risa Textile", "Tulaipanji Rice", "Udaipur Koftgari Metal Craft", "Udangudi Panangkarupatti", "Udayagiri Wooden Cutlery", "Udhampur Kaladi", "Udupi Malligae", "Udupi Mattu Gulla Brinjal", "Udupi sarees", "Ujjain Batik Print", "Uppada Jamdani sarees", "Uttarakhand Aipan", "Uttarakhand Berinag Tea", "Uttarakhand Bichhu Buti Fabrics", "Uttarakhand Buransh", "Uttarakhand Chaulai", "Uttarakhand Gahat", "Uttarakhand Jhangora", "Uttarakhand Kala Bhat", "Uttarakhand Lal Chawal", "Uttarakhand Likhai", "Uttarakhand Malta Fruit", "Uttarakhand Mandua", "Uttarakhand Pahari Toor Dal", "Uttarakhand Ringal Craft", "Uttarakhand Tamta Product", "Uttarakhand Tejpat", "Uttarakhand Thulma", "Varanasi Glass beads", "Varanasi Soft Stone Jali Work", "Varanasi Wooden Lacquerware and Toys", "Vasmat Haldi (Turmeric)", "Vazhakulam pineapple", "Vellore Spiny Brinjal", "Vengurla Cashew", "Venkatagiri Sarees", "Villianur Terracotta Works", "Virupakshi Hill Banana", "Waghya Ghevada", "Waigaon Turmeric", "Wangkhei Phee", "Warangal Durries", "Waraseoni handloom saree and fabrics", "Warli Painting", "Wayanaad Robusta Coffee", "Wayanad Gandhakasala rice", "Wayanad Jeerakasala rice", "Wooden Mask of Kushmandi", "Wrought Iron Crafts of Dindori"];

  // worker/src/gold.js
  var import_guides_core = __toESM(require_guides_core(), 1);
  var at = (text, re) => {
    const m = re.exec(text);
    if (!m) return "";
    const s = Math.max(0, m.index - 30), e = Math.min(text.length, m.index + m[0].length + 70);
    return (s ? "\u2026" : "") + text.slice(s, e).replace(/\s+/g, " ").replace(s && /\S/.test(text[s - 1]) ? /^\S+\s/ : /^/, "").trim() + (e < text.length ? "\u2026" : "");
  };
  var GROUPS = ["Who made it", "What it is", "Using it", "Honest claims", "The price", "After you pay"];
  var ONCE = /* @__PURE__ */ new Set(["maker", "origin", "town", "contact", "licence", "checked", "delivery", "returns", "pay", "grievance", "pack", "veg", "cancel", "refund", "who_pays", "where", "faq", "making", "source", "last"]);
  var HOME = { delivery: ["delivery"], where: ["delivery"], returns: ["returns"], refund: ["returns"], cancel: ["returns"], who_pays: ["returns"], pay: ["delivery", "faq"], town: ["about"] };
  var ONLY = { last: ["faq", "ingredients", "about"], making: ["about", "faq", "ingredients"], source: ["about", "faq", "ingredients"], pack: ["about", "faq", "delivery"], town: ["about", "contact", "faq"], pay: ["delivery", "faq", "returns", "contact"] };
  var NOT = { delivery: /return shipping|refund|reimburs|replacement/i, who_pays: /not offer|no free|according to|as per/i, where: /return|replace|exchange|refund/i, making: /never be re|\bbrands?\b|luxury|wash|refund|return/i, refund: /(return|exchange|replacement|request|claim|raise|inform|notify|contact|write)[^.]{0,60}\bwithin\b(?![^.]*(credit|process|refund)[^.]{0,60}\d)/i, last: /altered or repaired|repair (the )?(skin|barrier)|for repair|cannot guarantee/i, checked: /different from|try to use|initiative|suppliers/i, pack: /invoice|gift box|garment|napkin|bottle mesh/i, source: /tales|stories|history/i, returns: /within \d+ ?(days|hours) of (dispatch|payment)/i };
  var STRICT = {
    returns: /\bwithin \d{1,2} ?(business |working )?(days?|hours?) (of|from|after) (the )?(receiv|deliver|purchase|getting|arriv|order)[^.]{0,120}|(return|exchange|replace)[a-z]*[^.]{0,90}\b\d{1,2}[- ]?(business |working )?(days?|hours?)|\b\d{1,2}[- ]days?[^.]{0,30}(return|exchange|replace)|(no|not accept(ed)?|do not (offer|accept)) (returns?|exchanges?|refunds?)/i,
    town: /\b(\d[\d,]{1,6}\+? (\w+ )?(artisans|weavers|karigars|craftspeople|craftsmen|farmers|families)|(artisans?|weavers?|karigars?|craftspeople|farmers|communit(y|ies)|clusters?|cooperatives?) (in|from|of|at|across) (the )?(villages? of )?(?!India\b|Indian\b)[A-Z][a-z]{3,}|(workshop|studio|unit|farm|kitchen|factory|atelier) (is )?(located |based )?(in|at|near) (?!India\b)[A-Z][a-z]{3,}|(made|woven|printed|crafted|grown|roasted|blended|stitched|manufactured) (by [^.]{0,40} )?(in|at) (?!India\b)[A-Z][a-z]{3,})/,
    last: /\b(store (it|them|in an?|in the|away|your|products)\b|shelf[- ]life|best before|\d+ ?-?(year|month)s? (warranty|guarantee)|(one|two|three|five)[- ]year (warranty|guarantee)|lifetime (warranty|guarantee|repairs?)|we (will |can |also )?(repair|mend|re-?sole|refurbish)|repair service|dry[- ]clean|hand[- ]wash|gentle cloth|wipe (it |them )?(clean|with))/i,
    source: /\b([Ss]ourced|[Pp]rocured|[Hh]arvested|[Gg]rown|[Ff]armed|[Ff]oraged|cotton|silk|wool|leather|clay|beans?|leaves|cacao|cocoa|yarns?)\b[^.\n]{0,30}\b(from|in) (the )?(?!India\b|Indian\b|Our\b|This\b)[A-Z][a-z]{3,}/,
    pack: /\b(packag(ed|ing)|packed|wrapped|mailers?)\b[^.\n]{0,60}\b(recycl\w+|compostable|biodegradable|paper|cloth|glass|aluminium|jute|plastic[- ]free)|\b(recycl\w+|compostable|biodegradable|plastic[- ]free|paper|glass) (\w+ ){0,3}(packaging|mailers?|packs?)\b|return (the|your) (empty|empties|jars?|bottles?)/i,
    checked: /\b([Oo]ur|[Ww]e|[Aa]ll|[Ee]very|[Pp]roducts?)\b[^.\n?]{0,70}\b(GOTS|ECOCERT|NABL|OEKO[- ]TEX|FSC|Fairtrade|Jaivik Bharat|India Organic|Silk Mark|Handloom Mark|Craftmark)\b[^.\n?]{0,40}\b(certif\w+|licen[cs]e|tested|authori[sz]ed)|(tested|certified|audited) (by|at) (?!the\b|our\b)[A-Z][A-Za-z]{2,}/,
    veg: /\b(products?|range|everything|all|we|our|recipes?|sweets|fragrances)\b[^.?\n]{0,70}\b(vegan|vegetarian|cruelty[- ]free|not tested on animals|never tested on animals)\b/i
  };
  var ORIGIN = /\b(made|manufactured|woven|handwoven|handmade|hand[- ]?crafted|crafted|printed|grown|roasted|assembled|originat\w+|sourced)\b[^.\n]{0,70}\bindia\b/i;
  var PIN = /[^\n]{8,170}?\b[1-9]\d{2}\s?\d{3}\b/;
  var STUFF = "cotton|linen|silk|wool|cashmere|pashmina|khadi|hemp|jute|bamboo|viscose|modal|rayon|leather|suede|denim|canvas|acetate|bio-?acetate|titanium|(?:stainless )?steel|brass|copper|bronze|iron|alumin(?:i)?um|silver|gold|teak|sheesham|rosewood|mango wood|acacia|walnut|neem wood|wood|cane|rattan|clay|terracotta|stoneware|ceramic|porcelain|marble|soapstone|stone|glass|paper|cork|water hyacinth|banana fibre|sabai|coir|resin|beads?";
  var MADE_OF = new RegExp(`\\b(?:made|crafted|woven|knitted|cast|carved|built|moulded|fashioned|hand[- ]?\\w+|cut|spun|stitched)\\b[^.\\n]{0,40}\\b(?:of|from|in|with|using|out of)\\b[^.\\n]{0,40}\\b(?:${STUFF})\\b|\\b(?:${STUFF})\\b (?:fabric|cloth|body|frames?|hardware|lining|yarns?|threads?|sole|upper|handle|base|lens(?:es)?|weave|blend|fibres?)|\\b(?:material|fabric|composition|frames?|body|lining)\\b\\s*(?:[:\\-\u2013]|is|are)\\s*[^.\\n]{0,60}\\b(?:${STUFF})\\b`, "i");
  function goldStandard({ text, body, f, label, pricing, g, durable, shop = [], known = null, list = null }) {
    const lab = (k) => label.items.find((i) => i.key === k) || {}, by = (k) => (g || []).find((x) => x.key === k) || { status: "", evidence: [], why: "" }, wear = /\b(kurta|saree|sari|shirt|dress|skirt|pants|trousers?|top|jacket|dupatta|kurti|lehenga|pyjama|jutti|shoes?|sandals?|chappal)s?\b/i.test(f.name || "");
    const all = [], add = (group, key, name, ok, quote, fix, na, look) => {
      let from = "";
      if (!na && !ok && ONCE.has(key)) {
        if (known?.[key]) [quote, from] = known[key];
        else for (const p of [...shop].sort((x, y) => (HOME[key]?.includes(y.kind) || 0) - (HOME[key]?.includes(x.kind) || 0))) {
          if (ONLY[key] && !ONLY[key].includes(p.kind)) continue;
          let q = "", t = p.text;
          for (let n = 0; look && n < 12; n++) {
            q = look({ ...p, text: t });
            if (!q || !NOT[key]?.test(q)) break;
            const bit = q.replace(/^…|…$/g, "").slice(35, 60), i = t.replace(/\s/g, " ").indexOf(bit);
            t = i < 0 ? "" : t.slice(i + 25);
            q = "";
          }
          if (q) {
            quote = q;
            from = p.url;
            break;
          }
        }
        if (from) {
          ok = true;
          if (key === "faq") quote = "A page of common questions, on their site.";
        }
      }
      all.push({ group: GROUPS[group], key, name, met: na ? null : Boolean(ok), quote: na || !ok ? "" : String(quote || "").slice(0, 170), fix: na || ok ? "" : fix, ...from ? { from } : {} });
    };
    const has = (group, key, name, re, fix, src = text, na = false) => {
      const q = na ? "" : at(src, re);
      add(group, key, name, q, q, fix, na, (p) => at(p.text, STRICT[key] || re));
    };
    add(0, "maker", "Maker or marketer, with an address", lab("maker").found, lab("maker").quote, "Add \u201CManufactured by\u201D with the full name and postal address.", false, (p) => at(p.text, /(manufactured|marketed|packed) by\s*[:\-]?\s*[A-Z0-9][^\n]{10,160}/i) || (["contact", "terms", "about", "returns"].includes(p.kind) ? at(p.text, new RegExp("(?:trade name|registered (?:office|address)|physical address|office address|our address|visit us|operated by|owned by|\\baddress\\b)" + PIN.source, "i")) : ""));
    add(0, "origin", "Country of origin", lab("origin").found || at(body, ORIGIN) || /^(in|ind|india|bharat)$/i.test(f.country_of_origin || "") || by("origin").status === "fails", lab("origin").quote || at(body, ORIGIN) || f.country_of_origin || by("origin").evidence[0]?.phrase, "Add \u201CCountry of origin: India\u201D.", false, (p) => at(p.text, /\b(all|every|each|our (entire|whole|products?|pieces|range|collection|sarees|frames|gels?))\b[^.\n]{0,60}\b(made|manufactured|woven|crafted|produced|handmade) in india\b|country of origin\s*[:\-]?\s*india/i));
    has(0, "town", "The town, workshop or people behind it", /\b((by|with|our|women|local|master|skilled|\d+) (\w+ )?(artisans|weavers|karigars|craftspeople|craftsmen|farmers)|(artisans?|weavers?|karigars?|craftspeople|farmers) (in|from|of|at) (the )?[A-Z][a-z]{3,}|our (workshop|studio|unit|farm|kitchen|factory)|(made|woven|printed|crafted|grown|roasted|blended|stitched|manufactured) (by [^.]{0,40} )?(in|at) (?!india\b)[A-Z][a-z]{3,})/, "Name the town, the unit or the people who make it.", body);
    add(0, "contact", "A customer care contact", lab("care").found, lab("care").quote, "Add a phone or email, and the grievance officer's name.", false, (p) => ["contact", "returns", "faq", "terms", "delivery"].includes(p.kind) ? at(p.text, /[A-Z0-9._%+-]{2,}@[A-Z0-9-]{2,}\.[A-Z.]{2,}|(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/i) : "");
    add(1, "full_list", wear || durable ? "Full material or fabric" : "The full ingredient list", durable ? lab("ingredients").found || f.material || at(body, MADE_OF) : list || (() => {
      const q = at(text, /\b(ingredients?|inci|composition)( list)?\b\s*[:\-]?\s*(?:[A-Za-z][A-Za-z0-9()'’\/%. \-]{1,45},\s*){5,}/i);
      return q;
    })(), durable ? lab("ingredients").quote || f.material || at(body, MADE_OF) : list ? list[0] : at(text, /\b(ingredients?|inci|composition)( list)?\b\s*[:\-]?\s*(?:[A-Za-z][A-Za-z0-9()'’\/%. \-]{1,45},\s*){5,}/i), durable ? "Name the material with its percentage, such as 100% cotton." : "Print the whole list from the pack, in order, not only the key ingredients.");
    has(1, "amounts", durable ? "Size or measurements" : "How much of the main ingredients", durable ? /\b\d+(\.\d+)?\s?(cm|mm|inch(es)?|metres?|meters?|ft|feet)\b|(?<!["=.\d])\b\d+(\.\d+)?\s?["”″](?!\?|>)|\b\d+(\.\d+)?\s?[x×]\s?\d+|\b(chest|bust|waist|hip|length|width|height|dimensions?)\b\s*[:\-–]?\s*\d|size (guide|chart)/i : /\b\d{1,2}(\.\d+)?\s?%\)?\s*(?!off\b|natural|organic|pure|safe|veg|discount|cash)[A-Za-z]{3,}|[A-Za-z]{4,}[^.\n]{0,25}\(\s*\d{1,2}(\.\d+)?\s?%/, durable ? "Give the measurements or a size guide." : "Say how much of each main ingredient is inside.", body);
    if (list && all.at(-1).key === "amounts") Object.assign(all.at(-2), { from: list[1] });
    add(1, "quantity", "Net quantity", lab("quantity").found, lab("quantity").quote, "Add the net weight, volume or number of pieces.", durable && wear);
    has(1, "making", "How it is made", /hand[- ]?(woven|block(ed)?[- ]printed|stitched|embroidered|loomed|made|painted|carved|poured|thrown|cut|crafted)|\bhandmade\b|cold[- ](press(ed)?|process(ed)?)|small[- ]batch|stone[- ]ground|slow[- ]roasted|sun[- ]dried|fermented|distill(ed|ation)|\bloom\b|how (it'?s|we) made|our process|formulated (with|to|for|in)\b|purified|hydroly[sz]ed/i, "Say how it is made, step by step or in one line.", body);
    has(2, "how", durable ? "How to care for it" : "How to use it", durable ? /\b(wash|dry clean|wipe|care instructions?|hand wash|iron|polish|store (it )?(in|away)|for cleaning|clean (it |them )?with|carrying case)\b/i : /how to (use|apply|prepare|brew|cook|store|enjoy)|directions?( for use)?\s*:|\bapply\b|\bserving suggestion|\bbrew\b/i, durable ? "Add care instructions." : "Add how to use it.", body);
    has(2, "suits", "Who or what it suits", /\b(best for|suitable for|ideal for|perfect for|recommended for|for all skin types|skin types?\b|size guide|fits? (true|small|large)|model (is|wears)|universal fit|one size|unisex|free size|for (dry|oily|sensitive|combination) )/i, "Say who it suits and who it doesn't.", body);
    has(2, "caution", durable ? "Limits worth knowing" : "Allergens or cautions", /\bcontains?\b [^.]{0,60}(milk|nuts?|soy|gluten|honey|wheat|egg|peanut|sulphite|protein)|allerg|patch test|not (suitable|recommended|vegan|for)|avoid (contact|direct)|keep (away|out)|for external use|may (vary|bleed|shrink|contain|fade)|slight (variation|irregularit)|do not|consult/i, durable ? "Say what may vary, fade or shrink." : "Name allergens, and say to patch test or who should avoid it.", body);
    add(2, "date", "Best before, shelf life or time after opening", lab("best_before").found || /use within \d+ (months?|days?|weeks?)/i.test(text), lab("best_before").quote || at(text, /use within \d+ (months?|days?|weeks?)[^.]{0,30}/i), "Add the shelf life or best-before.", durable);
    const h = by("honesty"), s = by("sustainability");
    add(3, "bold", "Every bold claim has proof beside it", h.status === "meets", h.why, `Show the certificate or test report, or take the words down${h.evidence[0]?.phrase ? `: \u201C${h.evidence[0].phrase}\u201D` : ""}.`);
    add(3, "green", "Green claims name the actual practice", s.status !== "fails", s.evidence[0]?.quote || "No loose green claims found.", `Say what exactly makes it ${s.evidence[0]?.phrase || "green"}.`);
    add(3, "licence", "A licence or registration number", label.licences.length, label.licences[0] ? `${label.licences[0].name}: ${label.licences[0].value}` : "", "Add the licence number from the pack.", durable, (p) => at(p.text, /fssai[^0-9]{0,30}\d{14}|(cosmetic|mfg\.?|manufacturing|drug|ayush)\s*(lic(ence|ense)?\.?)\s*(no\.?|number)?\s*[:\-]?\s*[A-Z0-9/\-]{5,30}/i));
    has(3, "checked", "Who tested or certified it, by name", /(tested|certified|verified|audited) (by|at) [A-Z][A-Za-z]{2,}|\b(GOTS|ECOCERT|NABL|OEKO[- ]TEX|FSC|Fairtrade|Jaivik Bharat|India Organic|Silk Mark|Handloom Mark|Craftmark)\b/, "Name the lab or the certifying body, with the number.");
    add(4, "price", "One clear price", f.price, f.price ? `\u20B9${f.price.toLocaleString("en-IN")}` : "", "Show the price in the page's product data.");
    add(4, "mrp", "MRP, with taxes included", lab("mrp").found, lab("mrp").quote, "Label it \u201CMRP (inclusive of all taxes)\u201D.");
    has(4, "pressure", "No countdowns or pressure", /[\s\S]/, "", " ");
    const press = /only \d+ left|hurry|ends (today|tonight|in \d)|last chance|selling fast|\d+ (people|others) (are )?(viewing|bought|looking)/i.exec(body);
    Object.assign(all.at(-1), press ? { met: false, quote: "", fix: `Take down \u201C${press[0]}\u201D unless it is true right now.` } : { met: true, quote: "None found.", fix: "" });
    add(4, "lowest30", "Lowest price of the last 30 days, beside a discount", pricing.prior_price_shown, at(text, /lowest price (in|over) the (last|past) 30 days[^.]{0,30}|30[- ]day (lowest|prior) price/i), "Add the lowest price of the last 30 days. It is required from 1 January 2027.", !pricing.discount_pct);
    has(5, "delivery", "Delivery time or cost", /(free|flat|standard) (shipping|delivery)|(deliver(y|ed|s)?|ship(s|ped|ping)?|dispatch(ed)?)[^.]{0,40}\b\d+\s*(-|–|to)?\s*\d*\s*(business |working )?(days?|hours?)|(shipping|delivery) (charge|fee|cost)/i, "Say how long delivery takes and what it costs.");
    has(5, "returns", "Returns or replacement, in days", /\bwithin \d{1,2} ?(business |working )?(days?|hours?) (of|from|after) (the )?(receiv|deliver|purchase|getting|arriv|order)[^.]{0,120}|(return|refund|exchange|replace)[a-z]*[^.]{0,90}\b\d{1,2}[- ]?(business |working )?(days?|hours?)|\b\d{1,2}[- ]days?[^.]{0,30}(return|refund|exchange|replace)|(no|not accept(ed)?|do not (offer|accept)) (returns?|exchanges?|refunds?)/i, "Say what can be returned, and within how many days.");
    has(5, "pay", "How you can pay", /cash on delivery|\bCOD\b|\bUPI\b|net ?banking|prepaid orders?|credit card/i, "Name the ways to pay, and any cash-on-delivery fee.");
    has(5, "voices", "What buyers say", /\b[1-9][\d,]*\+? (reviews?|ratings?)\b|\b(based on|from) [1-9][\d,]* (reviews?|ratings?)|rated [1-5](\.\d)?\b|\b[1-5]\.\d\s*(\/|out of)\s*5\b|verified (buyer|purchase)/i, "Show real buyer reviews, good and bad.");
    const extra = all.length, far = (...a) => {
      has(...a);
    };
    far(0, "credit", "A maker credited by name", /\b([Mm]ade|[Ww]oven|[Pp]rinted|[Ee]mbroidered|[Cc]rafted|[Cc]arved|[Pp]ainted|[Dd]esigned|[Gg]rown|[Rr]oasted) by (master |artisan |weaver |farmer )?[A-Z][a-z]+ [A-Z][a-z]+/, "Credit one person or group who makes it, with their consent.", body);
    far(0, "grievance", "Where a complaint goes", /grievance|nodal officer|complaints? (to|at|officer|can be)|consumer complaints?/i, "Name the grievance officer and how to reach them.");
    far(1, "source", "Where the main material comes from", /\b(sourced|procured|harvested|picked|grown|farmed|collected|foraged) (from|in|by|at|on)\b|single[- ](origin|estate)|\b(yarn|cotton|silk|wool|leather|clay|wood|beans?|leaves|cacao|cocoa|milk|oils?|herbs?|flowers?) (is |are )?(from|sourced)\b/i, "Say which farm, forest, mill or district the main material comes from.", body);
    far(2, "last", durable ? "How to repair it or make it last" : "How to store it", durable ? /\b(repair(s|ed|able)?|mend(ed|ing)?|re-?polish|re-?tin(ning)?|re-?sole|spare parts?|warranty|guarantee|lasts? (for )?(years|a lifetime)|gets better with age|ages? beautifully)\b/i : /\bstore (it |them )?(in|at|away|below)|cool,? (and )?dry|refrigerat|keep (it |them )?(refrigerated|airtight|tightly|in a cool)|airtight/i, durable ? "Say how to repair it, and whether you will." : "Say how to store it.", body);
    far(2, "pack", "What the packaging is", /\b(glass (jar|bottle)|aluminium|tin (box|can)|refill(s|able| pack)?|recycl(ed|able|e)[^.]{0,30}(box|pack|paper|bottle|jar|mailer)|(paper|cloth|cotton|jute) (bag|wrap|pouch|box)|plastic[- ]free pack|compostable|return (the|your) (empty|empties|jar|bottle))/i, "Say what the pack is made of and what to do with it after.");
    far(3, "veg", "Vegetarian, vegan or animal-free, said plainly", /\b(100% )?(veg(etarian)?|vegan|non[- ]?veg|cruelty[- ]free|not tested on animals|no animal|eggless|beeswax)\b/i, "Say if it is vegetarian or vegan, and whether it is tested on animals.", text, durable);
    far(4, "unit", "Price per 100 g, ml or piece", /(₹|\brs\.?)\s?[\d,.]+\s?(\/|per)\s?(100\s?)?(g|gm|gram|ml|kg|l|litre|piece|pc|unit|count|bag)s?\b/i, "Add the price per 100 g, 100 ml or piece, so sizes can be compared.", text, durable);
    far(5, "cancel", "How to cancel", /\bcancel[a-z]*[^.]{0,80}\b(\d+\s*(hours?|hrs?|days?|minutes?)|before|once|after|until|dispatch|shipped)\b|\borders?\b[^.]{0,50}\b(can|cannot|can't|may)( not)? be cancel/i, "Say until when an order can be cancelled.");
    far(5, "refund", "When the money comes back", /(refund|reimburse|amount will be|money)[^.]{0,120}(\b(in|within|takes?|up to|after|between)|:)\s*(about |around |a period of )?\d+\s*(-|–|to|and)?\s*\d*\s*(business |working |bank )*(days?|hours?)|\b\d+\s*(-|–|to)?\s*\d*\s*(business |working |bank )*days?[^.]{0,40}(for|to) [^.]{0,30}(refund|money)/i, "Say how many days a refund takes and where it goes.");
    far(5, "who_pays", "Who pays for a return", /(return|reverse)[- ](shipping|pick[- ]?up|courier)|free (returns?|exchanges?)|ship (it )?back|self[- ]ship|(shipping|delivery) (charges?|fees?) (are |is )?(not |non[- ])?refund/i, "Say who pays the courier when something comes back.");
    far(5, "where", "Where it is delivered", /(across|pan|all over|anywhere in|throughout|within)[- ]india|(ship|deliver)[a-z]* (worldwide|internationally|abroad|globally|to \d+)|international (shipping|orders|delivery)|\bpin ?codes?\b|serviceable/i, "Say where you deliver, in India and abroad.");
    far(5, "faq", "Questions answered before you buy", /(\bfaqs?\b|frequently asked questions?|questions? (and|&) answers?)[^?]{4,160}\?|\b(how|what|can|does|is|will|are) [a-z' ,\-]{8,90}\?[^?]{10,400}\b(how|what|can|does|is|will|are) [a-z' ,\-]{8,90}\?/i, "Answer the three questions buyers ask most.");
    all.forEach((x, i) => {
      if (i >= extra) x.more = true;
    });
    const count = all.filter((x) => x.met !== null), met = count.filter((x) => x.met).length, ess = count.filter((x) => !x.more), more = count.filter((x) => x.more), coreMet = ess.filter((x) => x.met).length, moreMet = more.filter((x) => x.met).length, must = ["maker", "origin", "bold", "price", "full_list"].filter((k) => all.find((x) => x.key === k)?.met === false);
    const l = import_guides_core.default.level(met, count.length);
    return { met, of: count.length, level: l.key, says: l.says, must, core: [coreMet, ess.length], more: [moreMet, more.length], checks: all };
  }

  // worker/src/product.js
  var MARKETPLACES = /(^|\.)(amazon|flipkart|meesho|myntra|ajio|nykaa|snapdeal|tatacliq|jiomart|aliexpress|alibaba|temu|shein|etsy|indiamart)\./i;
  var STATUS_POINTS = { meets: 2, partly: 1, cant_tell: 0, missing: 0, fails: -2 };
  var TRADITIONS = /\b(handloom|khadi|ajrakh|bagru|sanganeri|dabu|ikk?at|pochampally|kalamkari|chikankari|phulkari|bandhani|bandhej|leheriya|banarasi|chanderi|maheshwari|kanjeevaram|kanchipuram|madras checks?|jamdani|kantha|pashmina|patola|paithani|warli|madhubani|gond art|pattachitra|dhokra|bidri|blue pottery|terracotta|channapatna|kolhapuri|jutti|mojari|ayurved(a|ic)|haldi|ubtan|kansa|coir|block[- ]print(ed)?|hand[- ]block|natural dye|indigo dye)\b/i;
  var PLACES = /\b(andhra|assam|bengal|bihar|chhattisgarh|goa|gujarat|haryana|himachal|jharkhand|karnataka|kerala|madhya pradesh|maharashtra|manipur|meghalaya|mizoram|nagaland|odisha|orissa|punjab|rajasthan|sikkim|tamil nadu|telangana|tripura|uttar pradesh|uttarakhand|kashmir|ladakh|delhi|mumbai|chennai|madras|kolkata|bengaluru|bangalore|hyderabad|jaipur|lucknow|varanasi|banaras|kutch|bhuj|sanganer|bagru|kanchipuram|pochampally|chanderi|maheshwar|channapatna|kolhapur|madurai|coimbatore|kochi|mysuru|mysore|pune|ahmedabad|surat|indore|bhopal|patna|bhubaneswar|guwahati|shillong|srinagar)\b/i;
  function snippet(text, index, len) {
    const s = Math.max(0, index - 60), e = Math.min(text.length, index + len + 60);
    return "\u2026" + text.slice(s, e).trim() + "\u2026";
  }
  function find(text, re, max = 2) {
    const out = [];
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let last = -1e9;
    for (const m of text.matchAll(g)) {
      const near = m.index - last < 140;
      if (!near) last = m.index;
      out.push({ phrase: m[0], quote: near ? "" : snippet(text, m.index, m[0].length) });
      if (out.length >= max) break;
    }
    return out;
  }
  var nameOf = (v) => {
    const n = (typeof v === "string" ? v : v && (v.name || v["@id"])) || "";
    return /^https?:\/\//i.test(n) ? "" : n;
  };
  function offerOf(product) {
    const o = [].concat(product?.offers || [])[0] || {};
    const price2 = Number(o.price ?? o.lowPrice ?? o.priceSpecification?.price);
    return { price: Number.isFinite(price2) && price2 > 0 ? price2 : null, currency: o.priceCurrency || o.priceSpecification?.priceCurrency || "" };
  }
  function productFacts(url, p) {
    const ld = p.products[0] || {};
    const offer = offerOf(ld);
    const metaPrice = Number(p.meta["product:price:amount"] || p.meta["og:price:amount"]);
    const brand = nameOf(ld.brand) || p.meta["og:site_name"] || "";
    let name = nameOf(ld.name) || p.meta["og:title"] || p.title;
    const tail = /\s*[|\u2013\u2014-]\s*([^|\u2013\u2014-]+)$/.exec(name);
    if (tail && brand && tail[1].trim().toLowerCase() === brand.toLowerCase()) name = name.slice(0, tail.index);
    return {
      name,
      brand,
      price: offer.price ?? (Number.isFinite(metaPrice) && metaPrice > 0 ? metaPrice : null),
      currency: offer.currency || p.meta["product:price:currency"] || p.meta["og:price:currency"] || "",
      country_of_origin: nameOf(ld.countryOfOrigin),
      material: [].concat(ld.material || []).map(nameOf).join(", "),
      image: (() => {
        try {
          const i = [].concat(ld.image || [])[0], u = new URL(p.meta["og:image"] || p.meta["og:image:secure_url"] || (typeof i === "string" ? i : i?.url) || "", url);
          return /^https?:$/.test(u.protocol) ? u.href.replace(/^http:/, "https:") : "";
        } catch {
          return "";
        }
      })(),
      marketplace: MARKETPLACES.test(new URL(url).hostname),
      structured: Boolean(p.products.length)
    };
  }
  function origin(text, f) {
    const foreign = /(country of origin|made in|manufactured in)\s*[:\-]?\s*(china|prc|vietnam|bangladesh|thailand|indonesia|turkey|korea|taiwan|usa|united states|italy|france|germany|uk|united kingdom)\b/i;
    const bad = find(text, foreign, 1);
    const coo = (f.country_of_origin || "").trim();
    if (bad.length || coo && !/^(in|ind|india|bharat)$/i.test(coo)) {
      return {
        status: "fails",
        evidence: bad.length ? bad : [{ phrase: f.country_of_origin, quote: `Structured data says country of origin: ${f.country_of_origin}` }],
        why: "Zeroing brands design and make their products in India.",
        ask: ""
      };
    }
    const india = find(text, /(country of origin|made in|manufactured in|handmade in|designed and made in|crafted in)\s*[:\-]?\s*india\b/i);
    if (/india/i.test(f.country_of_origin)) india.unshift({ phrase: "countryOfOrigin: India", quote: "The page's product data names India as the country of origin." });
    const maker = find(text, /(manufactured by|marketed by|made by|manufacturer( is| details| name)?\s*:?|name (and|&) address of (the )?manufacturer|crafted by|woven by|stitched by|packed by|our (artisans?|weavers?|karigars?|workshop|studio|unit))\b/i);
    if (india.length && maker.length) return { status: "meets", evidence: [...india, ...maker].slice(0, 3), why: "Says it is made in India and names who makes or markets it.", ask: "" };
    if (india.length || maker.length) return {
      status: "partly",
      evidence: [...india, ...maker].slice(0, 3),
      why: india.length ? "Says made in India but not who makes it." : "Names a maker or marketer but not where it is made.",
      ask: india.length ? "Who makes this, and where exactly: the workshop or unit and the town?" : "Where is this made? What does the label give as country of origin?"
    };
    return {
      status: "missing",
      evidence: [],
      why: "The page does not say where or by whom this is made. Indian e-commerce rules require the country of origin on the listing.",
      ask: "Where is this made, and by whom? What does the label give as country of origin?"
    };
  }
  var RISKY = /clinically (proven|tested|backed)|dermatologi(st|cally) (tested|approved|recommended)|\bFDA[- ]approved|FDA[- ]registered|approved by (CDSCO|FSSAI)|certified organic|100%\s*(natural|organic|pure)|chemical[- ]free|toxin[- ]free|non[- ]toxic|\bno\.?\s?1\b|number one|india'?s (first|best|only)|\bcures?\b|\bheals?\b|guaranteed results|results? in \d+ days|world'?s (first|best)/i;
  var PROOF = /certificate|certified by|certification no|licen[cs]e (no|number)|lic\.?\s?no|lab (report|test)|tested (by|at)|nabl|study (by|of)|trial (by|of)|gots|ecocert|india organic|jaivik bharat|npop|cdsco|fssai lic|bis (licen|certif)|ayush licen/i;
  function honesty(text) {
    const claims = find(text, RISKY, 5);
    const proof = find(text, PROOF, 2);
    if (!claims.length) return { status: "meets", evidence: [], why: "No bold claims that need proof were found on the page.", ask: "" };
    const list = [...new Set(claims.map((c) => c.phrase.toLowerCase()))].join(", ");
    if (proof.length) return {
      status: "partly",
      evidence: [...claims.slice(0, 2), ...proof.slice(0, 1)],
      why: `Makes claims that need proof (${list}) and mentions some proof. Check that the proof covers each claim.`,
      ask: `Can you share the document behind "${claims[0].phrase}"?`
    };
    return {
      status: "fails",
      evidence: claims.slice(0, 3),
      why: `Makes claims that need proof (${list}) with no proof on the page. Under the standard, a claim that cannot be backed is taken down.`,
      ask: `What is the proof behind "${claims[0].phrase}"? A test report, certificate or licence number?`
    };
  }
  function craft(text, f) {
    const material = find(text, /\b(key|full|all) ingredients\b|ingredients? (list|used)\b|\binci\b|(ingredients?|materials?|fabric|composition|made (of|from|with))\s*[:\-]|\b\d{1,3}\s?%\s*(cotton|linen|silk|wool|hemp|jute|leather|polyester|viscose|modal|bamboo|aloe|glycerin)|\b(pure|handloom) (cotton|silk|linen)\b/i);
    if (f.material) material.unshift({ phrase: f.material, quote: `Product data lists the material: ${f.material}` });
    const making = find(text, /hand[- ]?(woven|block(ed)?[- ]printed|stitched|embroidered|loomed|made|painted|carved|poured|thrown)|\bhandmade\b|cold[- ]process|small[- ]batch|\bloom\b|how (it'?s|we) made|our process/i);
    if (material.length && making.length) return { status: "meets", evidence: [...material.slice(0, 2), making[0]], why: "Names the material and says how it is made.", ask: "" };
    if (material.length) return { status: "partly", evidence: material.slice(0, 2), why: "Names the material but not how the product is made.", ask: "How is this made, and by hand or machine at which steps?" };
    if (making.length) return { status: "partly", evidence: making.slice(0, 2), why: "Says how it is made but not what it is made of in full.", ask: "What is the full material or ingredient list?" };
    return { status: "missing", evidence: [], why: "No material, ingredient list or making process on the page.", ask: "What is it made of, in full, and how is it made?" };
  }
  function design(text, f) {
    const white = find(text, /white[- ]label|private[- ]label|\boem\b|wholesale (price|enquir)|minimum order quantity|\bmoq\b|dropship/i);
    if (white.length) return {
      status: "cant_tell",
      evidence: white,
      why: "The page uses wholesale, OEM or private-label wording (quoted below). The standard rules out catalogue stock sold under a new logo, so this is worth asking about.",
      ask: "Is this your own design, or bought in and sold under your name? Who designed it?"
    };
    return {
      status: "cant_tell",
      evidence: f.brand ? [{ phrase: f.brand, quote: `Sold under the brand name ${f.brand}.` }] : [],
      why: f.marketplace ? "One marketplace listing cannot show whether the design is the brand's own; the same item is often resold under several names." : "A single page cannot prove a design is original.",
      ask: "Is this your own design? Who designed it, and can you show the sampling or sketches?"
    };
  }
  function culture(text) {
    const t = find(text, TRADITIONS, 2);
    if (!t.length) return { status: "missing", evidence: [], why: "No named tradition or craft. Not every product needs one, but Zeroing looks for brands rooted in a real one.", ask: "Is there a tradition or place this product comes from?" };
    const place = find(text, PLACES, 1);
    const people = find(text, /\b(artisans?|weavers?|karigars?|craftspeople|craftsmen|craftswomen|cluster|cooperative|self[- ]help group)\b/i, 1);
    const ayur = /ayurved/i.test(t.map((x) => x.phrase).join(" ")) ? " If it is sold as an Ayurvedic product, it needs an AYUSH licence number." : "";
    if (place.length && people.length) return { status: "meets", evidence: [t[0], place[0], people[0]], why: "Names a tradition, the place and the people behind it." + ayur, ask: ayur ? "What is the AYUSH licence number?" : "" };
    return {
      status: "partly",
      evidence: [...t, ...place, ...people].slice(0, 3),
      why: "Uses a tradition but does not credit both the place and the people it comes from." + ayur,
      ask: "Which place and which makers does this tradition come from, by name?"
    };
  }
  var VAGUE = /eco[- ]friendly|sustainabl[ey]|\b(go|going|think|truly|100%)[- ]green\b|\bgreen (choice|living|product|packaging|planet|brand|beauty|alternative)s?\b|conscious|earth[- ]friendly|planet[- ]friendly|biodegradable|compostable|plastic[- ]free|carbon[- ]neutral|zero[- ]waste|ethical(ly)?/i;
  var SPECIFIC = /\d{1,3}\s?%\s*recycled|recycled (cotton|polyester|paper|plastic|glass|aluminium|pet)|organic cotton|\bgots\b|\bfsc\b|oeko[- ]tex|refill(able)?|(?<!(barrier|skin|hair|damage|cell) )repair(s|ed|ing)?\b|(biodegradable|compostable|plastic[- ]free|plant[- ]based) (pyramid |tea )?(bags?|packaging|pouch(es)?|boxe?s?|tape|mailers?|sachets?)|reusable|glass (jar|bottle)|aluminium (tin|bottle|can)|paper (box|packaging|tape)|no plastic (in|for) (packaging|shipping)|natural dyes?|azo[- ]free|vegetable[- ]tanned|upcycled|deadstock|is ?17088|en ?13432/i;
  function sustainability(text) {
    const vague = find(text, VAGUE, 2), specific = find(text, SPECIFIC, 2);
    const checker = find(text, /(checked|certified|audited|verified|tested) by|certificate/i, 1);
    if (specific.length && checker.length) return { status: "meets", evidence: [...specific, checker[0]], why: "Shows specific practices and says who checked them.", ask: "" };
    if (specific.length) return { status: "partly", evidence: specific, why: "Shows a specific practice but not who checked it: the founder, or someone independent.", ask: `Who checked "${specific[0].phrase}"?` };
    if (vague.length) return {
      status: "fails",
      evidence: vague,
      why: "Uses words like \u201Csustainable\u201D or \u201Ceco-friendly\u201D without a single specific practice. The standard asks for the practice, not the word.",
      ask: `What exactly makes it "${vague[0].phrase}": which material, packaging or process, and who checked it?`
    };
    return { status: "missing", evidence: [], why: "Says nothing about materials, packaging or care.", ask: "What is it packed in, and how should it be cared for or disposed of?" };
  }
  function nearPrice(text, f) {
    if (!f || !f.price) return text.slice(0, 2500);
    const n = Math.round(f.price), forms = [n.toLocaleString("en-IN"), String(n)];
    let at2 = -1;
    for (const v of forms) {
      const i = text.indexOf(v);
      if (i !== -1 && (at2 === -1 || i < at2)) at2 = i;
    }
    return at2 === -1 ? text.slice(0, 2500) : text.slice(Math.max(0, at2 - 300), at2 + 300);
  }
  function mrpOf(text, f) {
    const num = String.raw`(?:₹|rs\.?|inr)?\s?([\d,]+(?:\.\d{1,2})?)`;
    const m = new RegExp(String.raw`\bm\.?\s?r\.?\s?p\.?(?:\s*\([^)]{0,40}\))?\s*[:\-]?\s*` + num, "i").exec(text);
    if (m) return m;
    const near = new RegExp(String.raw`(?:was|original price|regular price)\s*:?\s*` + num, "i").exec(f ? nearPrice(text, f) : text) || struckPrice(text, f);
    if (near) near.index = Math.max(0, text.indexOf(near[0]));
    return near;
  }
  function struckPrice(text, f) {
    if (!f || !f.price) return null;
    const cur = String.raw`(?:₹|rs\.?|inr)\s?`, n = String.raw`([\d,]+(?:\.\d{1,2})?)`;
    const re = new RegExp(cur + n + String.raw`\s*(?:[·|]\s*)?` + cur + n + String.raw`\s*\(?(\d{1,2})\s?%\s*off`, "gi");
    for (const m of nearPrice(text, f).matchAll(re)) {
      const a = Number(m[1].replace(/,/g, "")), b = Number(m[2].replace(/,/g, ""));
      if (b === f.price && a > b && Math.abs(Math.round((1 - b / a) * 100) - Number(m[3])) <= 1) return m;
    }
    return null;
  }
  function price(text, f) {
    const flags = [];
    const urgency = find(text, /only \d+ left|hurry|ends (today|tonight|in \d)|limited[- ]time|last chance|selling fast|\d+ (people|others) (are )?(viewing|bought|looking)/i, 1);
    if (urgency.length) flags.push({ ...urgency[0], note: "Urgency must be true at that moment; false urgency is a dark pattern under India's 2023 CCPA guidelines." });
    const mrp = mrpOf(text, f);
    let discount = null;
    if (mrp && f.price) {
      const m = Number(mrp[1].replace(/,/g, ""));
      if (m > f.price) {
        discount = Math.round((1 - f.price / m) * 100);
        if (discount >= 50) flags.push({ phrase: mrp[0], quote: snippet(text, mrp.index, mrp[0].length), note: `A ${discount}% cut from the MRP. Check the MRP is a real price the product sold at, not inflated to make the discount look bigger.` });
      }
    }
    const drip = find(text, /\+\s*(shipping|convenience|handling|platform) (fee|charge)s?|(convenience|handling|platform) fee/i, 1);
    if (drip.length) flags.push({ ...drip[0], note: "Fees added late in checkout (drip pricing) are a dark pattern under the same guidelines." });
    if (!f.price) return { status: "cant_tell", evidence: flags, why: "No machine-readable price on the page." + (flags.length ? " It does show pricing patterns worth checking." : ""), ask: "Is the price the same in your ads, on this page and at checkout?" };
    const shown = `${f.currency || "INR"} ${f.price.toLocaleString("en-IN")}`;
    if (!flags.length) return { status: "meets", evidence: [{ phrase: shown, quote: `Price shown: ${shown}${discount ? `, ${discount}% below the MRP on the page` : ""}.` }], why: "One clear price with no pressure tactics found.", ask: "" };
    return {
      status: flags.length >= 2 ? "fails" : "partly",
      evidence: flags.slice(0, 3),
      why: flags.map((x) => x.note).join(" "),
      ask: "Is the MRP a price this actually sold at, and is the offer the same everywhere you show it?"
    };
  }
  var GUIDES = [
    ["origin", "Origin", "Made in India, by people we can name."],
    ["honesty", "Honesty", "Claim only what you can show."],
    ["craft", "Craft", "Skill you can see: the material and how it is made."],
    ["design", "Design", "Designed here, not copied."],
    ["culture", "Culture", "Rooted in a real tradition, credited."],
    ["sustainability", "Sustainability", "Show the practice, not the word."],
    ["price", "Price", "One honest price."]
  ];
  var ROBOT_WALL = /enter the characters you see below|are you a robot|verify you are (a )?human|captcha|access denied|unusual traffic/i;
  var LASTS = /\b(frame (width|height)|lens (width|height)|temple length|sunglasses|eyewear|blouse piece|dimensions?|size guide|size chart|dry clean|hand wash|machine wash|sterling silver|handwoven|handloom|solid wood|stoneware|warranty|weight\s*[:\-]\s*[\d.]+ ?kg|chest|waist)\b/gi;
  var GOESOFF = /\b(ingredients?|net (wt|weight|vol|qty)|best before|shelf life|apply|massage|brew|steep|serving|nutrition|fssai|skin type|dosage|refrigerat\w*)\b/gi;
  function isDurable(name, body, cat) {
    const n = String(name || "");
    if (PERISHABLE.test(n)) return false;
    if (DURABLE.test(n)) return true;
    if (/food|drink|skincare|beauty|hair|wellness/i.test(cat || "")) return false;
    if (/clothing|fashion|saree|accessor|home|jewel|bag|footwear|stationery|toys|music|garden|art|eyewear/i.test(cat || "")) return true;
    const own = String(body || "").slice(0, 9e3), kinds = (re) => new Set((own.match(re) || []).map((x) => x.toLowerCase())).size;
    return kinds(LASTS) > kinds(GOESOFF);
  }
  function productCheck(url, p, more = {}) {
    if (p.text.length < 3e3 && ROBOT_WALL.test(p.text)) throw new Error("That shop showed a robot check instead of the product. Try the brand's own product page, or another link.");
    const f = productFacts(url, p);
    const D = (p.products || [])[0] || {}, V = [].concat(D.hasVariant || [])[0] || {}, plain = (v) => String(v || "").replace(/<[^>]{0,300}>/g, " ").replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim(), seenIn = (v) => !v || p.text.includes(v.slice(0, 60)) || p.text.includes(v.slice(-60));
    const data = [plain(D.description || V.description), D.material || V.material ? "Material: " + plain([].concat(D.material || V.material).join(", ")) : "", ...[].concat(D.additionalProperty || []).slice(0, 40).map((x) => x?.name && x.value != null ? `${plain(x.name)}: ${plain(x.value)}` : "")].map((v) => v.slice(0, 6e3)).filter((v) => v.length > 3 && !seenIn(v)).join(". ");
    const text = data ? p.text + " . " + data : p.text;
    const body = p.body && p.body.length > 300 ? p.body + (data ? " . " + data : "") : text;
    const results = { origin: origin(text, f), honesty: honesty(body), craft: craft(body, f), design: design(body, f), culture: culture(body), sustainability: sustainability(body), price: price(body, f) };
    const guidelines = GUIDES.map(([key, name, rule]) => ({ key, name, rule, ...results[key] }));
    const fails = guidelines.filter((g) => g.status === "fails");
    const meets = guidelines.filter((g) => g.status === "meets").length;
    const score = guidelines.reduce((n, g) => n + STATUS_POINTS[g.status], 0);
    let verdict;
    if (results.origin.status === "fails") verdict = { key: "no_fit", label: "Does not fit the Zeroing standard", line: "The page says it is made outside India." };
    else if (fails.length) verdict = { key: "not_yet", label: "Not yet", line: `Fix first: ${fails.map((g) => g.name.toLowerCase()).join(", ")}.` };
    else if (meets >= 4) verdict = { key: "strong", label: "Strong fit, worth a closer look", line: "The page backs up most of the standard. Ask the questions below before you trust it fully." };
    else verdict = { key: "unclear", label: "Can't tell yet", line: "The page leaves too much unsaid. The questions below are what a shopper should ask." };
    const thin = text.length < 600;
    const gi = giNames(body);
    const label = { ...labelDetails(text, f, isDurable(f.name, body, more.category)), gi };
    const pricing = priceDetails(body, f), durable = isDurable(f.name, body, more.category);
    return {
      gold: goldStandard({ text, body, f, label, pricing, g: guidelines, durable, shop: more.shop || [], known: more.known || null, list: more.list || null }),
      url,
      product: f,
      verdict,
      score: { points: score, out_of: GUIDES.length * 2 },
      label,
      pricing,
      guidelines,
      questions: [...guidelines.filter((g) => g.ask).map((g) => ({ guideline: g.name, ask: g.ask })), ...craftQuestions(body, gi)],
      limits: [
        "This reads only what the page says about itself. It cannot see the factory, the maker or the documents.",
        "The Community guideline (one door opened for another brand) cannot be read from a product page.",
        ...thin ? ["Very little text came back; the shop may load its page with scripts or block automatic reading. Try the brand's own product page."] : [],
        ...f.marketplace ? ["This is a marketplace listing. The brand's own page usually says more."] : [],
        ...results.price.evidence.some((e) => /MRP/i.test(e.phrase || "")) && !/lowest price (in|over) the (last|past) 30 days|30[- ]day (lowest|prior) price/i.test(text) ? ["From 1 January 2027, India's e-commerce rules ask shops to show the lowest price of the last 30 days next to any discount. This page does not show it."] : []
      ],
      standard: "https://zeroingnow.com/standards.html"
    };
  }
  var GI_REGISTRY = "https://search.ipindia.gov.in/GIRPublicSearch/";
  var GI = [
    ["Banaras Brocades and Sarees", /\bbanaras(i|ee)?\b|\bbenaras(i|ee)?\b/i],
    ["Kanchipuram Silk", /\bkanchipuram\b|\bkanj(ee|i)varam\b/i],
    ["Pochampally Ikat", /\bpochampall(y|i)\b/i],
    ["Chanderi Fabric", /\bchanderi\b/i],
    ["Maheshwar Sarees and Fabrics", /\bmaheshwar(i)?\b/i],
    ["Paithani Sarees", /\bpaithani\b/i],
    ["Kota Doria", /\bkota doria\b/i],
    ["Sambalpuri Bandha Saree", /\bsambalpuri\b/i],
    ["Muga Silk of Assam", /\bmuga silk\b/i],
    ["Mysore Silk", /\bmysore silk\b/i],
    ["Kashmir Pashmina", /\bpashmina\b/i],
    ["Kullu Shawl", /\bkullu shawl\b/i],
    ["Lucknow Chikan Craft", /\bchikan(kari)?\b/i],
    ["Phulkari", /\bphulkari\b/i],
    ["Bagh Prints", /\bbagh print/i],
    ["Sanganeri Hand Block Printing", /\bsanganeri\b/i],
    ["Bagru Hand Block Print", /\bbagru print/i],
    ["Blue Pottery of Jaipur", /\bblue pottery\b/i],
    ["Channapatna Toys and Dolls", /\bchannapatna\b/i],
    ["Bidriware", /\bbidri(ware)?\b/i],
    ["Kolhapuri Chappal", /\bkolhapuri\b/i],
    ["Madhubani Paintings", /\bmadhubani\b/i],
    ["Orissa Pattachitra", /\bpattachitra\b/i],
    ["Darjeeling Tea", /\bdarjeeling tea\b/i],
    ["Coorg Arabica Coffee", /\bcoorg arabica\b/i],
    ["Araku Valley Arabica Coffee", /\baraku valley arabica\b/i],
    ["Malabar Pepper", /\bmalabar pepper\b/i]
  ];
  var ALL = GI_ALL.map((n) => [n, n.toLowerCase().replace(/ (of|from) (karnataka|kerala|bihar|assam|uttar pradesh|madhya pradesh|gujarat|odisha|rajasthan|tamil nadu|west bengal|india)$/, "").replace(/ (craft|products?|handicrafts?)$/, "")]).filter(([, k]) => k.includes(" ") && k.length >= 9);
  var HANDLOOM_MARK = /handloom mark|india handloom brand/i;
  function giNames(text) {
    const out = [];
    for (const [name, re] of GI) {
      const m = re.exec(text);
      if (m) out.push({ name, phrase: m[0], quote: snippet(text, m.index, m[0].length), check_at: GI_REGISTRY });
      if (out.length >= 3) return out;
    }
    const low = text.toLowerCase();
    for (const [name, k] of ALL) {
      const i = low.indexOf(k);
      if (i === -1 || /[a-z0-9]/.test(low[i - 1] || "") || /[a-z0-9]/.test(low[i + k.length] || "") || out.some((o) => o.name === name || o.phrase.toLowerCase().includes(k) || k.includes(o.phrase.toLowerCase()))) continue;
      out.push({ name, phrase: text.slice(i, i + k.length), quote: snippet(text, i, k.length), check_at: GI_REGISTRY });
      if (out.length >= 3) break;
    }
    return out;
  }
  function craftQuestions(text, gi) {
    const qs = gi.map((g) => ({ guideline: "Origin", ask: `The page uses "${g.phrase}", a registered Geographical Indication (${g.name}). Is the maker a registered authorised user, and what is the number?` }));
    if (/\bhandloom\b/i.test(text) && !HANDLOOM_MARK.test(text)) qs.push({ guideline: "Craft", ask: "It says handloom. Does it carry the Handloom Mark or the India Handloom Brand, and can you share the registration?" });
    return qs;
  }
  var LABEL = [
    ["maker", "Maker or marketer, with address", /((manufactured|marketed|packed|imported) by|manufacturer is|address of (the )?manufacturer|\b(manufacturer|packer|importer)\s*:)\s*[:\-]?\s*[A-Z0-9][^\n]{6,160}/i],
    ["origin", "Country of origin", /country of origin\s*[:\-]?\s*[a-z ]{3,30}|made in india/i],
    ["quantity", "Net quantity", /\bnet\s*(qty|quantity|wt|weight|content|vol(ume)?)\.?\s*[:\-]?\s*\d+(\.\d+)?\s*(g|gm|kg|ml|l|pcs|pieces?|units?|sets?|pairs?|items?|nos?\.?|[A-Za-z]{3,20})\b/i],
    ["mrp", "MRP (inclusive of all taxes)", /\bm\.?r\.?p\.?\b[^.\n]{0,40}(₹|rs\.?|inr)?\s?[\d,]+|\bm\.?r\.?p\.?\s*\(\s*incl[^)]{0,40}\)|incl(usive|\.)? of all taxes/i],
    ["best_before", "Best before or expiry", /best before|use before|expiry|expires|shelf life|\bexp\.?\s*date|\bmfg\.?\s*date|date of manufacture/i],
    ["care", "Customer care contact", /customer care|consumer care|grievance officer|support@|care@|helpline|\+91[\s-]?\d{5}[\s-]?\d{5}/i],
    ["ingredients", "Full ingredient or material list", /\b(full |all |key )?ingredients\b\s*[:\-]\s*[A-Za-z]{3,}|\binci\b|\b(composition|materials?|fabric)\s*[:\-]\s*[A-Za-z][^.\n]{2,60}|\d{1,3}\s?%\s*(cotton|linen|silk|wool|polyester)/i]
  ];
  var LICENCES = [
    ["FSSAI", /fssai[^0-9]{0,30}(\d{14})/i, () => "https://foscos.fssai.gov.in/"],
    ["Cosmetic licence (CDSCO)", /(cosmetic|mfg\.?|manufacturing)\s*(lic(ence|ense)?\.?|lic\.?)\s*(no\.?|number)?\s*[:\-]?\s*([A-Z0-9/\-]{5,30})/i, () => "https://cdscoonline.gov.in/"],
    ["BIS", /\b(IS\s?\d{3,5}|CM\/L-\d{7,10}|R-\d{8})\b/, () => "https://www.manakonline.in/"],
    ["AYUSH licence", /ayush[^.\n]{0,40}(lic(ence|ense)?|no\.?)\s*[:\-]?\s*([A-Z0-9/\-]{4,30})/i, () => "https://ayush.gov.in/"],
    ["GSTIN", /\b\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]\b/, () => "https://services.gst.gov.in/services/searchtp"],
    ["Handloom Mark", /handloom mark[^.\n]{0,40}/i, () => "https://handloommark.gov.in/"]
  ];
  var PERISHABLE = /\b(ingredients?|fssai|edible|food|tea|coffee|chocolate|sauce|spice|masala|honey|ghee|snack|cream|gel|serum|lotion|shampoo|soap|oil|balm|cosmetic|skin ?care|face wash|sunscreen|net (wt|weight|vol))\b/i;
  var DURABLE = /\b(kurta|saree|sari|shirt|dress|skirt|pants|trousers|top|jacket|dupatta|stole|scarf|bag|wallet|belt|sunglasses|cushion|rug|mug|plate|bowl|vase|lamp|journal|notebook|fabric|cotton|linen|silk|wool|leather|brass|copper|ceramic|wood(en)?)\b/i;
  function labelDetails(text, f = {}, lasts) {
    text = String(text || "").replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/[ \t]*:[ \t]*/g, ": ");
    const durable = lasts ?? (DURABLE.test(f.name || "") && !PERISHABLE.test(f.name || ""));
    const items = LABEL.map(([key, name, re]) => {
      if (key === "best_before" && durable) return { key, name, found: null, na: true, quote: "Not needed for this kind of product." };
      const m = re.exec(text);
      return { key, name, found: Boolean(m), quote: m ? m[0].replace(/\s+/g, " ").trim().slice(0, 110) : "" };
    });
    const licences = [];
    for (const [name, re, link] of LICENCES) {
      const m = re.exec(text);
      if (m) licences.push({ name, value: m[0].slice(0, 80), quote: snippet(text, m.index, m[0].length), check_at: link(m) });
    }
    return {
      items,
      shown: items.filter((i) => i.found).length,
      of: items.filter((i) => !i.na).length,
      licences,
      note: "Marketplace listings must show the seller, maker or importer, country of origin, MRP and a grievance contact (Consumer Protection (E-Commerce) Rules, 2020, and the Legal Metrology packaging rules)."
    };
  }
  function priceDetails(text, f) {
    const mrp = mrpOf(text, f);
    const m = mrp ? Number(mrp[1].replace(/,/g, "")) : null;
    const pct = /(\d{1,2})\s?%\s?off/i.exec(text);
    return {
      price: f.price,
      currency: f.currency || (f.price ? "INR" : ""),
      mrp: m && m >= (f.price || 0) ? m : null,
      discount_pct: m && f.price && m > f.price ? Math.round((1 - f.price / m) * 100) : pct && !f.price ? Number(pct[1]) : null,
      taxes_included: /inclusive of all taxes|incl\.? of all taxes|tax included/i.test(text),
      prior_price_shown: /lowest price (in|over) the (last|past) 30 days|30[- ]day (lowest|prior) price/i.test(text),
      shipping_note: (/free (shipping|delivery)/i.exec(text) || [""])[0],
      cod: /cash on delivery|\bcod\b/i.test(text),
      returns: (/(\d{1,2})[- ]days? (easy |free |hassle[- ]free )?(returns?|exchange|replacement)/i.exec(text) || [""])[0]
    };
  }

  // .tmp/entry.js
  globalThis.BootCheck = (url, html) => productCheck(url, parse(html));
})();
