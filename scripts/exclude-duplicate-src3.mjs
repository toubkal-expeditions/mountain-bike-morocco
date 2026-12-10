import { access, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const configPath = path.join(projectRoot, "tsconfig.json");
const config = JSON.parse(await readFile(configPath, "utf8"));
const exclude = Array.isArray(config.exclude) ? config.exclude : [];

if (!exclude.includes("src 3")) {
  config.exclude = [...exclude, "src 3"];
  await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
}

try {
  await access(path.join(projectRoot, "src 3"));
  console.log('Added "src 3" to tsconfig.json excludes. The duplicate folder remains on disk and will not be type-checked.');
} catch {
  console.log('Added "src 3" to tsconfig.json excludes. That folder was not found, so no files were removed.');
}
