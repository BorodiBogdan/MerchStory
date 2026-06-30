/* MerchStory bachelor-thesis deck. Run: node build.js */
const pptxgen = require("C:/nvm4w/nodejs/node_modules/pptxgenjs");

const ROOT = "C:/Users/Bob/Documents/FMI - YEAR 1/Sem 6/PBT/PBT Project";
const FIG = ROOT + "/docs/thesis/figures";
const OUT = ROOT + "/presentation/MerchStory-Thesis.pptx";

// ---- palette ----
const WHITE = "FFFFFF";
const CANVAS = "EFF0F8";      // light indigo content wash
const CARD = "FFFFFF";
const BORDER = "E2E3F0";
const INK = "11181C";
const MUTED = "5B6472";
const INDIGO = "6366F1";
const INDIGO_DK = "312E81";
const NIGHT = "1E1B4B";       // title / divider background
const VIOLET = "A5B4FC";      // light accent on dark
const EMERALD = "10B981";
const AMBER = "F59E0B";

const SERIF = "Georgia";
const SANS = "Calibri";
const MONO = "Consolas";

const W = 13.33, H = 7.5, MX = 0.7;
const shadow = () => ({ type: "outer", color: "9090A8", blur: 9, offset: 3, angle: 90, opacity: 0.28 });
const softShadow = () => ({ type: "outer", color: "B5B5C8", blur: 7, offset: 2, angle: 90, opacity: 0.22 });

const pres = new pptxgen();
pres.defineLayout({ name: "WIDE", width: W, height: H });
pres.layout = "WIDE";
pres.author = "Borodi Bogdan-Vasile";
pres.title = "MerchStory — Bachelor Thesis";

// ---- helpers ----
let pageNo = 0;
function footer(slide, label) {
  pageNo++;
  slide.addShape(pres.shapes.RECTANGLE, { x: MX, y: 7.12, w: 0.22, h: 0.05, fill: { color: INDIGO } });
  slide.addText(label.toUpperCase(), { x: MX + 0.32, y: 6.92, w: 8, h: 0.3, fontFace: SANS, fontSize: 9.5, color: MUTED, charSpacing: 2, align: "left", valign: "middle", margin: 0 });
  slide.addText(String(pageNo).padStart(2, "0"), { x: W - 1.1, y: 6.92, w: 0.6, h: 0.3, fontFace: SANS, fontSize: 9.5, color: MUTED, align: "right", valign: "middle", margin: 0 });
}
function header(slide, kicker, title, dark) {
  slide.addText(kicker.toUpperCase(), { x: MX, y: 0.5, w: 11.9, h: 0.32, fontFace: SANS, fontSize: 13, bold: true, color: dark ? VIOLET : INDIGO, charSpacing: 3, margin: 0, valign: "middle" });
  slide.addText(title, { x: MX, y: 0.82, w: 11.9, h: 0.85, fontFace: SERIF, fontSize: 31, bold: true, color: dark ? WHITE : INK, margin: 0, valign: "middle" });
}
// framed picture; ratio = w/h. returns drawn width.
function pic(slide, path, x, y, h, ratio, opts = {}) {
  const w = h * ratio, p = 0.07;
  slide.addShape(pres.shapes.RECTANGLE, { x: x - p, y: y - p, w: w + 2 * p, h: h + 2 * p, fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: opts.flat ? softShadow() : shadow() });
  slide.addImage({ path, x, y, w, h });
  return w;
}
function chip(slide, x, y, w, text, color) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.42, rectRadius: 0.21, fill: { color: WHITE }, line: { color: color || INDIGO, width: 1 } });
  slide.addText(text, { x: x + 0.1, y, w: w - 0.2, h: 0.42, fontFace: SANS, fontSize: 12, bold: true, color: INK, align: "center", valign: "middle", margin: 0 });
}
function arrow(slide, x, y) {
  slide.addText("→", { x, y, w: 0.5, h: 0.42, fontFace: SANS, fontSize: 20, bold: true, color: INDIGO, align: "center", valign: "middle", margin: 0 });
}

