// LEAVE ALONE. Product pictures drawn as inline SVG, so a shop needs no image files.
// A product picks a drawing by name with `art: "..."` in content.js and colours it with `color` and `color2`.
// Canvas is 200 x 240 and objects stand on y = 198. Fill tones: main, deep, lite (from color), two, two-deep
// (from color2), pale, ink, flame, shade. Stroke tones start with "s-". The colours are set in styles.css (".art").
const path = (d, tone, more = "") => `<path class="a-${tone}" d="${d}"${more}/>`;
const rect = (x, y, w, h, r, tone) => `<rect class="a-${tone}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const circle = (x, y, r, tone) => `<circle class="a-${tone}" cx="${x}" cy="${y}" r="${r}"/>`;
const oval = (x, y, rx, ry, tone) => `<ellipse class="a-${tone}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const line = (d, tone, width) => `<path class="a-s-${tone}" d="${d}" stroke-width="${width}"/>`;

const LEAF = "M0 0C-24-14-24-52 0-72 24-52 24-14 0 0Z";
const leaves = [[-62, 0.8, "deep", 22], [62, 0.8, "deep", 20], [-30, 1, "main", 26], [32, 0.95, "lite", 30], [0, 1.1, "main", 34]]
  .map(([turn, size, tone, stem]) => `<g transform="translate(100 146) rotate(${turn})">${line(`M0 0V-${stem}`, "deep", 3)}${path(LEAF, tone, ` transform="translate(0 -${stem}) scale(${size})"`)}</g>`).join("");

