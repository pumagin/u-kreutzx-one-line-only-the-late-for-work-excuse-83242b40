import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = process.cwd();
const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = !env ? join(ROOT, "out") : isAbsolute(env) ? env : resolve(ROOT, env);
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
writeFileSync(
  join(out, "entry.txt"),
  "Sorry I'm late \u2014 my neighbour's parrot learned my alarm sound and has been snoozing it since 6 a.m.",
  "utf8",
);
