import fs from "node:fs";
import path from "node:path";

const cssPath = path.join(process.cwd(), "src/app/globals.css");
const marker = "/* MOUNTAIN BIKE MOROCCO NAVBAR STICKY COMPACT V3 START */";

if (!fs.existsSync(cssPath)) {
  console.error("Cannot find src/app/globals.css. Run this script from your mountain-biking-morocco project root.");
  process.exit(1);
}

const currentCss = fs.readFileSync(cssPath, "utf8");
if (currentCss.includes(marker)) {
  console.log("Sticky compact navbar update is already installed; no files changed.");
  process.exit(0);
}

const overrides = `

${marker}
html body header.site-header.premium-header {
  position: sticky !important;
  top: 0 !important;
  z-index: 10000 !important;
}

html body header.site-header.premium-header .premium-header-inner > .premium-header-cta {
  flex: 0 0 auto;
  width: clamp(170px, 12vw, 250px) !important;
  min-width: 0 !important;
  max-width: 250px !important;
  min-height: clamp(46px, 3.25vw, 66px) !important;
  height: clamp(46px, 3.25vw, 66px) !important;
  padding: 0 clamp(17px, 1.3vw, 27px) !important;
  gap: 12px !important;
  border-radius: 999px !important;
  font-size: clamp(13px, 0.94vw, 19px) !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

html body header.site-header.premium-header .premium-header-inner > .premium-header-cta > span:last-child {
  font-size: clamp(18px, 1.2vw, 24px) !important;
}
/* MOUNTAIN BIKE MOROCCO NAVBAR STICKY COMPACT V3 END */
`;

fs.writeFileSync(cssPath, `${currentCss.trimEnd()}${overrides}\n`, "utf8");
console.log("Navbar is now sticky and its Plan Your Trip button is smaller. No menu text or links changed.");
