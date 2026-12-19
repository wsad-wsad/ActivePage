// Import-direction guard: UI → Interface → Agent → Engine, all → shared,
// shared → nothing from the chain.
// Any upward or shared→chain specifier is reported with file + specifier.
import { describe, it, expect } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const repo_root = resolve(import.meta.dir, "..");
const packages_root = join(repo_root, "packages");

// Package name → workspace package names it may import (self and external
// dependencies are always allowed; a package missing from this map that
// imports across a boundary is a violation).
const allowed_imports: Record<string, string[]> = {
  "@active-page/ui": ["@active-page/interface", "@active-page/shared"],
  "@active-page/interface": ["@active-page/agent", "@active-page/engine", "@active-page/shared"],
  "@active-page/agent": ["@active-page/engine", "@active-page/shared"],
  "@active-page/engine": ["@active-page/shared"],
  "@active-page/shared": [],
};

type PackageInfo = { name: string; dir: string };
type Violation = { file: string; specifier: string; reason: string };

const packages: PackageInfo[] = [];
for (const entry of readdirSync(packages_root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = join(packages_root, entry.name);
  const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as {
    name: string;
  };
  packages.push({ name: manifest.name, dir });
}

// Source files: packages/*/**/*.ts minus test and declaration files.
const source_files: string[] = [];
const pending_dirs = [packages_root];
while (pending_dirs.length > 0) {
  const dir = pending_dirs.pop();
  if (dir === undefined) break;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      pending_dirs.push(full);
    } else if (
      entry.name.endsWith(".ts") &&
      !entry.name.endsWith(".test.ts") &&
      !entry.name.endsWith(".d.ts")
    ) {
      source_files.push(full);
    }
  }
}

function packageOf(full_path: string): PackageInfo | undefined {
  return packages.find(
    (pkg) => full_path === pkg.dir || full_path.startsWith(pkg.dir + sep),
  );
}

// Specifiers from import/export-from clauses, comments stripped so prose
// cannot look like an import.
function importSpecifiers(source: string): string[] {
  const without_comments = source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  const specifiers: string[] = [];
  const pattern = /\b(?:from|import)\s*["']([^"']+)["']/g;
  for (const match of without_comments.matchAll(pattern)) {
    if (match[1] !== undefined) specifiers.push(match[1]);
  }
  return specifiers;
}

function checkSpecifier(
  absolute_file: string,
  own: PackageInfo,
  specifier: string,
): Violation | undefined {
  const file = relative(repo_root, absolute_file);
  let target_name: string;
  if (specifier.startsWith("@active-page/")) {
    target_name = specifier.split("/").slice(0, 2).join("/");
    if (!packages.some((pkg) => pkg.name === target_name)) {
      return { file, specifier, reason: "unknown workspace package" };
    }
  } else if (specifier.startsWith(".")) {
    const target = packageOf(resolve(dirname(absolute_file), specifier));
    if (target === undefined) {
      return { file, specifier, reason: "relative import leaves the workspace packages" };
    }
    target_name = target.name;
  } else {
    return undefined; // external dependency (zod, bun:test, node:*)
  }
  if (target_name === own.name) return undefined; // within one package
  const allowed = allowed_imports[own.name];
  if (allowed === undefined) {
    return { file, specifier, reason: `no import rules for ${own.name}` };
  }
  if (allowed.includes(target_name)) return undefined;
  return {
    file,
    specifier,
    reason: `${own.name} must not import ${target_name}`,
  };
}

describe("import direction", () => {
  it("allows only UI → Interface → Agent → Engine → shared", () => {
    const violations: Violation[] = [];
    for (const file of source_files) {
      const own = packageOf(file);
      if (own === undefined) throw new Error(`not under a package: ${file}`);
      const source = readFileSync(file, "utf8");
      for (const specifier of importSpecifiers(source)) {
        const violation = checkSpecifier(file, own, specifier);
        if (violation !== undefined) violations.push(violation);
      }
    }
    // The walk must actually see sources, or this guard would pass vacuously.
    expect(source_files.length).toBeGreaterThan(0);
    expect(violations.map((v) => `${v.file} -> ${v.specifier}: ${v.reason}`)).toEqual([]);
  });
});