// =========================================================== 1. TITLE
(() => {
  const s = pres.addSlide();
  s.background = { color: NIGHT };
  // faint monogram
  s.addText("M", { x: 8.7, y: -1.4, w: 6, h: 9, fontFace: SERIF, fontSize: 460, bold: true, color: "2A2660", align: "center", valign: "middle", margin: 0 });
  s.addText("BACHELOR THESIS  ·  2026", { x: MX, y: 1.35, w: 8, h: 0.4, fontFace: SANS, fontSize: 14, bold: true, color: VIOLET, charSpacing: 3, margin: 0 });
  s.addText("MerchStory", { x: MX - 0.03, y: 1.85, w: 9.5, h: 1.5, fontFace: SERIF, fontSize: 72, bold: true, color: WHITE, margin: 0 });
  s.addText("An AI marketing studio for small retailers.", { x: MX, y: 3.35, w: 8.2, h: 0.6, fontFace: SERIF, fontSize: 22, italic: true, color: "C7CBF5", margin: 0 });
  s.addText("Turns raw product photos and a shop profile into brand-consistent ads,\ncatalogs and wallpapers, with a daily engine that suggests what to post.", { x: MX, y: 4.05, w: 7.6, h: 0.9, fontFace: SANS, fontSize: 14.5, color: "9FA5D8", lineSpacingMultiple: 1.15, margin: 0 });
  // credits
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 5.55, w: 0.22, h: 0.045, fill: { color: INDIGO } });
  s.addText([
    { text: "Author   ", options: { color: "8E94C8", bold: true } },
    { text: "Borodi Bogdan-Vasile", options: { color: WHITE } },
  ], { x: MX, y: 5.7, w: 8, h: 0.34, fontFace: SANS, fontSize: 14, margin: 0 });
  s.addText([
    { text: "Scientific coordinator   ", options: { color: "8E94C8", bold: true } },
    { text: "Horea Mureșan, PhD", options: { color: WHITE } },
  ], { x: MX, y: 6.06, w: 8, h: 0.34, fontFace: SANS, fontSize: 14, margin: 0 });
  s.addText("Babeș-Bolyai University  ·  Faculty of Mathematics and Computer Science  ·  Cluj-Napoca", { x: MX, y: 6.5, w: 9, h: 0.34, fontFace: SANS, fontSize: 12, color: "B4B8E6", margin: 0 });
})();

// =========================================================== 2. PROBLEM
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Motivation", "A widening quality gap");
  s.addText("Marketing has become a contest of polish that local shops cannot enter.", { x: MX, y: 1.85, w: 8.4, h: 0.6, fontFace: SANS, fontSize: 16, color: MUTED, margin: 0 });
  // two contrast cards + gap
  const cardY = 2.75, cardH = 3.0;
  // big brands
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: cardY, w: 4.5, h: cardH, rectRadius: 0.12, fill: { color: NIGHT } });
  s.addText("BIG BRANDS", { x: MX + 0.35, y: cardY + 0.35, w: 3.8, h: 0.35, fontFace: SANS, fontSize: 13, bold: true, color: VIOLET, charSpacing: 2, margin: 0 });
  s.addText([
    { text: "In-house design teams", options: { bullet: { indent: 14 }, breakLine: true } },
    { text: "Agencies on retainer", options: { bullet: { indent: 14 }, breakLine: true } },
    { text: "A steady stream of polished, daily content", options: { bullet: { indent: 14 } } },
  ], { x: MX + 0.35, y: cardY + 0.95, w: 3.85, h: 1.9, fontFace: SANS, fontSize: 14.5, color: "E5E7FB", lineSpacingMultiple: 1.25, paraSpaceAfter: 8, margin: 0 });
  // small retailers
  const x2 = W - MX - 4.5;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x2, y: cardY, w: 4.5, h: cardH, rectRadius: 0.12, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
  s.addText("LOCAL RETAILERS", { x: x2 + 0.35, y: cardY + 0.35, w: 3.8, h: 0.35, fontFace: SANS, fontSize: 13, bold: true, color: INDIGO, charSpacing: 2, margin: 0 });
  s.addText([
    { text: "No time to plan campaigns", options: { bullet: { indent: 14 }, breakLine: true } },
    { text: "No design or prompting expertise", options: { bullet: { indent: 14 }, breakLine: true } },
    { text: "Product fidelity and brand trust at risk", options: { bullet: { indent: 14 } } },
  ], { x: x2 + 0.35, y: cardY + 0.95, w: 3.85, h: 1.9, fontFace: SANS, fontSize: 14.5, color: INK, lineSpacingMultiple: 1.25, paraSpaceAfter: 8, margin: 0 });
  // the gap label in the middle
  s.addText("the gap", { x: 5.2, y: cardY + 0.9, w: 2.93, h: 0.5, fontFace: SERIF, fontSize: 18, italic: true, color: MUTED, align: "center", margin: 0 });
  arrow(s, 5.45, cardY + 1.55); arrow(s, 6.05, cardY + 1.55); arrow(s, 6.65, cardY + 1.55);
  s.addText("widening", { x: 5.2, y: cardY + 2.0, w: 2.93, h: 0.4, fontFace: SANS, fontSize: 11, color: MUTED, align: "center", italic: true, margin: 0 });
  footer(s, "Motivation");
})();

