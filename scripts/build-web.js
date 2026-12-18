import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const files = [
  ["index.html", "index.html"],
  ["src/main.js", "src/main.js"],
  ["src/styles.css", "src/styles.css"],
  ["src/lib/hosts.js", "src/lib/hosts.js"],
  ["src/fonts/geist-latin-wght-normal.woff2", "src/fonts/geist-latin-wght-normal.woff2"],
  ["src/fonts/jetbrains-mono-latin-wght-normal.woff2", "src/fonts/jetbrains-mono-latin-wght-normal.woff2"],
  ["src/fonts/LICENSE-geist.txt", "src/fonts/LICENSE-geist.txt"],
  ["src/fonts/LICENSE-jetbrains-mono.txt", "src/fonts/LICENSE-jetbrains-mono.txt"]
];

await rm(dist, { recursive: true, force: true });

for (const [source, target] of files) {
  const destination = join(dist, target);
  await mkdir(dirname(destination), { recursive: true });
  await cp(join(root, source), destination);
}
