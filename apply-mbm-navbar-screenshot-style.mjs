import fs from "node:fs";
import path from "node:path";

const cssPath = path.join(process.cwd(), "src/app/globals.css");
const headerPath = path.join(process.cwd(), "src/components/Header.tsx");
const marker = "/* MOUNTAIN BIKE MOROCCO NAVBAR SCREENSHOT STYLE START */";

if (!fs.existsSync(cssPath) || !fs.existsSync(headerPath)) {
  console.error("Run this script from the mountain-biking-morocco project root; src/app/globals.css and src/components/Header.tsx must exist.");
  process.exit(1);
}

const currentCss = fs.readFileSync(cssPath, "utf8");
let currentHeader = fs.readFileSync(headerPath, "utf8");
let headerChanged = false;

if (!currentHeader.includes('import { usePathname } from "next/navigation";')) {
  const imports = 'import { useEffect, useState } from "react";';
  if (!currentHeader.includes(imports)) {
    console.error("Header.tsx does not match the expected current header; no files changed.");
    process.exit(1);
  }
  currentHeader = currentHeader.replace(imports, `${imports}\nimport { usePathname } from "next/navigation";`);
  headerChanged = true;
}

if (!currentHeader.includes("const pathname = usePathname();")) {
  const headerDeclaration = "export default function Header() {";
  if (!currentHeader.includes(headerDeclaration)) {
    console.error("Could not safely locate the Header component; no files changed.");
    process.exit(1);
  }
  currentHeader = currentHeader.replace(headerDeclaration, `${headerDeclaration}\n  const pathname = usePathname();`);
  headerChanged = true;
}

const homeLink = '<Link href="/" className="premium-nav-link nav-link" onClick={closeMenus}>';
const activeHomeLink = '<Link href="/" className="premium-nav-link nav-link" aria-current={pathname === "/" ? "page" : undefined} onClick={closeMenus}>';
if (!currentHeader.includes(activeHomeLink)) {
  if (!currentHeader.includes(homeLink)) {
    console.error("Could not safely identify the existing Home link; no files changed.");
    process.exit(1);
  }
  currentHeader = currentHeader.replace(homeLink, activeHomeLink);
  headerChanged = true;
}

if (currentCss.includes(marker)) {
  if (headerChanged) fs.writeFileSync(headerPath, currentHeader, "utf8");
  console.log(headerChanged ? "Home active-state styling repaired; navbar CSS was already installed." : "Navbar screenshot styling is already installed; no files changed.");
  process.exit(0);
}

const navbarCss = `

${marker}
/* Keeps the existing Mountain Bike Morocco logo, labels and destinations. */
.site-header.premium-header {
  position: relative;
  z-index: 1000;
  width: 100%;
  background: #fffefa;
  color: #123e30;
  border-bottom: 1px solid #eee8dc;
}

.premium-header-inner {
  width: min(1920px, calc(100% - clamp(38px, 8vw, 160px)));
  min-height: clamp(88px, 6.55vw, 134px);
  gap: clamp(16px, 2vw, 38px);
}

.premium-logo img {
  width: clamp(220px, 16.2vw, 330px);
  height: clamp(68px, 4.1vw, 84px);
  object-fit: contain;
  object-position: left center;
}

.premium-desktop-nav {
  justify-content: center;
  gap: clamp(12px, 1.55vw, 32px);
}

.premium-nav-link,
.premium-nav-trigger {
  min-height: 52px;
  color: #123e30;
  font-size: clamp(14px, 0.98vw, 20px);
  font-weight: 700;
  letter-spacing: -0.015em;
}

.premium-nav-link::after,
.premium-nav-trigger::after {
  bottom: 2px;
  height: 3px;
  background: #e8ad26;
}

.premium-nav-link:hover,
.premium-nav-trigger:hover,
.premium-nav-item.is-open > .premium-nav-trigger {
  color: #8f641c;
}

.premium-header-cta {
  min-width: clamp(205px, 14vw, 288px);
  min-height: clamp(54px, 3.7vw, 76px);
  gap: clamp(12px, 1vw, 20px);
  padding: 0 clamp(22px, 1.8vw, 36px);
  border: 0;
  border-radius: 999px;
  background: #f8b632;
  color: #173c31;
  font-size: clamp(15px, 1.02vw, 21px);
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.2;
  text-transform: none;
  box-shadow: none;
}

.premium-header-cta:hover {
  border-color: transparent;
  background: #ffc84c;
  color: #173c31;
  transform: translateY(-1px);
}

.premium-header-cta > span:last-child {
  color: #173c31;
  font-size: clamp(19px, 1.25vw, 26px);
  line-height: 1;
}

.premium-mega-menu {
  border-color: #eee8dc;
  border-radius: 0 0 16px 16px;
  box-shadow: 0 20px 48px rgba(19, 45, 36, 0.15);
}

@media (max-width: 1180px) and (min-width: 961px) {
  .premium-header-inner {
    width: calc(100% - 44px);
    min-height: 84px;
    gap: 16px;
  }

  .premium-logo img {
    width: 205px;
    height: 62px;
  }

  .premium-desktop-nav {
    gap: 12px;
  }

  .premium-nav-link,
  .premium-nav-trigger {
    font-size: 13px;
  }

  .premium-header-cta {
    min-width: 176px;
    min-height: 52px;
    padding-inline: 18px;
    font-size: 13px;
  }
}

@media (max-width: 960px) {
  .premium-header-inner {
    width: calc(100% - 36px);
    min-height: 76px;
    gap: 15px;
  }

  .premium-logo img {
    width: 160px;
    height: 56px;
  }

  .premium-desktop-nav,
  .premium-header-inner > .premium-header-cta {
    display: none;
  }

  .premium-mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 480px) {
  .premium-header-inner {
    width: calc(100% - 30px);
    min-height: 70px;
  }

  .premium-logo img {
    width: 142px;
    height: 50px;
  }
}
/* MOUNTAIN BIKE MOROCCO NAVBAR SCREENSHOT STYLE END */
`;

fs.writeFileSync(cssPath, `${currentCss.trimEnd()}${navbarCss}\n`, "utf8");
if (headerChanged) fs.writeFileSync(headerPath, currentHeader, "utf8");
console.log("Navbar screenshot styling added. Existing menu text and links were left unchanged.");
