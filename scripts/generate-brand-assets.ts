/**
 * Generates every brand image in `public/` from the logo SVGs:
 * favicons, touch icons, logo.png and one social image per language.
 *
 * Usage: node scripts/generate-brand-assets.ts
 */

import { chromium, type Page } from 'playwright';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const logoDir = path.join(root, 'src/assets/logo');
const publicDir = path.join(root, 'public');

const BG = '#ffd02e';
const PIE = '#0b7a43';
const INK = '#06301b';

const questions = [
  {
    file: 'og-image.png',
    title: 'How much CTO do you need?',
    subtitle: 'Fractional CTO for startups',
  },
  {
    file: 'og-image-es.png',
    title: '¿Cuánto CTO necesitas?',
    subtitle: 'CTO fraccional para startups',
  },
];

async function shoot(
  page: Page,
  html: string,
  width: number,
  height: number
): Promise<Buffer> {
  await page.setViewportSize({ width, height });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ type: 'png', omitBackground: true });
}

/** Wraps one PNG in an ICO container. */
function toIco(png: Buffer, size: number): Buffer {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18);
  return Buffer.concat([header, png]);
}

const lockup = await readFile(path.join(logoDir, 'lockup.svg'), 'utf8');
const favicon = await readFile(path.join(logoDir, 'favicon.svg'), 'utf8');
const font = await readFile(
  path.join(
    root,
    'node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'
  ),
  'base64'
);

const base = `
  @font-face {
    font-family: Gabarito;
    font-weight: 400 900;
    src: url(data:font/woff2;base64,${font});
  }
  * { margin: 0; box-sizing: border-box; }
  body {
    --pie: ${PIE};
    --bg: ${BG};
    color: ${INK};
    font-family: Gabarito;
  }
  svg { display: block; }`;

const browser = await chromium.launch();
const page = await browser.newPage();

async function icon(size: number, fullBleed = false): Promise<Buffer> {
  // iOS and Android round the corners themselves
  const svg = fullBleed ? favicon.replace(/ rx="[\d.]+"/, '') : favicon;
  return shoot(
    page,
    `<style>${base} svg { width: ${size}px; height: ${size}px; }</style>${svg}`,
    size,
    size
  );
}

await copyFile(
  path.join(logoDir, 'favicon.svg'),
  path.join(publicDir, 'favicon.svg')
);
await writeFile(path.join(publicDir, 'favicon.ico'), toIco(await icon(32), 32));
await writeFile(
  path.join(publicDir, 'apple-touch-icon.png'),
  await icon(180, true)
);
for (const size of [192, 512]) {
  await writeFile(
    path.join(publicDir, `android-chrome-${size}x${size}.png`),
    await icon(size, true)
  );
}

await writeFile(
  path.join(publicDir, 'logo.png'),
  await shoot(
    page,
    `<style>${base}
      body { display: grid; place-items: center; height: 600px; background: ${BG}; }
      svg { width: 960px; height: 320px; }
    </style>${lockup}`,
    1200,
    600
  )
);

for (const { file, title, subtitle } of questions) {
  await writeFile(
    path.join(publicDir, file),
    await shoot(
      page,
      `<style>${base}
        body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: ${BG}; }
        .text { position: absolute; inset: 56px auto 56px 64px; width: 620px; display: flex; flex-direction: column; justify-content: space-between; }
        .text svg { align-self: flex-start; height: 58px; }
        h1 { font-size: 118px; font-weight: 800; line-height: .88; letter-spacing: -.035em; text-wrap: balance; }
        p { font-size: 36px; font-weight: 600; }
        .pie { position: absolute; top: -35px; left: 640px; width: 700px; }
      </style>
      <div class="text">${lockup}<h1>${title}</h1><p>${subtitle}</p></div>
      <svg class="pie" viewBox="-104 -104 208 208" fill="${PIE}">
        <circle r="100" opacity=".18"/>
        <path transform="translate(2.4 1)" d="M0 0V-100A100 100 0 1 1 -70.71 70.71Z"/>
      </svg>`,
      1200,
      630
    )
  );
}

await browser.close();
