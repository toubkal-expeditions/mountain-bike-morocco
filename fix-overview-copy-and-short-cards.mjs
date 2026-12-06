#!/usr/bin/env node

import { access, copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const tripRoot = path.join(root, 'src/app/cycling-trips/trip');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupRoot = path.join(root, 'tour-overview-card-fix-backup', stamp);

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

function cleanText(value) {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function wordCount(value) {
  return cleanText(value).split(/\s+/).filter(Boolean).length;
}

function itineraryTitles(source) {
  const start = source.indexOf('const itinerary = [');
  if (start < 0) return [];
  const end = source.indexOf('];', start);
  if (end < 0) return [];
  return [...source.slice(start, end).matchAll(/\btitle:\s*["']([^"']+)["']/g)]
    .map((match) => match[1].replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function findOverviewRange(source) {
  const patterns = [
    /<section\b[^>]*className="[^"]*\bat-summary-section\b[^"]*"[^>]*>/,
    /<section\b[^>]*id="overview"[^>]*>/,
  ];
  let opening = null;
  for (const pattern of patterns) {
    opening = source.match(pattern);
    if (opening) break;
  }
  if (!opening) return null;
  const start = opening.index;
  const close = source.indexOf('</section>', start + opening[0].length);
  if (close < 0) return null;
  return { start, end: close + '</section>'.length };
}

function expandOverview(source) {
  const range = findOverviewRange(source);
  const stages = itineraryTitles(source).slice(0, 4);
  if (!range || !stages.length) return [source, false];
  const overview = source.slice(range.start, range.end);
  const stageList = stages.length === 1
    ? stages[0]
    : `${stages.slice(0, -1).join(', ')} and ${stages.at(-1)}`;
  const addition = `The planned journey links ${stageList}, giving the trip a clear day-by-day rhythm. The itinerary below explains the route and riding details for each stage, so you can review how the experience unfolds before you book.`;
  if (overview.includes(addition)) return [source, false];

  const paragraphs = [...overview.matchAll(/<p className="at-copy">([\s\S]*?)<\/p>/g)];
  const last = paragraphs.at(-1);
  if (last) {
    const localStart = last.index;
    const localEnd = localStart + last[0].length;
    const replacement = `<p className="at-copy">${last[1].trim()} ${addition}</p>`;
    const nextOverview = overview.slice(0, localStart) + replacement + overview.slice(localEnd);
    return [source.slice(0, range.start) + nextOverview + source.slice(range.end), true];
  }

  const inserted = `${overview.slice(0, -'</section>'.length)}\n            <p className="at-copy">${addition}</p>\n          ${'</section>'}`;
  return [source.slice(0, range.start) + inserted + source.slice(range.end), true];
}

function getConstBlock(source, name) {
  const start = source.indexOf(`const ${name} = [`);
  if (start < 0) return null;
  const close = source.indexOf('];', start);
  if (close < 0) return null;
  return { start, end: close + 2, text: source.slice(start, close + 2) };
}

function firstSentenceShort(text, maxWords = 28) {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const first = normalized.match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim() || normalized;
  if (wordCount(first) <= maxWords) return first;
  return `${first.split(/\s+/).slice(0, maxWords).join(' ').replace(/[,:;.!?]+$/, '')}…`;
}

function shortenRelatedDescriptions(source) {
  const block = getConstBlock(source, 'relatedTours');
  if (!block) return [source, 0];
  let changed = 0;
  const updatedBlock = block.text.replace(/\{[^{}]*\}/g, (card) => {
    const match = card.match(/\btext:\s*("(?:\\.|[^"\\])*")/);
    if (!match) return card;
    let value;
    try { value = JSON.parse(match[1]); } catch { return card; }
    if (wordCount(value) <= 32) return card;
    const short = firstSentenceShort(value);
    if (short === value) return card;
    changed += 1;
    return card.replace(match[1], JSON.stringify(short));
  });
  return [source.slice(0, block.start) + updatedBlock + source.slice(block.end), changed];
}

async function findOriginalCardBlocks(relativePath) {
  const roots = [
    path.join(root, 'tour-description-backup'),
    path.join(root, 'tour-reference-backup'),
  ];
  for (const backupBase of roots) {
    if (!(await exists(backupBase))) continue;
    if (path.basename(backupBase) === 'tour-reference-backup') {
      const file = path.join(backupBase, relativePath);
      if (await exists(file)) {
        const source = await readFile(file, 'utf8');
        const block = getConstBlock(source, 'relatedTours');
        if (block) return block.text;
      }
      continue;
    }
    const entries = (await readdir(backupBase, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    const candidates = entries.length ? entries.map((name) => path.join(backupBase, name, relativePath)) : [path.join(backupBase, relativePath)];
    for (const file of candidates) {
      if (!(await exists(file))) continue;
      const source = await readFile(file, 'utf8');
      const block = getConstBlock(source, 'relatedTours');
      if (block) return block.text;
    }
  }
  return null;
}

if (!(await exists(tripRoot))) {
  console.error('Run this file from the mountain-biking-morocco project root.');
  process.exit(1);
}

const pages = await collectPages(tripRoot);
const changes = [];
let overviewCount = 0;
let cardCount = 0;

for (const file of pages) {
  const original = await readFile(file, 'utf8');
  let updated = original;
  let changed;
  [updated, changed] = expandOverview(updated);
  if (changed) overviewCount += 1;

  const relative = path.relative(root, file);
  const originalCards = await findOriginalCardBlocks(relative);
  if (originalCards) {
    const currentBlock = getConstBlock(updated, 'relatedTours');
    if (currentBlock && currentBlock.text !== originalCards) {
      updated = updated.slice(0, currentBlock.start) + originalCards + updated.slice(currentBlock.end);
      cardCount += 1;
    }
  }
  let shortened;
  [updated, shortened] = shortenRelatedDescriptions(updated);
  cardCount += shortened;

  if (updated !== original) changes.push([file, updated]);
}

if (!changes.length) {
  console.log(`Checked ${pages.length} tour pages. No overview or card-description changes were needed.`);
  console.log('Card descriptions remain short.');
  process.exit(0);
}

for (const [file] of changes) {
  const backup = path.join(backupRoot, path.relative(root, file));
  await mkdir(path.dirname(backup), { recursive: true });
  await copyFile(file, backup);
}
for (const [file, updated] of changes) await writeFile(file, updated, 'utf8');

console.log(`Updated Overview descriptions on ${overviewCount} tour pages.`);
console.log(`Restored or shortened ${cardCount} tour-card description entries.`);
console.log('No metadata, hero text, styles, or other tour sections were changed.');
console.log(`Backed up changed page files to ${path.relative(root, backupRoot)}.`);
