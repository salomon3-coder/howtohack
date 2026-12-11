/**
 * Generates /public/brand/og-default.png — 1200×630 default OG image for HowToHack.
 * Run once: node scripts/generate-og-image.mjs
 */

import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "../public/brand/og-default.png");

const W = 1200;
const H = 630;

// Brand colours (matches global.css)
const TEAL        = "#0d9488";
const TEAL_DARK   = "#0f766e";
const TEAL_LIGHT  = "#ccfbf1";
const BG          = "#f4f1ec";
const TEXT_DARK   = "#0c1222";
const TEXT_MID    = "#1e293b";
const ORANGE      = "#ea580c";
const WHITE       = "#ffffff";

// ─── SVG ────────────────────────────────────────────────────────────────────
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <!-- Warm parchment background gradient -->
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"   stop-color="#faf8f5"/>
      <stop offset="100%" stop-color="#ede8e1"/>
    </linearGradient>

    <!-- Teal brand gradient (left accent bar + logo bg) -->
    <linearGradient id="teal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="${TEAL}"/>
      <stop offset="100%" stop-color="${TEAL_DARK}"/>
    </linearGradient>

    <!-- Soft radial glow top-left -->
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
        gradientTransform="translate(120 120) scale(560 380)">
      <stop offset="0%"   stop-color="${TEAL}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${TEAL}" stop-opacity="0"/>
    </radialGradient>

    <!-- Warm glow bottom-right -->
    <radialGradient id="glow2" cx="1" cy="1" r="1" gradientUnits="userSpaceOnUse"
        gradientTransform="translate(1080 510) scale(480 320)">
      <stop offset="0%"   stop-color="${ORANGE}" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="${ORANGE}" stop-opacity="0"/>
    </radialGradient>

    <clipPath id="round">
      <rect width="${W}" height="${H}" rx="0"/>
    </clipPath>
  </defs>

  <!-- ── Background ── -->
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <!-- ── Left teal accent bar ── -->
  <rect x="0" y="0" width="14" height="${H}" fill="url(#teal)"/>

  <!-- ── Top decorative line ── -->
  <rect x="14" y="0" width="${W}" height="4" fill="${TEAL}" opacity="0.18"/>

  <!-- ── Bottom stripe ── -->
  <rect x="0" y="${H - 72}" width="${W}" height="72" fill="${TEXT_DARK}" opacity="0.96"/>

  <!-- ── Logo mark (SVG-in-SVG inline geometric mark) ──
       Simple geometric "HH" monogram / hex mark representing "hack" -->
  <g transform="translate(80, 84)">
    <!-- Outer circle -->
    <circle cx="56" cy="56" r="56" fill="${TEAL}" opacity="0.12"/>
    <!-- Inner shape: stylised terminal prompt ">" inside rounded square -->
    <rect x="16" y="16" width="80" height="80" rx="20" fill="url(#teal)"/>
    <!-- ">" chevron in white -->
    <polyline points="38,42 62,56 38,70"
              fill="none" stroke="${WHITE}" stroke-width="7"
              stroke-linecap="round" stroke-linejoin="round"/>
    <!-- underscore cursor -->
    <rect x="64" y="68" width="18" height="6" rx="3" fill="${WHITE}" opacity="0.85"/>
  </g>

  <!-- ── HowToHack wordmark ── -->
  <text x="200" y="114"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="72"
        font-weight="700"
        letter-spacing="-2"
        fill="${TEXT_DARK}">HowTo<tspan fill="${TEAL}">Hack</tspan></text>

  <!-- ── Tagline ── -->
  <text x="202" y="166"
        font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="26"
        font-weight="400"
        letter-spacing="0.5"
        fill="${TEXT_MID}"
        opacity="0.75">Ethical how-tos for real life.</text>

  <!-- ── Divider ── -->
  <rect x="80" y="200" width="560" height="2" rx="1" fill="${TEAL}" opacity="0.25"/>

  <!-- ── Main value propositions ── -->
  <!-- Row 1 -->
  <g transform="translate(80, 244)">
    <rect width="10" height="10" rx="2" fill="${TEAL}"/>
    <text x="24" y="10"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="22" fill="${TEXT_DARK}" opacity="0.82">Step-by-step guides for home, tech &amp; productivity</text>
  </g>
  <!-- Row 2 -->
  <g transform="translate(80, 292)">
    <rect width="10" height="10" rx="2" fill="${TEAL}"/>
    <text x="24" y="10"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="22" fill="${TEXT_DARK}" opacity="0.82">Plain-language explanations, no jargon</text>
  </g>
  <!-- Row 3 -->
  <g transform="translate(80, 340)">
    <rect width="10" height="10" rx="2" fill="${TEAL}"/>
    <text x="24" y="10"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="22" fill="${TEXT_DARK}" opacity="0.82">Practical, ethical &amp; always free to read</text>
  </g>

  <!-- ── Right illustration: stacked "terminal" card ── -->
  <g transform="translate(760, 88)">
    <!-- Card shadow -->
    <rect x="8" y="8" width="352" height="220" rx="18" fill="${TEXT_DARK}" opacity="0.10"/>
    <!-- Card body -->
    <rect width="352" height="220" rx="18" fill="${WHITE}" opacity="0.92"/>
    <!-- Card top bar -->
    <rect width="352" height="44" rx="18" fill="${TEXT_DARK}" opacity="0.88"/>
    <rect y="28" width="352" height="16" fill="${TEXT_DARK}" opacity="0.88"/>
    <!-- Traffic lights -->
    <circle cx="24" cy="22" r="7" fill="#ff5f57"/>
    <circle cx="46" cy="22" r="7" fill="#febc2e"/>
    <circle cx="68" cy="22" r="7" fill="#28c840"/>
    <!-- Terminal text lines -->
    <text x="24" y="82"
          font-family="'Courier New', Courier, monospace"
          font-size="17" fill="${TEAL}">$ how-to-hack --topic wifi</text>
    <text x="24" y="112"
          font-family="'Courier New', Courier, monospace"
          font-size="15" fill="${TEXT_MID}" opacity="0.7">✓ Restart router (clear cache)</text>
    <text x="24" y="136"
          font-family="'Courier New', Courier, monospace"
          font-size="15" fill="${TEXT_MID}" opacity="0.7">✓ Switch to 5 GHz band</text>
    <text x="24" y="160"
          font-family="'Courier New', Courier, monospace"
          font-size="15" fill="${TEXT_MID}" opacity="0.7">✓ Change Wi-Fi channel</text>
    <text x="24" y="184"
          font-family="'Courier New', Courier, monospace"
          font-size="15" fill="${TEXT_MID}" opacity="0.7">✓ Enable QoS priority</text>
    <!-- blinking cursor line -->
    <rect x="24" y="196" width="12" height="3" rx="1" fill="${TEAL}" opacity="0.6"/>
  </g>

  <!-- ── Second card (slightly rotated, behind) ── -->
  <g transform="translate(800, 330)">
    <rect x="6" y="6" width="320" height="180" rx="14" fill="${TEXT_DARK}" opacity="0.07"/>
    <rect width="320" height="180" rx="14" fill="${WHITE}" opacity="0.75"/>
    <rect width="320" height="38" rx="14" fill="${TEAL}" opacity="0.85"/>
    <rect y="24" width="320" height="14" fill="${TEAL}" opacity="0.85"/>
    <text x="20" y="24"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="15" font-weight="600" fill="${WHITE}">Fix 4: Change Wi-Fi Channel</text>
    <text x="20" y="68"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="14" fill="${TEXT_MID}" opacity="0.75">Best for 2.4 GHz: channels 1, 6 or 11</text>
    <text x="20" y="94"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="14" fill="${TEXT_MID}" opacity="0.75">Use Wi-Fi Analyzer to find open slots</text>
    <text x="20" y="120"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="14" fill="${TEXT_MID}" opacity="0.75">Log into router at 192.168.1.1</text>
    <!-- mini progress bar -->
    <rect x="20" y="142" width="280" height="8" rx="4" fill="${TEAL}" opacity="0.12"/>
    <rect x="20" y="142" width="196" height="8" rx="4" fill="${TEAL}" opacity="0.7"/>
  </g>

  <!-- ── Bottom bar content ── -->
  <!-- URL left -->
  <text x="38" y="${H - 24}"
        font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="22" font-weight="600"
        letter-spacing="0.3"
        fill="${WHITE}" opacity="0.9">howtohack.net</text>

  <!-- Dot separator -->
  <circle cx="226" cy="${H - 32}" r="3" fill="${TEAL}" opacity="0.7"/>

  <!-- Right tagline -->
  <text x="244" y="${H - 24}"
        font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="18"
        fill="${WHITE}" opacity="0.55">Practical guides · Ethical content · Free forever</text>

  <!-- ── Subtle grain texture overlay (crosshatch) ── -->
  <!-- Omitted — sharp doesn't need it and it adds complexity -->

</svg>
`.trim();

// ─── Convert SVG → PNG ───────────────────────────────────────────────────────
try {
  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(OUT);

  console.log(`✓ OG image saved → ${OUT}`);
} catch (err) {
  console.error("Error generating OG image:", err.message);
  process.exit(1);
}
