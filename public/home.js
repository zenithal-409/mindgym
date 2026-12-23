/* ============================================================
   THE MIND GYM — home page: interactive brain map
   ============================================================ */
(function () {
  "use strict";
  const { esc } = window;

  const ZONES = {
    learning: { d: "M 118 208 C 160 184 226 190 264 218 C 300 244 312 282 292 304 C 264 328 210 328 170 306 C 134 288 112 250 118 208 Z", label: "Learning", lx: 194, ly: 258 },
    focus: { d: "M 14 106 C 58 50 122 24 174 30 C 196 74 200 136 182 192 C 158 234 110 252 60 248 C 24 214 8 156 14 106 Z", label: "Focus", lx: 96, ly: 142 },
    memory: { d: "M 170 18 C 250 2 328 22 368 68 C 386 100 376 140 346 158 C 298 178 228 172 180 142 C 150 112 146 56 170 18 Z", label: "Memory", lx: 274, ly: 92 },
    processing: { d: "M 352 56 C 406 76 450 130 454 182 C 456 222 434 250 402 256 C 374 258 350 238 344 208 C 336 170 338 116 352 56 Z", label: "Processing", lx: 398, ly: 160 },
    emotional: { d: "M 188 154 C 230 134 288 140 318 168 C 346 192 342 228 314 246 C 278 262 228 250 202 222 C 178 200 170 172 188 154 Z", label: "Emotion", lx: 252, ly: 198 },
    social: { d: "M 268 240 C 306 226 352 234 374 260 C 398 286 404 316 388 338 C 362 358 314 358 286 334 C 262 312 250 272 268 240 Z", label: "Social", lx: 330, ly: 294 },
    grit: { d: "M 296 266 C 344 246 408 264 428 302 C 440 336 416 368 372 374 C 328 380 288 358 278 320 C 272 296 280 278 296 266 Z", label: "Grit", lx: 352, ly: 330 },
  };

  const BRAIN_SHAPES = [
    "M 84 238 C 46 218 34 172 52 134 C 68 88 108 52 166 34 C 224 16 296 20 354 50 C 400 74 434 116 444 164 C 452 202 438 236 408 254 C 386 267 360 266 340 256 C 310 280 266 290 224 282 C 184 286 144 276 116 258 C 104 250 94 244 84 238 Z",
    "M 340 252 C 372 244 410 262 420 292 C 428 320 404 344 372 348 C 342 351 316 334 312 306 C 309 284 320 262 340 252 Z",
    "M 268 276 C 288 272 306 282 312 300 C 320 326 312 354 292 368 C 278 376 260 370 256 354 C 250 330 252 300 268 276 Z",
  ];

  const BRAIN_FOLDS = [
    "M 112 88 q 20 -16 46 -10",
    "M 228 56 q 26 -12 52 0",
    "M 366 96 q 18 8 26 26",
    "M 122 186 q 22 -12 44 -4",
    "M 252 122 q 20 -10 40 -2",
    "M 352 204 q 16 6 22 20",
    "M 170 268 q 18 10 38 10",
    "M 206 46 q 12 -6 26 -4",
  ];

  const jumpToGroup = (id) => { location.href = "gym.html#group-" + id; };

  const g = document.getElementById("brain-zones");
  const labels = document.getElementById("brain-labels");
  const order = ["learning", "focus", "memory", "processing", "social", "grit", "emotional"];
  const svgTag = "http://www.w3.org/2000/svg";
  const svg = g.ownerSVGElement;

  /* coherent brain silhouette: cerebrum + cerebellum + brainstem */
  const defs = document.createElementNS(svgTag, "defs");
  defs.innerHTML = `<clipPath id="home-brain-clip">${BRAIN_SHAPES.map((d) => `<path d="${d}"/>`).join("")}</clipPath>`;
  svg.insertBefore(defs, svg.firstChild);

  const outline = document.createElementNS(svgTag, "g");
  outline.setAttribute("class", "brain-outline");
  BRAIN_SHAPES.forEach((d) => {
    const p = document.createElementNS(svgTag, "path");
    p.setAttribute("d", d);
    outline.appendChild(p);
  });
  svg.insertBefore(outline, g);
  g.setAttribute("clip-path", "url(#home-brain-clip)");

  const folds = document.createElementNS(svgTag, "g");
  folds.setAttribute("class", "brain-folds");
  folds.setAttribute("clip-path", "url(#home-brain-clip)");
  folds.setAttribute("aria-hidden", "true");
  BRAIN_FOLDS.forEach((d) => {
    const p = document.createElementNS(svgTag, "path");
    p.setAttribute("d", d);
    folds.appendChild(p);
  });
  svg.insertBefore(folds, labels);

  order.forEach((zid) => {
    const z = ZONES[zid];
    const grp = GROUPS.find((x) => x.id === zid);
    const node = document.createElementNS(svgTag, "g");
    node.setAttribute("class", "zone");
    node.setAttribute("tabindex", "0");
    node.setAttribute("role", "link");
    node.setAttribute("aria-label", grp.name + " — open training");
    node.dataset.zone = zid;
    const mk = (d) => {
      const p = document.createElementNS(svgTag, "path");
      p.setAttribute("d", d);
      p.style.fill = `color-mix(in srgb, ${grp.color} 58%, #f4efe5)`;
      return p;
    };
    node.appendChild(mk(z.d));
    if (z.stem) node.appendChild(mk(z.stem));

    const label = document.createElementNS(svgTag, "text");
    label.setAttribute("x", z.lx);
    label.setAttribute("y", z.ly);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("dominant-baseline", "middle");
    label.setAttribute("class", "zone-text");
    label.textContent = z.label;
    labels.appendChild(label);

    const on = () => node.classList.add("active");
    const off = () => node.classList.remove("active");
    node.addEventListener("mouseenter", on);
    node.addEventListener("mouseleave", off);
    node.addEventListener("focus", on);
    node.addEventListener("blur", off);
    node.addEventListener("click", () => jumpToGroup(zid));
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); jumpToGroup(zid); }
    });
    g.appendChild(node);
  });

  const legend = document.getElementById("map-legend");
  GROUPS.forEach((grp) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "legend-btn";
    b.innerHTML = `<span class="legend-dot" style="background:${grp.color}"></span>${esc(grp.name)}`;
    b.addEventListener("click", () => jumpToGroup(grp.id));
    legend.appendChild(b);
  });
})();
