import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";

const script = new URL("./check-upstream.ts", import.meta.url).pathname;

describe("upstream validator", () => {
  test("validates adopted source metadata and Renovate matching", () => {
    const result = spawnSync("bun", [script], { encoding: "utf8" });
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Upstream tracking valid: 2 adopted files");
  });
});
