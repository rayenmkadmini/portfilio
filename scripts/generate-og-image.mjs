/**
 * Generate branded OG image (1200x630) using sharp
 * Creates a premium dark-themed social preview card
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');

// SVG source for the OG card — premium dark editorial style
const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a"/>
      <stop offset="100%" style="stop-color:#141414"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#d4a853"/>
      <stop offset="100%" style="stop-color:#f0d69e"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="15%" r="50%">
      <stop offset="0%" style="stop-color:#d4a853;stop-opacity:0.12"/>
      <stop offset="100%" style="stop-color:#d4a853;stop-opacity:0"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Subtle grid pattern -->
  <g opacity="0.04" stroke="#d4a853" stroke-width="1">
    <line x1="0" y1="157" x2="1200" y2="157"/>
    <line x1="0" y1="315" x2="1200" y2="315"/>
    <line x1="0" y1="472" x2="1200" y2="472"/>
    <line x1="300" y1="0" x2="300" y2="630"/>
    <line x1="600" y1="0" x2="600" y2="630"/>
    <line x1="900" y1="0" x2="900" y2="630"/>
  </g>

  <!-- Accent bar -->
  <rect x="80" y="208" width="64" height="6" rx="3" fill="url(#accent)"/>

  <!-- Name -->
  <text x="80" y="290" font-family="Georgia, 'Times New Roman', serif" font-size="76" font-weight="700" fill="#ffffff" letter-spacing="-2">Rayen Mkadmini</text>

  <!-- Tagline -->
  <text x="80" y="352" font-family="Georgia, 'Times New Roman', serif" font-size="30" fill="#a3a3a3">Founder &amp; CEO of NUQYAN</text>

  <!-- Roles -->
  <text x="80" y="410" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#737373">Full-Stack Developer · AI &amp; Automation · Creative Technologist</text>

  <!-- Location -->
  <g transform="translate(80, 480)">
    <circle cx="10" cy="10" r="4" fill="#d4a853"/>
    <text x="26" y="17" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#a3a3a3">Tunisia</text>
  </g>

  <!-- Domain -->
  <text x="80" y="565" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#d4a853" letter-spacing="1">rayenmkadmini.nuqyan.tn</text>

  <!-- Monogram badge -->
  <g transform="translate(980, 440)">
    <rect x="0" y="0" width="140" height="140" rx="24" fill="#141414" stroke="#d4a853" stroke-width="2"/>
    <text x="70" y="92" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="64" font-weight="700" fill="url(#accent)">RM</text>
  </g>
</svg>`;

const outPath = path.join(publicDir, 'og-image.jpg');

await sharp(Buffer.from(svg))
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(outPath);

const stats = fs.statSync(outPath);
console.log(`✓ Generated ${outPath} (${(stats.size / 1024).toFixed(1)} KB)`);