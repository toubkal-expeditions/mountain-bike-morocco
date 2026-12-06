#!/usr/bin/env node

import { access, copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const tripRoot = path.join(root, 'src/app/cycling-trips/trip');
const cssPath = path.join(root, 'src/app/globals.css');
const savedCss = path.join(root, 'tour-reference-backup/src/app/globals.css');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupRoot = path.join(root, 'tour-description-backup', stamp);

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

function wordCount(value) {
  return cleanJsx(value).split(/\s+/).filter(Boolean).length;
}

function overviewParagraphs(source) {
  const start = source.indexOf('className="at-summary-section"');
  if (start < 0) return [];
  const itinerary = source.indexOf('className="at-itinerary-section"', start);
  const end = itinerary < 0 ? source.indexOf('</main>', start) : itinerary;
  const block = source.slice(start, end < 0 ? undefined : end);
  return [...block.matchAll(/<p className="at-copy">([\s\S]*?)<\/p>/g)]
    .map((match) => cleanJsx(match[1]))
    .filter((text) => wordCount(text) >= 8);
}

function heroDescription(source) {
  const match = source.match(/<p className="at-hero-description">([\s\S]*?)<\/p>/);
  return match ? cleanJsx(match[1]) : '';
}

function routeTitles(source) {
  const start = source.indexOf('const itinerary = [');
  if (start < 0) return [];
  const end = source.indexOf('];', start);
  if (end < 0) return [];
  const block = source.slice(start, end);
  return [...block.matchAll(/\btitle:\s*["']([^"']+)["']/g)]
    .map((match) => cleanJsx(match[1]))
    .filter(Boolean);
}

function routeSentence(source, type) {
  const titles = routeTitles(source).slice(0, 4);
  if (!titles.length) return '';
  const stops = titles.length === 1
    ? titles[0]
    : `${titles.slice(0, -1).join(', ')} and ${titles.at(-1)}`;
  return type === 'hero'
    ? `The planned stages connect ${stops}. The itinerary below sets out the day-by-day riding plan and practical details.`
    : `The day-by-day plan links ${stops}, with each stage described in the itinerary below.`;
}

function addToHero(source) {
  const match = source.match(/<p className="at-hero-description">([\s\S]*?)<\/p>/);
  if (!match) return [source, false];
  const current = cleanJsx(match[1]);
  const extra = routeSentence(source, 'hero');
  if (!extra || current.includes(extra) || wordCount(current) >= 55) return [source, false];
  const body = `${match[1].trim()} ${extra}`;
  const replacement = `<p className="at-hero-description">${body}</p>`;
  return [source.replace(match[0], replacement), true];
}

function addToShortOverview(source) {
  const paragraphs = overviewParagraphs(source);
  const totalWords = paragraphs.reduce((sum, text) => sum + wordCount(text), 0);
  const extra = routeSentence(source, 'overview');
  if (!extra || totalWords >= 75 || paragraphs.join(' ').includes(extra)) return [source, false];
  const match = [...source.matchAll(/<p className="at-copy">([\s\S]*?)<\/p>/g)]
    .find((item) => cleanJsx(item[1]) === paragraphs.at(-1));
  if (!match) return [source, false];
  const body = `${match[1].trim()} ${extra}`;
  const replacement = `<p className="at-copy">${body}</p>`;
  return [source.replace(match[0], replacement), true];
}

function removeMarkedMarkup(source) {
  let updated = source;
  const patterns = [
    /\s*\{\s*\/\*\s*TOUR REFERENCE ROUTE MAP\s*\*\/\s*\}\s*<aside\b[\s\S]*?<\/aside>/,
    /\s*\{\s*\/\*\s*TOUR REFERENCE QUICK ANSWER\s*\*\/\s*\}\s*<section className="at-quick-answer">[\s\S]*?<\/section>\s*<section className="at-glance-section">[\s\S]*?<\/section>/,
    /\s*\{\s*\/\*\s*TOUR REFERENCE ITINERARY SUMMARY\s*\*\/\s*\}\s*<section className="at-itinerary-overview">[\s\S]*?<\/section>/,
  ];
  let removed = 0;
  for (const pattern of patterns) {
    if (pattern.test(updated)) {
      updated = updated.replace(pattern, '');
      removed += 1;
    }
  }
  return [updated, removed];
}

function sentencesUpTo(text, maxWords) {
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const kept = [];
  for (const sentence of sentences) {
    const candidate = [...kept, sentence.trim()].filter(Boolean).join(' ');
    if (wordCount(candidate) > maxWords) break;
    kept.push(sentence.trim());
  }
  return kept.join(' ');
}

function expandedCardText(current, targetSource) {
  const base = cleanJsx(current);
  if (wordCount(base) >= 45) return base;
  const details = overviewParagraphs(targetSource).slice(0, 2);
  const route = routeSentence(targetSource, 'overview');
  const additions = details.length ? details : [heroDescription(targetSource), route].filter(Boolean);
  const combined = [base, ...additions].filter(Boolean).join(' ');
  return sentencesUpTo(combined, 100);
}

function updateRelatedCards(source, bySlug) {
  const start = source.indexOf('const relatedTours = [');
  if (start < 0) return [source, 0];
  const end = source.indexOf('];', start);
  if (end < 0) return [source, 0];
  let block = source.slice(start, end + 2);
  let changed = 0;
  block = block.replace(/\{[^{}]*\}/g, (card) => {
    const textMatch = card.match(/\btext:\s*("(?:\\.|[^"\\])*")/);
    const hrefMatch = card.match(/\bhref:\s*"([^"]+)"/);
    if (!textMatch || !hrefMatch) return card;
    let current;
    try { current = JSON.parse(textMatch[1]); } catch { return card; }
    const slug = hrefMatch[1].split('/').filter(Boolean).at(-1);
    const target = bySlug.get(slug);
    if (!target) return card;
    const expanded = expandedCardText(current, target);
    if (!expanded || expanded === current) return card;
    changed += 1;
    return card.replace(textMatch[1], JSON.stringify(expanded));
  });
  return [source.slice(0, start) + block + source.slice(end + 2), changed];
}

