import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const catalogPath = resolve("catalog.json");
const indexPath = resolve("docs/catalog.md");
const catalog = await Bun.file(catalogPath).json();

if (catalog.schemaVersion !== 1 || !Array.isArray(catalog.entries)) {
  throw new Error("catalog.json must have schemaVersion 1 and an entries array");
}

const ids = new Set<string>();
for (const entry of catalog.entries) {
  for (const key of ["id", "name", "purpose", "url", "status"]) {
    if (typeof entry[key] !== "string" || entry[key].length === 0) {
      throw new Error(`Catalog entry is missing ${key}: ${JSON.stringify(entry)}`);
    }
  }
  if (!["principle", "framework", "tool"].includes(entry.type)) {
    throw new Error(`Unsupported catalog type: ${entry.type}`);
  }
  if (!/^https:\/\//.test(entry.url)) {
    throw new Error(`Catalog URL must use HTTPS: ${entry.url}`);
  }
  if (ids.has(entry.id)) throw new Error(`Duplicate catalog id: ${entry.id}`);
  ids.add(entry.id);
  if (!Array.isArray(entry.usedIn) || entry.usedIn.length === 0) {
    throw new Error(`Catalog entry ${entry.id} needs at least one usedIn path`);
  }
  for (const path of entry.usedIn) {
    if (path.includes("*")) {
      const [directoryPart, filePart] = path.split("/*/");
      const directory = resolve(directoryPart);
      if (!existsSync(directory)) throw new Error(`Catalog path does not exist: ${path}`);
      const matches = Array.from(new Bun.Glob(`*/${filePart}`).scanSync(directory));
      if (matches.length === 0) throw new Error(`Catalog pattern has no matches: ${path}`);
    } else if (!existsSync(resolve(path))) {
      throw new Error(`Catalog path does not exist: ${path}`);
    }
  }
}

const types = ["principle", "framework", "tool"] as const;
const lines = [
  "<!-- Generated from catalog.json by scripts/check-catalog.ts; do not edit. -->",
  "",
  "# Engineering principles, frameworks, and tools",
  "",
];
for (const type of types) {
  const entries = catalog.entries.filter((entry: { type: string }) => entry.type === type);
  if (entries.length === 0) continue;
  lines.push(`## ${type[0].toUpperCase()}${type.slice(1)}`, "");
  lines.push("| Name | Purpose | Status | Upstream | Used in |", "| --- | --- | --- | --- | --- |");
  for (const entry of entries) {
    const paths = entry.usedIn.map((path: string) => `\`${path}\``).join(", ");
    lines.push(`| ${entry.name} | ${entry.purpose} | ${entry.status} | [source](${entry.url}) | ${paths} |`);
  }
  lines.push("");
}
const generated = lines.join("\n");
if (process.argv.includes("--write")) {
  await Bun.write(indexPath, generated);
} else if ((await Bun.file(indexPath).text()) !== generated) {
  throw new Error("docs/catalog.md is out of date; run bun run catalog:write");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  console.log(`Catalog valid: ${catalog.entries.length} entries`);
}
