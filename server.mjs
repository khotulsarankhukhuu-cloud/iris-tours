import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

const BLOCKED_FILES = new Set([
  '/server.mjs',
  '/package.json',
  '/package-lock.json',
  '/.env',
  '/.env.example',
]);

/* --------------------------------------------------------------------------
 * Minimal Zero-Dependency ZIP Builder (CRC32 + Deflate)
 * -------------------------------------------------------------------------- */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBuffer(entries) {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  const now = new Date();
  const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xffff;
  const dosDate = ((((now.getFullYear() - 1980) & 0x7f) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xffff;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, '/'), 'utf8');
    const rawData = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const compressed = zlib.deflateRawSync(rawData);
    const useDeflate = compressed.length < rawData.length;
    const payload = useDeflate ? compressed : rawData;
    const method = useDeflate ? 8 : 0;
    const crc = crc32(rawData);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localChunks.push(localHeader, nameBuf, payload);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(entries.length, 8);
  endRecord.writeUInt16LE(entries.length, 10);
  endRecord.writeUInt32LE(centralDir.length, 12);
  endRecord.writeUInt32LE(offset, 16);
  endRecord.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDir, endRecord]);
}

async function collectDirectoryFiles(relDir, prefix = '') {
  const results = [];
  const absDir = path.join(ROOT_DIR, relDir);
  let dirents = [];
  try {
    dirents = await fs.readdir(absDir, { withFileTypes: true });
  } catch {
    return results;
  }
  for (const d of dirents) {
    if (d.name.startsWith('.')) continue;
    const relPath = path.posix.join(relDir, d.name);
    if (d.isDirectory()) {
      const nested = await collectDirectoryFiles(relPath, prefix);
      results.push(...nested);
    } else if (d.isFile()) {
      if (relPath === 'js/export-preview.js') continue;
      const data = await fs.readFile(path.join(ROOT_DIR, relPath));
      results.push({ name: prefix + relPath, data });
    }
  }
  return results;
}

function cleanHtmlForExport(rawHtml) {
  return rawHtml
    .replace(/<!--\s*PREVIEW_EXPORT_START\s*-->[\s\S]*?<!--\s*PREVIEW_EXPORT_END\s*-->\s*/g, '')
    .replace(/\?v=\d+/g, '');
}

function createWpPluginPhp() {
  return `<?php
/**
 * Plugin Name: IRIS TOURS Mongolia
 * Description: Embeds the IRIS TOURS Mongolia static website anywhere using the [iris_tours] shortcode. Edit site-config.js inside this plugin's site/ folder to update text and tours.
 * Version: 1.0.0
 * Author: Iris Tours LLC
 */

if (!defined('ABSPATH')) {
    exit;
}

function iris_tours_mongolia_shortcode($atts) {
    $atts = shortcode_atts(array(
        'height' => '900px',
    ), $atts, 'iris_tours');

    $site_url = esc_url(plugins_url('site/index.html', __FILE__));
    $height = esc_attr($atts['height']);

    return '<div style="width:100%;margin:0 auto;">'
        . '<iframe src="' . $site_url . '" title="IRIS TOURS Mongolia" '
        . 'style="width:100%;height:' . $height . ';min-height:700px;border:0;display:block;border-radius:12px;" '
        . 'loading="lazy" allowfullscreen></iframe>'
        . '</div>';
}
add_shortcode('iris_tours', 'iris_tours_mongolia_shortcode');
`;
}

function createReadmeTxt() {
  return `IRIS TOURS MONGOLIA — STATIC HTML WEBSITE PACKAGE
===================================================

FILES INCLUDED:
- index.html      Main HTML page
- styles.css      All page styling
- site-config.js  Single editable configuration file (destinations, itineraries, team, contact info, EN/JA/MN text)
- js/             Pure vanilla JavaScript (icons.js, audio.js, app.js)
- images/              Expedition & destination photography
- assets/              Brand logo & exhibition banner
- google-apps-script/  Ready-to-paste Google Sheets + email alert webhook script & setup guide
- favicon.ico          Site icon

HOW TO EDIT WEBSITE TEXT OR TOURS:
Open site-config.js in any text editor (Notepad, TextEdit, VS Code), change the text inside quotes, save, and upload/overwrite site-config.js on your web host.

HOW TO PUBLISH:
1. Upload ALL files and folders in this ZIP to your web host (cPanel public_html, Netlify Drop, GitHub Pages, or a subfolder on your WordPress server).
2. To embed into Google Sites: In Google Sites click Insert -> Embed -> By URL (or paste an <iframe> pointing to your uploaded index.html URL).
`;
}

async function createExportZip(exportType) {
  const isWp = exportType === 'wp';
  const sitePrefix = isWp ? 'iris-tours-mongolia/site/' : '';
  const entries = [];

  const rawIndex = await fs.readFile(path.join(ROOT_DIR, 'index.html'), 'utf8');
  entries.push({ name: `${sitePrefix}index.html`, data: Buffer.from(cleanHtmlForExport(rawIndex), 'utf8') });

  for (const singleFile of ['styles.css', 'site-config.js', 'favicon.ico']) {
    try {
      const data = await fs.readFile(path.join(ROOT_DIR, singleFile));
      entries.push({ name: `${sitePrefix}${singleFile}`, data });
    } catch {
      // skip if absent
    }
  }

  for (const folder of ['js', 'images', 'assets', 'google-apps-script']) {
    const dirEntries = await collectDirectoryFiles(folder, sitePrefix);
    entries.push(...dirEntries);
  }

  if (isWp) {
    entries.push({
      name: 'iris-tours-mongolia/iris-tours-mongolia.php',
      data: Buffer.from(createWpPluginPhp(), 'utf8'),
    });
    entries.push({
      name: 'iris-tours-mongolia/README.txt',
      data: Buffer.from(createReadmeTxt(), 'utf8'),
    });
  } else {
    entries.push({
      name: 'README-HOW-TO-EDIT.txt',
      data: Buffer.from(createReadmeTxt(), 'utf8'),
    });
  }

  return buildZipBuffer(entries);
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/api/export') {
      const exportType = reqUrl.searchParams.get('type') === 'wp' ? 'wp' : 'static';
      const filename = exportType === 'wp' ? 'iris-tours-wp-plugin.zip' : 'iris-tours-static-html.zip';
      const zipBuffer = await createExportZip(exportType);
      res.writeHead(200, {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': String(zipBuffer.length),
        'Cache-Control': 'no-store',
      });
      res.end(zipBuffer);
      return;
    }

    if (pathname === '/export.html') {
      res.writeHead(302, { Location: '/?export=1' });
      res.end();
      return;
    }

    if (pathname === '/') {
      pathname = '/index.html';
    }

    if (BLOCKED_FILES.has(pathname) || pathname.startsWith('/.')) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const safeRelPath = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
    const fullPath = path.resolve(ROOT_DIR, `.${path.sep}${safeRelPath}`);

    if (!fullPath.startsWith(ROOT_DIR + path.sep) && fullPath !== ROOT_DIR) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let stat;
    try {
      stat = await fs.stat(fullPath);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const targetPath = stat.isDirectory() ? path.join(fullPath, 'index.html') : fullPath;
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    const data = await fs.readFile(targetPath);
    const isDynamicAsset = ext === '.html' || ext === '.css' || ext === '.js' || ext === '.mjs' || ext === '.json';
    res.writeHead(200, {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': isDynamicAsset ? 'no-cache, must-revalidate' : 'public, max-age=3600',
    });
    res.end(data);
  } catch (err) {
    console.error('Static server error:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`IRIS TOURS static server running at http://${HOST}:${PORT}`);
});
