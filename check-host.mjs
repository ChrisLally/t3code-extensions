import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Inherit the checkout's own module aliases, without loading the plugins' ambient stubs.
if (!process.argv[2]) throw new Error("Run pnpm check:host <path-to-frontend-checkout>");
const frontend = resolve(process.argv[2]);
const web = join(frontend, "apps/web");
const dir = mkdtempSync(join(tmpdir(), "t3-plugin-contracts-"));
try {
  const config = join(dir, "tsconfig.json");
  writeFileSync(
    config,
    JSON.stringify({
      extends: join(web, "tsconfig.json"),
      compilerOptions: { noEmit: true, rootDir: resolve(frontend, "/") },
      include: [
        join(import.meta.dirname, "host-contracts.ts"),
        join(import.meta.dirname, "plugins/plugin-manager/src/**/*"),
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
