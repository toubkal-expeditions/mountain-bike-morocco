import { readFile, appendFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const stylesheetPath = path.join(root, "src/app/globals.css");
const patchPath = path.join(root, "premium-faq-styles.css");
const marker = "/* Site-wide premium FAQ treatment: tours, listings, events, articles and home. */";

let stylesheet;
let faqStyles;

try {
  [stylesheet, faqStyles] = await Promise.all([
    readFile(stylesheetPath, "utf8"),
    readFile(patchPath, "utf8"),
  ]);
} catch (error) {
  console.error("Could not find src/app/globals.css or premium-faq-styles.css. Run this command from your project root after extracting the ZIP.");
  process.exit(1);
}

if (stylesheet.includes(marker)) {
  console.log("Premium FAQ styling is already installed; no files changed.");
  process.exit(0);
}

await appendFile(stylesheetPath, `\n\n${faqStyles.trim()}\n`, "utf8");
console.log("Premium FAQ styling added to src/app/globals.css for tour, event, category, homepage, Italian and journal FAQ sections.");