const DRAWINGS = {
  shoe: () => `<g transform="translate(-10 -19.8) scale(1.1)">` + rect(20, 178, 166, 20, 10, "two") + path("M28 182V128c0-8 6-12 12-12h8c4 0 7 2 9 7 4 9 14 13 26 11l15-17c3-3 7-4 10-1l46 40c17 6 30 11 30 23v3z", "main") +
    path("M28 182v-48c9 0 15 2 19 9 5 12 6 25 3 39z", "deep") + path("M146 152c20 7 38 12 38 27v3h-48c0-12 3-22 10-30z", "lite") +
    path("M60 176c30-5 54-17 74-33l7 8c-19 16-45 27-79 31z", "two") + line("M104 128l-9 10M115 137l-9 10M126 147l-9 10", "two", 4) + "</g>",
  shirt: () => path("M72 70 32 94l16 30 20-10v84h64v-84l20 10 16-30-40-24c-6 12-16 16-28 16s-22-4-28-16z", "main") + path("M100 86v112h32v-84l20 10 16-30-40-24c-6 12-16 16-28 16z", "shade") +
    path("M72 70c6 12 16 16 28 16s22-4 28-16l-9-5c-4 8-10 11-19 11s-15-3-19-11z", "deep") + circle(100, 128, 15, "two"),
  hat: () => path("M46 192c0-42 24-68 58-68s54 26 54 68z", "main") + path("M104 124c32 0 54 26 54 68h-40c0-30-4-52-14-68z", "shade") +
    path("M136 180c26-3 52 2 60 12 2 3 0 6-4 6h-56z", "deep") + rect(46, 186, 112, 12, 3, "two") + circle(104, 123, 6, "two"),
  bag: () => line("M76 114c0-50 48-50 48 0", "deep", 7) + path("M54 110h92l8 88H46z", "main") + path("M100 110h46l8 88h-54z", "shade") + rect(82, 138, 36, 28, 3, "two"),
  ring: () => `<circle class="a-s-main" cx="100" cy="158" r="34" stroke-width="10"/>` + path("M100 92l20 18-20 24-20-24z", "two") + path("M100 92l20 18-20 24z", "shade") + path("M88 110h24l-12-18z", "pale"),
  candle: () => rect(60, 116, 80, 82, 9, "main") + path("M100 116h31a9 9 0 0 1 9 9v64a9 9 0 0 1-9 9h-31z", "shade") + oval(100, 119, 37, 6, "pale") + rect(73, 142, 54, 34, 3, "two") +
    line("M100 118v-12", "ink", 3) + path("M100 70c9 11 12 17 12 23a12 12 0 0 1-24 0c0-6 3-12 12-23z", "flame") + path("M100 86c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10z", "pale") + line("M70 130v52", "glint", 4),
  jar: () => rect(56, 110, 88, 88, 16, "main") + path("M100 110h28a16 16 0 0 1 16 16v56a16 16 0 0 1-16 16h-28z", "shade") + rect(62, 90, 76, 24, 6, "two-deep") + rect(62, 90, 76, 9, 4, "two") +
    rect(70, 134, 60, 40, 4, "pale") + line("M80 148h40M80 160h26", "main", 4),
  bottle: () => path("M90 62h20v26c14 8 22 20 22 36v62a12 12 0 0 1-12 12H80a12 12 0 0 1-12-12v-62c0-16 8-28 22-36z", "main") + path("M100 62h10v26c14 8 22 20 22 36v62a12 12 0 0 1-12 12h-20z", "shade") +
    rect(87, 46, 26, 18, 4, "two-deep") + rect(68, 132, 64, 38, 0, "two") + line("M78 118v70", "glint", 4),
  can: () => rect(66, 96, 68, 102, 10, "main") + path("M100 96h24a10 10 0 0 1 10 10v82a10 10 0 0 1-10 10h-24z", "shade") + rect(72, 88, 56, 12, 5, "pale") + rect(66, 126, 68, 36, 0, "two") + circle(100, 144, 10, "main"),
  mug: () => line("M134 134h8a17 17 0 0 1 0 38h-8", "deep", 11) + rect(56, 114, 80, 84, 11, "main") + path("M96 114h29a11 11 0 0 1 11 11v62a11 11 0 0 1-11 11H96z", "shade") + rect(56, 140, 80, 14, 0, "two") +
    line("M84 100c-6-8 6-12 0-20M106 100c-6-8 6-12 0-20", "pale", 4),
  bowl: () => rect(72, 190, 56, 8, 4, "deep") + path("M52 124h96c0 42-20 70-48 70s-48-28-48-70z", "main") + path("M100 124h48c0 42-20 70-48 70z", "shade") + rect(48, 114, 104, 14, 7, "two") + line("M68 140c2 18 8 30 17 38", "glint", 5),
  plant: () => leaves + path("M76 152h48l-6 46H82z", "two-deep") + path("M100 152h24l-6 46h-18z", "shade") + rect(70, 141, 60, 14, 4, "two"),
  book: () => rect(56, 88, 88, 110, 5, "main") + rect(70, 186, 74, 7, 0, "pale") + rect(56, 88, 14, 110, 0, "deep") + rect(84, 108, 46, 30, 2, "two") + line("M84 152h46M84 164h30", "lite", 4),
  frame: () => rect(48, 62, 104, 136, 3, "ink") + rect(57, 71, 86, 118, 0, "pale") + circle(116, 108, 18, "two") + path("M57 189v-36l24-26 26 24 14-12 22 22v28z", "main") + path("M57 189v-14l30-18 26 14 30-10v28z", "deep"),
  box: () => rect(54, 108, 92, 90, 4, "main") + path("M100 108h46v90h-46z", "shade") + rect(48, 94, 104, 20, 4, "lite") + rect(93, 94, 14, 104, 0, "two") + path("M100 94C86 70 70 76 76 86s16 8 24 8c8 0 18 2 24-8s-10-16-24 8z", "two-deep"),
  bar: () => rect(40, 146, 120, 52, 12, "main") + path("M100 146h48a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-48z", "shade") + rect(72, 146, 56, 52, 0, "two") + line("M84 166h32M84 178h20", "main", 4) + line("M52 158h10", "glint", 4),
  device: () => rect(64, 70, 72, 128, 13, "ink") + rect(70, 78, 60, 112, 8, "main") + path("M70 150l60-46v78a8 8 0 0 1-8 8H78a8 8 0 0 1-8-8z", "lite") + circle(100, 122, 14, "two") + rect(90, 82, 20, 5, 2.5, "ink"),
  blob: () => circle(82, 150, 48, "main") + path("M102 198v-66a34 34 0 0 1 68 0v66z", "lite") + circle(118, 84, 20, "two"),
};

// Three backdrops are drawn behind every object; styles.css shows the one the look asks for with --tile.
const BACKDROPS = path("M30 198V104a70 70 0 0 1 140 0v94z", "b-arch") + `<circle class="a-b-spot" cx="100" cy="122" r="86"/>` + `<rect class="a-b-shelf" x="-900" y="198" width="2000" height="900"/>`;

export function artSvg(name) {
  const draw = DRAWINGS[name] ?? DRAWINGS.blob;
  return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${BACKDROPS}<g class="a-obj"><ellipse class="a-shadow" cx="100" cy="199" rx="56" ry="5"/>${draw()}</g></svg>`;
}
