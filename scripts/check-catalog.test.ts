import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";

const script = new URL("./check-catalog.ts", import.meta.url).pathname;

describe("catalog validator", () => {
  test("validates the source and generated index", () => {
    const result = spawnSync("bun", [script], { encoding: "utf8" });
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Catalog valid: 5 entries");
  });

  test("rejects stale generated documentation", async () => {
    const index = new URL("../docs/catalog.md", import.meta.url);
    const original = await Bun.file(index).text();
    try {
      await Bun.write(index, `${original}\n`);
      const result = spawnSync("bun", [script], { encoding: "utf8" });
      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain("docs/catalog.md is out of date");
    } finally {
      await Bun.write(index, original);
    }
  });
});
