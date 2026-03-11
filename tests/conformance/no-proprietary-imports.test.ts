import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const rootDir = path.resolve(__dirname, "../..");

const walk = (dir: string, output: string[] = []): string[] => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, output);
    } else if (entry.isFile() && (fullPath.endsWith(".ts") || fullPath.endsWith(".json"))) {
      output.push(fullPath);
    }
  }
  return output;
};

const forbiddenPatterns = [
  /from\s+["']packages\/database["']/,
  /require\(["']packages\/database["']\)/,
  /from\s+["']@prisma\/client["']/,
  /require\(["']@prisma\/client["']\)/,
  /from\s+["']apps\/scm["']/,
  /from\s+["']apps\/admin["']/,
  /from\s+["']apps\/api["']/,
  /require\(["']apps\/scm["']\)/,
  /require\(["']apps\/admin["']\)/,
  /require\(["']apps\/api["']\)/,
  /from\s+["']\.\.\/\.\.\/apps\//,
  /require\(["']\.\.\/\.\.\/apps\//
];

describe("oss boundary checks", () => {
  it("contains no proprietary imports in ts/json files", () => {
    const files = walk(rootDir).filter(
      (file) => !file.endsWith("no-proprietary-imports.test.ts")
    );

    const violations: string[] = [];

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      for (const pattern of forbiddenPatterns) {
        if (pattern.test(content)) {
          violations.push(`${path.relative(rootDir, file)} matches ${pattern}`);
          break;
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
