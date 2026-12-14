// Social Templates: draws each layout to a 1080 × 1080, 2064 × 1080 or 1920 × 1080 canvas from the values below.

// ---- Design values ----
// Posts are always 1080 tall; the other sizes are wider. Positions are in pixels on that canvas.
// Square is the social team's 1080 × 1080. Wide is the 1.91:1 size LinkedIn and Meta use for single-image posts
// and ads (kraken's static-ad "wide"): drawn at 2064 × 1080, so every layout keeps its 1080-tall positions, and
// saved at 1200 × 628. Event screen is 1920 × 1080, for venue screens and YouTube.
const H = 1080;
const FORMATS = { square: 1080, wide: 2064, landscape: 1920 };
const OUTPUT = { wide: [1200, 628] }; // the size a format is saved at, when it isn't drawn at that size
const outSize = () => OUTPUT[state.format] || [W, H];
let W = 1080;
const wide = () => W > H;

// Two looks. "kraken" follows the kraken design system: Special Gothic + Geist Mono, kraken color tokens
// and the canonical logo. "original" is this tool's first design, kept so the two can be compared.
const PALETTES = {
  kraken: {
    ink: "#f4f5f5", // text/primary (deep-1000)
    muted: "#e5eceb", // text/default (deep-950)
    cyan: "#6fe0ed", // text/accent (foam-200)
    pillFill: "rgba(4, 26, 31, 0.62)", // foam-900
    pillLine: "rgba(111, 224, 237, 0.42)", // foam-200
    boxFill: "rgba(0, 15, 15, 0.74)", // deep-100
    boxLine: "rgba(111, 224, 237, 0.38)", // foam-200
    divider: "rgba(111, 224, 237, 0.36)", // foam-200
  },
  original: {
    ink: "#f4f7f6",
    muted: "rgba(244, 247, 246, 0.85)",
    cyan: "#7fe0e4",
    pillFill: "rgba(4, 22, 24, 0.62)",
    pillLine: "rgba(170, 215, 215, 0.45)",
    boxFill: "rgba(4, 20, 22, 0.74)",
    boxLine: "rgba(170, 215, 215, 0.42)",
    divider: "rgba(170, 215, 215, 0.4)",
  },
};
const COLOR = { ...PALETTES.kraken };

// The logo's proportions, from its viewBox: kraken's DOfull.svg is 188 × 32, the original 126.09 × 21.
let LOGO_RATIO = 188 / 32;

const FONTS = {
  kraken: { sans: '"Special Gothic", sans-serif', mono: '"Geist Mono", monospace' },
  original: { sans: '"Inter", sans-serif', mono: '"IBM Plex Mono", monospace' },
};
let SANS = FONTS.kraken.sans;
let MONO = FONTS.kraken.mono;
// A size that differs by look: the kraken look raises small text toward kraken's 1080² storyboard sizes.
const k = (original, kraken) => (state.look === "kraken" ? kraken : original);

// Templates, their layouts, and which fields each layout uses.
const TEMPLATES = {
  event: {
    name: "Event",
    variants: {
      cohosts: { name: "Cohosts", fields: ["headline", "pills", "cohosts"] },
      speaker: { name: "One speaker", fields: ["eyebrow", "headline", "pills", "speakers"], speakers: 1 },
      speakers: { name: "Two speakers", fields: ["eyebrow", "headline", "pills", "speakers"], speakers: 2 },
    },
  },
  model: {
    name: "Model launch",
    variants: {
      list: { name: "List", fields: ["headline", "pills"] },
      spotlight: { name: "Spotlight", fields: ["eyebrow", "title", "label", "pills"] },
    },
  },
  partner: {
    name: "Partnership",
    variants: {
      horizontal: { name: "Side by side", fields: ["partner"] },
      vertical: { name: "Stacked", fields: ["partner"] },
      promo: { name: "Promo", fields: ["partner", "headline", "label", "pills"] },
    },
  },
  product: {
    name: "Product launch",
    variants: {
      shot: { name: "Screenshot", fields: ["eyebrow", "headline", "body", "shot"] },
      terminal: { name: "Terminal", fields: ["eyebrow", "headline", "terminal"] },
    },
  },
  customer: {
    name: "Customer story",
    variants: {
      quote: { name: "Quote", fields: ["eyebrow", "quote", "person", "partner"] },
      stat: { name: "Stat", fields: ["eyebrow", "stat", "statLabel", "bars", "person", "partner"] },
    },
  },
  data: {
    name: "Data",
    variants: {
      bars: { name: "Bars", fields: ["eyebrow", "headline", "note", "bars", "axisFrom", "axisLabel", "source"] },
    },
  },
};

// Copy is kept per template, so each layout of a template shows the same post. It's sample copy that makes
// no claims (pricing, superlatives), so a demo download can't be mistaken for approved copy.
const DEFAULT_COPY = {
  event: {
    eyebrow: "BoxWorks [Dev Summit] • Hands-on workshop",
    headline: "merge(happy_hour) ->\nopen_inference",
    pills: "Thursday, Oct 1, 2026\n6–8:30PM\nSan Francisco, CA",
  },
  model: {
    eyebrow: "Now available:",
    title: "Claude Fable 5.1",
    headline: "Claude Fable 5.1 is now available on DigitalOcean Serverless Inference.",
    label: "Access the new model via:",
    pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations",
  },
  partner: {
    headline: "Now on\nDigitalOcean",
    label: "Available through:",
    pills: "Serverless Inference\nInference Router",
  },
  product: {
    eyebrow: "Public preview",
    headline: "Run agents next to your app",
    body: "Your code, data and models on one platform.",
    terminal: "doctl apps create --spec .do/app.yaml\nBuilding app… done\nLive at sample-app.ondigitalocean.app",
  },
  customer: {
    eyebrow: "Customer story",
    quote: "Moving inference to DigitalOcean let a small team ship features instead of managing GPUs.",
    person: "Alex Rivera\nHead of Engineering, Example Co.",
    stat: "42%",
    statLabel: "lower inference cost",
    bars: "Before the move | 1×\nOn DigitalOcean | 1.7×",
  },
  data: {
    eyebrow: "Benchmark",
    headline: "Model D answered the most requests correctly.",
    note: "Share of 500 sample requests answered correctly",
    bars: "* Model D | 92%\nModel A | 88%\nModel B | 81%\nModel C | 74%",
    axisFrom: "50%",
    axisLabel: "Accuracy · the axis starts at 50%",
    source: "Source: sample data · replace before posting",
  },
};

const state = {
  template: "event",
  variant: { event: "cohosts", model: "list", partner: "horizontal", product: "shot", customer: "quote", data: "bars" },
  copy: structuredClone(DEFAULT_COPY),
  partner: { name: "Nvidia", file: "nvidia.svg", img: null }, // placeholder until replaced
  partnerScale: 100, // partner logo size, % of the layout's default
  cohostScale: 100, // cohost logo size, % of the layout's default
  cohostLabel: "Cohosted with",
  // Cohosts are always logos; these three from the library are placeholders until they're replaced.
  cohosts: [
    { name: "Bright Data", file: "bright-data.svg", img: null },
    { name: "LangChain", file: "langchain.svg", img: null },
    { name: "Mistral", file: "mistral.svg", img: null },
    { name: "", img: null },
  ],
  speakers: [
    { label: "Instructor", name: "Jordan Lee", title: "AI/ML Engineer", img: null },
    { label: "Featured speaker", name: "Sam Rivera", title: "SVP of AI", img: null },
  ],
  look: "kraken", // "kraken" or "original"; see PALETTES
  atmo: "terrain", // background: "terrain" (generated), "glow" or "mountain" (kraken's layer stack)
  mountain: 1, // which mountain, within the color's family
  customer: { name: "", img: null }, // the customer's logo on customer stories
  shot: null, // the product screenshot (an image), or null for the placeholder interface
  music: null, // { name, buffer } for the video's sound, or null for a silent track
  consent: {}, // the pre-download confirmations ticked, per layout
  bg: "terrain",
  theme: "foam",
  format: "square", // "square" (1080 × 1080), "wide" (1200 × 628) or "landscape" (1920 × 1080, Event screen)
  textAnim: "none", // text entrance: "none", "fade" or "rise"
  style: "outline", // terrain faces: "outline" (background color, lines only) or "filled" (shaded)
  seed: 7,
  motion: "forward", // animated terrain: "forward" or "rotate"
  mountainMotion: "drift", // animated mountain: "drift" (the camera moves) or "scan" (light sweeps the mesh)
  speed: 2, // animated terrain pace: one full pass takes 320 / speed seconds
  clip: 15, // seconds of video; the animated terrain loops within it
  shade: 0,
};

// ---- Drawing helpers ----

function font(ctx, weight, size, family, tracking = 0) {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.letterSpacing = `${tracking}px`;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

// Lines for a block of text. A blank line starts a new paragraph: its first line is marked `gap`.
function wrap(ctx, text, maxWidth) {
  const out = [];
  text.split(/\n\s*\n/).forEach((para, p) => {
    let first = true;
    para.split("\n").forEach((hard) => {
      let line = "";
      const push = () => { out.push({ text: line, gap: first && p > 0 }); first = false; };
      hard.split(/\s+/).filter(Boolean).forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (line && ctx.measureText(test).width > maxWidth) { push(); line = word; } else line = test;
      });
      if (line) push();
    });
  });
  return out;
}

// Shrinks the text until it fits in maxLines. Lines broken by hand are kept whole when they can be.
// Text that still doesn't fit at `min` is never cut: every line is returned and drawn, and `field` gets a
// note saying how much to shorten (see "Fit checks").
function fit(ctx, text, { weight, size, min, maxWidth, maxLines, family = SANS, tracking = 0, field }) {
  const hard = text.split("\n").filter((l) => l.trim()).length;
  let first = null;
  for (let s = size; s >= min; s -= 2) {
    font(ctx, weight, s, family, s * tracking);
    const lines = wrap(ctx, text, maxWidth);
    if (lines.length > maxLines) continue;
    first ??= { lines, size: s };
    // Keeping hand-broken lines whole is worth some shrinking, but not below 80% of the starting size:
    // past that, wrapping at a readable size wins.
    if (lines.length <= hard && s >= size * 0.8) return { lines, size: s };
  }
  if (first) { font(ctx, weight, first.size, family, first.size * tracking); return first; }
  font(ctx, weight, min, family, min * tracking);
  const lines = wrap(ctx, text, maxWidth);
  if (field) note(field, "warn", `${fieldName(field)} needs ${lines.length} lines even at the smallest size; this layout fits ${maxLines}. ${cutText(text, maxLines / lines.length)}`);
  return { lines, size: min };
}

// ---- Text animation ----
// Each piece of a post (logo, line of text, pill, mark) enters in drawing order, one after another:
// "fade" fades it in, "rise" also slides it up into place. `reveal.t` is the time in seconds since
// the entrance started; Infinity draws everything in place.
const TEXT_ANIM = { stagger: 0.12, duration: 0.9, rise: 36, clip: 6 };
const reveal = { i: 0, t: Infinity, count: 0, end: 0 };
const revealEnd = () => Math.max(Math.max(0, reveal.count - 1) * TEXT_ANIM.stagger + TEXT_ANIM.duration, reveal.end);
function el(ctx, fn) {
  const i = reveal.i++;
  if (state.textAnim === "none" || reveal.t === Infinity) return fn();
  const p = Math.min(1, Math.max(0, (reveal.t - i * TEXT_ANIM.stagger) / TEXT_ANIM.duration));
  const e = 1 - (1 - p) ** 3, alpha = ctx.globalAlpha, m = ctx.getTransform();
  ctx.globalAlpha = alpha * e;
  if (state.textAnim === "rise") ctx.translate(0, (1 - e) * TEXT_ANIM.rise);
  const r = fn();
  ctx.globalAlpha = alpha;
  ctx.setTransform(m);
  return r;
}

// Draws lines from the first baseline; returns the last baseline.
function drawLines(ctx, lines, x, y, lineHeight, align = "left", paraGap = 0, field) {
  ctx.textAlign = align;
  let b = y;
  lines.forEach((l, i) => {
    if (i > 0) b += lineHeight + (l.gap ? paraGap : 0);
    el(ctx, () => ctx.fillText(l.text, x, b));
    if (field) regText(ctx, l.text, x, b, field);
  });
  return b;
}

function drawLogo(ctx, x, y, h, align = "left") {
  const w = h * LOGO_RATIO;
  const left = align === "center" ? x - w / 2 : x;
  if (IMG.logo) {
    el(ctx, () => ctx.drawImage(IMG.logo, left, y, w, h));
    reg(ctx, left, y, w, h, "logo", "mark");
  }
  return w;
}

// The logo at the top of a post. The kraken look keeps it within kraken's 144–240px width for header
// logos, centered on the row the original size used.
function drawHeaderLogo(ctx, x, y, h, align = "left") {
  const size = state.look === "kraken" ? Math.min(h, 240 / LOGO_RATIO) : h;
  return drawLogo(ctx, x, y + (h - size) / 2, size, align);
}

// A partner or cohost logo; nothing is drawn until one is added.
function markWidth(ctx, mark, h) {
  return mark.img ? h * (mark.img.width / mark.img.height || 3) : 0;
}
function drawMark(ctx, mark, x, cy, h, field) {
  const w = markWidth(ctx, mark, h);
  if (mark.img) {
    el(ctx, () => ctx.drawImage(mark.img, x, cy - h / 2, w, h));
    reg(ctx, x, cy - h / 2, w, h, field, "mark");
  }
  return w;
}

// Pills flow into rows, each row aligned left or centered on x. pillRows measures them without drawing,
// so a box can be sized to hold them; drawPills draws them and returns the bottom edge.
function pillRows(ctx, items, { top, maxWidth, h, size, padX, gap, rowGap }) {
  font(ctx, 400, size, MONO, size * 0.02);
  const widths = items.map((t) => ctx.measureText(t).width + padX * 2);
  const rows = [[]];
  let used = 0;
  items.forEach((t, i) => {
    const w = widths[i];
    if (rows[rows.length - 1].length && used + gap + w > maxWidth) { rows.push([]); used = 0; }
    rows[rows.length - 1].push(i);
    used += (rows[rows.length - 1].length > 1 ? gap : 0) + w;
  });
  return { widths, rows, bottom: items.length ? top + rows.length * h + (rows.length - 1) * rowGap : top };
}
function drawPills(ctx, items, opts) {
  const { x, top, maxWidth, align = "left", h, size, padX, gap, rowGap, field = "pills" } = opts;
  if (!items.length) return top;
  const { widths, rows, bottom } = pillRows(ctx, items, opts);
  if (widths.some((w) => w > maxWidth)) note(field, "warn", "A pill is wider than this layout allows. Shorten it.");
  rows.forEach((row, r) => {
    const rowW = row.reduce((s, i) => s + widths[i], 0) + gap * (row.length - 1);
    let px = align === "center" ? x - rowW / 2 : x;
    const py = top + r * (h + rowGap);
    row.forEach((i) => {
      el(ctx, () => {
        roundRect(ctx, px + 1, py + 1, widths[i] - 2, h - 2, 9);
        ctx.fillStyle = COLOR.pillFill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = COLOR.pillLine;
        ctx.stroke();
        ctx.fillStyle = COLOR.cyan;
        ctx.textAlign = "left";
        ctx.fillText(items[i], px + padX, py + h / 2 + size * 0.36);
      });
      // The pill's own fill sits behind its text, so the scrim and the contrast check leave it out.
      reg(ctx, px, py, widths[i], h, field).fill = true;
      px += widths[i] + gap;
    });
  });
  return bottom;
}