// =========================================================== 3. WHY AI ALONE ISN'T ENOUGH
(() => {
  const s = pres.addSlide();
  s.background = { color: CANVAS };
  header(s, "The core argument", "A bigger model is not the answer");
  s.addText([
    { text: "What closes the gap is the ", options: {} },
    { text: "protocol around the model", options: { color: INDIGO, bold: true } },
    { text: ",\nnot a bigger model.", options: {} },
  ], { x: MX, y: 1.95, w: 11.9, h: 1.25, fontFace: SERIF, fontSize: 30, bold: true, color: INK, lineSpacingMultiple: 1.05, valign: "top", margin: 0 });
  s.addText("Off-the-shelf image models look good in isolation but misrepresent the real product, drift from the brand, and still leave the retailer deciding what to post and when.", { x: MX, y: 3.6, w: 10.8, h: 0.7, fontFace: SANS, fontSize: 15, color: MUTED, lineSpacingMultiple: 1.15, valign: "top", margin: 0 });
  const items = [
    ["Product fidelity", "The retailer's own product must appear exactly as it is."],
    ["Brand consistency", "Logo, palette and tone carried through every asset."],
    ["When & what to post", "Deciding the campaign, not just rendering it."],
  ];
  const cw = 3.7, gap = 0.42, y = 4.78, hC = 1.7;
  items.forEach(([t, d], i) => {
    const x = MX + i * (cw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: cw, h: hC, rectRadius: 0.1, fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: softShadow() });
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.32, w: 0.34, h: 0.34, fill: { color: INDIGO } });
    s.addText(String(i + 1), { x: x + 0.3, y: y + 0.32, w: 0.34, h: 0.34, fontFace: SANS, fontSize: 14, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: x + 0.78, y: y + 0.28, w: cw - 1.0, h: 0.45, fontFace: SANS, fontSize: 15.5, bold: true, color: INK, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 0.3, y: y + 0.86, w: cw - 0.6, h: 0.75, fontFace: SANS, fontSize: 12.5, color: MUTED, lineSpacingMultiple: 1.1, margin: 0 });
  });
  footer(s, "Motivation");
})();

// =========================================================== 4. OBJECTIVES
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Objectives", "What the thesis set out to build");
  const obj = [
    ["A cross-platform app from one codebase", "Web, iOS and Android from a single React Native (Expo) project."],
    ["An effortless product library", "Photo import, one-tap background removal, search a catalogue by photo."],
    ["A daily recommendation engine", "Marketing ideas grounded in weather, holidays and local context."],
    ["Hybrid, product-preserving generation", "Model designs the scene, the real product photo is kept pixel-for-pixel, with a print-ready path."],
    ["A real cloud service on Azure", "Deployed beyond a demo, with billing, security and observability."],
  ];
  const y0 = 1.95, rh = 0.97;
  obj.forEach(([t, d], i) => {
    const y = y0 + i * rh;
    s.addShape(pres.shapes.OVAL, { x: MX, y: y + 0.05, w: 0.6, h: 0.6, fill: { color: i < 2 ? INDIGO : (i < 4 ? INDIGO_DK : NIGHT) } });
    s.addText("0" + (i + 1), { x: MX, y: y + 0.05, w: 0.6, h: 0.6, fontFace: SERIF, fontSize: 17, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: MX + 0.95, y: y, w: 11.0, h: 0.42, fontFace: SANS, fontSize: 17, bold: true, color: INK, valign: "middle", margin: 0 });
    s.addText(d, { x: MX + 0.95, y: y + 0.42, w: 11.2, h: 0.45, fontFace: SANS, fontSize: 13, color: MUTED, valign: "middle", margin: 0 });
  });
  footer(s, "Objectives");
})();

// =========================================================== 5. WHAT IT DOES
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "The product", "Three asset families, generated on demand");
  const fams = [
    [FIG + "/results/announcement-promo.jpg", "Announcements", "Promotions, job posts, news"],
    [FIG + "/results/catalogue.jpeg", "Catalogues", "Multi-product editorial layouts"],
    [FIG + "/results/wallpaper.png", "Wallpapers", "Clean branded backdrops"],
  ];
  const ph = 3.05, gap = 0.55;
  const totalW = 3 * ph + 2 * gap;            // square images
  let x = (W - totalW) / 2;
  fams.forEach(([p, t, d]) => {
    pic(s, p, x, 1.95, ph, 1.0);
    s.addText(t, { x: x - 0.1, y: 5.15, w: ph + 0.2, h: 0.35, fontFace: SANS, fontSize: 16, bold: true, color: INK, align: "center", margin: 0 });
    s.addText(d, { x: x - 0.1, y: 5.5, w: ph + 0.2, h: 0.35, fontFace: SANS, fontSize: 12, color: MUTED, align: "center", margin: 0 });
    x += ph + gap;
  });
  s.addText([
    { text: "Generative or hybrid  ·  ", options: { color: MUTED } },
    { text: "every asset can be exported as a print-ready PDF, and a daily idea is one tap from generation.", options: { color: INK, bold: true } },
  ], { x: MX, y: 6.25, w: 11.9, h: 0.4, fontFace: SANS, fontSize: 13.5, align: "center", margin: 0 });
  footer(s, "The product");
})();

