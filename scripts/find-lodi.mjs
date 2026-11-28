/**
 * One-off helper: find where Lodi, CA sits on public/map/us-map-dark.svg.
 *
 * The Wikimedia blank US map uses an Albers conic projection. We cannot
 * invert it analytically here, so we:
 *   1. flatten the California path (full SVG path parser),
 *   2. calibrate lon/lat -> pixels using California's extreme points
 *      (N border 42.0°N, S tip 32.53°N, W 124.41°W, E 114.13°W),
 *   3. project Lodi (38.134°N, 121.274°W),
 *   4. verify the result falls INSIDE the California polygon.
 *
 * Run: node scripts/find-lodi.mjs
 */
import { readFileSync } from "node:fs";

const svg = readFileSync(new URL("../public/map/us-map-dark.svg", import.meta.url), "utf8");
const match = svg.match(/<path class="ca" d="([^"]+)"/);
if (!match) throw new Error("California path not found");

/* --- minimal path parser: supports M/m L/l H/h V/v Z/z and their --- */
/* --- comma/space separated coordinate pairs (all this file uses) --- */
function flatten(d) {
  const tokens = d.match(/[MmLlHhVvZz]|-?\d*\.?\d+(?:e-?\d+)?/g);
  const pts = [];
  let i = 0;
  let cmd = "";
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  const num = () => parseFloat(tokens[i++]);

  while (i < tokens.length) {
    if (/[MmLlHhVvZz]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "Z" || cmd === "z") {
      x = sx;
      y = sy;
      continue;
    }
    const lower = cmd.toLowerCase();
    const rel = cmd === lower;
    if (lower === "m" || lower === "l") {
      let nx = num();
      let ny = num();
      if (rel) {
        nx += x;
        ny += y;
      }
      x = nx;
      y = ny;
      if (lower === "m") {
        sx = x;
        sy = y;
      }
    } else if (lower === "h") {
      let nx = num();
      if (rel) nx += x;
      x = nx;
    } else if (lower === "v") {
      let ny = num();
      if (rel) ny += y;
      y = ny;
    } else {
      throw new Error(`unsupported command: ${cmd}`);
    }
    pts.push([x, y]);
  }
  return pts;
}

const poly = flatten(match[1]);
const xs = poly.map((p) => p[0]);
const ys = poly.map((p) => p[1]);
const bbox = {
  xMin: Math.min(...xs),
  xMax: Math.max(...xs),
  yMin: Math.min(...ys),
  yMax: Math.max(...ys),
};

/* California extremes (degrees) -> pixel calibration points */
const LAT_N = 42.0;
const LAT_S = 32.53;
const LON_W = -124.41;
const LON_E = -114.13;

// Lodi, CA — coordinates from the public record's city.
const LODI = { lat: 38.134, lon: -121.274 };

const px = bbox.xMin + ((LODI.lon - LON_W) / (LON_E - LON_W)) * (bbox.xMax - bbox.xMin);
const py = bbox.yMin + ((LAT_N - LODI.lat) / (LAT_N - LAT_S)) * (bbox.yMax - bbox.yMin);

/* point-in-polygon (ray casting) */
function inside(point, vs) {
  const [x, y] = point;
  let hit = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const [xi, yi] = vs[i];
    const [xj, yj] = vs[j];
    const inter = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (inter) hit = !hit;
  }
  return hit;
}

console.log("CA bbox:", bbox);
console.log(`Lodi estimate: x=${px.toFixed(1)}, y=${py.toFixed(1)}`);
console.log("Inside California:", inside([px, py], poly));
