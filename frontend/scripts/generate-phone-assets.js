import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const finishes = [
  { id: 'black', name: 'Black', frame: '#34363a', back: '#17191d', highlight: '#6d7178' },
  { id: 'silver', name: 'Silver', frame: '#cbd0d4', back: '#e1e4e5', highlight: '#ffffff' },
  { id: 'glacier', name: 'Glacier', frame: '#b7c8d0', back: '#dce6e9', highlight: '#ffffff' },
  { id: 'burgundy', name: 'Burgundy', frame: '#6f2732', back: '#8d3d48', highlight: '#d9a0a5' }
];

const models = [
  { id: 'pro', name: 'iPhone 18 Pro', scale: 1 },
  { id: 'pro-max', name: 'iPhone 18 Pro Max', scale: 1.09 }
];

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.resolve(scriptDir, '../public/products');
fs.mkdirSync(outputDir, { recursive: true });

function frontSvg(finish, model) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 760" role="img" aria-labelledby="title desc">
  <title id="title">Illustrative ${model.name} front view in ${finish.name}</title>
  <desc id="desc">Original illustrative artwork, not an official Apple product render or photograph.</desc>
  <defs>
    <linearGradient id="frame" x1="0" x2="1"><stop stop-color="${finish.highlight}"/><stop offset=".18" stop-color="${finish.frame}"/><stop offset=".72" stop-color="${finish.frame}"/><stop offset="1" stop-color="${finish.highlight}"/></linearGradient>
    <linearGradient id="glass" x1=".12" x2=".88" y1="0" y2="1"><stop stop-color="#252d3a"/><stop offset=".45" stop-color="#080a0d"/><stop offset="1" stop-color="#4d5967"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="${finish.highlight}" stop-opacity=".42"/><stop offset="1" stop-color="${finish.highlight}" stop-opacity="0"/></radialGradient>
  </defs>
  <g transform="translate(${210 - 210 * model.scale} ${338 - 338 * model.scale}) scale(${model.scale})">
  <ellipse cx="210" cy="710" rx="150" ry="22" fill="#101113" opacity=".18"/>
  <ellipse cx="210" cy="380" rx="210" ry="330" fill="url(#glow)" opacity=".48"/>
  <g transform="translate(75 28)">
    <rect width="270" height="620" rx="56" fill="url(#frame)" stroke="${finish.highlight}" stroke-opacity=".7" stroke-width="3"/>
    <rect x="10" y="10" width="250" height="600" rx="48" fill="#07080a"/>
    <rect x="18" y="18" width="234" height="584" rx="41" fill="url(#glass)"/>
    <rect x="91" y="30" width="88" height="27" rx="14" fill="#050608"/>
    <circle cx="180" cy="43" r="4" fill="#27344a"/>
    <path d="M25 100C70 54 167 36 238 70" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>
    <text x="135" y="330" fill="#f4f1ea" text-anchor="middle" font-family="Arial,sans-serif" font-size="82" font-weight="700" letter-spacing="-7">18</text>
    <text x="135" y="362" fill="${finish.highlight}" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="4">A NEW PERSPECTIVE</text>
  </g>
  </g>
</svg>`;
}

function rearSvg(finish, model) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 760" role="img" aria-labelledby="title desc">
  <title id="title">Illustrative ${model.name} rear view in ${finish.name}</title>
  <desc id="desc">Original illustrative artwork, not an official Apple product render or photograph.</desc>
  <defs>
    <linearGradient id="frame" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${finish.highlight}"/><stop offset=".16" stop-color="${finish.frame}"/><stop offset=".58" stop-color="${finish.frame}"/><stop offset="1" stop-color="${finish.highlight}"/></linearGradient>
    <linearGradient id="back" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${finish.highlight}"/><stop offset=".48" stop-color="${finish.back}"/><stop offset="1" stop-color="${finish.frame}"/></linearGradient>
    <radialGradient id="lens"><stop stop-color="#7e96af"/><stop offset=".38" stop-color="#1a2027"/><stop offset=".75" stop-color="#08090b"/><stop offset="1" stop-color="#34393f"/></radialGradient>
  </defs>
  <g transform="translate(${210 - 210 * model.scale} ${338 - 338 * model.scale}) scale(${model.scale})">
  <ellipse cx="210" cy="710" rx="150" ry="22" fill="#101113" opacity=".18"/>
  <g transform="translate(75 28)">
    <rect width="270" height="620" rx="56" fill="url(#frame)" stroke="${finish.highlight}" stroke-opacity=".8" stroke-width="3"/>
    <rect x="10" y="10" width="250" height="600" rx="48" fill="url(#back)"/>
    <rect x="25" y="25" width="150" height="166" rx="36" fill="${finish.frame}" opacity=".82" stroke="${finish.highlight}" stroke-opacity=".7"/>
    <g>
      <circle cx="65" cy="69" r="28" fill="#17191c" stroke="${finish.highlight}" stroke-width="3"/>
      <circle cx="65" cy="69" r="17" fill="url(#lens)"/>
      <circle cx="65" cy="69" r="6" fill="#050608"/>
      <circle cx="135" cy="69" r="28" fill="#17191c" stroke="${finish.highlight}" stroke-width="3"/>
      <circle cx="135" cy="69" r="17" fill="url(#lens)"/>
      <circle cx="135" cy="69" r="6" fill="#050608"/>
      <circle cx="65" cy="139" r="28" fill="#17191c" stroke="${finish.highlight}" stroke-width="3"/>
      <circle cx="65" cy="139" r="17" fill="url(#lens)"/>
      <circle cx="65" cy="139" r="6" fill="#050608"/>
      <circle cx="137" cy="139" r="9" fill="#f6ecce"/>
      <circle cx="153" cy="139" r="5" fill="#5b5c5a"/>
    </g>
    <path d="M35 590c55-90 150-104 205-172v167H35z" fill="#fff" opacity=".07"/>
  </g>
  </g>
</svg>`;
}