// =========================================================== 6. TECH STACK
(() => {
  const s = pres.addSlide();
  s.background = { color: CANVAS };
  header(s, "Technology", "Built on a modern, AI-native stack");
  const items = [
    [".NET 10", "ASP.NET Core minimal API, stateless and horizontally scalable"],
    ["React Native (Expo)", "One TypeScript codebase to web, iOS and Android"],
    ["PostgreSQL 18 + pgvector", "Relational data plus CLIP and text embeddings"],
    ["Microsoft Semantic Kernel", "Prompt orchestration for the recommendation chain"],
    ["Azure", "Container Apps, Blob Storage, Key Vault, App Insights"],
    ["ONNX Runtime", "CLIP search and Real-ESRGAN print upscaling"],
  ];
  const cw = 3.78, ch = 1.75, gx = 0.3, gy = 0.35, x0 = MX, y0 = 2.0;
  items.forEach(([t, d], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + col * (cw + gx), y = y0 + row * (ch + gy);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: cw, h: ch, fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: softShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.08, h: ch, fill: { color: INDIGO } });
    s.addText(t, { x: x + 0.32, y: y + 0.32, w: cw - 0.5, h: 0.7, fontFace: SANS, fontSize: 16.5, bold: true, color: INK, valign: "top", margin: 0 });
    s.addText(d, { x: x + 0.32, y: y + 0.95, w: cw - 0.55, h: 0.7, fontFace: SANS, fontSize: 12.5, color: MUTED, lineSpacingMultiple: 1.1, margin: 0 });
  });
  footer(s, "Technology");
})();

// =========================================================== 7. ARCHITECTURE
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Architecture", "Three tiers, provider-agnostic by design");
  const y = 2.35, h = 3.4;
  // client
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y, w: 3.3, h, rectRadius: 0.1, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
  s.addText("CLIENT", { x: MX, y: y + 0.3, w: 3.3, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: INDIGO, charSpacing: 2, align: "center", margin: 0 });
  s.addText("React Native (Expo)", { x: MX, y: y + 0.62, w: 3.3, h: 0.4, fontFace: SANS, fontSize: 16, bold: true, color: INK, align: "center", margin: 0 });
  s.addText([
    { text: "Thin client over the API", options: { bullet: { indent: 12 }, breakLine: true } },
    { text: "Auth, theme, shop contexts", options: { bullet: { indent: 12 }, breakLine: true } },
    { text: "Single JWT-aware API client", options: { bullet: { indent: 12 }, breakLine: true } },
    { text: "Conservative optimistic UI", options: { bullet: { indent: 12 } } },
  ], { x: MX + 0.35, y: y + 1.25, w: 2.7, h: 2.0, fontFace: SANS, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.2, paraSpaceAfter: 6, margin: 0 });
  // app server (center, emphasized)
  const xa = MX + 3.3 + 0.55;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: xa, y, w: 4.4, h, rectRadius: 0.1, fill: { color: NIGHT } });
  s.addText("APPLICATION SERVER", { x: xa, y: y + 0.3, w: 4.4, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: VIOLET, charSpacing: 2, align: "center", margin: 0 });
  s.addText("ASP.NET Core minimal API", { x: xa, y: y + 0.62, w: 4.4, h: 0.4, fontFace: SANS, fontSize: 16, bold: true, color: WHITE, align: "center", margin: 0 });
  ["Endpoints  (/auth /products /generate-image ...)", "Feature services", "Provider abstractions"].forEach((t, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: xa + 0.35, y: y + 1.2 + i * 0.5, w: 3.7, h: 0.4, fill: { color: "2C2870" } });
    s.addText(t, { x: xa + 0.45, y: y + 1.2 + i * 0.5, w: 3.5, h: 0.4, fontFace: SANS, fontSize: 11.5, bold: i === 2, color: "E5E7FB", valign: "middle", margin: 0 });
  });
  s.addText("IImageProvider  ·  ILLMService  ·  IBlobStorage", { x: xa + 0.35, y: y + 2.78, w: 3.75, h: 0.45, fontFace: MONO, fontSize: 10.5, color: VIOLET, align: "center", valign: "middle", margin: 0 });
  // data plane
  const xd = xa + 4.4 + 0.55;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: xd, y, w: 3.3, h, rectRadius: 0.1, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
  s.addText("DATA PLANE", { x: xd, y: y + 0.3, w: 3.3, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: INDIGO, charSpacing: 2, align: "center", margin: 0 });
  s.addText("Postgres + Blob", { x: xd, y: y + 0.62, w: 3.3, h: 0.4, fontFace: SANS, fontSize: 16, bold: true, color: INK, align: "center", margin: 0 });
  s.addText([
    { text: "PostgreSQL 18", options: { bold: true, breakLine: true } },
    { text: "pgvector: CLIP + text embeddings", options: { breakLine: true, fontSize: 11.5, color: MUTED } },
    { text: "Azure Blob Storage", options: { bold: true, breakLine: true } },
    { text: "Images, assets, PDFs", options: { fontSize: 11.5, color: MUTED } },
  ], { x: xd + 0.35, y: y + 1.25, w: 2.7, h: 2.0, fontFace: SANS, fontSize: 13, color: INK, lineSpacingMultiple: 1.15, paraSpaceAfter: 6, margin: 0 });
  // arrows
  arrow(s, MX + 3.3 + 0.05, y + h / 2 - 0.2);
  arrow(s, xa + 4.4 + 0.05, y + h / 2 - 0.2);
  s.addText("Sync reads and writes, plus long AI work as polled async jobs.", { x: MX, y: 6.15, w: 11.9, h: 0.4, fontFace: SANS, fontSize: 13, italic: true, color: MUTED, align: "center", margin: 0 });
  footer(s, "Architecture");
})();