function drawBox(ctx, x, y, w, h) {
  el(ctx, () => {
    roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 12);
    ctx.fillStyle = COLOR.boxFill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLOR.boxLine;
    ctx.stroke();
  });
  // Everything drawn after the box, in the same layout, is checked to stay inside it.
  container = reg(ctx, x, y, w, h, "box", "container");
}

function divider(ctx, x1, x2, y) {
  el(ctx, () => {
    ctx.fillStyle = COLOR.divider;
    ctx.fillRect(x1, y, x2 - x1, 2);
  });
}

// A one-line mono label. With maxWidth, a label that's too long shrinks (to 80% of its size) before it's
// flagged; it's never cut.
function label(ctx, text, x, y, { size, tracking, align = "left", color = COLOR.cyan, field, maxWidth }) {
  const upper = text.toUpperCase();
  let s = size;
  font(ctx, 400, s, MONO, s * tracking);
  if (maxWidth) {
    while (s > Math.round(size * 0.8) && ctx.measureText(upper).width > maxWidth) font(ctx, 400, --s, MONO, s * tracking);
    const w = ctx.measureText(upper).width;
    if (w > maxWidth && field) note(field, "warn", `${fieldName(field)} is too long for one line. ${cutText(upper, maxWidth / w)}`);
  }
  ctx.fillStyle = color;
  ctx.textAlign = align;
  // Letter spacing adds space after the last letter too, so centered labels shift it back.
  const tx = align === "center" ? x + (s * tracking) / 2 : x;
  el(ctx, () => ctx.fillText(upper, tx, y));
  if (field) regText(ctx, upper, tx, y, field);
}

// Speaker photos: black and white, over the green-to-pink gradient, in a rounded frame.
function drawPhoto(ctx, img, x, y, s, field) {
  el(ctx, () => photo(ctx, img, x, y, s));
  if (field) reg(ctx, x, y, s, s, field, "mark");
}
function photo(ctx, img, x, y, s) {
  ctx.save();
  roundRect(ctx, x, y, s, s, 12);
  ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + s);
  g.addColorStop(0, "#173f37");
  g.addColorStop(0.55, "#4d6e66");
  g.addColorStop(1, "#c595c4");
  ctx.fillStyle = g;
  ctx.fillRect(x, y, s, s);
  if (img) {
    const k = Math.max(s / img.width, s / img.height);
    ctx.filter = "grayscale(1) contrast(1.05)";
    ctx.globalAlpha = 0.92;
    ctx.drawImage(img, x + (s - img.width * k) / 2, y + (s - img.height * k) / 2, img.width * k, img.height * k);
    ctx.filter = "none";
    ctx.globalAlpha = 0.45;
    ctx.globalCompositeOperation = "overlay";
    ctx.fillStyle = g;
    ctx.fillRect(x, y, s, s);
  } else {
    // A placeholder head and shoulders until a photo is added.
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    ctx.arc(x + s / 2, y + s * 0.4, s * 0.17, 0, Math.PI * 2);
    ctx.ellipse(x + s / 2, y + s * 1.02, s * 0.36, s * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  roundRect(ctx, x + 1, y + 1, s - 2, s - 2, 12);
  ctx.lineWidth = 2;
  ctx.strokeStyle = COLOR.pillLine;
  ctx.stroke();
}

// Content motion: pieces that keep building after they enter, the way the feed's videos do. Numbers count
// up, bars grow, typed text appears letter by letter. `fn` gets p from 0 to 1; still images use p = 1.
const BUILD = { count: 1.4, bar: 1.1, type: 0.035 }; // seconds (type: per character)
const easeOut = (p) => 1 - (1 - p) ** 3;
function build(ctx, seconds, fn) {
  const start = reveal.i * TEXT_ANIM.stagger + TEXT_ANIM.duration * 0.4;
  reveal.end = Math.max(reveal.end, start + seconds);
  const live = state.textAnim !== "none" && reveal.t !== Infinity;
  const p = live ? Math.min(1, Math.max(0, (reveal.t - start) / seconds)) : 1;
  return el(ctx, () => fn(p));
}
// "42%", "3.5×", "$1.2M" or "30M+" partway through counting up: the number scales, the rest stays.
function countText(value, p) {
  const m = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s.exec(value.trim());
  if (!m || p >= 1) return value;
  const decimals = (m[2].split(".")[1] || "").length;
  const n = parseFloat(m[2].replace(/,/g, "")) * easeOut(p);
  return m[1] + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: m[2].includes(",") }) + m[3];
}

const pillsOf = (copy) => (copy.pills || "").split("\n").map((t) => t.trim()).filter(Boolean).map((t) => t.toUpperCase());

// ---- Background ----
// "Static" draws the terrain in code; "Animated" is the same terrain in motion.
// Each theme colors the terrain: base RGB plus how much light adds to it.
const THEMES = {
  foam: { bg: [0, 21, 21], fill: [0, 24, 25], fillLit: [22, 58, 60], wire: [80, 140, 150], wireLit: [16, 25, 25] },
  algae: { bg: [0, 21, 21], fill: [4, 23, 19], fillLit: [46, 54, 22], wire: [115, 130, 52], wireLit: [20, 25, 14] },
  lilac: { bg: [0, 21, 21], fill: [6, 22, 24], fillLit: [50, 36, 48], wire: [150, 104, 138], wireLit: [27, 22, 26] },
  coral: { bg: [0, 21, 21], fill: [8, 20, 20], fillLit: [62, 34, 26], wire: [168, 86, 64], wireLit: [26, 18, 14] },
  cerulean: { bg: [0, 21, 21], fill: [2, 20, 28], fillLit: [18, 46, 78], wire: [70, 125, 185], wireLit: [20, 26, 34] },
};
// In the kraken look each color also sets the accent (eyebrows, pills, highlights): the -200 step of its ramp.
const ACCENTS = { foam: [111, 224, 237], algae: [195, 206, 133], lilac: [213, 179, 201], coral: [216, 144, 126], cerulean: [141, 186, 241] };
const accentRGB = () => (state.look === "kraken" ? ACCENTS[state.theme] : [127, 224, 228]).join(", ");
const rgb = (base, add, k) => base.map((v, i) => Math.round(v + add[i] * k)).join(", ");
// A field of jittered triangles lifted by layered noise, seen from above in perspective, shaded
// by a low light and fading into the dark at the top. Each seed is a different stretch of terrain.
const TERRAIN = {
  spacing: 0.03, // world units between points
  jitter: 0.32, // share of the spacing each point moves, so the triangles aren't all the same
  camY: 1.0, focal: 0.95, horizon: -0.13, // camera height, focal length (× width), horizon (× height)
  near: 0.42, far: 4.6,
  angle: 0.62, // the grid is turned so the lines run diagonally
  lift: 0.6, // height of the hills
  ridge: 0.3, // share of sharp-crested ridges in the hills, so peaks come to a point
  spike: 0.009, // how far each point moves up or down at random, for a crumpled, faceted surface
  light: [-0.85, 0.5, -0.25],
};

