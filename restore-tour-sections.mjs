#!/usr/bin/env node

import { access, copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const tripRoot = path.join(root, 'src/app/cycling-trips/trip');
const cssPath = path.join(root, 'src/app/globals.css');
const priorBackup = path.join(root, 'tour-reference-backup');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const safetyBackup = path.join(root, 'tour-section-fix-backup', stamp);

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

async function collectPages(dir) {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) pages.push(...await collectPages(file));
    else if (entry.name === 'page.tsx') pages.push(file);
  }
  return pages;
}

function removeMarkedBlock(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  if (from < 0 || to < 0) return source;
  return `${source.slice(0, from).trimEnd()}\n${source.slice(to + end.length).trimStart()}`;
}

if (!(await exists(tripRoot)) || !(await exists(cssPath))) {
  console.error('Run this file from the mountain-biking-morocco project root.');
  process.exit(1);
}

const pages = await collectPages(tripRoot);
const changes = [];
let routeCards = 0;
let quickAndGlance = 0;
let itineraryTables = 0;

for (const file of pages) {
  const original = await readFile(file, 'utf8');
  let updated = original;

  const routePattern = /\s*\{\s*\/\*\s*TOUR REFERENCE ROUTE MAP\s*\*\/\s*\}\s*<aside\b[\s\S]*?<\/aside>/;
  if (routePattern.test(updated)) {
    updated = updated.replace(routePattern, '');
    routeCards += 1;
  }

  const quickPattern = /\s*\{\s*\/\*\s*TOUR REFERENCE QUICK ANSWER\s*\*\/\s*\}\s*<section className="at-quick-answer">[\s\S]*?<\/section>\s*<section className="at-glance-section">[\s\S]*?<\/section>/;
  if (quickPattern.test(updated)) {
    updated = updated.replace(quickPattern, '');
    quickAndGlance += 1;
  }

  const summaryPattern = /\s*\{\s*\/\*\s*TOUR REFERENCE ITINERARY SUMMARY\s*\*\/\s*\}\s*<section className="at-itinerary-overview">[\s\S]*?<\/section>/;
  if (summaryPattern.test(updated)) {
    updated = updated.replace(summaryPattern, '');
    itineraryTables += 1;
  }

  if (updated !== original) changes.push([file, updated]);
}

let cssOriginal = await readFile(cssPath, 'utf8');
let cssUpdated = cssOriginal;
let cssAction = 'No generated tour CSS block found';
const savedCss = path.join(priorBackup, 'src/app/globals.css');

if (await exists(savedCss)) {
  cssUpdated = await readFile(savedCss, 'utf8');
  cssAction = 'Restored the stylesheet saved before the earlier tour update';
} else {
  cssUpdated = removeMarkedBlock(
    cssUpdated,
    '/* BEGIN: Screenshot-matched tour layout */',
    '/* END: Screenshot-matched tour layout */',
  );
  cssUpdated = removeMarkedBlock(
    cssUpdated,
    '/* BEGIN: Morocco cycling tour reference style */',
    '/* END: Morocco cycling tour reference style */',
  );
  const appendedStyle = '/* Mountain Bike Morocco tour detail visual system */';
  const appendedAt = cssUpdated.indexOf(appendedStyle);
  if (appendedAt >= 0) cssUpdated = `${cssUpdated.slice(0, appendedAt).trimEnd()}\n`;
  if (cssUpdated !== cssOriginal) cssAction = 'Removed the generated tour-style overrides';
}

if (!changes.length && cssUpdated === cssOriginal) {
  console.log(`Checked ${pages.length} tour pages. No earlier tour-layout additions were found.`);
  process.exit(0);
}

await mkdir(path.join(safetyBackup, 'src/app'), { recursive: true });
await copyFile(cssPath, path.join(safetyBackup, 'src/app/globals.css'));
for (const [file] of changes) {
  const relative = path.relative(root, file);
  const backup = path.join(safetyBackup, relative);
  await mkdir(path.dirname(backup), { recursive: true });
  await copyFile(file, backup);
}

for (const [file, updated] of changes) await writeFile(file, updated, 'utf8');
if (cssUpdated !== cssOriginal) await writeFile(cssPath, cssUpdated, 'utf8');

console.log(`Removed the added route map from ${routeCards} tour pages.`);
console.log(`Removed Quick Answer and At a glance from ${quickAndGlance} tour pages.`);
console.log(`Removed the duplicate itinerary summary table from ${itineraryTables} tour pages.`);
console.log(cssAction + '.');
console.log(`Backed up changed files to ${path.relative(root, safetyBackup)}.`);
