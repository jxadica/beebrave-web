/**
 * Production build.
 * Normal: plain `next build`.
 * With PRECOMPILE_CSS=1 (Hostinger): compile Tailwind first with its CLI and replace src/app/globals.css with the
 * compiled result (only inside the build environment), then run `next build` without the CSS loader.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit", shell: process.platform === "win32", env: process.env });

if (process.env.PRECOMPILE_CSS === "1") {
  const src = "src/app/globals.css";
  const backup = readFileSync(src, "utf8");
  run("npx", ["@tailwindcss/cli", "-i", src, "-o", "src/app/globals.compiled.css", "--minify"]);
  writeFileSync(src, readFileSync("src/app/globals.compiled.css", "utf8"));
  try {
    run("npx", ["next", "build"]);
  } finally {
    if (process.env.KEEP_COMPILED_CSS !== "1") writeFileSync(src, backup);
  }
} else {
  run("npx", ["next", "build"]);
}
