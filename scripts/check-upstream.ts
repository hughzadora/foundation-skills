const upstream = await Bun.file("upstream.json").json();
const renovate = await Bun.file("renovate.json").json();
const manager = renovate.customManagers?.find((item: { customType?: string }) => item.customType === "regex");
if (!manager) throw new Error("Renovate regex manager is missing");

const adopted = upstream.catalogs?.adopted;
if (!Array.isArray(adopted) || adopted.length === 0) throw new Error("No adopted upstream files found");
const matches = manager.matchStrings?.join("\n") ?? "";
for (const source of adopted) {
  for (const key of ["repo", "path", "ref", "sha", "license"]) {
    if (typeof source[key] !== "string" || source[key].length === 0) {
      throw new Error(`Adopted upstream entry is missing ${key}: ${JSON.stringify(source)}`);
    }
  }
  if (!/^[a-f0-9]{40}$/.test(source.sha)) throw new Error(`Invalid source SHA for ${source.repo}`);
  if (!Array.isArray(source.usedIn) || source.usedIn.length === 0) throw new Error(`Missing usedIn for ${source.repo}`);
  if (source.ref === "main" && !matches.includes(source.repo)) {
    throw new Error(`Renovate does not watch adopted main ref: ${source.repo}`);
  }
}
console.log(`Upstream tracking valid: ${adopted.length} adopted files`);
