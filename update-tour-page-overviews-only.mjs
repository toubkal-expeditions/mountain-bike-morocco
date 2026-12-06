#!/usr/bin/env node

import { access, copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const tripRoot = path.join(root, 'src/app/cycling-trips/trip');
const cssPath = path.join(root, 'src/app/globals.css');
const savedCss = path.join(root, 'tour-reference-backup/src/app/globals.css');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupRoot = path.join(root, 'tour-overview-backup', stamp);

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

async function collectPages(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await collectPages(file));
    else if (entry.name === 'page.tsx') files.push(file);
  }
  return files;
}

function cleanJsx(value) {
  return value
    .replace(/\{[^{}]*\}/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function routeTitles(source) {
  const start = source.indexOf('const itinerary = [');
  if (start < 0) return [];
  const end = source.indexOf('];', start);
  if (end < 0) return [];
  return [...source.slice(start, end).matchAll(/\btitle:\s*["']([^"']+)["']/g)]
    .map((match) => cleanJsx(match[1]))
    .filter(Boolean);
}

function stageNames(source) {
  const titles = routeTitles(source).slice(0, 4);
  if (!titles.length) return '';
  return titles.length === 1
    ? titles[0]
    : `${titles.slice(0, -1).join(', ')} and ${titles.at(-1)}`;
}

function appendHeroDescription(source) {
  const match = source.match(/<p className="at-hero-description">([\s\S]*?)<\/p>/);
  const stages = stageNames(source);
  if (!match || !stages) return [source, false];
  const extra = `The planned stages connect ${stages}. The itinerary below sets out the day-by-day riding plan and practical details.`;
  const current = cleanJsx(match[1]);
  if (current.includes(extra)) return [source, false];
  const replacement = `<p className="at-hero-description">${match[1].trim()} ${extra}</p>`;
  return [source.replace(match[0], replacement), true];
}

function appendOverviewDescription(source) {
  const sectionStart = source.indexOf('className="at-summary-section"');
  if (sectionStart < 0) return [source, false];
  const sectionEnd = source.indexOf('className="at-itinerary-section"', sectionStart);
  const end = sectionEnd < 0 ? source.indexOf('</main>', sectionStart) : sectionEnd;
  const overview = source.slice(sectionStart, end < 0 ? undefined : end);
  const stages = stageNames(source);
  if (!stages) return [source, false];
  const extra = `The day-by-day plan links ${stages}, with the route and practical details explained for each stage.`;
  if (cleanJsx(overview).includes(extra)) return [source, false];
  const matches = [...overview.matchAll(/<p className="at-copy">([\s\S]*?)<\/p>/g)];
  const last = matches.at(-1);
  if (!last) return [source, false];
  const absoluteStart = sectionStart + last.index;
  const absoluteEnd = absoluteStart + last[0].length;
  const replacement = `<p className="at-copy">${last[1].trim()} ${extra}</p>`;
  return [source.slice(0, absoluteStart) + replacement + source.slice(absoluteEnd), true];
}

function removeEarlierInsertedSections(source) {
  let updated = source;
  let removed = 0;
  const patterns = [
    /\s*\{\s*\/\*\s*TOUR REFERENCE ROUTE MAP\s*\*\/\s*\}\s*<aside\b[\s\S]*?<\/aside>/,
    /\s*\{\s*\/\*\s*TOUR REFERENCE QUICK ANSWER\s*\*\/\s*\}\s*<section className="at-quick-answer">[\s\S]*?<\/section>\s*<section className="at-glance-section">[\s\S]*?<\/section>/,
    /\s*\{\s*\/\*\s*TOUR REFERENCE ITINERARY SUMMARY\s*\*\/\s*\}\s*<section className="at-itinerary-overview">[\s\S]*?<\/section>/,
  ];
  for (const pattern of patterns) {
    if (pattern.test(updated)) {
      updated = updated.replace(pattern, '');
      removed += 1;
    }
  }
  return [updated, removed];
}

function removeGeneratedCss(css) {
  let updated = css;
  for (const [start, end] of [
    ['/* BEGIN: Screenshot-matched tour layout */', '/* END: Screenshot-matched tour layout */'],
    ['/* BEGIN: Morocco cycling tour reference style */', '/* END: Morocco cycling tour reference style */'],
    ['/* BEGIN: Complete tour section redesign */', '/* END: Complete tour section redesign */'],
  ]) {
    const from = updated.indexOf(start);
    const to = updated.indexOf(end, from + start.length);
    if (from >= 0 && to >= 0) updated = `${updated.slice(0, from).trimEnd()}\n${updated.slice(to + end.length).trimStart()}`;
  }
  const appendedStyle = '/* Mountain Bike Morocco tour detail visual system */';
  const appendedAt = updated.indexOf(appendedStyle);
  if (appendedAt >= 0) updated = `${updated.slice(0, appendedAt).trimEnd()}\n`;
  return updated;
}

if (!(await exists(tripRoot)) || !(await exists(cssPath))) {
  console.error('Run this file from the mountain-biking-morocco project root.');
  process.exit(1);
}

const pages = await collectPages(tripRoot);
const changes = [];
let heroCount = 0;
let overviewCount = 0;
let removedCount = 0;

for (const file of pages) {
  const original = await readFile(file, 'utf8');
  let updated = original;
  let changed;
  let removed;
  [updated, removed] = removeEarlierInsertedSections(updated);
  removedCount += removed;
  [updated, changed] = appendHeroDescription(updated);
  if (changed) heroCount += 1;
  [updated, changed] = appendOverviewDescription(updated);
  if (changed) overviewCount += 1;
  if (updated !== original) changes.push([file, updated]);
}

const cssOriginal = await readFile(cssPath, 'utf8');
let cssUpdated = cssOriginal;
let cssAction = 'No generated tour-style block found';
if (await exists(savedCss)) {
  cssUpdated = await readFile(savedCss, 'utf8');
  if (cssUpdated !== cssOriginal) cssAction = 'Restored the saved pre-update stylesheet';
} else {
  cssUpdated = removeGeneratedCss(cssOriginal);
  if (cssUpdated !== cssOriginal) cssAction = 'Removed the earlier generated tour-style overrides';
}

if (!changes.length && cssUpdated === cssOriginal) {
  console.log(`Checked ${pages.length} tour pages. No eligible hero/overview descriptions or earlier injected panels were found.`);
  console.log('Tour-card descriptions were not changed.');
  process.exit(0);
}

await mkdir(path.join(backupRoot, 'src/app'), { recursive: true });
await copyFile(cssPath, path.join(backupRoot, 'src/app/globals.css'));
for (const [file] of changes) {
  const backup = path.join(backupRoot, path.relative(root, file));
  await mkdir(path.dirname(backup), { recursive: true });
  await copyFile(file, backup);
}
for (const [file, updated] of changes) await writeFile(file, updated, 'utf8');
if (cssUpdated !== cssOriginal) await writeFile(cssPath, cssUpdated, 'utf8');

console.log(`Updated text on ${changes.length} tour pages out of ${pages.length}.`);
console.log(`Expanded ${heroCount} hero descriptions and ${overviewCount} overview descriptions.`);
console.log(`Removed ${removedCount} earlier injected route, Quick Answer/At a glance, or itinerary-summary blocks.`);
console.log('Tour-card descriptions were left unchanged.');
console.log(cssAction + '.');
console.log(`Backed up changed files to ${path.relative(root, backupRoot)}.`);
console.log('Page-specific SEO meta descriptions remain intact and concise.');
