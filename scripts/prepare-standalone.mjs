import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

const projectRoot = process.cwd();
const standaloneRoot = join(projectRoot, ".next", "standalone");

if (!existsSync(standaloneRoot)) {
  throw new Error("Standalone output not found. Run this script after next build.");
}

cpSync(join(projectRoot, "public"), join(standaloneRoot, "public"), {
  recursive: true,
});
cpSync(
  join(projectRoot, ".next", "static"),
  join(standaloneRoot, ".next", "static"),
  { recursive: true },
);

console.log("Standalone assets copied.");
