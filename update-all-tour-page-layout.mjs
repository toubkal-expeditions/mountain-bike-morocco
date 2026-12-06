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
html body main.atlas-tour .at-overview-v2 {
  width: 100% !important;
  padding: clamp(22px, 3vw, 40px) !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: #f7f7f5 !important;
}
html body main.atlas-tour .at-overview-v2-grid {
  display: grid !important;
  grid-template-columns: minmax(0, 1.9fr) minmax(330px, .9fr) !important;
  align-items: start !important;
  gap: 26px !important;
  width: min(1440px, 100%) !important;
  margin-inline: auto !important;
}
html body main.atlas-tour .at-overview-v2-main { display: grid; min-width: 0; gap: 22px; }
html body main.atlas-tour :is(.at-tour-information-card,.at-tour-highlights-card,.at-overview-copy-card) {
  padding: clamp(22px, 2.8vw, 36px) !important;
  border: 1px solid #e8e8e8 !important;
  border-radius: 16px !important;
  background: #fff !important;
  box-shadow: 0 5px 18px rgba(25, 42, 43, .045) !important;
}
html body main.atlas-tour .at-tour-information-card { background: #f0f1f6 !important; }
html body main.atlas-tour :is(.at-tour-information-card,.at-tour-highlights-card,.at-overview-copy-card) h2 {
  margin: 0 0 25px !important;
  color: #202124 !important;
  font-family: Arial, Helvetica, sans-serif !important;
  font-size: clamp(24px, 2.2vw, 34px) !important;
  font-weight: 700 !important;
  letter-spacing: -.02em !important;
  line-height: 1.2 !important;
}
html body main.atlas-tour .at-tour-information-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px 16px;
}
html body main.atlas-tour .at-tour-information-item { display: grid; grid-template-columns: 42px minmax(0, 1fr); align-items: center; gap: 12px; min-width: 0; }
html body main.atlas-tour .at-tour-information-icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 50%;
  background: #164d56;
  color: #fff !important;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 21px;
  font-weight: 500;
}
html body main.atlas-tour .at-tour-information-item span:not(.at-tour-information-icon) { display: block; color: #74787c !important; font-size: 14px; line-height: 1.3; }
html body main.atlas-tour .at-tour-information-item strong { display: block; margin-top: 3px; color: #41454a !important; font-size: 15px; font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
html body main.atlas-tour .at-tour-highlights-card ul { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
html body main.atlas-tour .at-tour-highlights-card li { display: grid; grid-template-columns: 24px minmax(0, 1fr); align-items: start; gap: 12px; color: #55595d !important; font-family: Arial, Helvetica, sans-serif; font-size: clamp(15px, 1.25vw, 19px); line-height: 1.55; }
html body main.atlas-tour .at-tour-highlight-check { display: grid; width: 22px; height: 22px; place-items: center; margin-top: 2px; border: 2px solid #164d56; border-radius: 50%; color: #164d56; font-size: 13px; font-weight: 700; line-height: 1; }
html body main.atlas-tour .at-tour-highlights-card li strong { color: #3f4448; font-weight: 700; }
html body main.atlas-tour .at-overview-copy-card h2 { margin-bottom: 14px !important; font-size: 23px !important; }
html body main.atlas-tour .at-overview-copy-card p { margin: 0 0 13px; color: #55595d !important; font-size: 15px; line-height: 1.8; }
html body main.atlas-tour .at-overview-copy-card p:last-child { margin-bottom: 0; }
html body main.atlas-tour .at-overview-form {
  position: sticky;
  top: 96px;
  min-width: 0;
  padding: clamp(20px, 2.2vw, 32px) !important;
  border: 1px solid #e0e8e9 !important;
  border-radius: 18px !important;
  background: #e8eff0 !important;
  box-shadow: 0 6px 20px rgba(25, 42, 43, .06) !important;
}
html body main.atlas-tour .at-overview-form-intro { display: grid; grid-template-columns: 26px minmax(0, 1fr); gap: 12px; margin-bottom: 20px; padding: 17px; border-radius: 14px; background: rgba(255,255,255,.82); }
html body main.atlas-tour .at-overview-form-intro-icon { color: #164d56; font-size: 22px; line-height: 1.1; }
html body main.atlas-tour .at-overview-form-intro strong { display: block; margin-bottom: 5px; color: #272b2d; font-size: 16px; line-height: 1.35; }
html body main.atlas-tour .at-overview-form-intro p { margin: 0; color: #606568; font-size: 14px; line-height: 1.55; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form {
  width: 100% !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
}
html body main.atlas-tour .at-overview-form .contact-enquiry-form__heading { margin-bottom: 16px !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__heading :is(.cl-eyebrow,h3,p) { color: #283033 !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__heading h3 { font-size: clamp(20px, 1.8vw, 26px) !important; line-height: 1.22 !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__grid { display: grid !important; grid-template-columns: minmax(0,1fr) minmax(0,1fr) !important; gap: 12px !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__grid > label { min-width: 0; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__grid > .contact-enquiry-form__full { grid-column: 1 / -1; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form :is(input,select,textarea) { min-width: 0; min-height: 44px !important; border-radius: 8px !important; background: #fff !important; font-size: 14px !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form textarea { min-height: 96px !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__submit { min-height: 50px !important; border-radius: 9px !important; background: #164d56 !important; color: #fff !important; font-size: 16px !important; }
html body main.atlas-tour .at-overview-form .contact-enquiry-form__submit:hover { background: #103d45 !important; }
html body main.atlas-tour .at-itinerary-section { background: #fff !important; }
html body main.atlas-tour .at-itinerary-section .at-programme { display: block !important; }
html body main.atlas-tour .at-itinerary-section .at-programme-nav { display: none !important; }
html body main.atlas-tour .at-itinerary-section .at-itinerary-table-head { display: grid; grid-template-columns: 120px minmax(0,1fr); max-width: 1080px; margin: 20px auto 0; padding: 17px 22px; border-radius: 18px 18px 0 0; background: #19332d; color: #fff; font-size: 16px; font-weight: 700; }
html body main.atlas-tour .at-itinerary-section .at-itinerary-list { display: block !important; position: relative !important; max-width: 1080px !important; margin: 0 auto !important; padding: 0 !important; overflow: hidden !important; border: 1px solid #e1dfda !important; border-top: 0 !important; border-radius: 0 0 18px 18px !important; background: #fff !important; }
html body main.atlas-tour .at-itinerary-section .at-day { position: relative !important; display: block !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; border: 0 !important; border-bottom: 1px solid #e5e3df !important; border-radius: 0 !important; background: #fff !important; box-shadow: none !important; }
html body main.atlas-tour .at-itinerary-section .at-day:nth-child(even) { background: #f5f4f2 !important; }
html body main.atlas-tour .at-itinerary-section .at-day:last-child { border-bottom: 0 !important; }
html body main.atlas-tour .at-itinerary-section .at-day::before { content: none !important; }
html body main.atlas-tour .at-itinerary-section .at-stage { overflow: visible !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important; }
html body main.atlas-tour .at-itinerary-section .at-stage > summary,
html body main.atlas-tour .at-itinerary-section .at-stage[open] > summary { display: grid !important; grid-template-columns: 120px minmax(0,1fr) !important; grid-template-rows: auto auto !important; gap: 4px 16px !important; padding: 20px 22px 0 !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; color: #213d34 !important; cursor: default !important; list-style: none !important; }
html body main.atlas-tour .at-itinerary-section .at-stage > summary::-webkit-details-marker { display: none !important; }
html body main.atlas-tour .at-itinerary-section .at-stage-index { grid-column: 1 !important; grid-row: 1 / span 2 !important; color: #d84e23 !important; font-size: 16px !important; font-weight: 700 !important; letter-spacing: 0 !important; text-transform: none !important; }
html body main.atlas-tour .at-itinerary-section .at-stage-heading { grid-column: 2 !important; grid-row: 1 !important; }
html body main.atlas-tour .at-itinerary-section .at-stage-title { display: block !important; color: #222 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 18px !important; font-weight: 700 !important; line-height: 1.35 !important; }
html body main.atlas-tour .at-itinerary-section .at-stage-location { display: block !important; color: #68675f !important; font-size: 13px !important; }
html body main.atlas-tour .at-itinerary-section .at-stage-toggle { display: none !important; }
html body main.atlas-tour .at-itinerary-section .at-stage-route-note { grid-column: 2 !important; display: inline-flex !important; width: fit-content !important; margin-top: 5px !important; padding: 0 !important; border-radius: 0 !important; background: transparent !important; color: #777 !important; font-size: 12px !important; font-weight: 500 !important; }
html body main.atlas-tour .at-itinerary-section .at-day-content { display: block !important; padding: 8px 22px 20px 158px !important; color: #333 !important; }
html body main.atlas-tour .at-itinerary-section .at-day-stats { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; margin: 0 0 10px !important; border: 0 !important; background: transparent !important; }
html body main.atlas-tour .at-itinerary-section .at-day-stats > div { display: inline-flex !important; gap: 5px !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; }
html body main.atlas-tour .at-itinerary-section .at-day-stats dt { color: #777269 !important; font-size: 11px !important; }
html body main.atlas-tour .at-itinerary-section .at-day-stats dd { color: #414139 !important; font-size: 11px !important; font-weight: 700 !important; }
html body main.atlas-tour .at-itinerary-section .at-day-content > p { margin: 10px 0 !important; color: #343631 !important; font-size: 14px !important; line-height: 1.8 !important; }
html body main.atlas-tour .at-itinerary-section .at-day-image { display: none !important; }
html body main.atlas-tour .at-itinerary-section .at-day-agenda { margin: 12px 0 4px !important; color: #354a3f !important; font-size: 13px !important; }
html body main.atlas-tour .at-itinerary-section .at-day-content ul { margin: 8px 0 0 !important; padding-left: 18px !important; color: #4d514b !important; font-size: 13px !important; line-height: 1.65 !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) { display: grid !important; grid-template-columns: 120px minmax(0,1fr) !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content { display: grid !important; grid-column: 1 / -1 !important; grid-template-columns: 120px minmax(0,1fr) !important; padding: 18px 22px !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content :is(.at-day-number,h3,.at-day-location,.at-day-content > p,.at-day-meta,.at-day-content > ul) { grid-column: 2 !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content .at-day-number { grid-column: 1 !important; grid-row: 1 / span 2 !important; color: #d84e23 !important; font-size: 16px !important; font-weight: 700 !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content h3 { margin: 0 !important; color: #222 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 18px !important; font-weight: 700 !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-meta { display: flex !important; flex-wrap: wrap !important; gap: 8px !important; color: #777 !important; font-size: 12px !important; }
html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content > p { margin: 8px 0 !important; }
html body main.atlas-tour .at-packing-section { padding-block: 30px !important; background: #faf9f7 !important; }
html body main.atlas-tour .at-packing-card { max-width: 1080px; margin: auto; padding: clamp(20px, 3vw, 34px); border: 1px solid #e5e1dc; border-radius: 16px; background: #fff; }
html body main.atlas-tour .at-packing-card h2 { margin: 0 0 16px !important; color: #232323 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: clamp(24px, 2.4vw, 32px) !important; font-weight: 700 !important; }
html body main.atlas-tour .at-packing-list { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px 28px; margin: 0; padding: 0; list-style: none; }
html body main.atlas-tour .at-packing-list li { display: grid; grid-template-columns: 14px 1fr; gap: 10px; color: #454545 !important; font-size: 14px !important; line-height: 1.55 !important; }
html body main.atlas-tour .at-packing-list li::before { content: "›"; color: #d84e23; font-size: 20px; line-height: 1; }
html body main.atlas-tour .at-packing-note { margin: 14px 0 0 !important; color: #777 !important; font-size: 12px !important; }
html body main.atlas-tour .at-elevation-profile { width: 100% !important; padding-block: 22px !important; background: #fff !important; }
html body main.atlas-tour .at-elevation-profile > .at-container { width: min(1080px, calc(100% - 36px)) !important; padding: clamp(17px, 2vw, 24px) !important; border: 1px solid #dedbd6 !important; border-radius: 14px !important; background: #fff !important; }
html body main.atlas-tour .at-elevation-profile h2 { margin: 0 0 6px !important; color: #202124 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: clamp(23px, 2.3vw, 32px) !important; font-weight: 750 !important; letter-spacing: -.025em !important; }
html body main.atlas-tour .at-elevation-lead { margin: 0 0 14px !important; color: #74716d !important; font-size: 13px !important; line-height: 1.5 !important; }
html body main.atlas-tour .at-elevation-metrics { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 10px; margin-bottom: 12px; }
html body main.atlas-tour .at-elevation-metric { min-height: 65px; padding: 11px 13px; border-radius: 10px; background: #f4f3f1; }
html body main.atlas-tour .at-elevation-metric span { display: block; margin-bottom: 5px; color: #77736e !important; font-size: 13px !important; }
html body main.atlas-tour .at-elevation-metric strong { color: #282a28 !important; font-size: 17px !important; }
html body main.atlas-tour .at-elevation-chart { display: block; width: 100%; height: auto; max-height: 195px; overflow: visible; }
html body main.atlas-tour .at-elevation-chart line { stroke: #dedbd5; stroke-dasharray: 5 6; stroke-width: 1.5; }
html body main.atlas-tour .at-elevation-chart polyline { fill: none; stroke: #ad5134; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
html body main.atlas-tour .at-elevation-chart circle { fill: #fff; stroke: #ad5134; stroke-width: 3; }
html body main.atlas-tour .at-elevation-chart text { fill: #77736e; font-family: Arial, Helvetica, sans-serif; font-size: 13px; }
html body main.atlas-tour .at-elevation-note { margin: 8px 0 0 !important; color: #77736e !important; font-size: 12px !important; line-height: 1.55 !important; }
html body main.atlas-tour .at-available-departures { padding-block: 35px !important; background: #fff !important; }
html body main.atlas-tour .at-available-departures-heading { display: flex; max-width: 1080px; align-items: center; justify-content: space-between; gap: 16px; margin: 0 auto 18px; }
html body main.atlas-tour .at-available-departures-heading h2 { margin: 0 !important; color: #242424 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: clamp(28px, 3.5vw, 44px) !important; font-weight: 750 !important; }
html body main.atlas-tour .at-available-departures-heading a { color: #164d56 !important; font-size: 15px; font-weight: 700; text-decoration: none !important; }
html body main.atlas-tour .at-available-departures-inner { max-width: 1080px; margin: auto; padding: clamp(22px,4vw,44px); border: 1px solid #ded6c8; border-radius: 18px; background: #f5f2ec; text-align: center; }
html body main.atlas-tour .at-available-departures-icon { display: block; margin-bottom: 12px; color: #164d56; font-size: 38px; line-height: 1; }
html body main.atlas-tour .at-available-departures-inner h3 { margin: 0 0 10px !important; color: #242424 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: clamp(23px, 2.8vw, 34px) !important; font-weight: 750 !important; }
html body main.atlas-tour .at-available-departures p { max-width: 720px; margin: 0 auto 22px !important; color: #686868 !important; font-size: 16px !important; line-height: 1.65 !important; }
html body main.atlas-tour .at-available-departures-link { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 48px; padding: 12px 22px; border-radius: 999px; background: #c6531f; color: #fff !important; font-size: 15px; font-weight: 700; text-decoration: none !important; }
html body main.atlas-tour .at-private-bike-offer { padding: clamp(46px,7vw,82px) 24px !important; background: #fff !important; text-align: center; }
html body main.atlas-tour .at-private-bike-offer-inner { width: min(1220px,100%); margin: auto; }
html body main.atlas-tour .at-private-bike-offer h2 { margin: 0 0 12px !important; color: #19313c !important; font-family: Arial, Helvetica, sans-serif !important; font-size: clamp(30px,4.5vw,52px) !important; font-weight: 750 !important; letter-spacing: -.03em !important; }
html body main.atlas-tour .at-private-bike-offer-lead { max-width: 800px; margin: 0 auto 34px !important; color: #3f4a52 !important; font-size: 17px !important; line-height: 1.7 !important; }
html body main.atlas-tour .at-private-bike-benefits { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 16px; margin-bottom: 28px; text-align: left; }
html body main.atlas-tour .at-private-bike-benefit { min-height: 190px; padding: 20px 17px; border: 1px solid #cfe4ec; border-radius: 17px; background: #fff; box-shadow: 0 3px 10px rgba(24,48,58,.05); }
html body main.atlas-tour .at-private-bike-benefit-icon { display: block; margin-bottom: 16px; color: #266477; font-size: 30px; }
html body main.atlas-tour .at-private-bike-benefit strong { display: block; margin-bottom: 9px; color: #253746; font-size: 16px; line-height: 1.3; }
html body main.atlas-tour .at-private-bike-benefit p { margin: 0 !important; color: #46535b !important; font-size: 13px !important; line-height: 1.55 !important; }
html body main.atlas-tour .at-private-bike-offer-link { display: inline-flex; min-height: 50px; align-items: center; gap: 10px; padding: 12px 24px; border-radius: 999px; background: #c6531f; color: #fff !important; font-size: 15px; font-weight: 700; text-decoration: none !important; }
html body main.atlas-tour .at-rider-reviews { width: 100% !important; padding: clamp(32px, 5vw, 62px) 0 !important; background: #f7f6f4 !important; }
html body main.atlas-tour .at-rider-reviews-inner { width: min(1160px, calc(100% - 40px)) !important; margin-inline: auto !important; }
html body main.atlas-tour .at-rider-reviews-heading { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; margin-bottom: 24px; }
html body main.atlas-tour .at-rider-reviews-heading h2 { margin: 0 !important; color: #202124 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: clamp(26px, 3vw, 36px) !important; font-weight: 750 !important; }
html body main.atlas-tour .at-rider-review-stars { color: #d58a18 !important; font-size: 21px; letter-spacing: 3px; line-height: 1; }
html body main.atlas-tour .at-rider-review-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 18px; }
html body main.atlas-tour .at-rider-review-card { display: flex; min-height: 240px; flex-direction: column; padding: 24px; border: 1px solid #e3e0dc; border-radius: 14px; background: #fff; box-shadow: 0 4px 14px rgba(30,30,25,.045); }
html body main.atlas-tour .at-rider-review-quote { display: block; margin-bottom: 6px; color: #222 !important; font-family: Georgia,serif; font-size: 44px; line-height: .8; }
html body main.atlas-tour .at-rider-review-card h3 { margin: 8px 0 10px !important; color: #252525 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 17px !important; font-weight: 700 !important; line-height: 1.35 !important; }
html body main.atlas-tour .at-rider-review-card blockquote { margin: 0 0 18px !important; color: #65615d !important; font-size: 14px !important; line-height: 1.7 !important; }
html body main.atlas-tour .at-rider-review-author { display: flex; flex-wrap: wrap; gap: 4px; margin: auto 0 0 !important; color: #777 !important; font-size: 12px !important; }
html body main.atlas-tour .at-rider-review-author strong { color: #252525 !important; }
html body main.atlas-tour .at-rider-review-source { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 12px; color: #537b58 !important; font-size: 12px; font-weight: 700; text-decoration: none !important; }
html body main.atlas-tour .at-rider-reviews-note { margin: 16px 0 0 !important; color: #777 !important; font-size: 11px !important; line-height: 1.5 !important; }
@media (max-width: 1050px) {
  html body main.atlas-tour .at-trip-summary { grid-template-columns: 64px minmax(0, 1fr); gap: 16px 20px; padding: 20px 24px; }
  html body main.atlas-tour .at-trip-duration { width: 64px; min-height: 82px; }
  html body main.atlas-tour .at-trip-actions { grid-column: 2; justify-content: flex-start; flex-wrap: wrap; }
  html body main.atlas-tour .at-overview-v2-grid { grid-template-columns: minmax(0, 1.4fr) minmax(300px, .9fr) !important; }
  html body main.atlas-tour .at-tour-information-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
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
  html body main.atlas-tour .at-overview-v2-grid { grid-template-columns: minmax(0,1fr) !important; }
  html body main.atlas-tour .at-overview-form { position: static; }
  html body main.atlas-tour .at-tour-information-grid { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 16px 10px; }
  html body main.atlas-tour .at-tour-information-item { grid-template-columns: 34px minmax(0,1fr); gap: 8px; }
  html body main.atlas-tour .at-tour-information-icon { width: 34px; height: 34px; font-size: 17px; }
  html body main.atlas-tour .at-tour-information-item span:not(.at-tour-information-icon) { font-size: 12px; }
  html body main.atlas-tour .at-tour-information-item strong { font-size: 13px; }
  html body main.atlas-tour .at-overview-form .contact-enquiry-form__grid { grid-template-columns: minmax(0,1fr) !important; }
  html body main.atlas-tour .at-overview-form .contact-enquiry-form__grid > .contact-enquiry-form__full { grid-column: auto; }
  html body main.atlas-tour .at-elevation-metrics { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 9px; }
  html body main.atlas-tour .at-elevation-metric { min-height: 72px; padding: 12px; }
  html body main.atlas-tour .at-elevation-metric strong { font-size: 17px !important; }
  html body main.atlas-tour .at-itinerary-section .at-itinerary-list { padding-left: 18px !important; }
  html body main.atlas-tour .at-itinerary-section .at-day::before { left: -25px !important; }
  html body main.atlas-tour .at-itinerary-section .at-itinerary-table-head { grid-template-columns: 64px 1fr; padding: 13px 12px; font-size: 13px; }
  html body main.atlas-tour .at-itinerary-section .at-stage > summary,
  html body main.atlas-tour .at-itinerary-section .at-stage[open] > summary { grid-template-columns: 64px minmax(0,1fr) !important; gap: 4px 10px !important; padding: 15px 12px 0 !important; }
  html body main.atlas-tour .at-itinerary-section .at-day-content { padding: 6px 12px 16px 86px !important; }
  html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) { grid-template-columns: 1fr !important; }
  html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content { display: block !important; padding: 15px 12px !important; }
  html body main.atlas-tour .at-itinerary-section .at-day:not(:has(.at-stage)) .at-day-content :is(.at-day-number,h3,.at-day-location,.at-day-content > p,.at-day-meta,.at-day-content > ul) { margin-left: 0 !important; }
  html body main.atlas-tour .at-packing-list { grid-template-columns: minmax(0,1fr); gap: 9px; }
  html body main.atlas-tour .at-private-bike-benefits { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
  html body main.atlas-tour .at-private-bike-benefit { min-height: 0; padding: 16px 13px; }
  html body main.atlas-tour .at-available-departures-heading { align-items: flex-start; flex-direction: column; }
  html body main.atlas-tour .at-rider-review-grid { grid-template-columns: minmax(0,1fr); }
  html body main.atlas-tour .at-rider-review-card { min-height: 0; }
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
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>`;
  const nav = /<nav\b[^>]*className="at-subnav"[^>]*>[\s\S]*?<\/nav>/;
  if (nav.test(source)) return source.replace(nav, bar);
  const oldBar = /<section\b[^>]*className="at-trip-summary"[^>]*>[\s\S]*?<\/section>/;
  if (oldBar.test(source)) return source.replace(oldBar, bar);
  if (/className="at-trip-summary"/.test(source)) return source;
  const heroEnd = source.indexOf('</section>', source.indexOf('<section className="at-hero'));
  if (heroEnd < 0) return source;
  const insertion = heroEnd + '</section>'.length;
  return source.slice(0, insertion) + `\n\n      ${bar}\n` + source.slice(insertion);
}

function findElementById(source, id) {
  const opening = new RegExp(`<([a-z][a-z0-9]*)\\b(?=[^>]*\\bid="${id}")[^>]*>`).exec(source);
  if (!opening) return null;
  const tag = opening[1];
  const openEnd = opening.index + opening[0].length;
  let depth = 1;
  const token = new RegExp(`<\\/?${tag}\\b[^>]*>`, 'g');
  token.lastIndex = openEnd;
  let match;
  while ((match = token.exec(source))) {
    if (match[0].startsWith('</')) depth -= 1;
    else if (!/\/>$/.test(match[0])) depth += 1;
    if (depth === 0) return { start: opening.index, end: token.lastIndex, text: source.slice(opening.index, token.lastIndex) };
  }
  return null;
}

function jsxText(value) {
  return value.replace(/&(?!(?:amp|lt|gt|quot|apos);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function overviewSection(source, slug) {
  const old = findElementById(source, 'overview');
  const title = h1Title(source);
  const facts = factsFrom(source);
  const getFact = (...labels) => {
    const row = facts.find(([label]) => labels.some((wanted) => label.toLowerCase() === wanted.toLowerCase()));
    return row?.[1] || '';
  };
  const information = [
    ['⌖', 'Destination', getFact('Destination')],
    ['◷', 'Duration', getFact('Duration') || (tripDuration(source, facts, slug).join(' ') === 'Custom Trip' ? '' : tripDuration(source, facts, slug).join(' '))],
    ['△', 'Difficulty', getFact('Difficulty')],
    ['◇', 'Tour Type', getFact('Cycling style', 'Tour type', 'Tour format')],
  ].filter(([, , value]) => value);
  const informationMarkup = information.map(([icon, label, value]) => `<div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">${icon}</span>
                <div><span>${jsxText(label)}</span><strong>${jsxText(value)}</strong></div>
              </div>`).join('\n              ');
  const sourceOverview = old?.text || '';
  const paragraphs = [...sourceOverview.matchAll(/<p\b[^>]*className="[^"]*\bat-copy\b[^"]*"[^>]*>[\s\S]*?<\/p>/g)]
    .map((match) => match[0])
    .slice(0, 8);
  if (!paragraphs.length) {
    const description = source.match(/description:\s*["']([^"']+)["']/)?.[1];
    if (description) paragraphs.push(`<p className="at-copy">${jsxText(description)}</p>`);
  }
  const seoCopy = paragraphs.length
    ? `<div className="at-overview-copy-card"><h2>About This Tour</h2>${paragraphs.join('\n')}</div>`
    : '';
  const cyclingStyle = getFact('Cycling style', 'Tour type', 'Tour format');
  const destination = getFact('Destination');
  const type = /e-?mtb|e-bike|electric/i.test(cyclingStyle) ? 'E-MTB Tour'
    : /gravel/i.test(cyclingStyle) ? 'Gravel Cycling'
      : /road/i.test(cyclingStyle) ? 'Road Cycling'
        : /mountain|mtb|enduro/i.test(cyclingStyle) ? 'Mountain Bike'
          : 'Mixed Cycling Tour';
  const detailList = source.includes('const highlights =')
    ? `<ul>{highlights.map((item, index) => (
                <li key={index}>
                  <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                  <span>{item.title ? <><strong>{item.title}</strong>{item.text ? <> — {item.text}</> : null}</> : item.text || item}</span>
                </li>
              ))}</ul>`
    : `<ul>{itinerary.slice(0, 6).map((day) => (
                <li key={day.day}>
                  <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                  <span><strong>{day.title}</strong>{day.text ? <> — {day.text}</> : null}</span>
                </li>
              ))}</ul>`;
  return `<section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid">${informationMarkup}</div>
            </section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading">
              <h2 id="tour-highlights-heading">Tour Highlights</h2>
              ${detailList}
            </section>
            ${seoCopy}
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={${JSON.stringify(title)}} destination={${JSON.stringify(destination)}} cyclingType={${JSON.stringify(type)}} />
          </aside>
        </div>
      </section>`;
}

function elevationSection() {
  return `<section className="at-section at-elevation-profile" id="elevation-profile" aria-labelledby="elevation-profile-heading">
        <div className="at-container">
          <h2 id="elevation-profile-heading">Elevation Profile</h2>
          <p className="at-elevation-lead">Indicative day-by-day climbing and distance, generated from the figures listed in this tour itinerary.</p>
          {(() => {
            const numberFrom = (value) => {
              const text = String(value || "");
              const matches = [...text.matchAll(/[\\d,.]+/g)].map((item) => Number(item[0].replace(/,/g, "")));
              if (!matches.length) return null;
              return matches.length > 1 && /\\d\\s*[-–—]\\s*\\d/.test(text) ? (matches[0] + matches[1]) / 2 : matches[0];
            };
            const stages = itinerary.map((day) => {
              const routeDay = day as { day: string | number; title: string; distance?: string; elevation?: string; elevationGain?: string; ascent?: string };
              return {
                day: String(routeDay.day),
                title: routeDay.title,
                distance: numberFrom(routeDay.distance),
                ascent: numberFrom(routeDay.elevation || routeDay.elevationGain || routeDay.ascent),
              };
            });
            const climbStages = stages.filter((stage) => stage.ascent !== null);
            const distanceStages = stages.filter((stage) => stage.distance !== null);
            const totalDistance = distanceStages.reduce((sum, stage) => sum + stage.distance, 0);
            const totalAscent = climbStages.reduce((sum, stage) => sum + stage.ascent, 0);
            const highestClimb = climbStages.length ? Math.max(...climbStages.map((stage) => stage.ascent)) : null;
            const lowestClimb = climbStages.length ? Math.min(...climbStages.map((stage) => stage.ascent)) : null;
            let coveredDistance = 0;
            const points = stages.map((stage, index) => {
              coveredDistance += stage.distance || 0;
              const x = totalDistance ? 40 + (coveredDistance / totalDistance) * 900 : 40 + (index / Math.max(stages.length - 1, 1)) * 900;
              const y = stage.ascent === null ? 145 : 150 - (stage.ascent / (highestClimb || 1)) * 100;
              return { ...stage, x: Math.min(940, x), y, index };
            });
            const chart = climbStages.length > 1 ? (
              <svg className="at-elevation-chart" viewBox="0 0 1000 190" role="img" aria-label="Indicative daily elevation gain over the tour distance">
                <line x1="40" y1="40" x2="950" y2="40" /><line x1="40" y1="95" x2="950" y2="95" /><line x1="40" y1="150" x2="950" y2="150" />
                <polyline points={points.filter((point) => point.ascent !== null).map((point) => String(point.x) + "," + String(point.y)).join(" ")} />
                {points.filter((point) => point.ascent !== null).map((point) => <circle key={point.day} cx={point.x} cy={point.y} r="5"><title>{"Day " + point.day + ": " + point.ascent + " m ascent" + (point.distance ? ", " + point.distance + " km" : "")}</title></circle>)}
                <text x="40" y="178">0 km</text><text x="910" y="178">{totalDistance ? Math.round(totalDistance) + " km" : "Day " + stages.length}</text>
              </svg>
            ) : <p className="at-elevation-note">The itinerary does not yet include enough day-by-day elevation figures to draw a meaningful profile. Confirm route measurements with the final GPX track.</p>;
            return <>
              <div className="at-elevation-metrics">
                <div className="at-elevation-metric"><span>Total distance</span><strong>{totalDistance ? "≈ " + Math.round(totalDistance) + " km" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Total ascent</span><strong>{climbStages.length ? "≈ " + Math.round(totalAscent) + " m" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Highest daily gain</span><strong>{highestClimb !== null ? "≈ " + Math.round(highestClimb) + " m" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Lowest daily gain</span><strong>{lowestClimb !== null ? "≈ " + Math.round(lowestClimb) + " m" : "To be confirmed"}</strong></div>
              </div>
              {chart}
              <p className="at-elevation-note">The line represents approximate daily climbing, not surveyed altitude. Figures are indicative where the itinerary uses estimates or ranges; check the final route file for exact measurements.</p>
            </>;
          })()}
        </div>
      </section>`;
}

function addContactFormImport(source) {
  if (/import\s+ContactEnquiryForm\b/.test(source)) return source;
  const directive = source.match(/^([\s]*["']use client["'];[\s]*\n)/);
  const importLine = 'import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";\n';
  if (directive) return source.slice(0, directive[0].length) + importLine + source.slice(directive[0].length);
  return importLine + source;
}

function packingSection() {
  return `<section className="at-section at-packing-section" id="packing-list" aria-labelledby="packing-list-heading">
        <div className="at-container">
          <div className="at-packing-card">
            <h2 id="packing-list-heading"><span aria-hidden="true">♧ </span>Packing List</h2>
            <ul className="at-packing-list">
              <li>Cycling kit suited to the trip length and expected weather</li>
              <li>Helmet, padded gloves and comfortable cycling shoes</li>
              <li>Lightweight waterproof layer and warm layer for cool evenings</li>
              <li>Sunglasses, sunscreen and any personal medication</li>
              <li>Reusable water bottles or a hydration pack</li>
              <li>Small day bag and personal essentials</li>
            </ul>
            <p className="at-packing-note">Ask us about bike rental, e-bike charging and specialist equipment for your chosen route.</p>
          </div>
        </div>
      </section>`;
}

function riderTestimonialsSection() {
  const reviews = [
    {
      title: 'Fun and beautiful!',
      summary: 'A three-day cycling trip with guide Abdul, with beautiful views, villages and local food. The reviewer highlighted the organisation from Marrakech pickup through to the end of the trip.',
      name: 'Trail674128',
      date: 'Apr 2026',
    },
    {
      title: 'An authentic Atlas experience',
      summary: 'A week-long guided mountain bike tour through the Atlas Mountains was described as a fantastic, authentic experience, with excellent organisation from arrival through to departure.',
      name: 'catherine c',
      date: 'Apr 2026',
    },
    {
      title: 'A great ride in the mountains',
      summary: 'The reviewer enjoyed a ride with Abdul and mentioned the mountain scenery and a stop along the route.',
      name: 'Stuart H',
      date: 'Dec 2025',
    },
  ];
  const tripAdvisorUrl = 'https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html';
  const cards = reviews.map((review) => `<article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="${tripAdvisorUrl}" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>${review.title}</h3>
              <blockquote>${review.summary}</blockquote>
              <p className="at-rider-review-author"><strong>${review.name}</strong><span>· ${review.date}</span></p>
            </article>`).join('\n            ');
  return `<section className="at-section at-rider-reviews" id="rider-testimonials" aria-labelledby="rider-testimonials-heading">
        <div className="at-rider-reviews-inner">
          <div className="at-rider-reviews-heading"><h2 id="rider-testimonials-heading">What our riders say</h2><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
          <div className="at-rider-review-grid">${cards}</div>
          <p className="at-rider-reviews-note">These are concise summaries of rider reviews on TripAdvisor. Read the original reviews and latest ratings on <a href="${tripAdvisorUrl}" target="_blank" rel="noreferrer">TripAdvisor</a>.</p>
        </div>
      </section>`;
}

function departuresSection() {
  return `<section className="at-section at-available-departures" id="available-departures" aria-labelledby="available-departures-heading">
        <div className="at-container at-available-departures-heading">
          <h2 id="available-departures-heading">Available Departures</h2>
          <a href="#overview-form">Ask about other dates <span aria-hidden="true">↗</span></a>
        </div>
        <div className="at-container at-available-departures-inner">
          <span className="at-available-departures-icon" aria-hidden="true">▦</span>
          <h3>Private Departures Available Year-Round</h3>
          <p>This tour can be arranged as a private departure on dates that suit your group. Share your preferred travel window and we’ll confirm availability and the best schedule for your ride.</p>
          <a className="at-available-departures-link" href="#overview-form">Request Custom Dates <span aria-hidden="true">→</span></a>
        </div>
      </section>`;
}

function privateBikeSection() {
  const benefits = [
    ['⌁', 'Personalised itineraries', 'Discuss the terrain, distance and pace that suit your group.'],
    ['♙', 'Dedicated guide and support', 'Ask about local guide and on-route support for your itinerary.'],
    ['▦', 'Flexible schedule', 'Choose preferred dates and talk through the daily programme.'],
    ['♡', 'Privacy and comfort', 'Ride with your own family, friends or cycling group.'],
    ['⚙', 'Bike and equipment planning', 'Confirm bicycle type, sizing and equipment before travel.'],
  ];
  const cards = benefits.map(([icon, title, text]) => `<article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">${icon}</span>
              <strong>${title}</strong><p>${text}</p>
            </article>`).join('\n            ');
  return `<section className="at-section at-private-bike-offer" id="private-bike-tours" aria-labelledby="private-bike-offer-heading">
        <div className="at-private-bike-offer-inner">
          <h2 id="private-bike-offer-heading">Now Offering 100% Private Bike Tours</h2>
          <p className="at-private-bike-offer-lead">Ride Morocco on a trip planned around your own group, dates and cycling style. Contact us to discuss a private mountain bike, e-bike, gravel or road cycling experience.</p>
          <div className="at-private-bike-benefits">${cards}</div>
          <a className="at-private-bike-offer-link" href="#overview-form">Plan a private bike tour <span aria-hidden="true">→</span></a>
        </div>
      </section>`;
}

function insertBeforeId(source, id, targetId, markup) {
  const existing = findElementById(source, id);
  if (existing) return source.slice(0, existing.start) + markup + source.slice(existing.end);
  const target = targetId === 'footer'
    ? (() => { const match = /<footer\b/.exec(source); return match ? { start: match.index } : null; })()
    : findElementById(source, targetId);
  if (!target) return source;
  return source.slice(0, target.start) + markup + '\n\n      ' + source.slice(target.start);
}

function insertAfterId(source, id, targetId, markup) {
  const existing = findElementById(source, id);
  if (existing) return source.slice(0, existing.start) + markup + source.slice(existing.end);
  const target = findElementById(source, targetId);
  if (!target) return source;
  return source.slice(0, target.end) + '\n\n      ' + markup + source.slice(target.end);
}

function updatePage(source, slug) {
  let updated = summaryBar(source, slug);
  const overview = findElementById(updated, 'overview');
  if (overview) updated = updated.slice(0, overview.start) + overviewSection(updated, slug) + updated.slice(overview.end);
  if (!updated.includes('id="elevation-profile"')) {
    const itinerary = findElementById(updated, 'itinerary');
    if (itinerary) updated = updated.slice(0, itinerary.end) + '\n\n      ' + elevationSection() + updated.slice(itinerary.end);
  } else {
    const existing = findElementById(updated, 'elevation-profile');
    if (existing) updated = updated.slice(0, existing.start) + elevationSection() + updated.slice(existing.end);
  }
  const itineraryBlock = findElementById(updated, 'itinerary');
  if (itineraryBlock) {
    let expandedItinerary = itineraryBlock.text.replace(/<details\b(?=[^>]*className="[^"]*\bat-stage\b[^"]*")[^>]*>/g, (tag) => {
      const normalized = tag.replace(/\sopen=\{[^}]*\}/g, ' open');
      return /\sopen(?:\s|>|=)/.test(normalized) ? normalized : normalized.replace(/>$/, ' open>');
    });
    if (!expandedItinerary.includes('at-itinerary-table-head')) {
      const layoutStart = /<div\b[^>]*className="[^"]*\bat-programme\b[^"]*"[^>]*>|<div\b[^>]*className="[^"]*\bat-itinerary-list\b[^"]*"[^>]*>/;
      const tableHead = '<div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>\n          ';
      expandedItinerary = expandedItinerary.replace(layoutStart, (tag) => `${tableHead}${tag}`);
    }
    updated = updated.slice(0, itineraryBlock.start) + expandedItinerary + updated.slice(itineraryBlock.end);
  }
  updated = insertBeforeId(updated, 'packing-list', 'faqs', packingSection());
  updated = insertAfterId(updated, 'rider-testimonials', 'faqs', riderTestimonialsSection());
  updated = insertBeforeId(updated, 'available-departures', 'footer', departuresSection());
  updated = insertBeforeId(updated, 'private-bike-tours', 'footer', privateBikeSection());
  updated = addContactFormImport(updated);
  return updated;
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
let overviewCount = 0;
let elevationCount = 0;
for (const file of pages) {
  const before = await readFile(file, 'utf8');
  const after = updatePage(before, path.basename(path.dirname(file)));
  if (after !== before) {
    updates.push([file, after]);
    if (before.includes('className="at-subnav"')) replaced += 1;
    if (after.includes('at-overview-v2')) overviewCount += 1;
    if (after.includes('id="elevation-profile"')) elevationCount += 1;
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

console.log(`Replaced the old section menu with the screenshot-style trip bar on ${replaced} tour pages.`);
console.log(`Applied the overview layout to ${overviewCount} pages, and added the elevation profile to ${elevationCount} pages.`);
console.log(`Added a white day-by-day itinerary table, packing list, available departures card, and private-bike offer before the footer.`);
console.log(`Placed a three-card rider testimonial section immediately after FAQs on all tour pages, using the site's existing TripAdvisor review summaries.`);
console.log(`Updated ${updates.length} page files. The right-side enquiry form contains no pricing, and existing overview copy is retained where available.`);
console.log('The compact elevation graph uses available itinerary distance and ascent figures; it labels estimates as indicative.');
console.log(`Backups saved in ${path.relative(root, backupRoot)}.`);
