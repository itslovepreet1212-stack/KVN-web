/**
 * Placeholder report — prints every business fact that is still hidden
 * because it is unconfirmed or not supplied yet.
 *
 * Runs automatically before every build ("prebuild" in package.json), so
 * `npm run build` always shows what is missing.
 *
 * It walks the exports of content/site.ts and looks for objects made by
 * `fact()`: { value, confirmed, source }.
 */
import * as content from "../content/site.ts";

type FactLike = { value: unknown; confirmed: boolean; source: string };
type Row = { path: string; status: string };

function isFact(node: unknown): node is FactLike {
  return (
    typeof node === "object" &&
    node !== null &&
    "value" in node &&
    "confirmed" in node &&
    "source" in node
  );
}

function walk(node: unknown, path: string[], rows: Row[]) {
  if (isFact(node)) {
    const ready = node.confirmed && node.value !== null;
    rows.push({
      path: path.join("."),
      status: ready ? "ready" : "hidden",
      source: node.source,
    } as Row);
    return;
  }
  if (typeof node === "object" && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      walk(value, [...path, key], rows);
    }
  }
}

const rows: (Row & { source: string })[] = [];
for (const [name, exported] of Object.entries(content)) {
  walk(exported, [name], rows);
}

const hidden = rows.filter((row) => row.status === "hidden");

if (rows.length === 0) {
  console.warn("⚠ placeholder report: no facts found in content/site.ts");
} else {
  console.warn(
    `⚠ placeholder report: ${rows.length - hidden.length} ready, ${hidden.length} hidden until the owner confirms them.`,
  );
  for (const row of hidden) {
    console.warn(`  · ${row.path.padEnd(28)} ${row.source}`);
  }
}