// =========================================================== 8. CONTRIBUTION 1
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Contribution 1", "Daily recommendation engine");
  // left flow
  const lx = MX, ly = 2.0;
  s.addText("Context signals, retrieval and a prompt chain produce fresh, drafted ideas every day.", { x: lx, y: ly, w: 7.0, h: 0.55, fontFace: SANS, fontSize: 14, color: MUTED, lineSpacingMultiple: 1.1, margin: 0 });
  // inputs row
  const iy = 2.75;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: iy, w: 3.4, h: 1.0, rectRadius: 0.1, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
  s.addText("CONTEXT SIGNALS", { x: lx + 0.2, y: iy + 0.12, w: 3.0, h: 0.3, fontFace: SANS, fontSize: 10.5, bold: true, color: INDIGO, charSpacing: 1, margin: 0 });
  s.addText("Weather  ·  Holidays  ·  News\nparallel, each fault-isolated", { x: lx + 0.2, y: iy + 0.42, w: 3.05, h: 0.5, fontFace: SANS, fontSize: 11.5, color: INK, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx + 3.6, y: iy, w: 3.4, h: 1.0, rectRadius: 0.1, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
  s.addText("RAG OVER pgvector", { x: lx + 3.8, y: iy + 0.12, w: 3.0, h: 0.3, fontFace: SANS, fontSize: 10.5, bold: true, color: INDIGO, charSpacing: 1, margin: 0 });
  s.addText("Promo playbook  +  past ideas\n(anti-repetition, HNSW cosine)", { x: lx + 3.8, y: iy + 0.42, w: 3.05, h: 0.5, fontFace: SANS, fontSize: 11.5, color: INK, margin: 0 });
  // chain
  const chY = 4.15;
  s.addText("↓", { x: lx + 3.3, y: chY - 0.45, w: 0.5, h: 0.4, fontFace: SANS, fontSize: 20, bold: true, color: INDIGO, align: "center", margin: 0 });
  const stages = [["Strategist", "1 call · temp 0.4", INDIGO_DK], ["Writers", "parallel · temp 0.8", INDIGO], ["Translator", "EN ↔ RO", "7C84F2"]];
  const sw = 2.0, sgap = 0.4;
  stages.forEach(([t, d], i) => {
    const x = lx + i * (sw + sgap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: chY, w: sw, h: 1.0, rectRadius: 0.1, fill: { color: stages[i][2] } });
    s.addText(t, { x, y: chY + 0.2, w: sw, h: 0.35, fontFace: SANS, fontSize: 15, bold: true, color: WHITE, align: "center", margin: 0 });
    s.addText(d, { x, y: chY + 0.56, w: sw, h: 0.3, fontFace: SANS, fontSize: 10.5, color: "E5E7FB", align: "center", margin: 0 });
    if (i < 2) s.addText("→", { x: x + sw - 0.02, y: chY + 0.28, w: sgap + 0.04, h: 0.45, fontFace: SANS, fontSize: 24, bold: true, color: INDIGO, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("One tap hands an idea straight to the generation studio.", { x: lx, y: chY + 1.2, w: 7.0, h: 0.4, fontFace: SANS, fontSize: 12.5, italic: true, color: MUTED, margin: 0 });
  // right screenshot
  pic(s, FIG + "/results/recommendation.png", 8.5, 2.55, 2.6, 1.777);
  s.addText("In-app daily ideas", { x: 8.4, y: 5.45, w: 4.7, h: 0.3, fontFace: SANS, fontSize: 11.5, italic: true, color: MUTED, align: "center", margin: 0 });
  footer(s, "Contributions");
})();

// =========================================================== 9. CONTRIBUTION 2
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Contribution 2", "Product-preserving catalogs");
  s.addText([
    { text: "Outline-as-protocol:  ", options: { bold: true, color: INDIGO } },
    { text: "the model designs the scene, deterministic post-processing keeps the real product photo exact.", options: { color: MUTED } },
  ], { x: MX, y: 1.85, w: 11.9, h: 0.5, fontFace: SANS, fontSize: 14.5, margin: 0 });
  // pipeline chips
  const steps = ["Model draws neon outlines", "Detect by color", "LaMa inpaint (IOPaint)", "Composite real photo", "LLM judge, ≤ 3 tries"];
  const py = 2.7, cw = 2.18, gap = 0.16;
  let x = MX;
  steps.forEach((t, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: py, w: cw, h: 0.85, rectRadius: 0.1, fill: { color: i === steps.length - 1 ? NIGHT : CANVAS }, line: { color: i === steps.length - 1 ? NIGHT : BORDER, width: 1 } });
    s.addText(String(i + 1), { x: x + 0.12, y: py + 0.1, w: 0.5, h: 0.3, fontFace: SERIF, fontSize: 13, bold: true, color: i === steps.length - 1 ? VIOLET : INDIGO, margin: 0 });
    s.addText(t, { x: x + 0.12, y: py + 0.36, w: cw - 0.24, h: 0.45, fontFace: SANS, fontSize: 11.5, bold: true, color: i === steps.length - 1 ? WHITE : INK, valign: "top", margin: 0 });
    if (i < steps.length - 1) s.addText("›", { x: x + cw - 0.04, y: py + 0.18, w: 0.24, h: 0.45, fontFace: SANS, fontSize: 18, bold: true, color: INDIGO, align: "center", margin: 0 });
    x += cw + gap;
  });
  // before / after
  const imgY = 3.95, ih = 2.7, ratio = 0.701;
  const wImg = ih * ratio;
  const cx1 = 3.4, cx2 = 7.9;
  pic(s, FIG + "/results/catalogue.jpg", cx1, imgY, ih, ratio);
  pic(s, FIG + "/results/catalogue-preserved.jpg", cx2, imgY, ih, ratio);
  s.addText("Fully generative", { x: cx1 - 0.3, y: imgY + ih + 0.12, w: wImg + 0.6, h: 0.3, fontFace: SANS, fontSize: 12, color: MUTED, align: "center", margin: 0 });
  s.addText([{ text: "Real product preserved", options: { bold: true, color: EMERALD } }], { x: cx2 - 0.3, y: imgY + ih + 0.12, w: wImg + 0.6, h: 0.3, fontFace: SANS, fontSize: 12, align: "center", margin: 0 });
  s.addText("→", { x: 6.5, y: imgY + ih / 2 - 0.25, w: 0.9, h: 0.5, fontFace: SANS, fontSize: 28, bold: true, color: INDIGO, align: "center", margin: 0 });
  footer(s, "Contributions");
})();