function hash2(a, b, seed) {
  let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(seed, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function noise(x, y, seed) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed), b = hash2(xi + 1, yi, seed), c = hash2(xi, yi + 1, seed), d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// Ridged noise: folds each layer at its middle, so crests are sharp instead of rounded.
function ridged(x, y, seed) {
  let s = 0, amp = 0.5, f = 1;
  for (let o = 0; o < 4; o++) { s += amp * (1 - Math.abs(2 * noise(x * f, y * f, seed + 40 + o * 13) - 1)) ** 2; amp *= 0.5; f *= 2.1; }
  return s;
}
function fbm(x, y, seed) {
  let s = 0, amp = 0.55, f = 1;
  for (let o = 0; o < 5; o++) { s += amp * noise(x * f, y * f, seed + o * 17); amp *= 0.48; f *= 2.05; }
  return s;
}

// The terrain fades into the dark at the top.
function fadeTop(ctx) {
  const dark = THEMES[state.theme].bg.join(", ");
  const g = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  g.addColorStop(0, `rgba(${dark}, 0.7)`);
  g.addColorStop(0.5, `rgba(${dark}, 0.5)`);
  g.addColorStop(0.8, `rgba(${dark}, 0.2)`);
  g.addColorStop(1, `rgba(${dark}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

const terrainCache = new Map();
function terrain(seed) {
  const key = `${seed}-${state.theme}-${state.style}-${state.look}-${W}`;
  if (terrainCache.has(key)) return terrainCache.get(key);
  const T = TERRAIN, C = THEMES[state.theme];
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  ctx.fillStyle = `rgb(${C.bg.join(", ")})`;
  ctx.fillRect(0, 0, W, H);

  // Wider posts see more terrain to the sides, so the field grows with them.
  const f = T.focal * H, hy = T.horizon * H;
  const cos = Math.cos(T.angle), sin = Math.sin(T.angle);
  const n = Math.ceil((5.2 * (wide() ? 1.8 : 1)) / T.spacing);
  const pts = new Array((n + 1) * (n + 1));
  const ox = (seed * 3.17) % 11, oz = (seed * 5.71) % 13;
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      const u = (i - n / 2) * T.spacing + (hash2(i, j, seed) - 0.5) * T.jitter * T.spacing;
      const v = (j - n / 2) * T.spacing + (hash2(j, i, seed + 9) - 0.5) * T.jitter * T.spacing;
      const x = u * cos - v * sin, z = u * sin + v * cos + 2.5;
      // Hills from the noise, plus a long crease that runs into the frame.
      const crease = Math.exp(-((x + 0.3 - (z - 1.2) * 0.42) ** 2) / 0.1) * 0.2;
      const hills = (1 - T.ridge) * fbm(x * 0.55 + ox, z * 0.55 + oz, seed) + T.ridge * ridged(x * 0.9 + ox, z * 0.9 + oz, seed);
      const spike = (hash2(i, j, seed + 23) - 0.5) * T.spike;
      const y = (hills - 0.42) * T.lift - crease + spike;
      const p = { x, y, z };
      if (z > 0.05) { p.sx = W / 2 + (x * f) / z; p.sy = hy + ((T.camY - y) * f) / z; }
      pts[j * (n + 1) + i] = p;
    }
  }
  const L = T.light, ll = Math.hypot(...L);
  const tris = [];
  const visible = (p) => p.sx !== undefined && p.z > T.near && p.z < T.far;
  const on = (a, b, c2) => Math.max(a.sx, b.sx, c2.sx) > -40 && Math.min(a.sx, b.sx, c2.sx) < W + 40 && Math.max(a.sy, b.sy, c2.sy) > -40 && Math.min(a.sy, b.sy, c2.sy) < H + 40;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = pts[j * (n + 1) + i], b = pts[j * (n + 1) + i + 1], cc = pts[(j + 1) * (n + 1) + i], d = pts[(j + 1) * (n + 1) + i + 1];
      for (const t of [[a, b, d], [a, d, cc]]) {
        if (!t.every(visible) || !on(...t)) continue;
        const [p, q, r] = t;
        const ux = q.x - p.x, uy = q.y - p.y, uz = q.z - p.z, vx = r.x - p.x, vy = r.y - p.y, vz = r.z - p.z;
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
        const nl = Math.hypot(nx, ny, nz) || 1;
        const lit = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / (nl * ll));
        tris.push({ t, z: (p.z + q.z + r.z) / 3, lit });
      }
    }
  }
  tris.sort((a, b) => b.z - a.z);
  ctx.lineJoin = "round";
  for (const { t, z, lit } of tris) {
    const near = Math.min(1, Math.max(0, (T.far - z) / (T.far - T.near))) ** 1.6; // 0 far, 1 near
    const shade = lit ** 1.4;
    ctx.beginPath();
    ctx.moveTo(t[0].sx, t[0].sy);
    ctx.lineTo(t[1].sx, t[1].sy);
    ctx.lineTo(t[2].sx, t[2].sy);
    ctx.closePath();
    const k = shade * (0.2 + 0.8 * near);
    ctx.fillStyle = state.style === "outline" ? `rgb(${C.bg.join(", ")})` : `rgb(${rgb(C.fill, C.fillLit, k)})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(${rgb(C.wire, C.wireLit, lit)}, ${(0.06 + 0.8 * near) * (0.24 + 0.76 * shade)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  fadeTop(ctx);
  terrainCache.set(key, c);
  return c;
}

// ---- Kraken backgrounds ----
// "Glow" and "Mountain" follow kraken's static layer stack: page gradient, bloom, dot grid and, for Mountain,
// a mountain from the kraken library. The color picks the gradient and the mountain family together, so they
// can't clash (kraken pairs its warm gradients with mountain-03 and the cool ones with the v-series). The
// mountain images aren't in this repo: put them in atmosphere/ with a manifest.json to turn Mountain on.
const GRADIENTS = { foam: "#13302e", algae: "#3d401f", coral: "#421d14", lilac: "#2f1e2b", cerulean: "#0c3158" }; // deep-300, then terminal, coral, violet and cerulean -800
const MOUNTAIN_FILTERS = {
  foam: "brightness(0.5) sepia(1) hue-rotate(160deg) saturate(0.5)",
  algae: "brightness(0.5) sepia(1) hue-rotate(30deg) saturate(0.6)",
  coral: "brightness(0.5) sepia(1) hue-rotate(345deg) saturate(0.6)",
  lilac: "brightness(0.5) sepia(1) hue-rotate(285deg) saturate(0.5)",
  cerulean: "brightness(0.5) sepia(1) hue-rotate(195deg) saturate(0.7)",
};
const WARM = new Set(["algae", "coral", "lilac"]);
const MOUNTAINS = { manifest: null, images: new Map(), checked: false };
const terrainMoving = () => state.atmo === "terrain" && state.bg === "animated";
const mountainMoving = () => state.atmo === "mountain" && state.bg === "animated" && !!MOUNTAINS.manifest;
// A moving background (terrain or mountain) keeps the preview running, and its video is one loop of state.clip.
const bgMoving = () => terrainMoving() || mountainMoving();
function mountainsFor(theme) {
  const m = MOUNTAINS.manifest;
  if (!m) return [];
  return WARM.has(theme) ? m.warm : m.cool.filter((a) => a.family === (theme === "cerulean" ? "blue" : "teal"));
}
async function loadMountains() {
  try {
    const m = await (await fetch("atmosphere/manifest.json")).json();
    await Promise.all([...m.cool, ...m.warm].map(async (a) => MOUNTAINS.images.set(a.file, await loadImage(`atmosphere/${a.file}`))));
    MOUNTAINS.manifest = m;
  } catch {
    MOUNTAINS.manifest = null;
  }
  MOUNTAINS.checked = true;
}
function drawAtmosphere(ctx, text) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#000000");
  g.addColorStop(1, GRADIENTS[state.theme]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Bloom: kraken's radial glow, an ellipse on the bottom edge (foam-100, foam-300, algae-500, then clear)
  // at 40%, at the 1.35× storyboard scale.
  ctx.save();
  const rx = W * 1.35, ry = H * 0.44;
  ctx.globalAlpha = 0.4;
  ctx.translate(W / 2, H);
  ctx.scale(rx, ry);
  const b = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  b.addColorStop(0, "rgba(201, 238, 242, 0.75)");
  b.addColorStop(0.1, "rgba(48, 203, 217, 0.6)");
  b.addColorStop(0.5, "rgba(135, 155, 66, 0.3)");
  b.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = b;
  ctx.fillRect(-W / 2 / rx, -H / ry, W / rx, H / ry);
  ctx.restore();
  // Dot grid: a foam-200 dot every 70px at 30%, fading out toward the bottom.
  for (let y = 35; y < H; y += 70) {
    ctx.fillStyle = `rgba(111, 224, 237, ${(0.3 * (1 - y / H)).toFixed(3)})`;
    for (let x = 35; x < W; x += 70) { ctx.beginPath(); ctx.arc(x, y, 1.1, 0, Math.PI * 2); ctx.fill(); }
  }
  if (state.atmo === "mountain") drawMountain(ctx, text);
}
// The selected mountain: its image, where it sits, and how it blends in.
function mountainLayer() {
  const a = currentMountain(), img = a && MOUNTAINS.images.get(a.file);
  if (!img) return null;
  if (a.shift) {
    // A v-series mountain: pre-colored, at 75% (50% if it fills the whole height), shifted down by kraken's
    // per-format calibration so the peaks land where they were tuned.
    const h = (W * img.height) / img.width, shift = a.shift[wide() ? "landscape" : "square"] / 100;
    return { img, x: 0, y: H - h + h * shift, w: W, h, alpha: a.fullHeight ? 0.5 : 0.75 };
  }
  // mountain-03: tinted to the gradient's color family and overlaid at 50%.
  const w = W * (wide() ? 1 : 1.4), h = (w * img.height) / img.width;
  return { img: tintedMountain(img, w, h), x: (W - w) / 2, y: H - h * (wide() ? 0.5 : 0.75), w, h, alpha: 0.5, blend: "overlay" };
}
// mountain-03 is a large SVG, so it's tinted and rasterized once per color and size, not on every frame.
const tintCache = new Map();
function tintedMountain(img, w, h) {
  const key = `${state.theme}-${Math.round(w)}`;
  if (!tintCache.has(key)) {
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(w), height: Math.round(h) }), cx = c.getContext("2d");
    cx.filter = MOUNTAIN_FILTERS[state.theme];
    cx.drawImage(img, 0, 0, c.width, c.height);
    tintCache.set(key, c);
  }
  return tintCache.get(key);
}
// How far through one loop of the video the animated mountain is, from 0 to 1.
const loopPhase = () => (((animTime / state.clip) % 1) + 1) % 1;
// Animated, the mountain moves one way or the other and is back where it started at the end of the loop, so
// videos loop seamlessly. Drift: the camera slides slowly from side to side and pushes in a little, with the
// sky held still. Scan: the mountain holds still while a band of the accent color sweeps across its mesh.
function drawMountain(ctx, text) {
  const L = mountainLayer();
  if (!L) return;
  const motion = mountainMoving() ? state.mountainMotion : null, p = motion ? loopPhase() : 0;
  ctx.save();
  if (motion === "drift") {
    // 8% larger than at rest so the sides never show, pushing in to 12% halfway through the loop.
    const a = 2 * Math.PI * p, s = 1.08 + (0.04 * (1 - Math.cos(a))) / 2, room = ((s - 1) * W) / 2;
    ctx.translate(W / 2 + Math.sin(a) * room * 0.85, H);
    ctx.scale(s, s);
    ctx.translate(-W / 2, -H);
  }
  ctx.globalAlpha = L.alpha;
  if (L.blend) ctx.globalCompositeOperation = L.blend;
  ctx.drawImage(L.img, L.x, L.y, L.w, L.h);
  ctx.restore();
  if (motion === "scan") drawScan(ctx, L, p, text);
}
// A soft band of the accent color, leaning forward, crossing the mountain once per loop. It lights only the
// mountain's own lines: the band is cut to the mountain's shape on a scratch canvas, then added on top. It
// never lights the mountain behind the text: the text's shape (textMask) is cut out of it.
let scanCanvas = null;
function drawScan(ctx, L, p, text) {
  if (scanCanvas?.width !== W || scanCanvas?.height !== H) scanCanvas = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const sx = scanCanvas.getContext("2d"), band = W * 0.36, lean = H * 0.15;
  sx.globalCompositeOperation = "source-over";
  sx.clearRect(0, 0, W, H);
  sx.drawImage(L.img, L.x, L.y, L.w, L.h);
  sx.globalCompositeOperation = "source-in";
  // Off the left edge at the start of the loop and off the right edge at the end.
  const c = -band - lean + p * (W + 2 * (band + lean)), y = H * 0.75, color = accentRGB();
  const g = sx.createLinearGradient(c - band / 2, y - band / 8, c + band / 2, y + band / 8);
  [[0, 0], [0.25, 0.2], [0.5, 1], [0.75, 0.2], [1, 0]].forEach(([at, a]) => g.addColorStop(at, `rgba(${color}, ${a})`));
  sx.fillStyle = g;
  sx.fillRect(0, 0, W, H);
  if (text) {
    sx.globalCompositeOperation = "destination-out";
    sx.drawImage(textMask(text), 0, 0);
  }
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = L.blend ? 0.3 : 0.38;
  ctx.drawImage(scanCanvas, 0, 0);
  ctx.restore();
}

// The background, Shade, and on the bright backgrounds the scrim behind the text. `text` is the post's text
// layout (textLayout); `t` is the time into the text entrance, so the scrim fades in with the text.
function drawBackground(ctx, text, t = Infinity) {
  if (state.atmo !== "terrain") drawAtmosphere(ctx, text);
  else if (terrainMoving() && animFrame) { ctx.drawImage(animFrame, 0, 0); fadeTop(ctx); }
  else ctx.drawImage(terrain(state.seed), 0, 0);
  ctx.fillStyle = `rgba(${THEMES[state.theme].bg.join(", ")}, ${state.shade / 100})`;
  ctx.fillRect(0, 0, W, H);
  if (text && brightBackground()) {
    ctx.save();
    ctx.globalAlpha = SCRIM * Math.min(1, Math.max(0, t / TEXT_ANIM.duration));
    ctx.drawImage(textMask(text), 0, 0);
    ctx.restore();
  }
}

// ---- Contrast ----
// Text needs 4.5:1 against what's behind it (WCAG 1.4.3, level AA), or 3:1 if it's large. A 1080-wide post shows
// at about 390 CSS px in a phone feed (0.36×), so large means 67px or more on the canvas, or 52px if bold.
const FEED_SCALE = 0.36;
const contrastNeeded = (b) => (b.px * FEED_SCALE >= 24 || (b.weight >= 700 && b.px * FEED_SCALE >= 18.66) ? 3 : 4.5);

// The v-series mountains and the filled terrain are bright where text sits low on the post. On those, a soft
// scrim in the canvas color darkens the background just behind the text and logos, and leaves the rest of the
// background as it is. Text in pills, boxes and windows has its own fill and is left out. The same shape keeps
// the Scan band off the text.
const SCRIM = 0.7;
const currentMountain = () => { const list = mountainsFor(state.theme); return list.length ? list[(state.mountain - 1) % list.length] : null; };
const brightBackground = () => (state.atmo === "mountain" && !!currentMountain()?.shift) || (state.atmo === "terrain" && state.style === "filled");

// Where the text and logos of a layout sit, with each text's color and size, laid out off screen once per
// layout and copy (the same pass as the fit checks, without the notes).
const boxCanvas = document.createElement("canvas");
let textCache = { key: null };
function textLayout(t, v) {
  const key = checkKey(t, v);
  if (textCache.key === key) return textCache;
  const saved = { checking, layoutBoxes, pendingNotes, container, i: reveal.i, t: reveal.t, end: reveal.end };
  checking = true; layoutBoxes = []; pendingNotes = []; container = null;
  Object.assign(reveal, { i: 0, t: Infinity, end: 0 });
  sizeCanvas(boxCanvas);
  const ctx = boxCanvas.getContext("2d");
  ctx.save();
  ctx.textBaseline = "alphabetic";
  try {
    LAYOUTS[t][v](ctx, state.copy[t]);
    textCache = { key, boxes: layoutBoxes.filter((b) => (b.kind === "text" || b.kind === "mark") && !b.container && !b.fill), mask: null };
  } finally {
    ctx.restore();
    ({ checking, layoutBoxes, pendingNotes, container } = saved);
    Object.assign(reveal, { i: saved.i, t: saved.t, end: saved.end });
  }
  return textCache;
}
// A soft shape around each piece of text and each logo: solid behind it, fading out over about a line.
function textMask(text) {
  if (text.mask?.width === W) return text.mask;
  const m = Object.assign(document.createElement("canvas"), { width: W, height: H }), c = m.getContext("2d");
  c.fillStyle = `rgb(${THEMES[state.theme].bg.join(", ")})`;
  for (const b of text.boxes) {
    const pad = 14 + Math.min(b.h, 80) * 0.5;
    c.filter = `blur(${Math.round(pad * 0.6)}px)`;
    c.fillRect(b.x - pad, b.y - pad, b.w + pad * 2, b.h + pad * 2);
  }
  return (text.mask = m);
}

// Contrast of each text against the background behind it: the post drawn without its text (at five moments of
// the loop when the background moves), compared pixel by pixel under the text's box. A text's contrast is taken
// against the brightest 5% of what's behind it, so a bright line through a word counts and a stray pixel doesn't.
const LIN = Array.from({ length: 256 }, (_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const luminance = (r, g, b) => 0.2126 * LIN[Math.round(r)] + 0.7152 * LIN[Math.round(g)] + 0.0722 * LIN[Math.round(b)];
function parseColor(s) {
  if (typeof s !== "string") return null;
  if (s[0] === "#") return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), 1];
  const m = s.match(/[\d.]+/g)?.map(Number);
  return m?.length >= 3 ? [m[0], m[1], m[2], m[3] ?? 1] : null;
}
function contrastOver(data, b) {
  const c = parseColor(b.color);
  if (!c) return null;
  const a = c[3] * b.alpha, x0 = Math.max(0, Math.floor(b.x)), y0 = Math.max(0, Math.floor(b.y)), x1 = Math.min(W, Math.ceil(b.x + b.w)), y1 = Math.min(H, Math.ceil(b.y + b.h));
  if (x1 <= x0 || y1 <= y0) return null;
  const step = Math.max(1, Math.round(Math.sqrt(((x1 - x0) * (y1 - y0)) / 6000))), out = [];
  for (let y = y0; y < y1; y += step) for (let x = x0; x < x1; x += step) {
    const i = (y * W + x) * 4, r = data[i], g = data[i + 1], bl = data[i + 2];
    const lt = luminance(a * c[0] + (1 - a) * r, a * c[1] + (1 - a) * g, a * c[2] + (1 - a) * bl), lb = luminance(r, g, bl);
    out.push((Math.max(lt, lb) + 0.05) / (Math.min(lt, lb) + 0.05));
  }
  out.sort((p, q) => p - q);
  return out[Math.floor(out.length * 0.05)];
}
// The whole post is drawn on it except the text, so photos, logos and panels behind a text count too.
const contrastCanvas = document.createElement("canvas"), textless = contrastCanvas.getContext("2d", { willReadFrequently: true });
textless.fillText = () => {};
function contrastNotes(t, v) {
  const boxes = textLayout(t, v).boxes.filter((b) => b.kind === "text" && b.color);
  if (!boxes.length) return [];
  sizeCanvas(contrastCanvas);
  const worst = new Map(), was = animTime, moves = bgMoving();
  for (const p of moves ? [0.1, 0.3, 0.5, 0.7, 0.9] : [null]) {
    if (p !== null) { animTime = p * state.clip; if (terrainMoving()) updateAnimFrame(); }
    draw(contrastCanvas, t, v, Infinity);
    const data = textless.getImageData(0, 0, W, H).data;
    for (const b of boxes) { const c = contrastOver(data, b); if (c != null) worst.set(b, Math.min(worst.get(b) ?? Infinity, c)); }
  }
  if (moves) { animTime = was; if (terrainMoving()) updateAnimFrame(); }
  const low = new Map();
  for (const [b, c] of worst) {
    const need = contrastNeeded(b);
    if (c >= need) continue;
    const f = low.get(b.field) || { c, need, boxes: [] };
    f.c = Math.min(f.c, c); f.need = Math.max(f.need, need); f.boxes.push(b);
    low.set(b.field, f);
  }
  const fix = state.atmo === "glow" ? "Raise Shade, or shorten the copy so it sits higher." : "Raise Shade or switch to Glow.";
  return [...low].map(([field, f]) => ({ fields: [field], level: "warn", boxes: f.boxes,
    text: `${fieldName(field)}: low contrast ${moves ? "as the background moves" : "against the background"} (${f.c.toFixed(1)}:1; text this size needs ${f.need}:1). ${fix}` }));
}

// Four faint hairlines (35% opacity), 30px in from each edge, running the full width and height so they
// cross at the corners. Each crossing gets a short, solid cross.
function drawFrame(ctx) {
  const C = THEMES[state.theme], inset = 30, arm = 8;
  const color = C.wire.map((v, i) => v + C.wireLit[i]).join(", ");
  const left = inset, right = W - inset - 1, top = inset, bottom = H - inset - 1;
  ctx.fillStyle = `rgba(${color}, 0.35)`;
  ctx.fillRect(0, top, W, 1);
  ctx.fillRect(0, bottom, W, 1);
  ctx.fillRect(left, 0, 1, H);
  ctx.fillRect(right, 0, 1, H);
  ctx.fillStyle = `rgb(${color})`;
  for (const x of [left, right]) for (const y of [top, bottom]) {
    ctx.fillRect(x - arm, y, arm * 2 + 1, 1);
    ctx.fillRect(x, y - arm, 1, arm * 2 + 1);
  }
}

// ---- Fit checks ----
// After each change the post is laid out once more off screen (runChecks) and every piece registers the box
// it covers, in post pixels. Then: text past the edge of the post blocks downloads; text that needs more
// lines than the layout holds, anything crossing the frame line, pieces that overlap, pieces that run out
// of their box, and logos with color or too dark are warnings. Nothing is ever cut to make it fit.
const SAFE = 30; // the frame line, px from each edge
let checking = false, container = null, layoutBoxes = [], pendingNotes = [], fitNotes = [], fitBlocked = false, lastCheck = "";
// Text measured before the fonts arrive is measured again once they have.
let fontsReady = false;
let consentMissing = false;

// Before a download the tool asks for what kraken asks for (hard rule 7): that the partner or customer
// approved using their logo, and that legal cleared customer names, quotes, numbers and prices.
function consentsNeeded() {
  const t = state.template, fields = variantInfo().fields, copy = state.copy[t], need = [];
  if ((fields.includes("partner") && slot().img) || (fields.includes("cohosts") && state.cohosts.some((m) => m.img))) need.push(["logos", "The partner or customer has approved using their logo here."]);
  const text = fields.map((f) => copy[f] || "").join(" ");
  if (t === "customer" || t === "data" || /\d\s*(%|×)|\d+x\b|\$\s?\d|\bfree\b/i.test(text)) need.push(["legal", "Legal has cleared the names, quotes, numbers and prices in this post."]);
  return need;
}
function showConsents(list) {
  const need = consentsNeeded(), at = `${state.template}/${state.variant[state.template]}`;
  consentMissing = need.some(([key]) => !state.consent[`${at}/${key}`]);
  if (!list || !need.length) return;
  const box = Object.assign(document.createElement("div"), { className: "consents" });
  box.append(Object.assign(document.createElement("p"), { className: "check-head plain", textContent: "Before you download" }));
  for (const [key, text] of need) {
    const row = Object.assign(document.createElement("label"), { className: "consent" });
    const input = Object.assign(document.createElement("input"), { type: "checkbox", checked: !!state.consent[`${at}/${key}`] });
    input.onchange = () => { state.consent[`${at}/${key}`] = input.checked; showChecks(); };
    row.append(input, document.createTextNode(text));
    box.append(row);
  }
  list.append(box);
}
const checkCanvas = document.createElement("canvas");

const FIELD_NAMES = { headline: "Headline", title: "Model name", eyebrow: "Eyebrow", label: "Label above the pills", pills: "Pills", cohostLabel: "Cohost label", cohosts: "Cohost logos", partner: "Partner logo", logo: "DigitalOcean logo",
  body: "Body", quote: "Quote", person: "Attribution", stat: "Stat", statLabel: "Stat label", bars: "Bars", terminal: "Terminal", shot: "Product window",
  note: "Note", axisFrom: "Axis start", axisLabel: "Axis label", source: "Source" };
function fieldName(f) {
  if (f === "partner" && state.template === "customer") return "Customer logo";
  const m = /^speaker(\d)\.(\w+)$/.exec(f);
  return m ? `Speaker ${m[1]} ${{ label: "role", name: "name", title: "title", photo: "photo" }[m[2]]}` : FIELD_NAMES[f] || f;
}
// Roughly how many characters to cut so text keeps `keep` (0–1) of its length.
const cutBy = (text, keep) => Math.max(1, Math.ceil(text.replace(/\s+/g, " ").trim().length * (1 - keep)));
const cutText = (text, keep) => { const n = cutBy(text, keep); return `Cut about ${n} character${n === 1 ? "" : "s"}.`; };
function note(field, level, text) {
  if (checking) pendingNotes.push({ fields: [field], level, text });
}
function reg(ctx, x, y, w, h, field, kind = "text") {
  const m = ctx.getTransform();
  const a = m.transformPoint({ x, y }), b = m.transformPoint({ x: x + w, y: y + h });
  const box = { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y), field, kind, container };
  if (checking && field) layoutBoxes.push(box);
  return box;
}
function regText(ctx, text, x, y, field) {
  if (!checking || !text) return;
  const m = ctx.measureText(text);
  const box = reg(ctx, x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent, m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, field);
  // For the contrast check: the text's color and its size on the post. The font reads back like
  // "500 60px Geist Mono", with the weight left out when it's 400.
  const t = ctx.getTransform(), size = +(/([\d.]+)px/.exec(ctx.font)?.[1] || 16), w = /\b(\d{3})\b|\bbold\b/.exec(ctx.font);
  Object.assign(box, { color: ctx.fillStyle, alpha: ctx.globalAlpha, px: size * Math.hypot(t.a, t.b), weight: w ? (w[1] ? +w[1] : 700) : 400 });
}

// How much of a logo is colored or dark, from a small copy of it. Social posts need white logos.
const tones = new WeakMap();
function toneOf(img) {
  if (!tones.has(img)) {
    let tone = null;
    try {
      const c = document.createElement("canvas");
      c.width = 96;
      c.height = Math.max(8, Math.round((96 * img.height) / img.width) || 32);
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(img, 0, 0, c.width, c.height);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      let n = 0, colored = 0, dark = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2], hi = Math.max(r, g, b), lo = Math.min(r, g, b);
        n++;
        if (hi > 60 && (hi - lo) / hi > 0.35) colored++;
        if (0.2126 * r + 0.7152 * g + 0.0722 * b < 90) dark++;
      }
      tone = n ? { colored: colored / n, dark: dark / n } : null;
    } catch { tone = null; }
    tones.set(img, tone);
  }
  return tones.get(img);
}