function removeCssOverrides(css) {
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
const sources = new Map();
for (const file of pages) sources.set(file, await readFile(file, 'utf8'));
const bySlug = new Map(pages.map((file) => [path.basename(path.dirname(file)), sources.get(file)]));
const changes = [];
let expandedHeroes = 0;
let expandedOverviews = 0;
let expandedCards = 0;
let removedInjectedBlocks = 0;

for (const file of pages) {
  const original = sources.get(file);
  let updated = original;
  let removed;
  [updated, removed] = removeMarkedMarkup(updated);
  removedInjectedBlocks += removed;
  let changed;
  [updated, changed] = addToHero(updated);
  if (changed) expandedHeroes += 1;
  [updated, changed] = addToShortOverview(updated);
  if (changed) expandedOverviews += 1;
  let cards;
  [updated, cards] = updateRelatedCards(updated, bySlug);
  expandedCards += cards;
  if (updated !== original) changes.push([file, updated]);
}

let cssOriginal = await readFile(cssPath, 'utf8');
let cssUpdated = cssOriginal;
let cssAction = 'No stylesheet change needed';
if (await exists(savedCss)) {
  cssUpdated = await readFile(savedCss, 'utf8');
  if (cssUpdated !== cssOriginal) cssAction = 'Restored the saved pre-update stylesheet';
} else {
  cssUpdated = removeCssOverrides(cssOriginal);
  if (cssUpdated !== cssOriginal) cssAction = 'Removed the earlier generated tour-style overrides';
}

if (!changes.length && cssUpdated === cssOriginal) {
  console.log(`Checked ${pages.length} tour pages. No short descriptions or earlier injected panels needed updating.`);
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
console.log(`Expanded ${expandedHeroes} hero descriptions, ${expandedOverviews} short overview descriptions, and ${expandedCards} Explore More card descriptions.`);
console.log(`Removed ${removedInjectedBlocks} earlier injected route, Quick Answer/At a glance, or itinerary-summary blocks.`);
console.log(cssAction + '.');
console.log(`Backed up changed files to ${path.relative(root, backupRoot)}.`);
console.log('Page-specific SEO meta descriptions were kept concise; the longer copy is visible tour content.');
