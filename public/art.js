// Product pictures drawn as inline SVG, so the shop needs no image files.
// artSvg(shape, seed) returns markup; colours come from the tile's --hue (see ".art" in styles.css).
// To add a shape: add a function to SHAPES that returns SVG drawn on a 200 x 240 canvas, standing on y = 198.
const LEAF = "M0 0C-24-14-24-52 0-72 24-52 24-14 0 0Z";
const BLADE = "M0 0C-12-30-10-84 0-118 10-84 12-30 0 0Z";
const FROND = "M0 0C-2-50-30-88-68-96-42-74-16-44 0 0Z";
const BASE = [100, 146]; // where stems meet the plant pot

const path = (d, tone, transform = "") => `<path class="a-${tone}" d="${d}"${transform && ` transform="${transform}"`}/>`;
const rect = (x, y, w, h, r, tone) => `<rect class="a-${tone}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const circle = (x, y, r, tone) => `<circle class="a-${tone}" cx="${x}" cy="${y}" r="${r}"/>`;

// A small plant pot with a rim and a shaded side.
const planter = (dy = 0) => `<g transform="translate(0 ${dy})">${path("M76 152h48l-6 46H82z", "pop")}${path("M100 152h24l-6 46h-18z", "shade")}${rect(70, 141, 60, 14, 4, "pop-lite")}</g>`;

// Leaves fanned out from one point. Each leaf is [angle, size, tone, stem length, flip].
const spray = (shape, leaves, [x, y] = BASE) =>
  leaves.map(([angle, size, tone, stem = 0, flip = 1]) =>
    `<g transform="translate(${x} ${y}) rotate(${angle * flip})">${stem ? path(`M0 0V-${stem}`, "stem") : ""}${path(shape, tone, `translate(0 -${stem}) scale(${size * flip} ${size})`)}</g>`).join("");

// One upright stem with pairs of small leaves.
const stem = (angle, height, tone) => {
  let leaves = "";
  for (let y = 22; y < height; y += 17) leaves += `<ellipse class="a-${tone}" cx="-11" cy="-${y}" rx="11" ry="5.5" transform="rotate(28 0 -${y})"/><ellipse class="a-${tone}" cx="11" cy="-${y}" rx="11" ry="5.5" transform="rotate(-28 0 -${y})"/>`;
  return `<g transform="translate(${BASE}) rotate(${angle})">${path(`M0 0V-${height}`, "stem")}${leaves}<ellipse class="a-${tone}" cx="0" cy="-${height + 8}" rx="5.5" ry="11"/></g>`;
};

const SHAPES = {
  leaf: () => spray(LEAF, [[-62, 0.8, "deep", 22], [62, 0.8, "deep", 20], [-30, 1, "main", 26], [32, 0.95, "lite", 30], [0, 1.1, "main", 34]]) + planter(),
  blades: () => spray(BLADE, [[-22, 0.78, "deep"], [19, 0.86, "lite"], [-8, 1.02, "main"], [6, 0.8, "deep"]]) + planter(),
  fronds: () => spray(FROND, [[-24, 0.72, "deep"], [-24, 0.72, "deep", 0, -1], [6, 0.95, "main"], [6, 0.9, "lite", 0, -1], [36, 0.95, "main"], [36, 0.86, "deep", 0, -1]]) + planter(),
  sprig: () => stem(-24, 78, "deep") + stem(22, 84, "lite") + stem(-2, 104, "main") + planter(),
  vine: () => path("M100 0 76 94M100 0l24 94", "line") +
    path("M84 100C60 110 54 140 62 172M116 100c26 10 30 38 22 62M100 100c5 20-3 40 1 62", "stem") +
    [[71, 114, -115, "main"], [58, 136, 110, "lite"], [57, 156, -150, "deep"], [62, 174, 170, "main"], [131, 112, 115, "lite"], [143, 136, -105, "main"], [138, 164, 175, "deep"], [102, 126, 120, "deep"], [100, 146, -120, "main"], [101, 164, 180, "lite"]]
      .map(([x, y, angle, tone]) => path(LEAF, tone, `translate(${x} ${y}) rotate(${angle}) scale(.36)`)).join("") + planter(-48),
  pot: () => rect(62, 192, 76, 9, 4.5, "deep") + path("M60 116h80l-11 78H71z", "main") + path("M100 116h40l-11 78h-29z", "shade") + rect(54, 100, 92, 20, 5, "lite"),
  bowl: () => rect(72, 190, 56, 9, 4.5, "deep") + path("M54 124h92c0 42-18 70-46 70s-46-28-46-70z", "main") + path("M100 124h46c0 42-18 70-46 70z", "shade") + rect(50, 114, 100, 14, 7, "lite") + path("M68 140c2 18 8 30 17 38", "glint"),
  bottle: () => path("M90 62h20v26c14 8 22 20 22 36v62a12 12 0 0 1-12 12H80a12 12 0 0 1-12-12v-62c0-16 8-28 22-36z", "main") + path("M100 62h10v26c14 8 22 20 22 36v62a12 12 0 0 1-12 12h-20z", "shade") + rect(87, 48, 26, 16, 4, "pop") + rect(76, 132, 48, 38, 4, "pale"),
  box: () => rect(56, 108, 88, 90, 4, "main") + path("M100 108h44v90h-44z", "shade") + rect(50, 94, 100, 20, 4, "lite") + rect(93, 94, 14, 104, 0, "pop") + path("M100 94C86 70 70 76 76 86s16 8 24 8c8 0 18 2 24-8s-10-16-24 8z", "pop-lite"),
  shapes: () => circle(82, 150, 48, "main") + path("M102 198v-66a34 34 0 0 1 68 0v66z", "lite") + circle(118, 84, 20, "pop"),
};

// Three wall decorations; the seed picks one so neighbouring tiles differ.
const BACKS = [path("M38 198V112a62 62 0 0 1 124 0v86z", "back"), circle(100, 112, 76, "back"), circle(136, 82, 50, "back") + circle(52, 150, 16, "back")];

function hash(text) {
  let n = 7;
  for (const ch of String(text)) n = (n * 31 + ch.codePointAt(0)) % 9973;
  return n;
}

export function artSvg(shape, seed = "") {
  const n = hash(seed);
  const back = `<g${n % 2 ? ` transform="translate(200 0) scale(-1 1)"` : ""}>${BACKS[n % BACKS.length]}</g>`;
  const draw = SHAPES[shape] ?? SHAPES.shapes;
  return `<svg viewBox="0 0 200 240" aria-hidden="true" focusable="false">${back}<ellipse class="a-shadow" cx="100" cy="199" rx="50" ry="5"/>${draw()}</svg>`;
}