function analyze() {
  const notes = pendingNotes.map((n) => ({ ...n, boxes: [] }));
  const add = (fields, level, text, boxes = []) => notes.push({ fields, level, text, boxes });
  for (const b of layoutBoxes) {
    if (b.kind === "container" || b.kind === "panel") continue;
    const name = fieldName(b.field);
    if (b.x < -1 || b.y < -1 || b.x + b.w > W + 1 || b.y + b.h > H + 1) add([b.field], b.kind === "text" ? "block" : "warn", `${name}: runs off the edge of the post.`, [b]);
    else if (b.x < SAFE || b.y < SAFE || b.x + b.w > W - SAFE || b.y + b.h > H - SAFE) add([b.field], "warn", `${name}: comes within 30px of the edge.`, [b]);
    const c = b.container;
    if (c && (b.x < c.x - 1 || b.y < c.y - 1 || b.x + b.w > c.x + c.w + 1 || b.y + b.h > c.y + c.h + 1)) add([b.field], "warn", `${name}: runs out of the box.`, [b]);
  }
  const items = layoutBoxes.filter((b) => b.kind !== "container");
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      if (a.field === b.field) continue;
      const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox > 2 && oy > 2) add([a.field, b.field], "warn", `Overlap: ${fieldName(a.field)} and ${fieldName(b.field)}.`, [a, b]);
    }
  }
  const fields = variantInfo().fields, marks = [];
  if (fields.includes("cohosts")) state.cohosts.forEach((m) => m.img && marks.push(["cohosts", m]));
  if (fields.includes("partner") && slot().img) marks.push(["partner", slot()]);
  for (const [f, m] of marks) {
    const t = toneOf(m.img), who = m.name ? `The ${m.name} logo` : "This logo";
    if (t?.colored > 0.1) add([f], "warn", `${who} has color. Social posts use the white version.`);
    else if (t?.dark > 0.5) add([f], "warn", `${who} is dark and will disappear on the post. Use the white version.`);
  }
  const seen = new Map();
  for (const n of notes) {
    const key = n.level + n.text;
    if (seen.has(key)) seen.get(key).boxes.push(...n.boxes);
    else seen.set(key, n);
  }
  return [...seen.values()].sort((a, b) => (a.level === "block" ? 0 : 1) - (b.level === "block" ? 0 : 1));
}

// Everything the layout of a post depends on.
function checkKey(t = state.template, v = state.variant[t]) {
  return JSON.stringify([t, v, W, state.look, fontsReady, state.copy[t], state.cohostLabel, state.cohostScale, state.partnerScale,
    state.cohosts.map((m) => [m.name, !!m.img]), state.speakers.map((s) => [s.label, s.name, s.title, !!s.img]), [state.partner.name, !!state.partner.img], [state.customer.name, !!state.customer.img], !!state.shot]);
}
// Everything the background behind the text depends on.
const backgroundKey = () => JSON.stringify([state.atmo, state.bg, state.style, state.theme, state.mountain, state.shade, state.seed, state.motion, state.mountainMotion, state.speed, state.clip, !!MOUNTAINS.manifest]);
let layoutNotes = [], lowContrast = [], lastContrast = "", contrastDone = "", contrastTimer = 0;
function runChecks() {
  const key = checkKey(), bgKey = key + backgroundKey();
  // The contrast check draws the background up to five times, so it waits until the controls have been still
  // for a moment. Its notes are warnings: they never turn downloads off.
  if (bgKey !== lastContrast) {
    lastContrast = bgKey;
    if (window.fitReport) window.fitReport.pending = true;
    clearTimeout(contrastTimer);
    contrastTimer = setTimeout(() => {
      lowContrast = contrastNotes(state.template, state.variant[state.template]);
      contrastDone = bgKey;
      fitNotes = [...layoutNotes, ...lowContrast];
      showChecks();
    }, 150);
  }
  if (key === lastCheck) return;
  lastCheck = key;
  layoutBoxes = [];
  pendingNotes = [];
  sizeCanvas(checkCanvas);
  checking = true;
  try { draw(checkCanvas, state.template, state.variant[state.template], Infinity); } finally { checking = false; }
  layoutNotes = analyze();
  // Until the contrast check runs again, the last one's notes stay up, so the list doesn't flicker while typing.
  fitNotes = [...layoutNotes, ...lowContrast];
  showChecks();
}

function fieldElement(f) {
  if ([...COPY_FIELDS, "cohostLabel"].includes(f)) return form.elements[f];
  if (f === "cohosts") return document.getElementById("cohosts");
  if (f === "partner") return document.getElementById("partnerPreview");
  return form.querySelector(`[data-check="${f}"]`);
}
function showChecks() {
  fitBlocked = fitNotes.some((n) => n.level === "block");
  // `pending` until the fonts are in and the contrast check has run for what's on screen (fixtures.html waits).
  window.fitReport = { blocked: fitBlocked, pending: !fontsReady || contrastDone !== lastContrast, notes: fitNotes.map(({ fields, level, text }) => ({ fields, level, text })) };
  const list = document.getElementById("checks");
  if (list) {
    const line = (className, textContent) => Object.assign(document.createElement("p"), { className, textContent });
    list.replaceChildren(...(fitNotes.length ? fitNotes.map((n) => line(`check ${n.level}`, n.text)) : [line("check ok", "Everything fits.")]));
    if (fitBlocked) list.prepend(line("check-head", "Downloads are off until the text fits on the post."));
  }
  form.querySelectorAll(".fit-block, .fit-warn").forEach((el) => el.classList.remove("fit-block", "fit-warn"));
  form.querySelectorAll(".fit-msg").forEach((el) => el.remove());
  for (const n of fitNotes) {
    for (const f of n.fields) {
      const el = fieldElement(f);
      if (!el) continue;
      if (n.level === "block") { el.classList.remove("fit-warn"); el.classList.add("fit-block"); }
      else if (!el.classList.contains("fit-block")) el.classList.add("fit-warn");
      el.insertAdjacentElement("afterend", Object.assign(document.createElement("span"), { className: `fit-msg ${n.level}`, textContent: n.text }));
    }
  }
  showConsents(list);
  document.getElementById("download").disabled = fitBlocked || consentMissing;
  document.getElementById("video").disabled = fitBlocked || consentMissing || !!recording;
  drawOverlay();
}
// Outlines the problems on top of the preview. It's a separate canvas, so it never reaches a download.
function drawOverlay() {
  const o = document.getElementById("overlay");
  if (!o) return;
  if (o.width !== W) o.width = W;
  if (o.height !== H) o.height = H;
  const c = o.getContext("2d");
  c.clearRect(0, 0, W, H);
  const solo = document.body.classList.contains("solo");
  if (solo ? !location.search.includes("overlay") : !document.getElementById("showChecks")?.checked) return;
  c.lineWidth = 4;
  c.setLineDash([12, 8]);
  for (const n of fitNotes) {
    c.strokeStyle = n.level === "block" ? "#ff4d4d" : "#ffb020";
    for (const b of n.boxes) c.strokeRect(b.x - 4, b.y - 4, b.w + 8, b.h + 8);
  }
}

// ---- Layouts ----
// Every position is in pixels on the post; landscape posts center on W / 2 and give the copy more width.

