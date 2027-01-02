import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Inherit the checkout's own module aliases, without loading the plugins' ambient stubs.
if (!process.argv[2]) throw new Error("Run pnpm check:host <path-to-frontend-checkout>");
const frontend = resolve(process.argv[2]);
const web = join(frontend, "apps/web");
// Plugins get these packages from the host. Setting `paths` drops the inherited ones, so add those back.
const inherited = JSON.parse(
  readFileSync(join(web, "tsconfig.json"), "utf8").replace(/^\s*\/\/.*$/gm, ""),
).compilerOptions.paths;
const paths = {
  ...Object.fromEntries(
    Object.entries(inherited).map(([id, targets]) => [id, targets.map((t) => join(web, t))]),
  ),
  "@effect/atom-react": [join(web, "node_modules/@effect/atom-react/dist/index.d.ts")],
  "effect/*": [join(web, "node_modules/effect/dist/*")],
  "@tanstack/react-router": [join(web, "node_modules/@tanstack/react-router/dist/esm/index.d.ts")],
  "@dnd-kit/*": [join(web, "node_modules/@dnd-kit/*")],
};
const dir = mkdtempSync(join(tmpdir(), "t3-plugin-contracts-"));
try {
  const config = join(dir, "tsconfig.json");
  writeFileSync(
    config,
    JSON.stringify({
      extends: join(web, "tsconfig.json"),
      compilerOptions: { noEmit: true, paths, rootDir: resolve(frontend, "/") },
      include: [
        join(import.meta.dirname, "host-contracts.ts"),
        join(import.meta.dirname, "plugins/plugin-manager/src/**/*"),
        join(import.meta.dirname, "plugins/source-control/src/**/*"),
        join(import.meta.dirname, "plugins/themes/src/entry.tsx"),
        join(web, "src/vite-env.d.ts"),
        join(web, "src/plugins/runtime.d.ts"),
        join(web, "src/markdown/wordsWasm.d.ts"),
      ],
    }),
  );
  execFileSync("pnpm", ["exec", "effect-tsgo", "tsrs", "--noEmit", "-p", config], {
    cwd: frontend,
    stdio: "inherit",
  });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