// =========================================================== 10. ENGINEERING DEPTH
(() => {
  const s = pres.addSlide();
  s.background = { color: CANVAS };
  header(s, "Engineering", "Depth behind the features");
  const cols = [
    ["Design patterns", INDIGO, [
      "Strategy + Factory behind IImageProvider",
      "ImageProviderResolver picks per request",
      "Swap Gemini, OpenAI, Mock by config",
      "DI composition root extensions",
    ]],
    ["Security", INDIGO_DK, [
      "JWT with single-use rotating refresh tokens",
      "Tenant isolation: every row scoped by UserId",
      "Secrets in Key Vault via managed identity",
      "Short-lived SAS URLs, per-user rate limiting",
    ]],
    ["Credit ledger", NIGHT, [
      "Atomic debit-and-record in one transaction",
      "Serializable isolation stops oversell",
      "Automatic refund on provider failure",
      "Append-only, reconcilable balance",
    ]],
  ];
  const cw = 3.78, gx = 0.3, y = 2.0, ch = 4.2;
  cols.forEach(([t, color, items], i) => {
    const x = MX + i * (cw + gx);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: cw, h: ch, fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: softShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: cw, h: 0.7, fill: { color } });
    s.addText(t, { x: x + 0.3, y, w: cw - 0.5, h: 0.7, fontFace: SANS, fontSize: 16.5, bold: true, color: WHITE, valign: "middle", margin: 0 });
    s.addText(items.map((it) => ({ text: it, options: { bullet: { indent: 14 }, breakLine: true } })), { x: x + 0.32, y: y + 0.95, w: cw - 0.6, h: ch - 1.2, fontFace: SANS, fontSize: 13, color: INK, lineSpacingMultiple: 1.15, paraSpaceAfter: 11, valign: "top", margin: 0 });
  });
  footer(s, "Engineering");
})();

// =========================================================== 11. CLOUD ON AZURE
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Cloud", "Deployment topology on Microsoft Azure");
  // authentic thesis deployment diagram, compiled from TikZ
  const dh = 4.42, dratio = 1.864, dw = dh * dratio;        // 8.24 wide
  const dx = (W - dw) / 2;
  pic(s, ROOT + "/presentation/azure-diagram.png", dx, 1.95, dh, dratio, { flat: true });
  s.addText("Client traffic enters through Container Apps ingress. The API reaches PostgreSQL, Blob, Key Vault and App Insights through private endpoints inside one VNet, with secrets read via managed identity. GitHub Actions builds the image and rolls out new revisions.", { x: MX, y: 6.5, w: 11.93, h: 0.5, fontFace: SANS, fontSize: 11.5, italic: true, color: MUTED, align: "center", lineSpacingMultiple: 1.05, margin: 0 });
  footer(s, "Cloud");
})();