function sideSvg(finish, model) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 760" role="img" aria-labelledby="title desc">
  <title id="title">Illustrative ${model.name} side profile in ${finish.name}</title>
  <desc id="desc">Original illustrative artwork, not an official Apple product render or photograph.</desc>
  <defs>
    <linearGradient id="frame" x1="0" x2="1"><stop stop-color="${finish.highlight}"/><stop offset=".2" stop-color="${finish.frame}"/><stop offset=".72" stop-color="${finish.frame}"/><stop offset="1" stop-color="${finish.highlight}"/></linearGradient>
    <linearGradient id="side" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${finish.highlight}"/><stop offset=".42" stop-color="${finish.back}"/><stop offset="1" stop-color="${finish.frame}"/></linearGradient>
    <linearGradient id="glass" x1="0" x2="1"><stop stop-color="#080a0d"/><stop offset=".55" stop-color="#252b32"/><stop offset="1" stop-color="#07080a"/></linearGradient>
    <linearGradient id="sheen" x1="0" x2="1"><stop stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
    <filter id="shadow" x="-80%" y="-15%" width="260%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="13"/><feOffset dy="16"/><feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <g transform="translate(${110 - 110 * model.scale} ${338 - 338 * model.scale}) scale(${model.scale})">
  <ellipse cx="110" cy="710" rx="74" ry="19" fill="#101113" opacity=".18"/>
  <g filter="url(#shadow)">
    <rect x="76" y="59" width="68" height="628" rx="31" fill="url(#frame)" stroke="${finish.highlight}" stroke-opacity=".82" stroke-width="2"/>
    <rect x="82" y="66" width="56" height="614" rx="26" fill="url(#side)"/>
    <path d="M92 76h35v594H92z" fill="${finish.frame}" opacity=".66"/>
    <rect x="77" y="93" width="8" height="560" rx="4" fill="url(#glass)"/>
    <path d="M87 95v556" stroke="url(#sheen)" stroke-width="2"/>
    <path d="M85 114h52M85 642h52" stroke="${finish.highlight}" stroke-opacity=".78" stroke-width="3"/>
    <rect x="67" y="166" width="10" height="52" rx="4" fill="url(#frame)" stroke="${finish.highlight}" stroke-opacity=".65"/>
    <rect x="67" y="234" width="10" height="52" rx="4" fill="url(#frame)" stroke="${finish.highlight}" stroke-opacity=".65"/>
    <rect x="143" y="218" width="10" height="86" rx="4" fill="url(#frame)" stroke="${finish.highlight}" stroke-opacity=".7"/>
    <path d="M143 124h7v78h-7z" fill="${finish.frame}" stroke="${finish.highlight}" stroke-opacity=".75"/>
    <circle cx="151" cy="143" r="5" fill="#25292e" stroke="${finish.highlight}" stroke-width="2"/>
    <circle cx="151" cy="183" r="5" fill="#25292e" stroke="${finish.highlight}" stroke-width="2"/>
    <path d="M96 84v570" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>
  </g>
  </g>
</svg>`;
}

for (const finish of finishes) {
  for (const model of models) {
    fs.writeFileSync(path.join(outputDir, `${finish.id}-${model.id}-front.svg`), frontSvg(finish, model));
    fs.writeFileSync(path.join(outputDir, `${finish.id}-${model.id}-rear.svg`), rearSvg(finish, model));
    fs.writeFileSync(path.join(outputDir, `${finish.id}-${model.id}-side.svg`), sideSvg(finish, model));
  }
}