const LAYOUTS = {
  event: {
    cohosts(ctx, copy) {
      const room = wide() ? 1250 : 900;
      // Landscape: everything 1.2× larger, growing from the top center.
      if (wide()) {
        const k = 1.2, ox = W / 2, oy = 40;
        ctx.translate(ox * (1 - k), oy * (1 - k));
        ctx.scale(k, k);
      }
      const lh0 = wide() ? 73 : 58, lh = state.look === "kraken" ? Math.min(lh0, 240 / LOGO_RATIO) : lh0, logoBottom = 125 + (73 - lh) / 2 + lh;
      drawLogo(ctx, W / 2, logoBottom - lh, lh, "center");
      // A headline that fits on one line is set larger; longer ones shrink to fit three lines.
      const top = wide() ? 92 : 76, opts = { weight: 400, min: 48, maxWidth: wide() ? 1250 : 950, maxLines: 3, tracking: -0.01, field: "headline" };
      let { lines, size } = fit(ctx, copy.headline, { ...opts, size: top });
      // Only if it still fits on one line at the larger size; otherwise it keeps the size above. (This pass
      // used to fall back to the first line alone, so a headline like "Deploy open models on GPU Droplets"
      // lost its last words.)
      if (lines.length === 1) {
        const big = fit(ctx, copy.headline, { ...opts, size: wide() ? 124 : 108, min: top, maxLines: 1, field: undefined });
        if (big.lines.length === 1) ({ lines, size } = big);
      }
      font(ctx, 400, size, SANS, size * opts.tracking);
      // Headline, pills and cohosts, starting `y` below the logo; returns the bottom of the last thing drawn.
      const body = (y) => {
        ctx.fillStyle = COLOR.ink;
        const last = drawLines(ctx, lines, W / 2, y + size * 0.73, size * 1.13, "center", 0, "headline");
        const bottom = drawPills(ctx, pillsOf(copy), { x: W / 2, top: last + 72, maxWidth: room, align: "center", h: 70, size: 28, padX: 36, gap: 26, rowGap: 26, field: "pills" });
        const marks = state.cohosts.filter((m) => m.img);
        if (!marks.length) return bottom;
        // The cohosts follow the pills, so they move up with a short headline and down with a long one.
        const ly = bottom + 130;
        // Small labels low on the post are set in text/primary, not the accent: the accent falls below 4.5:1
        // over the brighter backgrounds (see "Contrast").
        label(ctx, state.cohostLabel, W / 2, ly, { size: k(24, 28), tracking: 0.06, align: "center", color: COLOR.ink, field: "cohostLabel", maxWidth: room });
        // Logos share one row; they get smaller if there are many.
        let h = 46 * state.cohostScale / 100, total;
        const gap = 64;
        do { total = marks.reduce((s, m) => s + markWidth(ctx, m, h), 0) + gap * (marks.length - 1); } while (total > room && (h -= 2) > 24);
        let x = W / 2 - total / 2;
        marks.forEach((m) => { x += drawMark(ctx, m, x, ly + 83, h, "cohosts") + gap; });
        return ly + 83 + h / 2;
      };
      let y = logoBottom + 65;
      // One-line headlines: measure the block invisibly, then center it between the logo and the matching bottom margin.
      if (lines.length === 1) {
        const i = reveal.i, was = checking;
        checking = false;
        ctx.save();
        ctx.globalAlpha = 0;
        const end = body(y);
        ctx.restore();
        checking = was;
        reveal.i = i;
        const space = H - (logoBottom - lh) - logoBottom;
        y = Math.max(y, logoBottom + (space - (end - y)) / 2);
      }
      body(y);
    },
    speaker(ctx, copy) { eventWithSpeakers(ctx, copy, 1); },
    speakers(ctx, copy) { eventWithSpeakers(ctx, copy, 2); },
  },
  model: {
    list(ctx, copy) {
      // Landscape: everything 1.25× larger, growing from the top-left margin.
      if (wide()) {
        const k = 1.25, ox = 133, oy = 60;
        ctx.translate(ox * (1 - k), oy * (1 - k));
        ctx.scale(k, k);
      }
      const mx = wide() ? 133 : 90;
      if (wide()) drawHeaderLogo(ctx, mx, 125, 62);
      else drawHeaderLogo(ctx, mx, 128, 60);
      const { lines, size } = fit(ctx, copy.headline, { weight: 400, size: 58, min: 40, maxWidth: wide() ? 1150 : 770, maxLines: 7, tracking: -0.01, field: "headline" });
      ctx.fillStyle = COLOR.ink;
      const last = drawLines(ctx, lines, mx, 300, size * 1.21, "left", size * 0.66, "headline");
      drawPills(ctx, pillsOf(copy), { x: mx, top: last + 90, maxWidth: wide() ? 1300 : 814, h: 70, size: k(26, 28), padX: 38, gap: 26, rowGap: 26, field: "pills" });
    },
    spotlight(ctx, copy) {
      const bw = wide() ? 1300 : 890, bx = (W - bw) / 2, inner = bw - 130;
      drawHeaderLogo(ctx, W / 2, 125, 73, "center");
      // The box grows with its pills, up to the frame.
      const pills = { x: W / 2, top: 717, maxWidth: inner, align: "center", h: 66, size: k(26, 28), padX: 24, gap: 18, rowGap: 18, field: "pills" };
      const boxBottom = Math.min(H - SAFE - 16, Math.max(955, pillRows(ctx, pillsOf(copy), pills).bottom + 66));
      drawBox(ctx, bx, 268, bw, boxBottom - 268);
      label(ctx, copy.eyebrow, W / 2, 393, { size: 38, tracking: 0.06, align: "center", field: "eyebrow", maxWidth: inner });
      const { lines, size } = fit(ctx, copy.title, { weight: 400, size: 100, min: 56, maxWidth: inner, maxLines: 1, tracking: -0.015, field: "title" });
      ctx.fillStyle = COLOR.ink;
      drawLines(ctx, lines, W / 2, 522, size, "center", 0, "title");
      divider(ctx, bx + 70, bx + bw - 70, 592);
      label(ctx, copy.label, W / 2, 678, { size: k(26, 28), tracking: 0.08, align: "center", color: COLOR.ink, field: "label", maxWidth: inner });
      drawPills(ctx, pillsOf(copy), pills);
    },
  },
  partner: {
    horizontal(ctx) {
      const h = 63, gap = 46;
      const ph = h * 0.95 * state.partnerScale / 100, pw = markWidth(ctx, state.partner, ph), dw = h * LOGO_RATIO;
      font(ctx, 300, 44, SANS);
      const xw = ctx.measureText("×").width;
      let x = W / 2 - (dw + gap + xw + gap + pw) / 2;
      drawLogo(ctx, x, 540 - h / 2, h);
      x += dw + gap;
      font(ctx, 300, 44, SANS);
      ctx.fillStyle = COLOR.ink; ctx.textAlign = "left";
      el(ctx, () => ctx.fillText("×", x, 540 + 15));
      drawMark(ctx, state.partner, x + xw + gap, 540, ph, "partner");
    },
    vertical(ctx) {
      drawLogo(ctx, W / 2, 340, 90, "center");
      font(ctx, 300, 60, SANS);
      ctx.fillStyle = COLOR.ink; ctx.textAlign = "center";
      el(ctx, () => ctx.fillText("×", W / 2, 540 + 21));
      const h = 82 * state.partnerScale / 100, w = markWidth(ctx, state.partner, h);
      drawMark(ctx, state.partner, W / 2 - w / 2, 690, h, "partner");
    },
    promo(ctx, copy) {
      const bw = wide() ? 1300 : 890, bx = (W - bw) / 2, inner = bw - 150;
      // Measure the headline and pills first, so the box can grow with them, up to the frame.
      const { lines, size } = fit(ctx, copy.headline, { weight: 500, size: 132, min: 64, maxWidth: inner, maxLines: 2, tracking: -0.01, field: "headline" });
      const first = 480 + (lines.length === 1 ? 60 : 0), lastLine = first + Math.max(0, lines.length - 1) * size;
      const pills = { x: W / 2, top: lastLine + 122, maxWidth: inner, align: "center", h: 62, size: k(26, 28), padX: 24, gap: 18, rowGap: 18, field: "pills" };
      const boxBottom = Math.min(H - SAFE - 16, Math.max(955, pillRows(ctx, pillsOf(copy), pills).bottom + 70));
      drawBox(ctx, bx, 120, bw, boxBottom - 120);
      const h = 56, gap = 26, ph = h * 0.95 * state.partnerScale / 100, pw = markWidth(ctx, state.partner, ph), dw = h * LOGO_RATIO;
      font(ctx, 300, 40, SANS);
      const xw = ctx.measureText("×").width;
      let x = W / 2 - (dw + gap + xw + gap + pw) / 2;
      drawLogo(ctx, x, 240 - h / 2, h);
      x += dw + gap;
      font(ctx, 300, 40, SANS);
      ctx.fillStyle = COLOR.ink; ctx.textAlign = "left";
      el(ctx, () => ctx.fillText("×", x, 240 + 14));
      drawMark(ctx, state.partner, x + xw + gap, 240, ph, "partner");
      divider(ctx, bx + 70, bx + bw - 70, 324);
      font(ctx, 500, size, SANS, size * -0.01);
      ctx.fillStyle = COLOR.ink;
      const last = drawLines(ctx, lines, W / 2, first, size, "center", 0, "headline");
      label(ctx, copy.label, W / 2, last + 85, { size: k(26, 28), tracking: 0.08, align: "center", color: COLOR.ink, field: "label", maxWidth: inner });
      drawPills(ctx, pillsOf(copy), pills);
    },
  },
  product: {
    shot(ctx, copy) {
      const last = productHeader(ctx, copy, true);
      // Square posts let the window run off the bottom; event screens put it on the right.
      drawWindow(ctx, wide() ? { x: W - 940, y: 150, w: 850, h: 860 } : { x: 90, y: Math.max(last + 72, 560), w: W - 180, h: H });
    },
    terminal(ctx, copy) {
      const last = productHeader(ctx, copy, false);
      const lines = (copy.terminal || "").split("\n").map((l) => l.replace(/\s+$/, "")).filter((l) => l);
      const lh = 48, h = 64 + 44 + Math.max(1, lines.length) * lh + 24;
      drawTerminal(ctx, wide() ? { x: W - 940, y: 300, w: 850, h } : { x: 90, y: Math.max(last + 72, 560), w: W - 180, h }, lines, lh);
    },
  },
  customer: {
    quote(ctx, copy) {
      // Event screens center the square composition.
      if (wide()) ctx.translate((W - 1080) / 2, 0);
      drawHeaderLogo(ctx, 90, 128, 60);
      label(ctx, copy.eyebrow, 90, 275, { size: k(26, 30), tracking: 0.1, field: "eyebrow", maxWidth: 900 });
      font(ctx, 400, 150, SANS);
      ctx.fillStyle = COLOR.cyan;
      ctx.textAlign = "left";
      el(ctx, () => ctx.fillText("“", 84, 440));
      const q = fit(ctx, copy.quote || "", { weight: 400, size: 58, min: 38, maxWidth: 900, maxLines: 6, tracking: -0.01, field: "quote" });
      ctx.fillStyle = COLOR.ink;
      const last = drawLines(ctx, q.lines, 90, 470, q.size * 1.2, "left", 0, "quote");
      attribution(ctx, copy, 90, last + 96);
    },
    stat(ctx, copy) {
      if (wide()) ctx.translate((W - 1080) / 2, 0);
      drawHeaderLogo(ctx, 90, 128, 60);
      label(ctx, copy.eyebrow, 90, 275, { size: k(26, 30), tracking: 0.1, field: "eyebrow", maxWidth: 900 });
      // The stat counts up in videos.
      // A stat is usually one word ("3,000,000+"), so it shrinks to the width (down to 110px), not by lines.
      const stat = copy.stat || "";
      let ss = 200;
      font(ctx, 400, ss, SANS, ss * -0.02);
      while (ss > 110 && ctx.measureText(stat).width > 900) font(ctx, 400, (ss -= 4), SANS, ss * -0.02);
      const sw = ctx.measureText(stat).width;
      if (sw > 900) note("stat", "warn", `Stat is too wide for this layout. ${cutText(stat, 900 / sw)}`);
      const sy = 300 + ss * 0.76;
      build(ctx, BUILD.count, (p) => {
        font(ctx, 400, ss, SANS, ss * -0.02);
        ctx.fillStyle = COLOR.cyan;
        ctx.textAlign = "left";
        ctx.fillText(countText(stat, p), 90, sy);
      });
      font(ctx, 400, ss, SANS, ss * -0.02);
      regText(ctx, stat, 90, sy, "stat");
      const l = fit(ctx, copy.statLabel || "", { weight: 400, size: 46, min: 32, maxWidth: 900, maxLines: 2, tracking: -0.01, field: "statLabel" });
      ctx.fillStyle = COLOR.ink;
      let last = drawLines(ctx, l.lines, 90, sy + 30 + l.size, l.size * 1.15, "left", 0, "statLabel");
      last = drawBars(ctx, copy.bars, 90, last + 76, 900);
      attribution(ctx, copy, 90, Math.max(last + 96, 900));
    },
  },
  data: {
    bars(ctx, copy) { dataBars(ctx, copy); },
  },
};

// Logo, eyebrow, headline and (Screenshot) body copy. On event screens they take the left column and the
// window sits on the right. Returns the last baseline.
function productHeader(ctx, copy, withBody) {
  const textW = wide() ? 800 : 900;
  drawHeaderLogo(ctx, 90, 128, 60);
  label(ctx, copy.eyebrow, 90, 275, { size: k(26, 30), tracking: 0.1, field: "eyebrow", maxWidth: textW });
  const { lines, size } = fit(ctx, copy.headline, { weight: 400, size: 68, min: 44, maxWidth: textW, maxLines: wide() ? 4 : 2, tracking: -0.01, field: "headline" });
  ctx.fillStyle = COLOR.ink;
  let last = drawLines(ctx, lines, 90, 370, size * 1.12, "left", 0, "headline");
  if (withBody && copy.body?.trim()) {
    const b = fit(ctx, copy.body, { weight: 400, size: k(30, 34), min: 26, maxWidth: textW, maxLines: wide() ? 4 : 2, field: "body" });
    ctx.fillStyle = COLOR.muted;
    last = drawLines(ctx, b.lines, 90, last + 26 + b.size, b.size * 1.3, "left", 0, "body");
  }
  return last;
}

// The window chrome: a rounded panel, three dots and a cloud.digitalocean.com address. (Kraken only allows
// DigitalOcean addresses in a product frame.)
function windowChrome(ctx, x, y, w, h, address) {
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = "rgba(0, 15, 15, 0.94)"; // deep-100
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(229, 236, 235, 0.05)";
  ctx.fillRect(x, y, w, 64);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 34 + i * 26, y + 32, 7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(229, 236, 235, 0.22)";
    ctx.fill();
  }
  if (address) {
    const pw = Math.min(440, w - 260);
    roundRect(ctx, x + (w - pw) / 2, y + 16, pw, 32, 16);
    ctx.fillStyle = "rgba(229, 236, 235, 0.07)";
    ctx.fill();
    font(ctx, 400, 18, MONO);
    ctx.fillStyle = "rgba(229, 236, 235, 0.7)";
    ctx.textAlign = "center";
    ctx.fillText(address, x + w / 2, y + 38);
  }
}
// A product window with the screenshot (or a placeholder interface until one is added), cropped from the top.
function drawWindow(ctx, { x, y, w, h }) {
  el(ctx, () => {
    ctx.save();
    windowChrome(ctx, x, y, w, h, "cloud.digitalocean.com");
    roundRect(ctx, x, y + 64, w, h - 64, [0, 0, 18, 18]);
    ctx.clip();
    if (state.shot) ctx.drawImage(state.shot, x, y + 64, w, (state.shot.height * w) / state.shot.width);
    else placeholderUI(ctx, x, y + 64, w, h - 64);
    ctx.restore();
    roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 18);
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLOR.boxLine;
    ctx.stroke();
  });
  // Checked for overlaps only: the window is meant to run off the bottom of square posts.
  reg(ctx, x, y, w, Math.min(h, H - y), "shot", "panel");
}
function placeholderUI(ctx, x, y, w, h) {
  const tint = (a) => `rgba(229, 236, 235, ${a})`, side = Math.round(w * 0.22), bar = (bx, by, bw, bh, color) => { roundRect(ctx, bx, by, bw, bh, Math.min(8, bh / 2)); ctx.fillStyle = color; ctx.fill(); };
  ctx.fillStyle = tint(0.03);
  ctx.fillRect(x, y, side, h);
  for (let i = 0; i < 7; i++) bar(x + 24, y + 32 + i * 46, side - 48 - (i % 3) * 22, 14, tint(i === 1 ? 0.22 : 0.09));
  const mx = x + side + 32, mw = w - side - 64, cw = (mw - 32) / 3;
  bar(mx, y + 32, mw * 0.4, 22, tint(0.16));
  for (let i = 0; i < 3; i++) {
    const cx = mx + i * (cw + 16);
    bar(cx, y + 84, cw, 120, tint(0.05));
    bar(cx + 20, y + 112, cw * 0.5, 14, tint(0.12));
    bar(cx + 20, y + 146, cw * 0.7, 30, `rgba(${accentRGB()}, 0.35)`);
  }
  for (let r = 0; r < 8; r++) bar(mx, y + 236 + r * 52, mw, 36, tint(r % 2 ? 0.03 : 0.05));
}

// A terminal window. The first line is the command, typed out letter by letter in videos; the rest is
// output. Lines too wide for the window are flagged, not cut.
function drawTerminal(ctx, { x, y, w, h }, lines, lh) {
  const size = k(26, 28), text = lines.join("\n"), tx = x + 40, ty = y + 64 + 44 + size * 0.8;
  el(ctx, () => {
    windowChrome(ctx, x, y, w, h, "");
    roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 18);
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLOR.boxLine;
    ctx.stroke();
  });
  container = reg(ctx, x, y, w, h, "window", "container");
  build(ctx, Math.max(0.6, text.length * BUILD.type), (p) => {
    const shown = Math.floor(text.length * p);
    let start = 0;
    font(ctx, 400, size, MONO);
    ctx.textAlign = "left";
    lines.forEach((line, i) => {
      const by = ty + i * lh, prompt = i === 0 ? "$ " : "", visible = line.slice(0, Math.max(0, shown - start));
      if (prompt) { ctx.fillStyle = COLOR.cyan; ctx.fillText(prompt, tx, by); }
      const px = tx + (prompt ? ctx.measureText(prompt).width : 0);
      ctx.fillStyle = i === 0 ? COLOR.ink : COLOR.muted;
      ctx.fillText(visible, px, by);
      if (p < 1 && shown >= start && shown <= start + line.length) { ctx.fillStyle = COLOR.cyan; ctx.fillRect(px + ctx.measureText(visible).width + 2, by - size * 0.78, size * 0.55, size); }
      start += line.length + 1;
    });
  });
  font(ctx, 400, size, MONO);
  ctx.textAlign = "left";
  lines.forEach((line, i) => regText(ctx, (i === 0 ? "$ " : "") + line, tx, ty + i * lh, "terminal"));
}

// "Label | value" rows, one per line. A row that starts with * is highlighted: it's the one the post is about.
function parseBars(text) {
  return (text || "").split("\n").map((line) => {
    const hi = /^\s*\*/.test(line), [label = "", value = ""] = line.replace(/^\s*\*\s*/, "").split("|").map((s) => s.trim());
    return { label, value, hi, num: parseFloat(value.replace(/[^\d.-]/g, "")) };
  }).filter((r) => r.label && r.value);
}