// =========================================================== 12. EVALUATION
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Evaluation", "Measured, not just demoed");
  // chart left
  const data = [
    { name: "Relevancy", labels: ["Gemma", "Gemma-FT", "DeepSeek", "Haiku", "GPT-4o-m"], values: [79.2, 82.5, 86.4, 84.7, 84.7] },
    { name: "Tone Match", labels: ["Gemma", "Gemma-FT", "DeepSeek", "Haiku", "GPT-4o-m"], values: [37.5, 48.0, 69.5, 73.8, 51.0] },
    { name: "Schema", labels: ["Gemma", "Gemma-FT", "DeepSeek", "Haiku", "GPT-4o-m"], values: [69.8, 71.0, 64.5, 72.2, 54.5] },
  ];
  s.addText("Recommendation writer, DeepEval (% per axis)", { x: MX, y: 1.9, w: 7.2, h: 0.35, fontFace: SANS, fontSize: 13, bold: true, color: INK, margin: 0 });
  s.addChart(pres.charts.BAR, data, {
    x: MX - 0.1, y: 2.3, w: 7.4, h: 3.9, barDir: "col",
    chartColors: [INDIGO_DK, INDIGO, VIOLET],
    chartArea: { fill: { color: WHITE } },
    catAxisLabelColor: MUTED, catAxisLabelFontSize: 10, catAxisLabelFontFace: SANS,
    valAxisLabelColor: MUTED, valAxisLabelFontSize: 9, valAxisMinVal: 0, valAxisMaxVal: 100,
    valGridLine: { color: "ECEDF5", size: 0.5 }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "t", legendColor: MUTED, legendFontSize: 10, legendFontFace: SANS,
    barGapWidthPct: 40,
  });
  s.addText("LLM-as-judge rotated Claude ↔ Gemini to control for judge bias.", { x: MX, y: 6.25, w: 7.2, h: 0.35, fontFace: SANS, fontSize: 11, italic: true, color: MUTED, margin: 0 });
  // right callouts
  const rx = 8.5, rw = 4.15;
  const calls = [
    ["~70% → ~97%", "hybrid catalog acceptance, single shot vs three tries (informal)", AMBER],
    ["3 suites", "xUnit integration, Jest, Playwright E2E, green to merge", EMERALD],
    ["Claude ↔ Gemini", "judges rotated, bootstrap CIs, regressions flagged > 0.2", INDIGO],
  ];
  let ry = 2.3;
  calls.forEach(([big, sub, color]) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: ry, w: rw, h: 1.18, rectRadius: 0.1, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
    s.addShape(pres.shapes.RECTANGLE, { x: rx, y: ry, w: 0.09, h: 1.18, fill: { color } });
    s.addText(big, { x: rx + 0.3, y: ry + 0.16, w: rw - 0.5, h: 0.5, fontFace: SERIF, fontSize: 23, bold: true, color: INK, margin: 0 });
    s.addText(sub, { x: rx + 0.3, y: ry + 0.66, w: rw - 0.5, h: 0.45, fontFace: SANS, fontSize: 11.5, color: MUTED, lineSpacingMultiple: 1.05, margin: 0 });
    ry += 1.32;
  });
  footer(s, "Evaluation");
})();

// =========================================================== 13. LIVE DEMO
(() => {
  const s = pres.addSlide();
  s.background = { color: INDIGO_DK };
  s.addText("M", { x: 10.2, y: 0.1, w: 3.2, h: 3.2, fontFace: SERIF, fontSize: 200, bold: true, color: "3A357A", align: "center", valign: "middle", margin: 0 });
  s.addText("LIVE", { x: MX, y: 2.15, w: 8, h: 0.5, fontFace: SANS, fontSize: 16, bold: true, color: VIOLET, charSpacing: 5, margin: 0 });
  s.addText("Demo", { x: MX - 0.03, y: 2.55, w: 8, h: 1.3, fontFace: SERIF, fontSize: 66, bold: true, color: WHITE, margin: 0 });
  const steps = ["Onboarding", "Add product: search by photo + background removal", "Generate an announcement", "Hybrid catalog", "Print to PDF", "Wallet & credits"];
  let y = 4.15;
  const colX = [MX, 7.0];
  steps.forEach((t, i) => {
    const x = colX[i < 3 ? 0 : 1], yy = y + (i % 3) * 0.62;
    s.addShape(pres.shapes.OVAL, { x, y: yy, w: 0.34, h: 0.34, fill: { color: INDIGO } });
    s.addText(String(i + 1), { x, y: yy, w: 0.34, h: 0.34, fontFace: SANS, fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: x + 0.5, y: yy - 0.03, w: 5.6, h: 0.4, fontFace: SANS, fontSize: 14.5, color: "E5E7FB", valign: "middle", margin: 0 });
  });
  s.addText("switching to the running app", { x: MX, y: 6.5, w: 8, h: 0.35, fontFace: SANS, fontSize: 12, italic: true, color: "B4B8E6", margin: 0 });
})();

