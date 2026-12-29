/**
 * 이곳저곳 B안 브랜드 아이콘·파비콘 생성기 (2026-12-29)
 *
 * B안 심볼 '연결된 두 공간 · 링크형'(424×300 좌표계, src/lib/brand-mark.ts 와 같은 경로)을
 * SVG 원본과 PWA·파비콘 PNG/ICO 로 뽑는다.
 *
 *   node scripts/gen_brand_icons.mjs
 *
 * 만들어지는 파일
 *   public/brand/logo-mark.svg          기본(밝은 배경용) 심볼, 투명 배경
 *   public/brand/logo-mark-light.svg    어두운 배경용(크림+오렌지) 심볼, 투명 배경
 *   public/icons/icon.svg               라이트 타일(둥근 사각형) 파비콘 SVG
 *   public/icons/icon-dark.svg          다크 타일(에스프레소) SVG
 *   src/app/icon.svg                    Next.js 메타데이터 아이콘(= icon.svg 와 동일)
 *   public/icons/icon-192.png · icon-512.png · apple-touch-icon.png (180)   라이트 풀블리드
 *   public/icons/icon-dark-192.png · icon-dark-512.png                       다크 풀블리드
 *   public/icons/favicon-16.png · favicon-32.png · favicon-48.png            라이트 타일(투명 모서리)
 *   public/favicon.ico                  16/32/48 멀티 해상도
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const ICONS_DIR = path.join(PUBLIC_DIR, "icons");
const BRAND_DIR = path.join(PUBLIC_DIR, "brand");

const VIEW_W = 424;
const VIEW_H = 300;

const PALETTE = { dark: "#5C3D2E", light: "#B87B56", point: "#E07A3F" };
const PALETTE_ON_DARK = { dark: "#FBF7F2", light: "#E8864A", point: "#E8864A" };
const CREAM = "#FBF7F2";
const ESPRESSO = "#5C3D2E";
const LINE = "#E9DCCB";

const PATHS = {
  darkFrame:
    "M71 0H179.36A118 118 0 0 0 137.08 46H71A25 25 0 0 0 46 71V229A25 25 0 0 0 71 254H182A54 54 0 0 0 236 200V173H282V200A100 100 0 0 1 182 300H71A71 71 0 0 1 0 229V71A71 71 0 0 1 71 0Z",
  darkSquare: "M236 64H282V127H236Z",
  lightFrame:
    "M242 0H353A71 71 0 0 1 424 71V229A71 71 0 0 1 353 300H242.02A118 118 0 0 0 285.4 254H353A25 25 0 0 0 378 229V71A25 25 0 0 0 353 46H242A55 55 0 0 0 187 101V127H141V101A101 101 0 0 1 242 0Z",
  lightSquare: "M141 173H189V236H141Z",
  centerSquare: "M189 127H235V173H189Z",
};

function markPaths(p) {
  return [
    `<path fill="${p.dark}" d="${PATHS.darkFrame}"/>`,
    `<path fill="${p.dark}" d="${PATHS.darkSquare}"/>`,
    `<path fill="${p.light}" d="${PATHS.lightFrame}"/>`,
    `<path fill="${p.light}" d="${PATHS.lightSquare}"/>`,
    `<path fill="${p.point}" d="${PATHS.centerSquare}"/>`,
  ].join("");
}

function markSvg(palette) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" width="${VIEW_W}" height="${VIEW_H}" role="img" aria-label="이곳저곳">
  <title>이곳저곳</title>
  ${markPaths(palette)}
</svg>
`;
}

/** 정사각형 타일 SVG — 둥근 모서리(투명 코너) + 브랜드 심볼 */
function tileSvg({ size = 512, bg, palette, rounded = true }) {
  const markW = size * 0.74;
  const scale = markW / VIEW_W;
  const markH = VIEW_H * scale;
  const x = (size - markW) / 2;
  const y = (size - markH) / 2;
  const radius = size * 0.22;
  const rect = rounded
    ? `<rect width="${size}" height="${size}" rx="${radius}" fill="${bg}"/>` +
      `<rect x="${size * 0.008}" y="${size * 0.008}" width="${size * 0.984}" height="${size * 0.984}" rx="${radius * 0.984}" fill="none" stroke="${bg === CREAM ? LINE : "#6B4A39"}" stroke-width="${size * 0.012}"/>`
    : `<rect width="${size}" height="${size}" fill="${bg}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  ${rect}
  <g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(5)})">${markPaths(palette)}</g>
</svg>
`;
}

async function renderPng(svg, size) {
  // 4배 밀도로 슈퍼샘플링한 뒤 Lanczos 로 줄여 곡선 계단현상을 없앤다.
  const big = await sharp(Buffer.from(svg), { density: 96 * 4 })
    .resize(size, size, { kernel: "lanczos3" })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
  return big;
}

/** PNG 프레임들을 멀티 해상도 .ico 로 묶는다 (Vista+ PNG-compressed ICO) */
function buildIco(frames) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  const entries = [];
  let offset = 6 + 16 * frames.length;
  for (const { size, png } of frames) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += png.length;
  }
  return Buffer.concat([header, ...entries, ...frames.map((f) => f.png)]);
}

async function main() {
  fs.mkdirSync(ICONS_DIR, { recursive: true });
  fs.mkdirSync(BRAND_DIR, { recursive: true });

  // 1) 심볼 SVG (투명 배경)
  fs.writeFileSync(path.join(BRAND_DIR, "logo-mark.svg"), markSvg(PALETTE));
  fs.writeFileSync(path.join(BRAND_DIR, "logo-mark-light.svg"), markSvg(PALETTE_ON_DARK));

  // 2) 타일 SVG (파비콘·앱 메타데이터용)
  const lightTile = tileSvg({ bg: CREAM, palette: PALETTE });
  const darkTile = tileSvg({ bg: ESPRESSO, palette: PALETTE_ON_DARK });
  fs.writeFileSync(path.join(ICONS_DIR, "icon.svg"), lightTile);
  fs.writeFileSync(path.join(ICONS_DIR, "icon-dark.svg"), darkTile);
  fs.writeFileSync(path.join(ROOT, "src", "app", "icon.svg"), lightTile);

  // 3) PWA·앱 아이콘 PNG — OS 가 자체 마스킹하므로 풀블리드 정사각형
  const lightFull = tileSvg({ bg: CREAM, palette: PALETTE, rounded: false });
  const darkFull = tileSvg({ bg: ESPRESSO, palette: PALETTE_ON_DARK, rounded: false });
  const pngJobs = [
    ["icon-192.png", lightFull, 192],
    ["icon-512.png", lightFull, 512],
    ["apple-touch-icon.png", lightFull, 180],
    ["icon-dark-192.png", darkFull, 192],
    ["icon-dark-512.png", darkFull, 512],
  ];
  for (const [name, svg, size] of pngJobs) {
    const out = path.join(ICONS_DIR, name);
    fs.writeFileSync(out, await renderPng(svg, size));
    console.log(`${path.relative(ROOT, out)}  ${size}x${size}`);
  }

  // 4) 파비콘 PNG·ICO — 둥근 타일(모서리 투명)
  const icoFrames = [];
  for (const size of [16, 32, 48]) {
    const png = await renderPng(lightTile, size);
    fs.writeFileSync(path.join(ICONS_DIR, `favicon-${size}.png`), png);
    icoFrames.push({ size, png });
    console.log(`public/icons/favicon-${size}.png  ${size}x${size}`);
  }
  fs.writeFileSync(path.join(PUBLIC_DIR, "favicon.ico"), buildIco(icoFrames));
  console.log("public/favicon.ico  16/32/48");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