// "Label | value" rows as bars that grow in videos. The bar lengths follow the numbers in the values. The rows
// marked with * are highlighted, or the last row if none is.
function drawBars(ctx, text, x, y, w) {
  const rows = parseBars(text), starred = rows.some((r) => r.hi);
  if (!rows.length) return y - 76;
  const nums = rows.map((r) => r.num || 0), max = Math.max(...nums) || 1, size = k(20, 22), rowH = 74;
  rows.forEach(({ label: name, value, hi }, i) => {
    const ry = y + i * rowH, top = starred ? hi : i === rows.length - 1;
    font(ctx, 400, size, MONO, size * 0.04);
    ctx.textAlign = "left";
    ctx.fillStyle = COLOR.muted;
    el(ctx, () => ctx.fillText(name.toUpperCase(), x, ry));
    regText(ctx, name.toUpperCase(), x, ry, "bars");
    ctx.textAlign = "right";
    ctx.fillStyle = COLOR.ink;
    el(ctx, () => ctx.fillText(value, x + w, ry));
    regText(ctx, value, x + w, ry, "bars");
    build(ctx, BUILD.bar, (p) => {
      roundRect(ctx, x, ry + 16, w, 16, 8);
      ctx.fillStyle = "rgba(229, 236, 235, 0.07)";
      ctx.fill();
      roundRect(ctx, x, ry + 16, Math.max(16, ((w * nums[i]) / max) * easeOut(p)), 16, 8);
      ctx.fillStyle = `rgba(${accentRGB()}, ${top ? 0.95 : 0.45})`;
      ctx.fill();
    });
  });
  return y + (rows.length - 1) * rowH + 32;
}

// ---- Charts ----
// Data · Bars: a headline, an optional note on what's measured, then one bar per row with its label above and
// its value at the end. Bars marked with * take the accent and the rest are muted, so the bar the post is
// about stands out. Without an axis the longest bar runs the full width. An axis appears when it starts above
// zero or has a label: round-number ticks with dotted lines, and the label under them, so a chart that doesn't
// start at zero says so. The source sits at the bottom. In videos the bars grow and the values count up.
// Muted bars are solid (text/default at 42% over the canvas), so the background never shows through them.
const BAR_MUTED = "rgb(96, 109, 109)";
// A step of 1, 2, 2.5 or 5 times a power of ten, so axis ticks land on round numbers.
function niceStep(x) {
  const e = 10 ** Math.floor(Math.log10(x)), f = x / e;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e;
}
// What surrounds a value's number ("$#", "#%", "#×"), so the ticks can wear it and mixed units can be caught.
const unitOf = (v) => v.replace(/[\d.,]+/, "#").replace(/[~≈\s]/g, "").replace(/x$/i, "×");
function dataBars(ctx, copy) {
  const mx = 90, textW = wide() ? 760 : 900, rows = parseBars(copy.bars), small = k(18, 20);
  drawHeaderLogo(ctx, mx, 128, 60);
  const eyebrow = !!copy.eyebrow?.trim();
  if (eyebrow) label(ctx, copy.eyebrow, mx, 275, { size: k(26, 30), tracking: 0.1, field: "eyebrow", maxWidth: textW });
  // One sentence, on two lines at most, like the feed's chart posts; it shrinks before it's flagged, which
  // leaves the chart its room.
  const head = fit(ctx, copy.headline || "", { weight: 400, size: 64, min: 44, maxWidth: textW, maxLines: 2, tracking: -0.01, field: "headline" });
  ctx.fillStyle = COLOR.ink;
  let last = drawLines(ctx, head.lines, mx, eyebrow ? 370 : 300, head.size * 1.15, "left", 0, "headline");
  if (copy.note?.trim()) {
    const ns = k(22, 24);
    font(ctx, 400, ns, MONO);
    ctx.fillStyle = COLOR.muted;
    const lines = wrap(ctx, copy.note, textW);
    if (lines.length > 2) note("note", "warn", `Note needs ${lines.length} lines; this layout fits 2. ${cutText(copy.note, 2 / lines.length)}`);
    last = drawLines(ctx, lines, mx, last + 26 + ns * 1.4, ns * 1.4, "left", 0, "note");
  }

  // The source, at the bottom. Every chart needs one.
  const source = copy.source?.trim(), sy = H - 84;
  if (source) {
    font(ctx, 400, small, MONO);
    ctx.fillStyle = COLOR.muted;
    ctx.textAlign = "left";
    el(ctx, () => ctx.fillText(source, mx, sy));
    regText(ctx, source, mx, sy, "source");
    const sw = ctx.measureText(source).width;
    if (sw > W - mx * 2) note("source", "warn", `Source is too long for one line. ${cutText(source, (W - mx * 2) / sw)}`);
  } else note("source", "warn", "Source is empty. Say where the numbers come from, like “Source: internal benchmark, Nov 2026”.");

  if (!rows.length) { note("bars", "warn", "Bars: add one row per bar, as Label | value."); return; }
  rows.filter((r) => !Number.isFinite(r.num)).forEach((r) => note("bars", "warn", `Bars: “${r.label}” has no number in its value.`));
  if (!rows.some((r) => r.hi)) note("bars", "warn", "Bars: no row is highlighted. Start the row the post is about with *.");
  const units = [...new Set(rows.map((r) => unitOf(r.value)))];
  if (units.length > 1) note("bars", "warn", `Bars: the values mix units (${units.map((u) => u.replace("#", "") || "plain numbers").join(", ")}). Use one unit so the bars compare.`);

  // The scale: from the axis start (zero unless set) to the largest value, or to a round number past it.
  const fromText = String(copy.axisFrom ?? "").trim(), from = fromText ? parseFloat(fromText.replace(/[^\d.-]/g, "")) : 0;
  const lo = Number.isFinite(from) ? from : 0, axisText = copy.axisLabel?.trim(), axis = lo !== 0 || !!axisText;
  if (lo !== 0 && !axisText) note("axisLabel", "warn", `Axis label is empty. The bars start at ${fromText}, not zero: say what they measure, so the differences don't look bigger than they are.`);
  rows.filter((r) => r.num < lo).forEach((r) => note("axisFrom", "warn", `Axis start: “${r.label}” (${r.value}) is below where the axis starts.`));
  const max = Math.max(...rows.map((r) => r.num).filter(Number.isFinite));
  let hi = max > lo ? max : lo + 1, step = 0;
  if (axis) { step = niceStep((hi - lo) / 2); hi = lo + Math.max(1, Math.ceil((hi - lo) / step - 1e-9)) * step; }

  // Rows share the room between the text above and the axis and source below, 64 to 110px apart.
  const ls = k(20, 22), vs = k(22, 24), barH = 22, rowH = ls + 10 + barH, n = rows.length;
  font(ctx, 400, vs, MONO);
  const valueW = Math.max(...rows.map((r) => ctx.measureText(r.value).width)) + 18;
  const cx = wide() ? W - 940 : mx, cw = wide() ? 850 : W - mx * 2, barW = cw - valueW;
  const floor = (source ? sy - 40 : H - 90) - (axis ? (axisText ? 62 : 32) : 0), start = wide() ? 300 : last + 64;
  const pitch = n > 1 ? Math.min(110, Math.max(rowH + 10, (floor - start - rowH) / (n - 1))) : 0;
  if (n > 1 && (floor - start - rowH) / (n - 1) < rowH + 10) note("bars", "warn", `Bars: ${n} rows don't fit at a readable size with this headline. Keep the rows that make the point, or shorten the text above.`);
  const top = wide() ? start + Math.max(0, (floor - start - rowH - (n - 1) * pitch) / 2) : start, bottom = top + (n - 1) * pitch + rowH;
  const xOf = (v) => cx + Math.max(0, Math.min(1, (v - lo) / (hi - lo))) * barW;

  if (axis) {
    const ticks = [];
    for (let v = lo; v <= hi + step * 1e-6; v += step) ticks.push(v);
    const dec = Math.max(...[step, lo].map((x) => (String(+x.toFixed(6)).split(".")[1] || "").length)), unit = units[0] || "#";
    el(ctx, () => {
      ctx.save();
      ctx.strokeStyle = "rgba(229, 236, 235, 0.32)";
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 7]);
      for (const v of ticks) { const x = Math.round(xOf(v)) + 0.5; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, bottom + 8); ctx.stroke(); }
      ctx.restore();
    });
    // Tick labels are tiny, so they're text/primary: the Original style's muted text is translucent.
    font(ctx, 400, small, MONO);
    ctx.fillStyle = COLOR.ink;
    ticks.forEach((v, i) => {
      const text = unit.replace("#", v.toFixed(dec)), x = xOf(v);
      ctx.textAlign = i === 0 ? "left" : "center";
      el(ctx, () => ctx.fillText(text, x, bottom + 32));
      regText(ctx, text, x, bottom + 32, "axisFrom");
    });
    if (axisText) {
      ctx.textAlign = "left";
      el(ctx, () => ctx.fillText(axisText, cx, bottom + 62));
      regText(ctx, axisText, cx, bottom + 62, "axisLabel");
    }
  }

  rows.forEach((r, i) => {
    const ry = top + i * pitch, base = ry + ls * 0.8, by = ry + ls + 10, vy = by + barH / 2 + vs * 0.36;
    const end = Number.isFinite(r.num) ? xOf(r.num) : cx, valueColor = r.hi ? COLOR.ink : COLOR.muted;
    font(ctx, 400, ls, MONO);
    ctx.textAlign = "left";
    // The bar carries the highlight; the label stays text/primary, since small accent text can fall below 4.5:1.
    ctx.fillStyle = r.hi ? COLOR.ink : COLOR.muted;
    el(ctx, () => ctx.fillText(r.label, cx, base));
    regText(ctx, r.label, cx, base, "bars");
    const lw = ctx.measureText(r.label).width;
    if (lw > cw) note("bars", "warn", `Bars: the label “${r.label}” is too long. ${cutText(r.label, cw / lw)}`);
    build(ctx, BUILD.bar, (p) => {
      const x1 = cx + Math.max(6, (end - cx) * easeOut(p));
      roundRect(ctx, cx, by, x1 - cx, barH, 3);
      ctx.fillStyle = r.hi ? COLOR.cyan : BAR_MUTED;
      ctx.fill();
      font(ctx, 400, vs, MONO);
      ctx.textAlign = "left";
      ctx.fillStyle = valueColor;
      ctx.fillText(countText(r.value, p), x1 + 14, vy);
    });
    reg(ctx, cx, by, Math.max(6, end - cx), barH, "bars", "mark");
    font(ctx, 400, vs, MONO);
    ctx.textAlign = "left";
    ctx.fillStyle = valueColor;
    regText(ctx, r.value, Math.max(cx + 6, end) + 14, vy, "bars");
  });
}

// Name, then title and company, with the customer's logo on the right of the same band.
function attribution(ctx, copy, x, y) {
  const [name = "", ...rest] = (copy.person || "").split("\n").map((s) => s.trim()).filter(Boolean);
  const logo = state.customer, lh = (52 * state.partnerScale) / 100, lw = markWidth(ctx, logo, lh);
  font(ctx, 400, k(34, 38), SANS, -0.3);
  ctx.fillStyle = COLOR.ink;
  ctx.textAlign = "left";
  el(ctx, () => ctx.fillText(name, x, y));
  regText(ctx, name, x, y, "person");
  if (rest.length) {
    // The title wraps beside the logo; past two lines it's flagged.
    const title = rest.join(", "), size = k(20, 22), room = 1080 - x * 2 - (lw ? lw + 40 : 0);
    font(ctx, 400, size, MONO);
    ctx.fillStyle = COLOR.muted;
    const lines = wrap(ctx, title, room);
    if (lines.length > 2) note("person", "warn", `Attribution title needs ${lines.length} lines; this layout fits 2. ${cutText(title, 2 / lines.length)}`);
    drawLines(ctx, lines, x, y + 44, size * 1.4, "left", 0, "person");
  }
  if (logo.img) drawMark(ctx, logo, 1080 - x - lw, y + 6, lh, "partner");
}

function eventWithSpeakers(ctx, copy, count) {
  // Landscape: everything 1.25× larger, growing from the top-left margin.
  if (wide()) {
    const k = 1.25, ox = 90, oy = 60;
    ctx.translate(ox * (1 - k), oy * (1 - k));
    ctx.scale(k, k);
  }
  const textW = wide() ? 1000 : 900;
  drawHeaderLogo(ctx, 90, 128, 60);
  label(ctx, copy.eyebrow, 90, 275, { size: k(26, 30), tracking: 0.1, field: "eyebrow", maxWidth: textW });
  // Speakers sit in a row, left to right, right under the pills.
  const { lines, size } = fit(ctx, copy.headline, { weight: 400, size: 64, min: 36, maxWidth: textW, maxLines: 3, tracking: -0.01, field: "headline" });
  ctx.fillStyle = COLOR.ink;
  const last = drawLines(ctx, lines, 90, 370, size * 1.2, "left", 0, "headline");
  const bottom = drawPills(ctx, pillsOf(copy), { x: 90, top: last + 68, maxWidth: textW, h: 60, size: k(26, 28), padX: 32, gap: 18, rowGap: 22, field: "pills" });
  state.speakers.slice(0, count).forEach((sp, i) => {
    const part = (p) => `speaker${i + 1}.${p}`;
    const x = 90 + i * (wide() ? 500 : 470), top = bottom + 60, tx = x + 170;
    const nameW = wide() ? (count > 1 ? 300 : 640) : count > 1 ? 270 : 640;
    drawPhoto(ctx, sp.img, x, top, 150, part("photo"));
    // A long name shrinks (down to 30px) before it can run into the next speaker; past that it's flagged.
    let ns = 40, names;
    for (;;) {
      font(ctx, 400, ns, SANS, -ns / 100);
      names = wrap(ctx, sp.name, nameW);
      if ((names.length <= 2 && names.every((l) => ctx.measureText(l.text).width <= nameW)) || ns <= 30) break;
      ns -= 2;
    }
    if (names.length > 2 || names.some((l) => ctx.measureText(l.text).width > nameW)) note(part("name"), "warn", `${fieldName(part("name"))} is too long for this layout. Shorten it or use one speaker.`);
    const nameLH = ns * 1.05;
    const lastName = top + 103 + (names.length > 1 ? 12 : 0), firstName = lastName - nameLH * (names.length - 1);
    // The role sits just above the first line of the name, in text/primary like the cohost label.
    label(ctx, sp.label, tx, firstName - 46, { size: k(18, 22), tracking: 0.18, color: COLOR.ink, field: part("label"), maxWidth: nameW });
    font(ctx, 400, ns, SANS, -ns / 100);
    ctx.fillStyle = COLOR.ink;
    drawLines(ctx, names, tx, firstName, nameLH, "left", 0, part("name"));
    // The title wraps to the name's width; more than two lines is flagged.
    const ts = k(21, 26);
    font(ctx, 400, ts, SANS);
    ctx.fillStyle = COLOR.muted;
    const titles = wrap(ctx, sp.title, nameW);
    if (titles.length > 2) note(part("title"), "warn", `${fieldName(part("title"))} needs ${titles.length} lines; this layout fits 2. ${cutText(sp.title, 2 / titles.length)}`);
    drawLines(ctx, titles, tx, lastName + k(34, 38), ts * 1.25, "left", 0, part("title"));
  });
}

