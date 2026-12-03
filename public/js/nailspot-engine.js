

/* =====================================================================
   SALON SETTINGS: EDIT THIS BLOCK ONLY
   Leave a value as "" until you have the real one. The site shows a
   clearly marked placeholder and never creates a broken link.
   ===================================================================== */
const SALON = {
  phone:     "+91 98773 31708",   // e.g. "+<country code><number>"  used by Call Us
  whatsapp:  "919877331708",   // digits only, with country code, no + or spaces
  instagram: "https://www.instagram.com/nailspot.by.pinku/",   // full profile link, "https://www.instagram.com/yourhandle/"
  address:   "73, Near Adarsh Park, Close to Durga Mandir, Sri Ganganagar, Rajasthan 335001, India",
  mapsLink:  "https://maps.app.goo.gl/BMAxZ2sf6GWD2iNu6",
  hours: [
    ["Monday to Saturday", "10:00 AM – 8:00 PM (Flexible)"]
  ],

  booking: {
    endpoint: "",  // Web app URL from booking-backend.gs (recommended). Leave "" to use WhatsApp.
    // SAMPLE times, change to your own (24-hour clock). Keep the backend's list identical.
    slots: ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00"],
    closedDays: [],          // 0 = Sunday ... 6 = Saturday, e.g. [1] closes Mondays
    daysAhead: 60,
    bookedSlots: {}          // WhatsApp mode only: { "2026-12-05": ["11:00","15:00"] }
  },

  // price and duration: type them as you want them shown, e.g. "From ₹___" and "45 min"
  services: [
    {name:"Classic Manicure",         text:"Shaping, cuticle care and a clean, glossy coat.",               price:"₹799", time:"45 min", image:"/images/nailspot/new/Classic Manicure.jpeg", art:["nude","gloss"]},
    {name:"Luxury Manicure",          text:"A slower ritual with soak, exfoliation, massage and polish.",   price:"₹1,299", time:"60 min", image:"/images/nailspot/new/luxury manicure.jpeg", art:["rose","gold"]},
    {name:"Gel Nail Extensions",      text:"Natural-looking length with a lightweight, high-shine finish.", price:"₹1,799", time:"75 min", image:"/images/nailspot/new/gel extension.jpeg", art:["jelly","gloss"]},
    {name:"Acrylic Nail Extensions",  text:"Sculpted strength and shape for statement length.",             price:"₹2,199", time:"90 min", image:"/images/nailspot/new/Acrylic extension.jpeg", art:["burgundy","nude"]},
    {name:"Nail Art & Custom Designs",text:"Bring a reference or a mood and we design it with you.",        price:"₹499+", time:"30 min", image:"/images/nailspot/new/Nail art and custom design.jpeg", art:["swirl","dots"]},
    {name:"French Nail Art",          text:"The classic tip, or a fine line in the colour you love.",       price:"₹999", time:"45 min", image:"/images/nailspot/new/French nail art.jpeg", art:["french","microfrench"]},
    {name:"Chrome Nails",             text:"Mirror and pearl powders for a liquid-metal glow.",             price:"₹1,499", time:"60 min", image:"/images/nailspot/new/chrome.jpeg", art:["chrome","pearl"]},
    {name:"Bridal Nail Art",          text:"Pearls, lace and fine detail matched to your wedding look.",    price:"₹2,999", time:"120 min", image:"/images/nailspot/new/bridal nail.jpeg", art:["bridal","pearl"]},
    {name:"Nail Refills",             text:"Fill the regrowth and refresh the shape of your set.",          price:"₹999", time:"45 min", image:"/images/nailspot/new/Nail refil.jpeg", art:["rose","jelly"]},
    {name:"Nail Removal",             text:"Gentle removal of gel or acrylic that respects your nails.",    price:"₹499", time:"30 min", image:"/images/nailspot/collection/Nail Removal/nail removal.jpeg", art:["bare","nude"]},
    {name:"Nail Care & Treatments",   text:"Conditioning care for dry, brittle or tired nails.",            price:"₹699", time:"40 min", image:"/images/nailspot/new/Nail care & treatment.jpeg", art:["bare","gloss"]}
  ],

  // Replace image "" with a photo link or file path, e.g. "photos/set1.jpg"
  gallery: [
    // --- Minimal Nails Collection ---
    {title:"Bare Silk",       cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Bare silk.JPG", art:["bare","microfrench"], layout:0, tall:1.3},
    {title:"Fine Line",       cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Fine line.JPG", art:["microfrench","nude"], layout:1, tall:.9},
    {title:"Quiet Nude",      cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/quite nude.JPG", art:["bare","gloss"], layout:2, tall:1.05},
    {title:"Clean French",    cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Clean french.JPG", art:["french","nude"], layout:0, tall:1.2},
    {title:"Milky Veil",      cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Milky veil.JPG", art:["pearl","bare"], layout:1, tall:.95},
    {title:"Petal Tip",       cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Petal tip.JPG", art:["french","rose"], layout:2, tall:1.15},
    {title:"Satin Nude",      cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Satin nude.JPG", art:["nude","pearl"], layout:0, tall:1.0},
    {title:"Blush Outline",   cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Blush outline.JPG", art:["microfrench","rose"], layout:1, tall:1.1},
    {title:"Natural Muse",    cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Natural muse.JPG", art:["bare","french"], layout:2, tall:.95},
    {title:"Soft Almond",     cat:"Minimal Nails",         image:"/images/nailspot/collection/Minimal nails/Soft almond.JPG", art:["nude","gloss"], layout:0, tall:1.15},

    // --- Luxury Nails Collection ---
    {title:"Burgundy Hour",   cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Burgundy Hour.jpeg", art:["burgundy","gold"],    layout:1, tall:1.0},
    {title:"Gilded Edge",     cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Gilded Edge.jpeg", art:["gold","burgundy"],    layout:2, tall:1.25},
    {title:"Champagne Glow",  cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Champagne glow.jpeg", art:["gold","pearl"], layout:0, tall:1.1},
    {title:"Golden Muse",     cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Golden Muse.jpeg", art:["gold","burgundy"], layout:1, tall:1.2},
    {title:"Midnight Pearl",  cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/midnight pearl.jpeg", art:["burgundy","pearl"], layout:2, tall:1.05},
    {title:"Rose Gold Luxe",  cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Rose gold.jpeg", art:["rose","gold"], layout:0, tall:1.15},
    {title:"Royal Gloss",     cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Royal gloss.jpeg", art:["gold","chrome"], layout:1, tall:1.0},
    {title:"Ruby Satin",      cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Ruby.jpeg", art:["burgundy","pearl"], layout:2, tall:1.2},
    {title:"Velvet Touch",    cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/Valvet touch.jpeg", art:["burgundy","swirl"], layout:0, tall:1.1},
    {title:"Velvet Rouge",    cat:"Luxury Nails",          image:"/images/nailspot/collection/Luxury nails/velvet.jpeg", art:["burgundy","gloss"], layout:1, tall:1.25},

    // --- Bridal Collection ---
    {title:"Pearl Vows",      cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Pearl Vows .PNG", art:["bridal","pearl"],     layout:2, tall:1.4},
    {title:"Soft French",     cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Soft french.JPG", art:["french","bridal"],    layout:0, tall:1.0},
    {title:"Bridal Bloom",    cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Bridal Bloom.JPG", art:["bridal","rose"], layout:1, tall:1.15},
    {title:"Ivory Promise",   cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Ivory Promise.JPG", art:["bridal","pearl"], layout:2, tall:1.05},
    {title:"Pearl Grace",     cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Pearl Grace.JPG", art:["pearl","french"], layout:0, tall:1.2},
    {title:"Wedding Whisper", cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Wedding whisper.JPG", art:["french","pearl"], layout:1, tall:1.1},
    {title:"Lace & Light",    cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Lace & Light .JPG", art:["bridal","gold"], layout:2, tall:1.25},
    {title:"Blush Bride",     cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Blush bride.JPG", art:["rose","bridal"], layout:0, tall:1.05},
    {title:"Diamond Veil",    cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Diamond Veil.JPG", art:["chrome","pearl"], layout:1, tall:1.2},
    {title:"Forever French",  cat:"Bridal Collection",     image:"/images/nailspot/collection/Bridal Collection/Forever french.JPG", art:["french","microfrench"], layout:2, tall:1.15},

    // --- Other Collections ---
    {title:"Rose Milk",       cat:"Pink & Nude Collection",image:"/images/nailspot/gallery-4.svg", art:["rose","nude"],        layout:0, tall:.85},
    {title:"Liquid Mirror",   cat:"Chrome & Gloss",        image:"/images/nailspot/gallery-5.svg", art:["chrome","chrome"],    layout:2, tall:1.15},
    {title:"Ribbon Swirl",    cat:"Creative Nail Art",     image:"/images/nailspot/gallery-6.svg", art:["swirl","burgundy"],   layout:1, tall:1.35},
    {title:"Cherry Gloss",    cat:"Chrome & Gloss",        image:"/images/nailspot/gallery-10.svg", art:["jelly","gloss"],      layout:0, tall:1.3},
    {title:"Polka Rouge",     cat:"Creative Nail Art",     image:"/images/nailspot/gallery-11.svg", art:["dots","french"],      layout:2, tall:.9},
    {title:"Petal Nude",      cat:"Pink & Nude Collection",image:"/images/nailspot/gallery-12.svg", art:["nude","rose"],        layout:1, tall:1.2}
  ],

  // Add REAL customer reviews only: {text:"...", name:"A.S.", stars:5}
  testimonials: [
    {text:"Got the chrome glazed finish for my sister's wedding. Absolutely stunning work by Pinku! Stayed flawless for 3+ weeks.", name:"Pooja S.", stars:5},
    {text:"Best nail art studio in Sri Ganganagar. Hygiene is 10/10 and the precision on French extensions is pure perfection.", name:"Ananya M.", stars:5},
    {text:"Pinku listened carefully to what design I wanted and made it even better than my reference picture. Highly recommended!", name:"Simran K.", stars:5},
    {text:"The bridal nail art was breathtaking. Elegant pearls and intricate detail that matched my lehenga perfectly.", name:"Ritu S.", stars:5}
  ]
};



(() => {
"use strict";
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k === "text" ? n.textContent = v : n.setAttribute(k, v); n.append(...kids); return n; };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader = $("#loader");
if (loader) {
  loader.classList.add("done");
  loader.style.transitionDelay = still ? "0s" : "0.3s,0.8s";
}

/* ---------- logo ---------- */
const mark = '<svg viewBox="0 0 26 34" aria-hidden="true"><rect x="9" y="0" width="8" height="15" rx="3" fill="currentColor"/><rect x="2" y="15" width="22" height="19" rx="7" fill="#c4707f"/><path d="M7 20q-2 4 0 9" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const NAILSPOT_LOGO = "/images/nailspot/nail-1.png";
const NAILSPOT_LOGO_LIGHT = "/images/nailspot/nail-2.png";
$$("[data-logo]").forEach(a => {
  const img = el("img", {class:"brand-image", src:a.closest("#loader, #finale, footer") ? NAILSPOT_LOGO_LIGHT : NAILSPOT_LOGO, alt:"NailSpot by Pinku — Nails, Art, You"});
  a.replaceChildren(img);
});

/* ---------- original nail artwork (used until real photos are added) ---------- */
const LOOK = {
  nude:["#e9c3b0","#c8917c"], rose:["#e8a0ab","#bd5f73"], burgundy:["#8d1f3c","#3c0716"], bare:["#f6dcd2","#e3b4a6"], jelly:["#e8647d","#9c1b38"],
  gloss:["#cf3555","#760f28"], gold:["#f6e2b3","#a9772f"], chrome:["#f7eef6","#8d7b96"], pearl:["#fffaf6","#e5cfd6"], french:["#f3cfc4","#dca899"],
  microfrench:["#f2d3c6","#d9aa98"], bridal:["#fbe9e4","#e6bcb7"], swirl:["#f4cdd2","#dd929f"], dots:["#f9e7dd","#e7bfae"]
};
const NAIL = "M50 3C74 14 92 52 92 108C92 156 87 188 79 197C62 207 38 207 21 197C13 188 8 156 8 108C8 52 26 14 50 3Z";
let uid = 0;
function nail(style) {
  const id = "n" + (uid++), [a, b] = LOOK[style];
  const stops = style === "chrome"
    ? '<stop offset="0" stop-color="#83718f"/><stop offset=".22" stop-color="#fff"/><stop offset=".42" stop-color="#d8a9c0"/><stop offset=".6" stop-color="#fdf3ee"/><stop offset=".78" stop-color="#9a8fb5"/><stop offset="1" stop-color="#f3d3d9"/>'
    : `<stop offset="0" stop-color="${b}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>`;
  let d = "";
  if (style === "french") d = '<path d="M0 0H100V70Q50 30 0 70Z" fill="#fffaf5"/>';
  if (style === "microfrench") d = '<path d="M10 58Q50 12 90 58" fill="none" stroke="#6d1530" stroke-width="5"/>';
  if (style === "swirl") d = '<path d="M-5 150C40 110 20 70 70 55S95 20 75 0" fill="none" stroke="#7a1733" stroke-width="13"/><path d="M0 185C60 150 45 105 105 92" fill="none" stroke="#fff8f2" stroke-width="7"/>';
  if (style === "dots") d = [[30,45],[66,70],[38,100],[70,128],[32,150],[62,178],[55,28]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7a1733"/>`).join("");
  if (style === "gold") d = '<path d="M0 205L100 120V150L25 215Z" fill="#fff4d2" opacity=".6"/><path d="M0 188L100 105" stroke="#fff" stroke-width="1.5"/>';
  if (style === "bridal") d = [0,72,144,216,288].map(r => `<ellipse cx="50" cy="132" rx="7" ry="16" fill="#fff" opacity=".92" transform="rotate(${r} 50 150)"/>`).join("") + '<circle cx="50" cy="150" r="6" fill="#d9b56a"/>' + [[30,184],[43,190],[57,190],[70,184],[66,60],[56,46]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#d4bcb4"/>`).join("");
  if (style === "pearl") d = [[50,170,10],[34,150,6],[67,153,5]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#cfb2bd" stroke-width="1.5"/>`).join("");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="${style === "chrome" ? .55 : .08}">${stops}</linearGradient><clipPath id="c${id}"><path d="${NAIL}"/></clipPath></defs><path d="${NAIL}" fill="url(#${id})"/><g clip-path="url(#c${id})">${d}<path d="M27 44C16 80 15 130 21 172" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"/><path d="M77 66Q86 104 82 140" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/></g><path d="${NAIL}" fill="none" stroke="${b}" stroke-opacity=".55"/>`;
}
const BACK = [["#f8e2dd","#d99aa2"],["#6b1830","#26040e"],["#f4e8dc","#cfae9b"],["#e9aeb8","#8f3049"]];
function scene(styles, layout = 0, tall = 1.2) {
  const W = 600, H = Math.round(600 * tall), [p, q] = BACK[(layout + styles[0].length) % BACK.length], g = "b" + (uid++);
  let spots;
  if (layout === 0) spots = [-2,-1,0,1,2].map(i => [300 + i*98, H*.5 + i*i*17, i*10, 1]);
  else if (layout === 1) spots = [[135,H*.68,38,1.05],[238,H*.57,38,1.2],[345,H*.46,38,1.2],[448,H*.35,38,1.05]];
  else spots = [[210,H*.52,-17,2],[405,H*.5,19,1.6]];
  const nails = spots.map(([x,y,r,s], i) => {
    const t = `translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -104)`;
    return `<path d="${NAIL}" transform="translate(14 20) ${t}" fill="#230008" opacity=".25" filter="url(#f${g})"/><g transform="${t}">${nail(styles[i % styles.length])}</g>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><radialGradient id="${g}" cx=".35" cy=".25" r="1"><stop stop-color="${p}"/><stop offset="1" stop-color="${q}"/></radialGradient><filter id="f${g}" x="-60%" y="-40%" width="220%" height="180%"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="${W}" height="${H}" fill="url(#${g})"/><path d="M0 ${H*.74}C150 ${H*.58} 330 ${H*.98} 600 ${H*.7}V${H}H0Z" fill="#fff" opacity=".13"/><path d="M0 ${H*.2}C200 ${H*.34} 380 0 600 ${H*.14}V0H0Z" fill="#fff" opacity=".16"/>${nails}</svg>`;
}
const uri = svg => "data:image/svg+xml," + encodeURIComponent(svg);
const pic = (src, art, layout, tall, alt) => { const i = el("img", {alt, loading:"lazy", decoding:"async"}); const fb = uri(scene(art, layout, tall)); i.onerror = () => { i.onerror = null; i.src = fb; }; i.src = src || fb; return i; };

$$("[data-scene]").forEach(n => { const [a, b, l, t] = n.dataset.scene.split(","); n.append(pic(n.dataset.src || "", [a, b], +l, +t, n.dataset.alt)); });
const loose = s => `<svg viewBox="0 0 100 208" aria-hidden="true" style="filter:drop-shadow(0 10px 10px rgba(60,5,20,.28))">${nail(s)}</svg>`;
$$("[data-art]").forEach(n => n.innerHTML = loose(n.dataset.art));
const rain = [["chrome",7,12,-30],["french",88,9,25],["burgundy",14,62,18],["swirl",82,55,-22],["bridal",3,36,40],["pearl",94,33,-12],["gold",24,84,-40],["rose",72,82,33]].map(([s,x,y,r], i) => {
  const d = el("div", {style:`left:${x}%;top:${y}%;--w:clamp(30px,${4 + i%3}vw,${60 + (i%3)*22}px);rotate:${r}deg`}); d.innerHTML = loose(s); $("#rain").append(d); return d; });

/* ---------- services ---------- */
const select = $("#service"), cards = $("#cards");
SALON.services.forEach(s => {
  select.append(el("option", {value:s.name, text:s.name}));
  const btn = el("button", {type:"button", class:"btn", "aria-label":"Book this service: " + s.name, text:"Book this service"});
  const card = el("article", {class:"card", "data-name":s.name},
    el("div", {class:"photo"}, pic(s.image, s.art, SALON.services.indexOf(s) % 3, 1.08, s.name + " nail design")),
    el("h3", {text:s.name}), el("p", {text:s.text}), btn);
  btn.onclick = () => { choose(s.name); goBook(); };
  cards.append(card);
  const li = el("li"), b = el("button", {type:"button", text:s.name}); b.onclick = () => { choose(s.name); goBook(); }; li.append(b); $("#fSvc").append(li);
});
const help = el("article", {class:"card help"}, el("h3", {text:"Not sure what to pick?"}), el("p", {text:"Describe the look you want and we will help you choose."}), el("a", {class:"btn light", href:"#contact", text:"Contact us"}));
cards.append(help);
function choose(name) { select.value = name; markCard(); setErr("service", ""); }
function markCard() { $$(".card[data-name]").forEach(c => { const on = c.dataset.name === select.value; c.classList.toggle("sel", on); $(".btn", c).textContent = on ? "Selected: continue booking" : "Book this service"; }); }
select.addEventListener("change", markCard);
function goBook() { $("#book").scrollIntoView({behavior: still ? "auto" : "smooth"}); setTimeout(() => $("#name").focus({preventScroll:true}), still ? 0 : 700); }
if (SALON.services.some(s => !s.price || !s.time || !s.image)) $("#svcNote").textContent = "Editable placeholders: prices, durations and salon photos can be added in the website settings. Pictures shown are illustrations.";

/* ---------- gallery ---------- */
const masonry = $("#masonry"), viewer = $("#viewer");
let visible = SALON.gallery.slice(), at = 0, current = "All", shownCount = 10;

// Expand remaining collections up to ten nail-art designs using illustration renderer.
const extraGallery = {
  "Pink & Nude Collection": [
    ["Blush Crush",["rose","nude"]],["Rosewater",["rose","pearl"]],["Pink Cloud",["jelly","rose"]],
    ["Nude Petals",["nude","rose"]],["Rosy Glow",["rose","gloss"]],["Ballet Blush",["bare","rose"]],
    ["Sweet Peony",["rose","swirl"]],["Pink Whisper",["nude","pearl"]]
  ],
  "Chrome & Gloss": [
    ["Silver Lining",["chrome","pearl"]],["Pearl Chrome",["pearl","chrome"]],["Glass Glow",["gloss","jelly"]],
    ["Mirror Kiss",["chrome","rose"]],["Opal Shine",["pearl","gold"]],["Rose Chrome",["chrome","rose"]],
    ["Gloss Theory",["gloss","burgundy"]],["Liquid Pearl",["pearl","chrome"]]
  ],
  "Creative Nail Art": [
    ["Modern Muse",["swirl","gold"]],["Playful Lines",["swirl","rose"]],["Cherry Pop",["burgundy","dots"]],
    ["Artful Dots",["dots","rose"]],["Sculpted Swirl",["swirl","pearl"]],["Colour Story",["dots","gold"]],
    ["Dotted Dream",["dots","french"]],["Abstract Bloom",["swirl","bridal"]]
  ]
};
for (const [cat, items] of Object.entries(extraGallery)) {
  const existing = SALON.gallery.filter(g => g.cat === cat).length;
  items.slice(0, Math.max(0, 10-existing)).forEach(([title, art], i) => {
    SALON.gallery.push({title, cat, image:"", art, layout:i%3, tall:[1.05,1.2,.95,1.15,1][i%5]});
  });
}
SALON.gallery.forEach((g, i) => {
  g.node = el("button", {type:"button", class:"tile", "aria-label":`View ${g.title}, ${g.cat}`},
    el("span", {class:"photo unveil"}, pic(g.image, g.art, g.layout, g.tall, `${g.title}, ${g.cat}`)),
    el("span", {class:"cap"}, g.title, el("small", {text:g.cat})));
  g.node.onclick = () => open(visible.indexOf(g));
  masonry.append(g.node);
  const t = el("button", {type:"button", tabindex:"-1"}, pic(g.image, g.art, g.layout, .8, ""));
  t.onclick = () => { visible = SALON.gallery.slice(); open(i); visibleReset(); };
  $(i % 2 ? ".strip.two" : ".strip.one").append(t);
});

// Clone items for seamless, gap-free infinite marquee
[
  [".strip.one", ".strip.one-clone"],
  [".strip.two", ".strip.two-clone"]
].forEach(([srcSel, cloneSel]) => {
  const src = $(srcSel), clone = $(cloneSel);
  if (src && clone) {
    src.querySelectorAll("button").forEach(btn => {
      const c = btn.cloneNode(true);
      c.onclick = btn.onclick;
      clone.append(c);
    });
  }
});
// Ensure marquee animation calculates track width & runs immediately on mobile load
requestAnimationFrame(() => {
  $$(".strip-track").forEach(tr => {
    tr.style.animationPlayState = "running";
    tr.style.animation = "none";
    void tr.offsetWidth;
    tr.style.animation = "";
  });
});
const moreBtn = el("button", {type:"button", class:"btn ghost", text:"View more"});
moreBtn.style.margin = "32px auto 0";
moreBtn.style.display = "flex";
masonry.insertAdjacentElement("afterend", moreBtn);
const visibleReset = () => {
  visible = SALON.gallery.filter(g => current === "All" || g.cat === current);
  shownCount = 10;
  SALON.gallery.forEach(g => {
    const on = visible.indexOf(g) > -1 && visible.indexOf(g) < shownCount;
    g.node.hidden = !on;
    g.node.classList.remove("show");
    if (on) { $(".unveil", g.node).classList.add("in"); void g.node.offsetWidth; g.node.classList.add("show"); }
  });
  moreBtn.hidden = visible.length <= shownCount;
};
moreBtn.onclick = () => {
  shownCount = Math.min(shownCount + 10, visible.length);
  visible.forEach((g,i) => { if (i < shownCount) { g.node.hidden = false; $(".unveil", g.node).classList.add("in"); g.node.classList.add("show"); } });
  moreBtn.hidden = visible.length <= shownCount;
};
["All", ...new Set(SALON.gallery.map(g => g.cat))].forEach(c => {
  const b = el("button", {type:"button", "aria-pressed": c === "All", text:c});
  b.onclick = () => {
    current = c; visibleReset();
    $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    measure();
  };
  $("#filters").append(b);
});
visibleReset();
let list = [];
function show(i) { at = (i + list.length) % list.length; const g = list[at]; $("#vImg").src = g.image || uri(scene(g.art, g.layout, g.tall)); $("#vImg").alt = g.title; $("#vCap").textContent = `${g.title} · ${g.cat} (${at + 1} of ${list.length})`; }
function open(i) { list = visible.slice(); show(i); viewer.showModal(); document.body.style.overflow = "hidden"; }
viewer.addEventListener("close", () => document.body.style.overflow = "");
viewer.addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (b) +b.dataset.v ? show(at + +b.dataset.v) : viewer.close(); else if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", e => { if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); });

/* ---------- testimonials ---------- */
const starSvg = f => `<svg width="18" height="18" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${f ? "0" : "1.8"}" aria-hidden="true" style="display:inline-block;margin-right:3px;vertical-align:middle"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
const real = SALON.testimonials.filter(t => t.text);
(real.length ? real : [1,2,3,4].map(() => null)).forEach(t => {
  const n = t ? Math.round(clamp(t.stars, 0, 5)) : 0;
  const starsBox = el("div", {class:"stars", role:"img", "aria-label": t ? `${n} out of 5 stars` : "Star rating placeholder"});
  starsBox.innerHTML = Array.from({length:5}, (_, i) => starSvg(i < n)).join("");
  $("#carousel").append(el("blockquote", {},
    starsBox,
    el("p", {text: t ? `“${t.text}”` : "A real customer’s words will appear here."}),
    el("footer", {text: t ? t.name : "Editable placeholder: customer initials"})));
});
$$("[data-slide]").forEach(b => b.onclick = () => { const c = $("#carousel"), step = c.firstElementChild.offsetWidth + 24, end = c.scrollWidth - c.clientWidth;
  let to = c.scrollLeft + step * +b.dataset.slide; if (to > end + step/2) to = 0; else if (c.scrollLeft < 4 && +b.dataset.slide < 0) to = end; c.scrollTo({left:to, behavior: still ? "auto" : "smooth"}); });

/* ---------- contact details ---------- */
const wa = String(SALON.whatsapp).replace(/\D/g, "");
const safeUrl = u => /^https:\/\//i.test(u || "") ? u : "";
const waLink = msg => `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
const ways = [
  ["Call us", SALON.phone ? "tel:" + SALON.phone.replace(/[^\d+]/g, "") : "", SALON.phone, "Add phone number in settings", "Phone"],
  ["WhatsApp", wa ? waLink("Hi NailSpot by Pinku! I would like to ask about an appointment.") : "", "Send an appointment enquiry", "Add WhatsApp number in settings", "WhatsApp"],
  ["Instagram", safeUrl(SALON.instagram), "See our latest sets", "Add Instagram link in settings", "Instagram"]
];
ways.forEach(([title, href, text, missing, short]) => {
  const attrs = {class:"way" + (href ? "" : " empty")};
  if (href) { attrs.href = href; if (!href.startsWith("tel:")) { attrs.target = "_blank"; attrs.rel = "noopener"; } }
  $("#ways").append(el(href ? "a" : "div", attrs, el("strong", {text:title}), el("span", {text: href ? text : missing})));
  $("#fContact").append(el("li", {}, href ? el("a", {...attrs, class:"", text: short === "Phone" ? SALON.phone : short}) : `${short}: to be added`));
});
const ph = t => el("span", {class:"ph", text:t});
const mapLink = safeUrl(SALON.mapsLink);
if (SALON.address) $("#addr").append(el("p", {class:"salon-address", text:SALON.address}));
$("#addr").append(el("a", {class:"btn ghost", target:"_blank", rel:"noopener", href:mapLink, text:"Open salon location in Google Maps"}));
$("#fContact").append(el("li", {}, el("a", {href:mapLink, target:"_blank", rel:"noopener", text:"Salon location on Google Maps"})));
if (SALON.hours.length) SALON.hours.forEach(([d, h]) => $("#hours").append(el("p", {text:`${d}: ${h}`}))); else $("#hours").append(ph("Editable placeholder: opening days and times"));
if (mapLink) {
  // Coordinate-only embed avoids Google's own clipped place-details card inside the iframe.
  const mapEmbed = "https://www.google.com/maps?q=29.9218388,73.8653863&z=17&output=embed";
  $("#map").append(el("iframe", {title:"Map centered on Nailspot in Sri Ganganagar", loading:"lazy", allowfullscreen:"", referrerpolicy:"no-referrer-when-downgrade", src:mapEmbed}));
  const placeCard = el("div", {class:"map-place-card"},
    el("strong", {text:"NailSpot by Pinku"}),
    el("span", {text:"73, Near Adarsh Park, Close to Durga Mandir, Sri Ganganagar, Rajasthan 335001"}),
    el("a", {href:mapLink, target:"_blank", rel:"noopener", text:"Open in Google Maps"})
  );
  $("#map").append(placeCard);
} else $("#map").append(el("div", {}, ph("Google Map link to be added")));
$$("nav a").forEach(a => $("#fNav").append(el("li", {}, el("a", {href:a.getAttribute("href"), text:a.textContent}))));
$("#fNav").append(el("li", {}, el("a", {href:"#book", text:"Book appointment"})));
$("#year").textContent = new Date().getFullYear();

/* ---------- booking ---------- */
const B = SALON.booking, endpoint = safeUrl(B.endpoint), mode = endpoint ? "api" : wa ? "wa" : "off";
const form = $("#form"), date = $("#date"), slotsBox = $("#slots"), status = $("#status"), submit = $("#submit");
$("#bookIntro").textContent = {
  api:"Pick your service, date and time. Booked times are greyed out, and you get a reference number once your slot is saved.",
  wa:"Pick your service, date and time, then send the request to us on WhatsApp. Your appointment is confirmed when we reply.",
  off:"Online booking is not switched on yet. You can try the form, but nothing will be sent until the salon adds its booking details."}[mode];
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const today = () => iso(new Date());
const last = new Date(); last.setDate(last.getDate() + B.daysAhead);
date.min = today(); date.max = iso(last);
const nice = t => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2,"0")} ${h < 12 ? "am" : "pm"}`; };
const dateProblem = v => !v ? "Choose a date." : v < today() ? "Choose today or a later date." : v > date.max ? `Choose a date within the next ${B.daysAhead} days.` : B.closedDays.includes(new Date(v + "T12:00").getDay()) ? "We are closed that day. Choose another date." : "";
function setErr(name, msg) { const e = $("#e-" + name); if (!e) return; e.textContent = msg; const f = form.elements[name]; if (f && f.setAttribute) f.setAttribute("aria-invalid", !!msg); }
let request = 0;
const picked = () => $("input[name=slot]:checked", form)?.value || "";
async function loadSlots() {
  const mine = ++request, v = date.value, keep = picked(), msg = $("#slotMsg");
  slotsBox.replaceChildren();
  if (!v) { msg.textContent = "Choose a date to see times."; return; }
  const bad = dateProblem(v); setErr("date", bad); if (bad) { msg.textContent = ""; return; }
  let booked = B.bookedSlots[v] || [];
  if (mode === "api") {
    msg.textContent = "Checking available times…";
    try {
      const r = await fetch(`${endpoint}${endpoint.includes("?") ? "&" : "?"}date=${v}`, {signal: AbortSignal.timeout(15000)});
      const j = await r.json(); if (!r.ok || !Array.isArray(j.booked)) throw 0; booked = j.booked;
    } catch {
      if (mine !== request) return;
      const retry = el("button", {type:"button", class:"btn ghost", text:"Try again"}); retry.onclick = loadSlots;
      msg.textContent = "We could not load available times. Check your connection. "; msg.append(retry); return;
    }
    if (mine !== request) return;
  }
  const now = new Date(), minutes = now.getHours()*60 + now.getMinutes();
  let free = 0;
  B.slots.forEach(t => {
    const [h, m] = t.split(":").map(Number), past = v === today() && h*60 + m <= minutes, taken = booked.includes(t), off = past || taken;
    const input = el("input", {type:"radio", name:"slot", value:t, "aria-label": nice(t) + (taken ? ", booked" : past ? ", passed" : "")});
    input.disabled = off; if (!off) { free++; if (t === keep) input.checked = true; }
    input.onchange = () => setErr("slot", "");
    slotsBox.append(el("label", {}, input, el("span", {text:nice(t)})));
  });
  msg.textContent = !free ? "No times left on this date. Choose another day." : mode === "wa" ? "We will confirm your time is free when we reply." : mode === "off" ? "Sample times shown. The salon has not set its schedule yet." : "Crossed-out times are unavailable.";
}
date.addEventListener("change", loadSlots);
date.addEventListener("click", () => { if (typeof date.showPicker === "function") { try { date.showPicker(); } catch(_) {} } });
loadSlots();
const checks = {
  name: v => v.trim().length < 2 ? "Enter your name." : "",
  mobile: v => { const d = v.replace(/\D/g, ""); return !/^\+?[\d\s()-]+$/.test(v.trim()) || d.length < 7 || d.length > 15 ? "Enter a valid mobile number, digits only." : ""; },
  service: v => v ? "" : "Choose a service.",
  date: dateProblem
};
Object.keys(checks).forEach(n => form.elements[n].addEventListener("input", () => { if (form.elements[n].getAttribute("aria-invalid") === "true") setErr(n, checks[n](form.elements[n].value)); }));
function say(title, text, data, extra) {
  status.replaceChildren(el("h3", {text:title}), el("p", {text}));
  if (data) { const dl = el("dl"); data.forEach(([k, v]) => v && dl.append(el("dt", {text:k}), el("dd", {text:v}))); status.append(dl); }
  if (extra) status.append(extra);
  status.hidden = false; status.focus({preventScroll:true}); status.scrollIntoView({block:"nearest", behavior: still ? "auto" : "smooth"});
}
let busy = false;
form.addEventListener("submit", async e => {
  e.preventDefault(); if (busy) return; status.hidden = true;
  let first = null;
  for (const [n, check] of Object.entries(checks)) { const msg = check(form.elements[n].value); setErr(n, msg); if (msg && !first) first = form.elements[n]; }
  const slot = picked(); setErr("slot", slot ? "" : "Choose an available time.");
  if (!slot && !first) first = $("input[name=slot]:not(:disabled)", form) || date;
  if (first) { first.focus(); return; }
  const [h, m] = slot.split(":").map(Number);
  if (new Date(`${date.value}T00:00`).setHours(h, m) <= Date.now()) { await loadSlots(); setErr("slot", "That time has passed. Choose another."); return; }
  const d = {name:form.elements.name.value.trim(), mobile:form.elements.mobile.value.trim(), service:select.value, date:date.value, slot, note:form.elements.note.value.trim(), website:form.elements.website.value};
  const rows = [["Name",d.name],["Mobile",d.mobile],["Service",d.service],["Date",new Date(d.date + "T12:00").toLocaleDateString(undefined, {weekday:"long", day:"numeric", month:"long", year:"numeric"})],["Time",nice(d.slot)],["Note",d.note]];
  if (mode === "off") return say("Booking is not set up yet", "Nothing has been sent and no appointment is reserved. Please contact the salon directly. (Salon owner: add a booking endpoint or WhatsApp number in the website settings.)");
  if (mode === "wa") {
    const formattedRows = rows.filter(r => r[1]).map(r => `• *${r[0]}:* ${r[1]}`).join("\n");
    const text = `💅 *New Appointment Request — NailSpot by Pinku*\n\n${formattedRows}\n\nPlease confirm availability. Thank you!`;
    const url = waLink(text); window.open(url, "_blank", "noopener");
    return say("One more step: press send", "Your booking request is opened in WhatsApp. Send the message to confirm your appointment with Pinku.", rows, el("a", {class:"btn", href:url, target:"_blank", rel:"noopener", text:"Open WhatsApp"}));
  }
  busy = true; submit.disabled = true; submit.textContent = "Booking…";
  try {
    // text/plain keeps this a "simple" request, which Google Apps Script accepts
    const r = await fetch(endpoint, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(d), signal:AbortSignal.timeout(20000)});
    const j = await r.json();
    if (r.ok && j.ok === true) {
      say("Your appointment is booked", j.reference ? "Keep your reference number for any changes." : "The salon has received your booking.", [["Reference", j.reference], ...rows]);
      form.reset(); markCard(); loadSlots();
    } else if (j.error === "slot_taken") { await loadSlots(); say("That time was just taken", "No booking was made. Choose another time."); }
    else say("Booking not made", "The booking system did not accept the request. Check your details or contact the salon.");
  } catch { say("We could not confirm your booking", "The connection failed, so we do not know whether it was saved. Please contact the salon before trying again."); }
  finally { busy = false; submit.disabled = false; submit.textContent = "Book my appointment"; }
});

/* ---------- navigation ---------- */
const menu = $("#menu"), nav = $("#nav");
const setMenu = on => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu"; };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.addEventListener("click", e => e.target.closest("a") && setMenu(false));
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });
const spy = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; $$("nav a").forEach(a => a.getAttribute("href") === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")); }), {rootMargin:"-45% 0px -50% 0px"});
$$("main > section").forEach(s => spy.observe(s));

/* ---------- reveals and counters ---------- */
$$("[data-split]").forEach(h => {
  const words = h.textContent.trim().split(/\s+/);
  h.setAttribute("aria-label", words.join(" ")); h.replaceChildren();
  words.forEach((w, i) => { h.append(el("span", {class:"w", "aria-hidden":"true"}, el("i", {style:`--i:${i}`, text:w})), " "); });
});
const story = $("#story"); const sw = story.textContent.trim().split(/\s+/);
story.replaceChildren(...sw.flatMap(w => [el("span", {text:w}), " "])); const spans = $$("span", story);
function count(n) { const to = +n.dataset.count, t0 = performance.now(); const step = t => { const k = clamp((t - t0) / 2200); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString("en-US"); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
const seen = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; seen.unobserve(e.target); if (e.target.dataset.count) { if (!still) count(e.target); } else e.target.classList.add("in"); }), {threshold:.15});
// clip-path hides .unveil from the observer, so watch each parent instead
const veil = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; veil.unobserve(e.target); $$(":scope > .unveil", e.target).forEach(n => n.classList.add("in")); }), {threshold:.08});
$$("[data-split],[data-count]").forEach(n => seen.observe(n));
$$(".unveil").forEach(n => veil.observe(n.parentElement));

/* ---------- shades ---------- */
const SHADES = [["Pinku Rose","#d4526e"],["Burgundy Kiss","#6e0f2b"],["Blush Milk","#eba9b4"],["Nude Silk","#c98d77"],["Cherry Gloss","#b30f2c"],["Mauve Dusk","#8e5468"]];
const hex = h => [1,3,5].map(i => parseInt(h.slice(i, i+2), 16) / 255);
let shade = hex(SHADES[0][1]), goal = shade.slice(), shadeName = SHADES[0][0];
SHADES.forEach(([n, c], i) => {
  const b = el("button", {type:"button", style:`--c:${c}`, "aria-label":n, "aria-pressed":i === 0});
  b.onclick = () => { goal = hex(c); shadeName = n; $("#shadeName").textContent = n; $$("#swatches button").forEach(x => x.setAttribute("aria-pressed", x === b)); document.documentElement.style.setProperty("--shade", c); wake(); };
  $("#swatches").append(b);
});
$("#shadeName").textContent = shadeName;
$("#wear").addEventListener("click", () => { const f = form.elements.note, line = "Shade: " + shadeName; f.value = (/^Shade: .*$/m.test(f.value) ? f.value.replace(/^Shade: .*$/m, line) : [f.value.trim(), line].filter(Boolean).join("\n")).slice(0, 500); });

/* ---------- 3D bottle (WebGL, no libraries) ---------- */
const canvas = $("#gl");
function make3D() {
  const gl = canvas.getContext("webgl", {antialias:true, alpha:true, premultipliedAlpha:true});
  if (!gl) return null;
  const VS = `attribute vec3 p,n;attribute vec2 uv;uniform mat4 M,P;varying vec3 vN,vW,vO;varying vec2 vU;
  void main(){vec4 w=M*vec4(p,1.);vW=w.xyz;vO=p;vU=uv;vN=mat3(M[0].xyz,M[1].xyz,M[2].xyz)*n;gl_Position=P*w;}`;
  const FS = `precision mediump float;varying vec3 vN,vW,vO;varying vec2 vU;uniform vec3 C,C2,eye;uniform float type,alpha,mode;uniform sampler2D label;
  float band(float x,float c,float w){return smoothstep(w,w*.35,abs(x-c));}
  vec3 env(vec3 r){float a=atan(r.x,r.z),y=r.y;
    vec3 c=mix(vec3(.45,.27,.26),vec3(.96,.86,.83),smoothstep(-.6,.25,y));c=mix(c,vec3(.78,.55,.58),smoothstep(.35,.9,y));
    float h=smoothstep(-.55,-.2,y)*smoothstep(.85,.45,y);
    c+=vec3(1.3,1.25,1.2)*band(a,-.75,.2)*h;c+=vec3(1.1,.95,.95)*band(a,1.15,.09)*h;c+=vec3(.7,.25,.35)*band(a,2.2,.5);
    c+=vec3(.9)*smoothstep(.82,.97,y);c-=vec3(.28,.22,.2)*band(a,.45,.22);c-=vec3(.2,.17,.16)*band(a,-1.6,.35);return max(c,0.);}
  void main(){
    vec3 N=normalize(vN),V=normalize(eye-vW);if(dot(N,V)<0.)N=-N;
    float nv=clamp(dot(N,V),0.,1.),f=pow(1.-nv,3.);vec3 R=reflect(-V,N),E=env(R);
    vec3 L=normalize(vec3(-.5,.7,.6)),H=normalize(L+V);float d=max(dot(N,L),0.),s=pow(max(dot(N,H),0.),90.);
    vec3 col;float a=1.;
    if(type<.5){
      float lum=dot(E,vec3(.33));
      a=clamp(.045+f*.62+max(lum-.9,0.)*.55,0.,.92);
      col=E*(.07+f*.65+max(lum-.9,0.)*.55)+vec3(s*.8)+vec3(.04,.015,.02);
      a=max(a,s*.8);
      if(vU.x>.5){vec4 t=texture2D(label,vec2(vO.x*sign(vO.z)/1.5+.5,.5-(vO.y+.36)/.95));col=mix(col,t.rgb*(.85+.3*d)+vec3(s*.4),t.a);a=mix(a,1.,t.a);}
    }else{
      vec3 base=C;float gloss=.09+f*.6,metal=0.;
      if(type>3.5&&type<4.5){
        vec2 u=vU;
        if(mode>.5&&mode<1.5)base=mix(C,C2,smoothstep(.0,.02,u.y-(.66+.2*(u.x-.5)*(u.x-.5)*4.*.5)));
        if(mode>1.5&&mode<2.5){base=mix(C,C2,.5+.5*sin(u.y*9.+u.x*5.+N.x*5.));metal=.75;}
        if(mode>2.5){vec2 g=fract(u*vec2(3.,5.))-.5;base=mix(C,C2,smoothstep(.2,.16,length(g)));}
      }
      if(type>2.5&&type<3.5)metal=1.;
      if(type>4.5)gloss=.18+f*.5;
      col=base*(.34+.66*d)*mix(.62,1.08,sqrt(nv));
      if(type>.5&&type<1.5)col+=base*.18*smoothstep(.2,-1.2,vO.y);
      col=mix(col,base*E*1.15,metal);
      col+=E*gloss*(type>1.5&&type<2.5?.75:.55)+vec3(s*.75)+vec3(.35,.08,.14)*f*.5;
    }
    float fade=mode<-.5?clamp(1.+(vW.y-C2.x)/C2.y,0.,1.)*alpha:alpha;
    if(type>5.5){float r=length(vU*2.-1.);float k=smoothstep(1.,0.,r)*.5;gl_FragColor=vec4(vec3(.2,.02,.07)*k,k);return;}
    gl_FragColor=vec4(col*(type<.5?min(a*1.5,1.):1.),a)*vec4(vec3(type<.5?1.:fade),fade);
  }`;
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const A = Object.fromEntries(["p","n","uv"].map(k => [k, gl.getAttribLocation(prog, k)]));
  const U = Object.fromEntries(["M","P","C","C2","eye","type","alpha","mode","label"].map(k => [k, gl.getUniformLocation(prog, k)]));

  /* mesh from a grid of points: fn(i, j) -> [x,y,z] */
  function grid(I, J, fn, wrap, uvf) {
    const P = [], data = [], idx = [];
    for (let i = 0; i < I; i++) for (let j = 0; j <= J; j++) P.push(fn(i, j));
    const at = (i, j) => P[clamp(i, 0, I-1) * (J+1) + (wrap ? (j + J) % J : clamp(j, 0, J))];
    for (let i = 0; i < I; i++) for (let j = 0; j <= J; j++) {
      const a = at(i+1, j), b = at(i-1, j), c = at(i, j+1), e = at(i, j-1);
      const u = [a[0]-b[0], a[1]-b[1], a[2]-b[2]], v = [c[0]-e[0], c[1]-e[1], c[2]-e[2]];
      let n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
      const l = Math.hypot(...n) || 1;
      data.push(...at(i, j), n[0]/l, n[1]/l, n[2]/l, ...(uvf ? uvf(i, j) : [j/J, i/(I-1)]));
    }
    for (let i = 0; i < I-1; i++) for (let j = 0; j < J; j++) { const a = i*(J+1)+j, b = a+1, c = a+J+1, d = c+1; idx.push(a, c, b, b, c, d); }
    const vb = gl.createBuffer(), ib = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return {vb, ib, n: idx.length};
  }
  /* rings: [y, halfWidth, halfDepth, squareness] */
  function lathe(rings, front) {
    const fine = [];
    for (let k = 0; k < rings.length - 1; k++) for (let s = 0; s < 4; s++) fine.push(rings[k].map((v, q) => mix(v, rings[k+1][q], s/4)));
    fine.push(rings[rings.length-1]);
    return grid(fine.length, 96, (i, j) => { const [y, w, d, n] = fine[i], t = j/96*Math.PI*2, c = Math.cos(t), s = Math.sin(t);
      return [w*Math.sign(c)*Math.pow(Math.abs(c), 2/n), y, d*Math.sign(s)*Math.pow(Math.abs(s), 2/n)]; }, true,
      front ? i => [fine[i][1] > .7 ? 1 : 0, 0] : null);
  }
  const glass = lathe([[-1.25,.001,.001,4],[-1.25,.7,.46,4.5],[-1.22,.82,.56,4.5],[-1.15,.88,.6,4.5],[-1,.9,.61,4.5],[-.5,.9,.61,4.5],[0,.9,.61,4.5],[.26,.89,.6,4.5],[.4,.84,.56,4],[.5,.7,.47,3.4],[.57,.5,.37,2.6],[.62,.36,.31,2],[.68,.31,.31,2],[.86,.31,.31,2]], true);
  const liquid = lathe([[-1.02,.001,.001,4],[-1.02,.65,.4,4],[-.98,.77,.49,4],[-.9,.8,.52,4.2],[-.4,.81,.52,4.2],[.2,.8,.51,4.2],[.34,.74,.47,3.8],[.42,.58,.38,3],[.45,.3,.22,2.4],[.46,.001,.001,2]]);
  const collar = lathe([[.78,.3,.3,2],[.78,.4,.4,2],[.8,.43,.43,2],[.92,.43,.43,2],[.94,.4,.4,2],[.95,.3,.3,2]]);
  const cap = lathe([[.94,.001,.001,4],[.94,.38,.38,4],[.97,.43,.43,4.4],[1.4,.41,.41,4.4],[2.08,.375,.375,4.4],[2.16,.35,.35,4],[2.2,.28,.28,3],[2.215,.001,.001,2]]);
  const stem = lathe([[-.32,.001,.001,2],[-.32,.045,.03,2],[.5,.045,.045,2],[1,.07,.07,2]]);
  const brush = lathe([[-.98,.001,.001,2.5],[-.96,.1,.025,2.5],[-.82,.15,.045,2.5],[-.55,.12,.05,2.4],[-.34,.065,.06,2],[-.3,.001,.001,2]]);
  const tip = grid(26, 18, (i, j) => {
    const v = i/25, u = j/18*2 - 1, y = v*1.0 - .5;
    const w = .235 * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (v - .38)/.62), 2)), .62) * (v < .14 ? .74 + .26*Math.sqrt(v/.14) : 1) + .001;
    return [u*w, y - (v < .1 ? (1-u*u)*(.1-v)*.5 : 0), .17*(1 - u*u*.9)*(w/.235) - .1*(v-.5)*(v-.5)];
  }, false);
  const quad = grid(2, 1, (i, j) => [j*2-1, i*2-1, 0], false);

  const tex = gl.createTexture();
  function paintLabel() {
    const c = el("canvas"); c.width = 1024; c.height = 640; const x = c.getContext("2d");
    const cs = getComputedStyle(document.documentElement);
    const serif = cs.getPropertyValue("--serif") || "Cormorant Garamond, serif";
    const sans = cs.getPropertyValue("--sans") || "Manrope, sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff8f2";
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = "high";

    const spaced = (t, y, size, fontFam, weight, gap, maxW) => {
      x.font = `${weight} ${size}px ${fontFam}`;
      const ws = [...t].map(ch => x.measureText(ch).width + gap);
      const total = ws.reduce((a, b) => a + b, -gap);
      const k = Math.min(1, maxW / total);
      x.save();
      x.translate(512 - total * k / 2, y);
      x.scale(k, 1);
      let px = 0;
      x.textAlign = "left";
      [...t].forEach((ch, i) => { x.fillText(ch, px, 0); px += ws[i]; });
      x.restore();
    };

    spaced("NailSpot", 224, 188, serif, "500", 14, 780);
    spaced("BY PINKU", 400, 84, sans, "600", 18, 640);
    x.fillRect(412, 488, 200, 6);

    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR],[gl.TEXTURE_MAG_FILTER, gl.LINEAR],[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  }
  paintLabel(); document.fonts?.ready.then(() => { paintLabel(); wake(); });
  addEventListener("load", () => setTimeout(() => { paintLabel(); wake(); }, 600));

  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3]; return o; };
  const I = () => new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  const T = (x, y, z) => { const m = I(); m[12] = x; m[13] = y; m[14] = z; return m; };
  const S = (x, y = x, z = x) => { const m = I(); m[0] = x; m[5] = y; m[10] = z; return m; };
  const rot = (axis, a) => { const m = I(), c = Math.cos(a), s = Math.sin(a), [p, q] = [[5,6],[10,8],[0,1]][axis].map(v => v);
    if (axis === 0) { m[5] = c; m[6] = s; m[9] = -s; m[10] = c; } else if (axis === 1) { m[0] = c; m[2] = -s; m[8] = s; m[10] = c; } else { m[0] = c; m[1] = s; m[4] = -s; m[5] = c; } return m; };
  const chain = (...m) => m.reduce(mul);
  function draw(mesh, M, type, color = [1,1,1], c2 = [0,0,0], mode = 0, alpha = 1) {
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vb);
    [["p",3,0],["n",3,12],["uv",2,24]].forEach(([k, s, o]) => { gl.enableVertexAttribArray(A[k]); gl.vertexAttribPointer(A[k], s, gl.FLOAT, false, 32, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ib);
    gl.uniformMatrix4fv(U.M, false, M); gl.uniform1f(U.type, type); gl.uniform3fv(U.C, color); gl.uniform3fv(U.C2, c2); gl.uniform1f(U.mode, mode); gl.uniform1f(U.alpha, alpha);
    gl.drawElements(gl.TRIANGLES, mesh.n, gl.UNSIGNED_SHORT, 0);
  }
  const NAILS = [[[.93,.74,.68],[1,.98,.95],1],[[.48,.04,.15],[0,0,0],0],[[.98,.93,.97],[.62,.47,.66],2],[[.96,.8,.82],[.55,.07,.2],3],[[.86,.42,.52],[0,0,0],0],[[.97,.85,.6],[.6,.4,.18],2]];
  const D = 11, FOV = .52, halfH = D * Math.tan(FOV/2);

  return function render(s) {
    const dpr = Math.min(devicePixelRatio || 1, 1.75), W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== Math.round(W*dpr) || canvas.height !== Math.round(H*dpr)) { canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height);
    const asp = W/H, f = 1/Math.tan(FOV/2), n = .1, far = 40;
    const P = new Float32Array([f/asp,0,0,0, 0,f,0,0, 0,0,(far+n)/(n-far),-1, 0,0,2*far*n/(n-far),0]);
    gl.uniformMatrix4fv(U.P, false, mul(P, T(0, 0, -D))); gl.uniform3f(U.eye, 0, 0, D); gl.uniform1i(U.label, 0);
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.depthMask(true);

    // fit the bottle into its on-screen box (cap lift needs extra headroom)
    const unit = 2*halfH/H, tall = 3.75 + s.lift*.7;
    const k = Math.min(s.box.h*unit/tall, s.box.w*unit/3.1);
    const cx = (s.box.x + s.box.w/2 - W/2)*unit, cy = (H/2 - s.box.y - s.box.h/2)*unit;
    const centre = .48 + s.lift*.35;
    const base = chain(T(cx, cy + Math.sin(s.t*.9)*.04*k, 0), S(k), rot(0, .06 + s.my*.16), rot(2, s.tilt), rot(1, s.mx*.3), T(0, -centre, 0));
    const spin = mul(base, rot(1, s.spin));
    const capM = chain(spin, T(0, s.lift*.95, 0));
    const floor = cy - centre*k - 1.25*k;
    const bottle = (m, cm, mode, alpha) => {
      const fadeInfo = [floor, .95*k, 0];
      draw(liquid, m, 1, s.color, fadeInfo, mode, alpha);
      draw(collar, m, 3, [.96,.77,.55], fadeInfo, mode, alpha);
      draw(cap, cm, 2, [.2,.025,.075], fadeInfo, mode, alpha);
    };
    // mirrored reflection under the bottle
    const mirror = chain(T(0, 2*floor, 0), S(1, -1, 1));
    bottle(mul(mirror, spin), mul(mirror, capM), -1, .22);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.depthMask(false); draw(quad, chain(T(cx, floor, 0), S(1.5*k, .17*k, 1)), 6); gl.depthMask(true);

    bottle(spin, capM, 0, 1);
    if (s.lift > .02) { draw(stem, capM, 5, [.93,.85,.84]); draw(brush, capM, 1, s.color); }
    NAILS.forEach(([c, c2, mode], i) => {
      const a = s.orbit + i/NAILS.length*Math.PI*2, h = [-.55,.75,-.05,1.3,.35,-.85][i] + Math.sin(s.t*1.1 + i*2)*.08 + .1;
      const m = chain(base, rot(2, -.13), T(Math.sin(a)*1.62, h, Math.cos(a)*1.62), rot(1, a*.6 + Math.sin(s.t*.7 + i)*.5), rot(2, Math.sin(i*4.2)*.7), S(.62));
      draw(tip, m, 4, c, c2, mode);
    });
    // glass: far side first, then near side
    gl.depthMask(false); gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.FRONT); draw(glass, spin, 0);
    gl.cullFace(gl.BACK); draw(glass, spin, 0);
    gl.depthMask(true);
  };
}
let render = null;
try { render = make3D(); } catch (err) { console.warn("3D unavailable:", err.message); }
function useFallback() {
  canvas.hidden = true; if ($("#fallback")) return;
  $("#stage").insertAdjacentHTML("beforeend", '<svg id="fallback" viewBox="0 0 200 360" role="img" aria-label="NailSpot by Pinku nail polish bottle"><rect x="62" y="6" width="76" height="140" rx="22" fill="#330814"/><rect x="58" y="142" width="84" height="22" rx="8" fill="#d8ac7c"/><rect x="20" y="164" width="160" height="186" rx="44" style="fill:var(--shade,#d4526e)"/><path d="M42 195q-8 60 2 125" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".6"/><text x="100" y="258" text-anchor="middle" fill="#fff6ec" font-size="32" font-family="serif" letter-spacing="1">NailSpot</text><text x="100" y="284" text-anchor="middle" fill="#fff6ec" font-size="15" font-family="serif" letter-spacing="4">BY PINKU</text></svg>');
}
if (!render) useFallback();
canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); render = null; useFallback(); });

/* ---------- scroll engine: one loop, eased toward the real scroll position ---------- */
const home = $("#home"), heroCopy = $("#heroCopy"), shades = $("#shades"), ghost = $("#ghost"), pin = $("#pin"), track = $("#track"), why = $("#why");
const lines = $$("h1 span"), floaters = $$(".floater"), pars = $$("[data-par]"), strips = $$(".strip"), cursor = $("#cursor");
let heroP = 0, mx = 0, my = 0, tmx = 0, tmy = 0, px = -100, py = -100, cxp = -100, cyp = -100, running = false, last_t = 0, dist = 0;
function measure() {
  const isMobile = innerWidth <= 820;
  const horizontal = !still && !isMobile && innerWidth > 900 && innerHeight >= 600;
  document.documentElement.classList.toggle("horizontal", horizontal);
  document.body.classList.toggle("horizontal", horizontal);
  const nsp = $(".nailspot-page");
  if (nsp) nsp.classList.toggle("horizontal", horizontal);
  if (horizontal) { dist = Math.max(0, track.scrollWidth - innerWidth); why.style.height = innerHeight + dist + "px"; }
  else { dist = 0; why.style.height = ""; track.style.transform = ""; }
  if (still || isMobile) home.style.height = "auto";
  else home.style.height = "300vh";

  // Pre-calculate document top positions to eliminate layout thrashing during scroll
  if (!still) {
    glides.forEach(g => { if (!g.e.hidden) g.top = docTop(g.e); });
    arches.forEach(a => { a._top = docTop(a); });
    if (bigNum) bigNum._top = docTop(bigNum);
    if (finaleTitle) finaleTitle._top = docTop(finaleTitle);
    panels.forEach(li => { li._top = docTop(li); });
  }

  wake();
}
/* glide: information slides in from the left or right as you scroll */
const GLIDES = [
  ["#about .h2",-1],["#story",-1],[".collage",1],
  [".claims>div",[-1,0,1]],
  ["#services .head .h2",-1],["#services .lead",1],["#cards>*","side"],["#svcNote",-1],
  ["#why .h2",-1],
  ["#gallery .head .h2",-1],["#gallery .lead",1],["#filters",-1],
  ["#book .intro",-1],["#form",1],
  ["#reviews .head .h2",-1],["#reviews .head .row",1],["#carousel>*",[1]],
  ["#contact .h2",-1],[".way",[-1,1]],[".visit .info>div",[-1]],["#map",1],
  [".rhyme span",[-1,1]],["#finale h3",-1],
  [".cols>div",[-1,-1,1,1]],[".tagline",1]
];
const glides = still ? [] : GLIDES.flatMap(([sel, dir]) => $$(sel).map((e, i) => ({e, i, dir, last:-1})));
const docTop = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };
const arches = $$("#trust,#book,#finale"), bigNum = $(".big"), finaleTitle = $("#finale h2"), panels = $$("li", track), bar = $("#progress");
function motion(vh) {
  const vw = document.documentElement.clientWidth, max = document.documentElement.scrollHeight - vh;
  bar.style.transform = `scaleX(${clamp(scrollY / Math.max(1, max))})`;
  glides.forEach(g => {
    const e = g.e; if (e.hidden) return;
    if (vw <= 820 && (e.id === "form" || e.tagName === "FORM" || (e.closest && e.closest("#book")))) {
      e.style.transform = "";
      e.style.opacity = "";
      return;
    }
    const top = (g.top != null ? g.top : docTop(e)) - scrollY;
    let k = clamp((vh - top) / (vh * .38)); if (scrollY >= max - 2) k = 1;
    if (e.contains(document.activeElement)) k = 1;
    k = 1 - Math.pow(1 - k, 3);
    if (Math.abs(k - g.last) < .001) return; g.last = k;
    let dir = Array.isArray(g.dir) ? g.dir[g.i % g.dir.length] : g.dir;
    if (dir === "side") dir = vw < 700 ? (g.i % 2 ? 1 : -1) : (e.offsetLeft + e.offsetWidth/2 < vw/2 ? -1 : 1);
    if (k > .999) { e.style.transform = e.style.opacity = ""; return; }
    const maxShift = vw <= 768 ? Math.min(vw * 0.25, 40) : Math.min(vw * .6, 520);
    const x = dir * (1 - k) * maxShift, y = dir ? 0 : (1 - k) * 110;
    e.style.transform = `perspective(1200px) translate3d(${x}px,${y}px,0) rotateY(${-dir * (1 - k) * 28}deg)`;
    e.style.opacity = clamp(k * 1.15);
  });
  arches.forEach(a => {
    if (vw <= 768) { a.style.borderRadius = "24px 24px 0 0"; return; }
    const k = clamp(((a._top != null ? a._top : docTop(a)) - scrollY) / vh);
    a.style.borderRadius = `${k*50}% ${k*50}% 0 0 / ${k*190}px ${k*190}px 0 0`;
  });
  const bk = clamp((vh - ((bigNum._top != null ? bigNum._top : docTop(bigNum)) - scrollY)) / (vh * .75)); bigNum.style.transform = `scale(${.45 + .55 * (1 - Math.pow(1 - bk, 3))})`;
  const fk = clamp((vh - ((finaleTitle._top != null ? finaleTitle._top : docTop(finaleTitle)) - scrollY)) / (vh * .7)); finaleTitle.style.transform = `perspective(900px) translateZ(${(1 - fk) * -520}px)`;
  if (!dist) {
    panels.forEach(li => {
      if (vw <= 820) { li.style.transform = ""; return; }
      const k = clamp((vh - ((li._top != null ? li._top : docTop(li)) - scrollY)) / (vh * .5)), d = panels.indexOf(li) % 2 ? 1 : -1;
      li.style.transform = k < 1 ? `translateX(${d * Math.pow(1 - k, 2) * 100}%)` : "";
    });
  } else {
    const trackLeft = track.getBoundingClientRect().left;
    panels.forEach(li => {
      const r = li.offsetLeft + li.offsetWidth/2 + trackLeft, c = clamp((r - vw/2) / vw, -1, 1);
      li.style.transform = `perspective(1200px) translateY(${Math.abs(c)*36}px) rotateY(${-c*34}deg)`;
    });
  }
}

/* Native wheel/touchpad scrolling + section navigation that aligns actual content below the fixed header. */
let wheelTo = null;
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const href = a.getAttribute("href");
  if (!href || href === "#") return;
  const t = $(href);
  if (!t) return;
  e.preventDefault();
  const headerH = $("header")?.getBoundingClientRect().height || 0;
  const sectionStyle = getComputedStyle(t);
  const contentInset = parseFloat(sectionStyle.paddingTop) || 0;
  const top = Math.max(0, t.getBoundingClientRect().top + window.scrollY + contentInset - headerH - 18);
  window.scrollTo({top, behavior: still ? "auto" : "smooth"});
  history.replaceState(null, "", href);
  if (href === "#about") {
    // The About section should open as a complete section, not with its story half-faded.
    spans.forEach(s => s.classList.add("on"));
    $$("#about .unveil").forEach(n => n.classList.add("in"));
  }
  if (a.classList.contains("skip")) {
    t.tabIndex = -1;
    setTimeout(() => t.focus({preventScroll:true}), still ? 0 : 450);
  }
}));
$$(".card").forEach(c => {
  c.addEventListener("pointermove", e => { if (still || e.pointerType !== "mouse") return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5; c.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y)*10}deg`; });
  c.addEventListener("pointerleave", () => c.style.rotate = "");
});
addEventListener("focusin", () => wake());
function boxFor(n, stageRect) { const r = n.getBoundingClientRect(); return {x:r.left - stageRect.left, y:r.top - stageRect.top, w:r.width, h:Math.max(r.height, 120)}; }
function frame(now) {
  running = false;
  const dt = Math.min((now - last_t) / 1000 || .016, .05); last_t = now;
  const vh = innerHeight, ease = still ? 1 : 1 - Math.exp(-dt*7);
  if (wheelTo !== null) {
    const next = mix(scrollY, wheelTo, 1 - Math.exp(-dt*8));
    const done = Math.abs(wheelTo - next) < 1.5;
    scrollTo({top: done ? wheelTo : next, behavior:"instant"});
    if (done) wheelTo = null; else wake();
  }
  $("header").classList.toggle("stuck", scrollY > 30);
  const hr = home.getBoundingClientRect();
  const target = still ? 0 : clamp(-hr.top / Math.max(1, hr.height - vh));
  heroP += (target - heroP) * ease;
  const p = heroP, heroOn = hr.bottom > 0;
  mx += (tmx - mx)*ease*.7; my += (tmy - my)*ease*.7;
  shade = shade.map((v, i) => v + (goal[i] - v)*Math.min(1, dt*6));

  if (heroOn) {
    const isMobile = innerWidth <= 820;
    if (isMobile) {
      lines.forEach((l) => (l.style.transform = "none"));
      heroCopy.style.opacity = "1";
      heroCopy.style.visibility = "visible";
      shades.style.opacity = "1";
      shades.style.visibility = "visible";
      ghost.style.transform = "none";
      $("#cue").style.opacity = "1";
      if (render) {
        const sr = $("#stage").getBoundingClientRect(), a = boxFor($("#boxA"), sr);
        const time = still ? 0 : now / 1000;
        render({t:time, box:a, color:shade, mx:0, my:0, lift: 0, spin: -.25 + time*.45, orbit: time*.28, tilt: -.05});
      }
    } else {
      const out = smooth(.04, .36, p), inn = smooth(.34, .52, p);
      lines.forEach((l, i) => l.style.transform = `translateX(${(i < 2 ? -1 : 1) * out * innerWidth * .22}px)`);
      heroCopy.style.opacity = 1 - out; heroCopy.style.visibility = out > .98 ? "hidden" : "visible";
      shades.style.opacity = still ? 0 : inn; shades.style.visibility = inn > .05 && !still ? "visible" : "hidden";
      ghost.style.transform = `translate(${8 - p*75}%,-50%)`;
      $("#cue").style.opacity = 1;
      floaters.forEach(f => f.style.transform = `translate(${mx*14*f.dataset.depth}px,${-p*vh*.35*f.dataset.depth + my*10}px)`);
      if (render) {
        const sr = $("#stage").getBoundingClientRect(), a = boxFor($("#boxA"), sr), b = boxFor($("#boxB"), sr), t = smooth(.08, .52, p);
        const box = {x:mix(a.x,b.x,t), y:mix(a.y,b.y,t), w:mix(a.w,b.w,t), h:mix(a.h,b.h,t)};
        const time = still ? 0 : now/1000;
        render({t:time, box, color:shade, mx, my, lift: smooth(.5,.68,p) - smooth(.86,.98,p), spin: -.25 + time*.45 + p*Math.PI*4, orbit: time*.28 + p*Math.PI*2, tilt: -.1 + Math.sin(p*Math.PI*2)*.16});
      }
    }
  }
  if (!still) {
    const n = spans.length, sr = story.getBoundingClientRect(), k = clamp((vh*.88 - sr.top) / (sr.height + vh*.33));
    spans.forEach((s, i) => s.classList.toggle("on", i < k*n));
    pars.forEach(e => { const r = e.parentElement.getBoundingClientRect(); e.style.translate = `0 ${(r.top + r.height/2 - vh/2) * e.dataset.par}px`; });
    const fr = $("#finale").getBoundingClientRect();
    if (fr.top < vh && fr.bottom > 0) rain.forEach((d, i) => d.style.transform = `translateY(${(fr.top - vh*.3) * (.08 + (i%4)*.07)}px) rotate(${fr.top*(i%2 ? .04 : -.04)}deg)`);
  }
  if (dist) { const r = why.getBoundingClientRect(); track.style.transform = `translate3d(${-clamp(-r.top/dist)*dist}px,0,0)`; }
  if (!still) motion(vh);
  cxp += (px - cxp)*.2; cyp += (py - cyp)*.2; cursor.style.transform = `translate(${cxp}px,${cyp}px)`;

  const settling = Math.abs(target - heroP) > .0005 || Math.abs(px - cxp) + Math.abs(py - cyp) > .5;
  if (!still && ((heroOn && render) || settling)) wake();
}
function wake() { if (!running && !document.hidden) { running = true; requestAnimationFrame(frame); } }
addEventListener("scroll", wake, {passive:true});
addEventListener("resize", measure);
addEventListener("load", measure);
document.addEventListener("visibilitychange", wake);
if (matchMedia("(pointer:fine)").matches && !still) addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  px = e.clientX; py = e.clientY; tmx = px/innerWidth*2 - 1; tmy = py/innerHeight*2 - 1; cursor.style.opacity = 1;
  cursor.classList.toggle("big-c", !!e.target.closest?.("a,button")); wake();
}, {passive:true});
document.addEventListener("pointerleave", () => cursor.style.opacity = 0);
// keyboard users can tab to a card that is still off to the side
track.addEventListener("focusin", wake);
measure(); document.fonts?.ready.then(measure);
})();