// =========================================================== 14. CONCLUSIONS
(() => {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  header(s, "Conclusions", "What was achieved, and what is next");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 2.0, w: 5.7, h: 4.0, rectRadius: 0.12, fill: { color: CANVAS }, line: { color: BORDER, width: 1 } });
  s.addText("Delivered", { x: MX + 0.4, y: 2.3, w: 5, h: 0.4, fontFace: SANS, fontSize: 15, bold: true, color: INDIGO, charSpacing: 1, margin: 0 });
  s.addText([
    { text: "All five objectives met.", options: { bold: true, breakLine: true, color: INK } },
    { text: "A cross-platform app, an effortless product library, a daily recommendation engine, hybrid product-preserving generation with a print path, and a real Azure deployment.", options: { color: MUTED } },
  ], { x: MX + 0.4, y: 2.8, w: 5.0, h: 2.0, fontFace: SANS, fontSize: 15, lineSpacingMultiple: 1.25, margin: 0 });
  s.addText("Two original contributions: the context-grounded recommendation chain and the outline-as-protocol catalog pipeline.", { x: MX + 0.4, y: 4.9, w: 5.0, h: 0.9, fontFace: SERIF, fontSize: 14, italic: true, color: INDIGO_DK, lineSpacingMultiple: 1.15, margin: 0 });
  // future
  const fx = MX + 6.2;
  s.addText("Future work", { x: fx, y: 2.3, w: 5, h: 0.4, fontFace: SANS, fontSize: 15, bold: true, color: INDIGO, charSpacing: 1, margin: 0 });
  const fut = [
    ["Stripe self-serve billing", "Retailers top up credits on their own"],
    ["Engagement feedback loop", "Social performance feeds the recommender"],
    ["Per-shop LoRA writer", "Brand voice adapted per retailer"],
    ["Short-form video", "The hybrid contract extended to frames"],
  ];
  let y = 2.8;
  fut.forEach(([t, d]) => {
    s.addShape(pres.shapes.OVAL, { x: fx, y: y + 0.05, w: 0.16, h: 0.16, fill: { color: INDIGO } });
    s.addText(t, { x: fx + 0.35, y: y - 0.06, w: 5.4, h: 0.35, fontFace: SANS, fontSize: 14.5, bold: true, color: INK, margin: 0 });
    s.addText(d, { x: fx + 0.35, y: y + 0.28, w: 5.4, h: 0.35, fontFace: SANS, fontSize: 11.5, color: MUTED, margin: 0 });
    y += 0.82;
  });
  footer(s, "Conclusions");
})();

// =========================================================== 15. THANK YOU
(() => {
  const s = pres.addSlide();
  s.background = { color: NIGHT };
  s.addText("M", { x: 8.7, y: -1.4, w: 6, h: 9, fontFace: SERIF, fontSize: 460, bold: true, color: "2A2660", align: "center", valign: "middle", margin: 0 });
  s.addText("Thank you", { x: MX - 0.03, y: 2.6, w: 10, h: 1.3, fontFace: SERIF, fontSize: 64, bold: true, color: WHITE, margin: 0 });
  s.addText("Questions are welcome.", { x: MX, y: 3.95, w: 8, h: 0.5, fontFace: SERIF, fontSize: 22, italic: true, color: "C7CBF5", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 5.2, w: 0.22, h: 0.045, fill: { color: INDIGO } });
  s.addText([
    { text: "MerchStory", options: { bold: true, color: WHITE } },
    { text: "   ·   Borodi Bogdan-Vasile   ·   Scientific coordinator: Horea Mureșan, PhD", options: { color: "9FA5D8" } },
  ], { x: MX, y: 5.35, w: 11, h: 0.4, fontFace: SANS, fontSize: 14, margin: 0 });
  s.addText("Babeș-Bolyai University  ·  Faculty of Mathematics and Computer Science  ·  2026", { x: MX, y: 5.78, w: 11, h: 0.4, fontFace: SANS, fontSize: 12, color: "B4B8E6", margin: 0 });
})();

const fs = require("fs");
const TMP = ROOT + "/presentation/.build.pptx";
(async () => {
  await pres.writeFile({ fileName: TMP });
  // try to move temp onto the canonical name; if canonical is locked, leave temp in place
  for (let i = 0; i < 8; i++) {
    try { fs.renameSync(TMP, OUT); console.log("WROTE", OUT); return; }
    catch (e) {
      if (e && (e.code === "EBUSY" || e.code === "EPERM") && i < 7) { console.log("canonical locked, retrying swap..."); await new Promise((r) => setTimeout(r, 1500)); continue; }
      console.log("CANONICAL LOCKED — built to", TMP, "(close any app holding the pptx, then it will swap next run)");
      return;
    }
  }
})().catch((e) => { console.error(e); process.exit(1); });