function draw(canvas, template, variant, t = textTime()) {
  const ctx = canvas.getContext("2d");
  ctx.save();
  drawBackground(ctx, textLayout(template, variant), t);
  if (state.atmo === "terrain") drawFrame(ctx);
  ctx.textBaseline = "alphabetic";
  reveal.i = 0;
  reveal.t = t;
  reveal.end = 0;
  container = null;
  LAYOUTS[template][variant](ctx, state.copy[template]);
  container = null;
  reveal.count = reveal.i;
  ctx.restore();
}

// Seconds since the text entrance started: from the start of a recording, otherwise from the
// last time an animation was picked or replayed.
let textStart = 0, textFixed = null;
function textTime() {
  if (state.textAnim === "none") return Infinity;
  if (textFixed !== null) return textFixed;
  if (recording) return (performance.now() - recording.begin) / 1000;
  return (performance.now() - textStart) / 1000;
}
function replayText() {
  textStart = performance.now();
  animate();
}

// ---- Images ----
const IMG = { logo: null, logoKraken: null, logoOriginal: null };

// Switches between the kraken look and the original (see PALETTES and FONTS). In the kraken look the canvas
// is deep-100 and the Foam terrain runs foam-500 to foam-400.
const THEME_LOOKS = {
  kraken: { bg: [0, 15, 15], foam: { wire: [35, 127, 140], wireLit: [30, 48, 51] } },
  original: { bg: [0, 21, 21], foam: { wire: [80, 140, 150], wireLit: [16, 25, 25] } },
};
function applyLook() {
  const look = state.look;
  SANS = FONTS[look].sans;
  MONO = FONTS[look].mono;
  Object.assign(COLOR, PALETTES[look]);
  if (look === "kraken") {
    const a = accentRGB();
    Object.assign(COLOR, { cyan: `rgb(${a})`, pillLine: `rgba(${a}, 0.42)`, boxLine: `rgba(${a}, 0.38)`, divider: `rgba(${a}, 0.36)` });
  }
  for (const t of Object.values(THEMES)) t.bg = THEME_LOOKS[look].bg;
  Object.assign(THEMES.foam, THEME_LOOKS[look].foam);
  IMG.logo = look === "kraken" ? IMG.logoKraken : IMG.logoOriginal;
  LOGO_RATIO = look === "kraken" ? 188 / 32 : 126.09 / 21;
  document.querySelector('.swatches [data-value="foam"] .dot')?.style.setProperty("--c", look === "kraken" ? "#1aafbf" : "#60a5af");
}

function loadScript(src) {
  return new Promise((resolve, reject) => { const s = document.createElement("script"); s.src = src; s.onload = resolve; s.onerror = reject; document.head.append(s); });
}
// fixtures.html opens layouts with ?fixture=short|typical|long|over to see how copy of each length fits.
// ?fixture=demo#event/speakers opens a post with one of each kind of problem, for showing the fit checks.
function applyFixture(f) {
  if (!f) return;
  for (const t of Object.keys(TEMPLATES)) Object.assign(state.copy[t], f[t] || {});
  (f.speakers || []).forEach((s, i) => Object.assign(state.speakers[i], s));
  // The speaker fields were filled in before the fixture loaded.
  document.querySelectorAll("#speakers .entry").forEach((box, i) => {
    box.querySelectorAll('input[type="text"]').forEach((input, j) => { input.value = state.speakers[i][["label", "name", "title"][j]] ?? ""; });
  });
  if (f.cohostLabel) state.cohostLabel = f.cohostLabel;
}
function loadImage(src) {
  return new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
}
// SVGs without a width and height draw at a default size, so give them their viewBox's.
async function imageFromFile(file) {
  if (file.type === "image/svg+xml" || file.name.endsWith(".svg")) {
    let svg = await file.text();
    const vb = /viewBox="\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(svg);
    if (vb) svg = svg.replace(/<svg\b([^>]*)>/, (m, attrs) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, "")} width="${vb[1]}" height="${vb[2]}">`);
    return loadImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
  }
  return loadImage(URL.createObjectURL(file));
}

// ---- Controls ----
const form = document.getElementById("controls");
const mainCanvas = document.getElementById("main");

// Every copy field in the form; each template uses some of them (TEMPLATES).
const COPY_FIELDS = ["eyebrow", "title", "headline", "note", "label", "pills", "body", "terminal", "quote", "person", "stat", "statLabel", "bars", "axisFrom", "axisLabel", "source"];
// The logo field serves the partner (Partnership) or the customer (Customer story).
const slot = () => (state.template === "customer" ? state.customer : state.partner);
const variantInfo = () => TEMPLATES[state.template].variants[state.variant[state.template]];

function syncControls() {
  const t = state.template, info = variantInfo(), copy = state.copy[t];
  form.querySelectorAll("[data-group]").forEach((g) => {
    const v = state[g.dataset.group];
    g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === v)));
  });
  const vs = document.getElementById("variants");
  vs.replaceChildren(...Object.entries(TEMPLATES[t].variants).map(([key, v]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = v.name; b.dataset.value = key;
    b.setAttribute("aria-pressed", String(key === state.variant[t]));
    b.onclick = () => { state.variant[t] = key; syncControls(); render(); };
    return b;
  }));
  // Show only the fields this layout uses.
  form.querySelectorAll("[data-field]").forEach((el) => { el.hidden = !info.fields.includes(el.dataset.field); });
  COPY_FIELDS.forEach((k) => { form.elements[k].value = copy[k] ?? ""; });
  showLogo(document.getElementById("partnerPreview"), slot());
  form.querySelector('fieldset[data-field="partner"] .sect').textContent = t === "customer" ? "Customer logo" : "Partner logo";
  const shot = document.getElementById("shotPreview");
  if (!shot.firstChild || shot.firstChild.src !== state.shot?.src) shot.replaceChildren(state.shot ? Object.assign(new Image(), { src: state.shot.src, alt: "Screenshot" }) : Object.assign(document.createElement("span"), { textContent: "Placeholder interface" }));
  shot.classList.toggle("empty", !state.shot);
  document.getElementById("musicName").textContent = state.music ? `Track: ${state.music.name}. It fades out at the end.` : "No track yet. Videos get a silent stereo track.";
  for (const k of ["partnerScale", "cohostScale"]) {
    form.elements[k].value = state[k];
    document.getElementById(`${k}Value`).textContent = `${state[k]}%`;
  }
  form.elements.cohostLabel.value = state.cohostLabel;
  form.elements.seed.value = state.seed;
  form.elements.shade.value = state.shade;
  document.getElementById("seedValue").textContent = state.seed;
  document.getElementById("shadeValue").textContent = `${state.shade}%`;
  // Mountain needs the kraken images in atmosphere/. Each background shows its own controls (data-atmo),
  // and the motion controls only show while it's animated (data-bg).
  // Until the images have loaded (or turned out to be missing), a link that asks for Mountain keeps it.
  if (state.atmo === "mountain" && MOUNTAINS.checked && !MOUNTAINS.manifest) state.atmo = "glow";
  document.getElementById("atmoMountain").hidden = !MOUNTAINS.manifest;
  form.querySelectorAll("[data-bg], [data-atmo]").forEach((el) => {
    const bgOk = !el.dataset.bg || el.dataset.bg.split(" ").includes(state.bg);
    el.hidden = !(bgOk && (!el.dataset.atmo || el.dataset.atmo.split(" ").includes(state.atmo)));
  });
  const peaks = mountainsFor(state.theme).length;
  state.mountain = Math.min(state.mountain, Math.max(1, peaks));
  form.elements.mountain.max = Math.max(1, peaks);
  form.elements.mountain.value = state.mountain;
  document.getElementById("mountainValue").textContent = `${state.mountain} of ${Math.max(1, peaks)}`;
  document.getElementById("mountainPick").hidden ||= peaks < 2;
  form.elements.speed.value = state.speed;
  document.getElementById("speedValue").textContent = `${state.speed}×`;
  form.elements.clip.value = state.clip;
  document.getElementById("clipValue").textContent = `${state.clip}s`;
  const video = document.getElementById("video");
  video.hidden = !moving() || !(ENCODE || VIDEO.type);
  document.getElementById("replay").hidden = state.textAnim === "none";
  video.disabled = !!recording || fitBlocked || consentMissing;
  video.textContent = recording ? recording.text : `Download ${ENCODE ? "MP4" : VIDEO.label}`;
  animate();
  document.querySelectorAll("#speakers .entry").forEach((el, i) => { el.hidden = i >= (info.speakers || 0); });
  updateCounts();
}

// Character counts under the copy fields. The headline shows the social team's 72-character limit for
// on-screen text.
function updateCounts() {
  form.querySelectorAll("[data-count]").forEach((el) => {
    const n = (form.elements[el.dataset.count]?.value || "").replace(/\s+/g, " ").trim().length, max = +el.dataset.max || 0;
    el.textContent = max ? `${n} / ${max}` : `${n} characters`;
    el.classList.toggle("over", !!max && n > max);
  });
}

// Cohost and speaker cards.
function entry(title, inputs, onImage, onClear) {
  const box = document.createElement("div");
  box.className = "entry";
  const top = document.createElement("div");
  top.className = "entry-top";
  top.append(title);
  const row = document.createElement("div");
  row.className = "file-row";
  const up = document.createElement("label");
  up.className = "btn ghost small file";
  up.textContent = onImage.label;
  const file = document.createElement("input");
  file.type = "file"; file.accept = onImage.accept; file.hidden = true;
  file.onchange = async () => { if (file.files[0]) { await onImage.set(await imageFromFile(file.files[0])); render(); } file.value = ""; };
  up.append(file);
  const clear = document.createElement("button");
  clear.type = "button"; clear.className = "btn ghost small"; clear.textContent = onClear.label;
  clear.onclick = () => { onClear.run(); render(); };
  row.append(up, clear);
  box.append(top, ...inputs, row);
  return box;
}
function textInput(value, placeholder, set) {
  const i = document.createElement("input");
  i.type = "text"; i.value = value; i.placeholder = placeholder;
  i.oninput = () => { set(i.value); render(); };
  return i;
}
// A logo preview on the post color, or an empty box until a logo is added.
function showLogo(preview, mark) {
  if (preview.firstChild && preview.firstChild.src === mark.img?.src) return;
  preview.replaceChildren();
  if (mark.img) {
    const img = new Image();
    img.src = mark.img.src;
    img.alt = mark.name;
    preview.append(img);
  } else preview.append(Object.assign(document.createElement("span"), { textContent: "No logo" }));
  preview.classList.toggle("empty", !mark.img);
}

// Cohost cards: a preview of the logo on the post color, then choose, upload or remove it.
document.getElementById("cohosts").append(...state.cohosts.map((m, i) => {
  const box = document.createElement("div");
  box.className = "entry";
  const top = document.createElement("div");
  top.className = "entry-top";
  top.append(`Cohost ${i + 1}`);
  const preview = document.createElement("div");
  preview.className = "logo-preview";
  const show = () => showLogo(preview, m);
  const row = document.createElement("div");
  row.className = "file-row";
  const pick = document.createElement("button");
  pick.type = "button"; pick.className = "btn small"; pick.textContent = "Choose logo";
  pick.onclick = () => chooseLogo((img, n) => { m.img = img; m.name = n; show(); render(); });
  const up = document.createElement("label");
  up.className = "btn ghost small file";
  up.textContent = "Upload logo";
  const file = document.createElement("input");
  file.type = "file"; file.accept = "image/svg+xml,image/png"; file.hidden = true;
  file.onchange = async () => {
    const f = file.files[0];
    if (f) { m.img = await imageFromFile(f); m.name = f.name.replace(/\.[^.]+$/, ""); show(); render(); }
    file.value = "";
  };
  up.append(file);
  const clear = document.createElement("button");
  clear.type = "button"; clear.className = "btn ghost small"; clear.textContent = "Remove logo";
  clear.onclick = () => { m.img = null; m.name = ""; show(); render(); };
  row.append(pick, up, clear);
  box.append(top, preview, row);
  m.show = show;
  show();
  return box;
}));
document.getElementById("speakers").append(...state.speakers.map((sp, i) => entry(`Speaker ${i + 1}`,
  [textInput(sp.label, "Role, like Instructor", (v) => { sp.label = v; }),
   textInput(sp.name, "Name", (v) => { sp.name = v; }),
   textInput(sp.title, "Title", (v) => { sp.title = v; })],
  { label: "Upload photo", accept: "image/*", set: (img) => { sp.img = img; } },
  { label: "Remove photo", run: () => { sp.img = null; } })));
// Fit checks point at these fields by name.
document.querySelectorAll("#speakers .entry").forEach((box, i) => {
  box.dataset.check = `speaker${i + 1}.photo`;
  box.querySelectorAll('input[type="text"]').forEach((input, j) => { input.dataset.check = `speaker${i + 1}.${["label", "name", "title"][j]}`; });
});

form.querySelectorAll("[data-group] button").forEach((b) => {
  b.addEventListener("click", () => {
    const group = b.closest("[data-group]").dataset.group;
    state[group] = b.dataset.value;
    if (group === "textAnim") textStart = performance.now();
    if (group === "look" || group === "theme") applyLook();
    if (group === "format") setFormat();
    syncControls();
    render();
  });
});
form.addEventListener("input", (e) => {
  updateCounts();
  const { name, value } = e.target;
  if (COPY_FIELDS.includes(name)) state.copy[state.template][name] = value;
  else if (name === "cohostLabel") state.cohostLabel = value;
  else if (["seed", "shade", "speed", "clip", "partnerScale", "cohostScale", "mountain"].includes(name)) { state[name] = +value; syncControls(); }
  else return;
  render();
});
form.querySelectorAll("[data-image]").forEach((input) => {
  input.addEventListener("change", async () => {
    const f = input.files[0];
    if (!f) return;
    const img = await imageFromFile(f);
    if (input.dataset.image === "partner") { const s = slot(); s.img = img; s.name = f.name.replace(/\.[^.]+$/, ""); }
    if (input.dataset.image === "shot") state.shot = img;
    input.value = "";
    syncControls();
    render();
  });
});
form.querySelector('[data-clear="partner"]').onclick = () => { const s = slot(); s.img = null; s.name = ""; syncControls(); render(); };
form.querySelector('[data-clear="shot"]').onclick = () => { state.shot = null; syncControls(); render(); };
// A music track for videos, decoded once; it loops to the video's length and fades out.
document.getElementById("musicInput").addEventListener("change", async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    state.music = { name: f.name, buffer: await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await f.arrayBuffer()) };
  } catch {
    state.music = null;
    document.getElementById("musicName").textContent = "That file couldn't be read as audio. Try an MP3, WAV or M4A.";
    return;
  }
  syncControls();
});
document.getElementById("musicClear").onclick = () => { state.music = null; syncControls(); };
document.getElementById("partnerLibrary").onclick = () => chooseLogo((img, name) => {
  slot().img = img;
  slot().name = name;
  syncControls();
  render();
});

// Each section folds open or closed from its heading.
form.querySelectorAll("fieldset").forEach((fs) => {
  const legend = fs.querySelector("legend");
  const body = document.createElement("div");
  body.className = "section-body";
  body.append(...[...fs.children].filter((c) => c !== legend));
  fs.append(body);
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "section-toggle";
  toggle.setAttribute("aria-expanded", "true");
  toggle.append(...legend.childNodes);
  legend.append(toggle);
  toggle.onclick = () => {
    const open = fs.classList.toggle("collapsed") === false;
    toggle.setAttribute("aria-expanded", String(open));
  };
});

// These library logos carry color or dark fills, which break the white-on-dark posts, so the picker leaves them
// out until white versions exist. Uploaded logos get the same check (see toneOf).
const NEEDS_WHITE = new Set(["aicpa-soc.svg", "brainz-llc.svg", "chatprd.svg", "cursor.svg", "dstack.svg", "gdpr.svg", "hugging-face.svg", "jenkins.svg", "lovable.svg", "node-js.svg", "speech-blubs.svg"]);

// Logo library: pick a logo from logos/ (see logos.js); `apply` gets the loaded image and the brand name.
const library = document.getElementById("library");
let libraryApply = null;
function chooseLogo(apply) {
  libraryApply = apply;
  const grid = library.querySelector(".library-grid"), search = library.querySelector("input");
  if (!grid.children.length) {
    grid.append(...LOGO_LIBRARY.filter(({ file }) => !NEEDS_WHITE.has(file)).map(({ name, file }) => {
      const b = document.createElement("button");
      b.type = "button"; b.dataset.name = name.toLowerCase();
      b.innerHTML = `<div class="tile"><img loading="lazy" alt=""></div><span></span>`;
      b.querySelector("img").src = `logos/${file}`;
      b.querySelector("span").textContent = name;
      b.onclick = async () => {
        const img = await loadImage(`logos/${file}`);
        library.close();
        libraryApply?.(img, name);
      };
      return b;
    }));
    search.oninput = () => {
      const q = search.value.trim().toLowerCase();
      for (const b of grid.children) b.hidden = !!q && !b.dataset.name.includes(q);
    };
  }
  search.value = "";
  search.oninput();
  library.showModal();
  search.focus();
}
library.querySelector("[data-close]").onclick = () => library.close();
library.addEventListener("click", (e) => { if (e.target === library) library.close(); });
document.getElementById("replay").onclick = replayText;
document.getElementById("showChecks")?.addEventListener("change", drawOverlay);

// ---- Previews ----
function setFormat() {
  W = FORMATS[state.format];
  document.body.classList.toggle("landscape", wide());
  document.body.style.setProperty("--post-w", `${W}px`);
}
function sizeCanvas(c) {
  if (c.width !== W) c.width = W;
  if (c.height !== H) c.height = H;
}
// Reads the WebGL terrain frame for animTime back once, so every post draws from the copy. Over the last
// seconds of the clip the terrain crossfades into the frames just before the start, so the clip loops.
function updateAnimFrame() {
  const pass = 320 / state.speed, fade = Math.min(3, state.clip / 4), into = animTime - (state.clip - fade);
  const frame = (s) => TerrainGL.draw(state.seed, (((s / pass) % 1) + 1) % 1, TERRAIN, W, H, state.motion, THEMES[state.theme], state.style === "outline");
  const gl = frame(animTime);
  if (!gl) return;
  if (animFrame?.width !== W || animFrame?.height !== H) animFrame = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const fctx = animFrame.getContext("2d");
  fctx.globalAlpha = 1;
  fctx.drawImage(gl, 0, 0);
  if (into > 0) {
    fctx.globalAlpha = into / fade;
    fctx.drawImage(frame(animTime - state.clip), 0, 0);
    fctx.globalAlpha = 1;
  }
}
// The selected layout large, the template's other layouts small beside it; click one to switch.
let queued = false;
function render() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    if (terrainMoving()) updateAnimFrame();
    const t = state.template, v = state.variant[t];
    sizeCanvas(mainCanvas);
    draw(mainCanvas, t, v);
    document.getElementById("mainLabel").innerHTML = `<b>${TEMPLATES[t].name}</b> · ${TEMPLATES[t].variants[v].name} · ${outSize().join(" × ")}`;
    runChecks();
  });
}

// ---- Animation ----
// While the background moves, while the text is entering, or while recording, every frame redraws the posts.
let animFrame = null, animTime = 0, animStart = 0, animating = false, animFixed = false;
const moving = () => bgMoving() || state.textAnim !== "none";
const busy = () => bgMoving() || !!recording || textTime() < revealEnd() + 0.05;
function animate() {
  if (animating || !busy()) return;
  animating = true;
  animStart = performance.now() - animTime * 1000;
  const step = (now) => {
    if (bgMoving() && !recording && !animFixed) animTime = ((now - animStart) / 1000) % state.clip;
    render();
    if (busy()) requestAnimationFrame(step);
    else { animating = false; render(); }
  };
  requestAnimationFrame(step);
}

// Video export: the best format this browser can record. Chrome and Safari record MP4; others WebM.
const VIDEO = (() => {
  const types = ["video/mp4;codecs=avc1.640028", "video/mp4", "video/webm;codecs=vp9", "video/webm"];
  const type = window.MediaRecorder ? types.find((t) => MediaRecorder.isTypeSupported(t)) : null;
  return { type, label: type?.startsWith("video/mp4") ? "MP4" : "WebM", ext: type?.startsWith("video/mp4") ? "mp4" : "webm" };
})();

// Video export. Where the browser can encode video and audio itself (WebCodecs), every frame is rendered in
// turn at exactly 30fps into an H.264 MP4 with a stereo AAC track: the social team's delivery spec (1:1,
// 30fps fixed, H.264, AAC 128kbps or more, under 50MB). Other browsers record the preview in real time.
const FPS = 30;
const MUXER_URL = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.1/build/mp4-muxer.js";
const ENCODE = typeof VideoEncoder !== "undefined" && typeof VideoFrame !== "undefined";
// One loop of the moving background, or with a still background a short clip of everything entering.
const videoLength = () => (bgMoving() ? state.clip : Math.max(TEXT_ANIM.clip, Math.ceil(revealEnd() + 2)));
let recording = null;
function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}
document.getElementById("video").onclick = async () => {
  if (recording || fitBlocked || consentMissing) return;
  if (ENCODE) {
    try { await encodeVideo(); return; } catch (err) {
      console.warn("Couldn't encode the video here, recording it instead.", err);
      recording = null;
    }
  }
  if (VIDEO.type) await recordVideo();
};

async function encodeVideo() {
  if (!window.Mp4Muxer) await loadScript(MUXER_URL);
  const t = state.template, v = state.variant[t], length = videoLength(), frames = Math.round(length * FPS), [ow, oh] = outSize();
  const vcfg = { codec: "avc1.640028", width: ow, height: oh, bitrate: 8_000_000, framerate: FPS, avc: { format: "avc" } }; // H.264 High 4.0
  if (!(await VideoEncoder.isConfigSupported(vcfg)).supported) throw new Error("No H.264 encoder");
  const acfg = { codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 160_000 }; // AAC-LC stereo
  const audio = typeof AudioEncoder !== "undefined" && !!(await AudioEncoder.isConfigSupported(acfg).catch(() => null))?.supported;
  const target = new Mp4Muxer.ArrayBufferTarget();
  const muxer = new Mp4Muxer.Muxer({ target, video: { codec: "avc", width: ow, height: oh, frameRate: FPS }, audio: audio ? { codec: "aac", sampleRate: 48000, numberOfChannels: 2 } : undefined, fastStart: "in-memory" });
  let failure = null;
  const encoder = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => { failure = e; } });
  encoder.configure(vcfg);
  const canvas = Object.assign(document.createElement("canvas"), { width: W, height: H }), button = document.getElementById("video"), saved = animTime;
  recording = { text: "Rendering… 0%" };
  syncControls();
  try {
    for (let n = 0; n < frames; n++) {
      if (failure) throw failure;
      const s = n / FPS;
      if (bgMoving()) { animTime = s % state.clip; if (terrainMoving()) updateAnimFrame(); }
      draw(canvas, t, v, state.textAnim === "none" ? Infinity : s);
      const frame = new VideoFrame(resized(canvas, ow, oh), { timestamp: Math.round((n * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
      encoder.encode(frame, { keyFrame: n % (FPS * 2) === 0 });
      frame.close();
      if (encoder.encodeQueueSize > 6) await new Promise((r) => { encoder.addEventListener("dequeue", r, { once: true }); setTimeout(r, 50); });
      if (n % 10 === 0) {
        recording.text = `Rendering… ${Math.round((n / frames) * 100)}%`;
        button.textContent = recording.text;
        await new Promise((r) => setTimeout(r));
      }
    }
    await encoder.flush();
    if (failure) throw failure;
    if (audio) await encodeAudio(muxer, length, acfg);
    muxer.finalize();
  } finally {
    animTime = saved;
    recording = null;
    syncControls();
  }
  save(new Blob([target.buffer], { type: "video/mp4" }), `${fileName(t, v)}.mp4`);
}

// The music track looped to the video's length with a 1.5-second fade-out, or silence: social videos
// always carry a stereo audio track.
async function encodeAudio(muxer, length, cfg) {
  const rate = cfg.sampleRate, n = Math.round(length * rate);
  let buffer;
  if (state.music) {
    const off = new OfflineAudioContext(2, n, rate), src = off.createBufferSource(), gain = off.createGain();
    src.buffer = state.music.buffer;
    src.loop = true;
    gain.gain.setValueAtTime(1, Math.max(0, length - 1.5));
    gain.gain.linearRampToValueAtTime(0, length);
    src.connect(gain).connect(off.destination);
    src.start();
    buffer = await off.startRendering();
  } else buffer = new AudioBuffer({ length: n, numberOfChannels: 2, sampleRate: rate });
  let failure = null;
  const encoder = new AudioEncoder({ output: (chunk, meta) => muxer.addAudioChunk(chunk, meta), error: (e) => { failure = e; } });
  encoder.configure(cfg);
  const left = buffer.getChannelData(0), right = buffer.getChannelData(1), block = 4800;
  for (let i = 0; i < n; i += block) {
    const len = Math.min(block, n - i), data = new Float32Array(len * 2);
    data.set(left.subarray(i, i + len), 0);
    data.set(right.subarray(i, i + len), len);
    const chunk = new AudioData({ format: "f32-planar", sampleRate: rate, numberOfFrames: len, numberOfChannels: 2, timestamp: Math.round((i * 1e6) / rate), data });
    encoder.encode(chunk);
    chunk.close();
  }
  await encoder.flush();
  if (failure) throw failure;
}

// Records the preview in real time (browsers without WebCodecs): one loop of the moving terrain, or a short
// clip of everything entering. MP4 where the browser records it, WebM elsewhere; no audio track.
async function recordVideo() {
  const t = state.template, v = state.variant[t];
  const length = videoLength();
  const recorder = new MediaRecorder(mainCanvas.captureStream(60), { mimeType: VIDEO.type, videoBitsPerSecond: 10_000_000 });
  const chunks = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const done = new Promise((resolve) => { recorder.onstop = resolve; });
  recording = { text: `Recording… ${length}s`, begin: performance.now() };
  syncControls();
  recorder.start();
  const begin = recording.begin;
  await new Promise((resolve) => {
    const step = (now) => {
      const elapsed = (now - begin) / 1000;
      if (bgMoving()) animTime = Math.min(elapsed, length) % length;
      recording.text = `Recording… ${Math.max(0, Math.ceil(length - elapsed))}s`;
      document.getElementById("video").textContent = recording.text;
      if (elapsed >= length) resolve(); else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  recorder.stop();
  await done;
  recording = null;
  animStart = performance.now();
  syncControls();
  save(new Blob(chunks, { type: VIDEO.type }), `${fileName(t, v)}.${VIDEO.ext}`);
}

document.getElementById("download").onclick = () => {
  if (fitBlocked || consentMissing) return;
  const t = state.template, v = state.variant[t];
  draw(mainCanvas, t, v, Infinity);
  resized(mainCanvas, ...outSize()).toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${fileName(t, v)}.png`;
    a.click();
  }, "image/png");
};

