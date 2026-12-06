#!/usr/bin/env node

import { access, copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const tripRoot = path.join(root, 'src/app/cycling-trips/trip');
const cssPath = path.join(root, 'src/app/globals.css');
const markerStart = '/* BEGIN: Screenshot-style tour summary bar */';
const markerEnd = '/* END: Screenshot-style tour summary bar */';
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupRoot = path.join(root, 'tour-menu-backup', stamp);

const css = `${markerStart}
html body main.atlas-tour .at-trip-summary {
  position: relative;
  z-index: 4;
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) auto;
  align-items: center;
  gap: 26px;
  width: 100%;
  padding: 22px clamp(22px, 3.2vw, 52px);
  background: #fff;
  color: #20241f;
  border-bottom: 1px solid #e8e8e5;
  box-shadow: 0 8px 25px rgba(25, 42, 43, .07);
  font-family: Arial, Helvetica, sans-serif;
}
html body main.atlas-tour .at-trip-duration {
  display: flex;
  width: 76px;
  min-height: 94px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px 8px;
  border-radius: 7px;
  background: #8c6137;
  color: #fff;
  text-align: center;
}
html body main.atlas-tour .at-trip-duration strong {
  display: block;
  max-width: 100%;
  overflow-wrap: anywhere;
  font-size: 27px;
  font-weight: 700;
  line-height: 1.05;
}
html body main.atlas-tour .at-trip-duration span {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px solid rgba(255,255,255,.72);
  color: #fff !important;
  font-size: 15px;
  line-height: 1.1;
}
html body main.atlas-tour .at-trip-summary-copy { min-width: 0; }
html body main.atlas-tour .at-trip-summary h2 {
  margin: 0;
  color: #202124 !important;
  font-family: Arial, Helvetica, sans-serif !important;
  font-size: clamp(25px, 2.35vw, 43px) !important;
  font-weight: 700 !important;
  letter-spacing: -.025em !important;
  line-height: 1.18 !important;
}
html body main.atlas-tour .at-trip-proof {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-top: 12px;
  color: #59605d;
  font-size: 14px;
  line-height: 1.4;
}
html body main.atlas-tour .at-trip-proof span + span::before {
  content: "•";
  margin-right: 14px;
  color: #5c9860;
}
html body main.atlas-tour .at-trip-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
}
html body main.atlas-tour .at-trip-save {
  display: grid;
  width: 54px;
  height: 54px;
  flex: 0 0 54px;
  place-items: center;
  border-radius: 50%;
  background: #fff;
  color: #20241f;
  box-shadow: 0 2px 16px rgba(0,0,0,.08);
  font-family: Arial, Helvetica, sans-serif;
  font-size: 32px;
  line-height: 1;
}
html body main.atlas-tour .at-trip-action {
  display: inline-flex;
  min-height: 58px;
  align-items: center;
  justify-content: center;
  gap: 13px;
  padding: 14px 24px;
  border: 2px solid #164d56;
  border-radius: 12px;
  color: #164d56 !important;
  background: #fff;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.15;
  text-decoration: none !important;
  white-space: nowrap;
  transition: background .2s ease, color .2s ease, transform .2s ease;
}
html body main.atlas-tour .at-trip-action:hover { transform: translateY(-1px); background: #f1f7f7; }
html body main.atlas-tour .at-trip-action-primary {
  min-width: 205px;
  border-color: #164d56;
  background: #164d56;
  color: #fff !important;
}
html body main.atlas-tour .at-trip-action-primary:hover { background: #103d45; }
html body main.atlas-tour .at-trip-action-primary span { font-size: 23px; line-height: 1; }
@media (max-width: 1050px) {
  html body main.atlas-tour .at-trip-summary { grid-template-columns: 64px minmax(0, 1fr); gap: 16px 20px; padding: 20px 24px; }
  html body main.atlas-tour .at-trip-duration { width: 64px; min-height: 82px; }
  html body main.atlas-tour .at-trip-actions { grid-column: 2; justify-content: flex-start; flex-wrap: wrap; }
}
@media (max-width: 620px) {
  html body main.atlas-tour .at-trip-summary { grid-template-columns: 54px minmax(0, 1fr); gap: 14px; padding: 16px; }
  html body main.atlas-tour .at-trip-duration { width: 54px; min-height: 72px; padding: 8px 5px; }
  html body main.atlas-tour .at-trip-duration strong { font-size: 21px; }
  html body main.atlas-tour .at-trip-duration span { margin-top: 6px; padding-top: 5px; font-size: 12px; }
  html body main.atlas-tour .at-trip-summary h2 { font-size: clamp(21px, 6vw, 29px) !important; }
  html body main.atlas-tour .at-trip-proof { gap: 5px 10px; margin-top: 8px; font-size: 12px; }
  html body main.atlas-tour .at-trip-proof span + span::before { margin-right: 10px; }
  html body main.atlas-tour .at-trip-actions { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
  html body main.atlas-tour .at-trip-save { display: none; }
  html body main.atlas-tour .at-trip-action { min-width: 0; min-height: 48px; padding: 10px 12px; border-radius: 9px; font-size: 14px; }
  html body main.atlas-tour .at-trip-action-primary { min-width: 0; }
}
${markerEnd}`;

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

function h1Title(source) {
  const match = source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
  if (match) {
    const value = match[1]
      .replace(/<[^>]+>/g, '')
      .replace(/\{[^}]*\}/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (value) return value;
  }
  const meta = source.match(/title:\s*["']([^"']+)["']/);
  return meta ? meta[1].replace(/\s*[|–-].*$/, '').trim() : 'Morocco Cycling Tour';
}

function factsFrom(source) {
  const block = source.match(/const facts\s*=\s*\[([\s\S]*?)\];/);
  if (!block) return [];
  const rows = [];
  const rowPattern = /\[\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']\s*\]/g;
  for (const match of block[1].matchAll(rowPattern)) rows.push([match[1].trim(), match[2].trim()]);
  return rows;
}

function tripDuration(source, rows, slug) {
  const duration = rows.find(([label]) => label.toLowerCase() === 'duration')?.[1] || '';
  const candidates = [duration, source.match(/title:\s*["']([^"']+)["']/)?.[1] || '', slug];
  for (const value of candidates) {
    if (/flexible|custom|bespoke/i.test(value)) return ['Flexible', 'Trip'];
    const match = value.match(/\b(\d{1,2})\s*(?:days?|d)\b/i);
    if (match) return [match[1], 'Days'];
  }
  return ['Custom', 'Trip'];
}

function escapeJsxText(value) {
  return value.replace(/&(?!(?:amp|lt|gt|quot|apos);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function summaryBar(source, slug) {
  const title = escapeJsxText(h1Title(source));
  const facts = factsFrom(source);
  const [amount, unit] = tripDuration(source, facts, slug);
  const proof = [];
  for (const label of ['Destination', 'Cycling style', 'Tour format']) {
    const row = facts.find(([name]) => name.toLowerCase() === label.toLowerCase());
    if (row && !/to be confirmed|selected moroccan|selected routes/i.test(row[1])) proof.push(row[1]);
  }
  if (!proof.length) proof.push('Morocco cycling tour', 'Trip details below');
  const info = proof.slice(0, 3).map((item) => `<span>${escapeJsxText(item)}</span>`).join('\n              ');
  const enquiryId = source.match(/id="(enquiry|enquire)"/);
  const enquiryHref = enquiryId ? `#${enquiryId[1]}` : `/contact?tour=${encodeURIComponent(slug)}`;
  const bar = `<section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="${escapeJsxText(`${amount} ${unit}`)}">
          <strong>${escapeJsxText(amount)}</strong><span>${escapeJsxText(unit)}</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>${title}</h2>
          <div className="at-trip-proof">${info}</div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="${enquiryHref}">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>`;
  const nav = /<nav\b[^>]*className="at-subnav"[^>]*>[\s\S]*?<\/nav>/;
  if (nav.test(source)) return source.replace(nav, bar);
  if (/className="at-trip-summary"/.test(source)) return source;
  const heroEnd = source.indexOf('</section>', source.indexOf('<section className="at-hero'));
  if (heroEnd < 0) return source;
  const insertion = heroEnd + '</section>'.length;
  return source.slice(0, insertion) + `\n\n      ${bar}\n` + source.slice(insertion);
}

if (!(await exists(tripRoot)) || !(await exists(cssPath))) {
  console.error('Could not find src/app/cycling-trips/trip and src/app/globals.css. Run this from the mountain-biking-morocco project root.');
  process.exit(1);
}

const pages = await collectPages(tripRoot);
if (!pages.length) {
  console.error('No tour page.tsx files were found under src/app/cycling-trips/trip.');
  process.exit(1);
}

const updates = [];
let replaced = 0;
for (const file of pages) {
  const before = await readFile(file, 'utf8');
  const after = summaryBar(before, path.basename(path.dirname(file)));
  if (after !== before) {
    updates.push([file, after]);
    if (before.includes('className="at-subnav"')) replaced += 1;
  }
}

let currentCss = await readFile(cssPath, 'utf8');
const start = currentCss.indexOf(markerStart);
const end = currentCss.indexOf(markerEnd, start + markerStart.length);
const updatedCss = start >= 0 && end >= 0
  ? `${currentCss.slice(0, start)}${css}${currentCss.slice(end + markerEnd.length)}`
  : `${currentCss.trimEnd()}\n\n${css}\n`;

await mkdir(backupRoot, { recursive: true });
await copyFile(cssPath, path.join(backupRoot, 'globals.css'));
for (const [file] of updates) {
  const backup = path.join(backupRoot, path.relative(tripRoot, file));
  await mkdir(path.dirname(backup), { recursive: true });
  await copyFile(file, backup);
}
for (const [file, contents] of updates) await writeFile(file, contents, 'utf8');
if (updatedCss !== currentCss) await writeFile(cssPath, updatedCss, 'utf8');

console.log(`Replaced the section menu with the screenshot-style summary bar on ${replaced} tour pages.`);
console.log(`Updated ${updates.length} page files; duration, tour title, and available tour facts come from each page.`);
console.log('Reserve Now links to the page enquiry form when available. No review counts or traveler ratings were invented.');
console.log(`Backups saved in ${path.relative(root, backupRoot)}.`);
