// RumahAnggaran — hand-in program (Node 22, standard library only).
// Copies app/ and screenshots/ from this repository into the output
// directory and writes the dossier buildDossier derives from them.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function copyTreeInto(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  for (const name of readdirSync(sourceDir)) {
    const from = join(sourceDir, name);
    const to = join(targetDir, name);
    const info = statSync(from);
    if (info.isDirectory()) {
      copyTreeInto(from, to);
    } else if (info.isFile()) {
      cpSync(from, to);
    }
  }
}

function main(): void {
  const out = outputDir();
  mkdirSync(out, { recursive: true });

  const appOut = join(out, "app");
  const shotsOut = join(out, "screenshots");
  if (existsSync(appOut)) rmSync(appOut, { recursive: true, force: true });
  if (existsSync(shotsOut)) rmSync(shotsOut, { recursive: true, force: true });

  copyTreeInto(join(REPO_ROOT, "app"), appOut);
  copyTreeInto(join(REPO_ROOT, "screenshots"), shotsOut);

  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(out, "dossier.json"), dossier);
}

main();