const fileName = (t, v) => `digitalocean-${t}-${v}${{ wide: "-1200x628", landscape: "-landscape" }[state.format] || ""}`;
// A post at the size it's saved at: the canvas itself, or a copy scaled down to it (Wide).
let resizeCanvas = null;
function resized(src, w, h) {
  if (src.width === w && src.height === h) return src;
  if (resizeCanvas?.width !== w || resizeCanvas?.height !== h) resizeCanvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const c = resizeCanvas.getContext("2d");
  c.imageSmoothingQuality = "high";
  c.drawImage(src, 0, 0, w, h);
  return resizeCanvas;
}

// Open a layout directly with #template/layout, like #event/speakers.
function fromHash() {
  const [t, v] = location.hash.slice(1).split("/");
  if (TEMPLATES[t]) { state.template = t; if (TEMPLATES[t].variants[v]) state.variant[t] = v; }
}
addEventListener("hashchange", () => { fromHash(); syncControls(); render(); });

(async () => {
  if (location.search.includes("solo")) document.body.classList.add("solo");
  if (location.search.includes("bg=generated")) state.bg = "terrain";
  if (location.search.includes("bg=animated")) state.bg = "animated";
  if (location.search.includes("motion=rotate")) state.motion = "rotate";
  if (location.search.includes("mmotion=scan")) state.mountainMotion = "scan";
  const atmo = /[?&]atmo=(terrain|glow|mountain)/.exec(location.search);
  if (atmo) state.atmo = atmo[1];
  const theme = /[?&]theme=(algae|lilac|coral|cerulean)/.exec(location.search);
  if (theme) state.theme = theme[1];
  if (location.search.includes("style=filled")) state.style = "filled";
  const format = /[?&]format=(landscape|wide)/.exec(location.search);
  if (format) state.format = format[1];
  if (location.search.includes("look=original")) state.look = "original";
  setFormat();
  const anim = /[?&]anim=(fade|rise)/.exec(location.search);
  if (anim) state.textAnim = anim[1];
  const tt = /[?&]tt=([\d.]+)/.exec(location.search);
  if (tt) textFixed = +tt[1];
  const at = /[?&]t=([\d.]+)/.exec(location.search);
  if (at) { animTime = +at[1] * state.clip; animFixed = true; }
  fromHash();
  const fixture = /[?&]fixture=(\w+)/.exec(location.search);
  if (fixture) { await loadScript("fixtures.js"); applyFixture(window.FIXTURES?.[fixture[1]]); }
  const svg = (s, w, h) => loadImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s.replace(/width="[^"]*" height="[^"]*"/, `width="${w}" height="${h}"`)));
  IMG.logoOriginal = await svg(LOGOS.digitalocean, 1261, 210);
  IMG.logoKraken = await svg(LOGOS.digitaloceanKraken, 1880, 320);
  applyLook();
  loadMountains().then(() => { syncControls(); render(); });
  await Promise.all(state.cohosts.filter((m) => m.file).map(async (m) => { m.img = await loadImage(`logos/${m.file}`); m.show(); }));
  state.partner.img = await loadImage(`logos/${state.partner.file}`);
  await Promise.all(["400 40px Inter", "500 40px Inter", "600 40px Inter", "300 40px Inter", '400 20px "IBM Plex Mono"', '400 40px "Special Gothic"', '500 40px "Special Gothic"', '400 20px "Geist Mono"'].map((f) => document.fonts.load(f)));
  fontsReady = true;
  syncControls();
  render();
})();
