import http from 'node:http';
import { createReadStream } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3456);
const HOST = '127.0.0.1';
const DATA_DIR = path.join(__dirname, 'data');
const MUSIC_DIR = path.join(__dirname, 'music');
const VIDEO_DIR = path.join(__dirname, 'video');
const ENTRIES_FILE = path.join(DATA_DIR, 'entries.json');
const AUDIO_EXTS = new Set(['.mp3', '.m4a', '.ogg', '.wav', '.flac', '.aac']);
const VIDEO_EXTS = new Set(['.mp4', '.webm']);
const EXCLUDED_TRACK_RE = /laufey|satu\s*bulan/i;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.flac': 'audio/flac',
  '.aac': 'audio/aac',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const STATIC_ALLOWLIST = new Set([
  '/index.html',
  '/styles.css',
  '/app.js',
  '/seed-data.js',
  '/photo-assets.js',
  '/music-catalog.js',
  '/diary-2026-ebook.md',
  '/manifest.json',
  '/sw.js',
  '/icon-192.png',
  '/icon-512.png',
]);

const ILLUSTRATION_ROUTE_RE = /^\/illustrations\/[a-zA-Z0-9._-]+$/;
const PHOTO_ROUTE_RE = /^\/photos\/[a-zA-Z0-9._-]+$/;

async function readBodyJson(req, limitBytes = 5 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limitBytes) {
      throw new Error('Payload too large');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return JSON.parse(raw);
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function canonicalSongKey(filename) {
  return filename
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/\(\d+\)\s*$/g, '')
    .replace(/\[[^\]]*\]|\([^)]*\)/g, ' ')
    .replace(/#\w+/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(official|music|video|lyric|lyrics|lirik|lagu|audio|visualizer|live|indonesia|mp3|pm)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .sort()
    .join(' ');
}

async function collectMusicFilesRecursive(dir, relPrefix = '') {
  const out = [];
  const dirents = await fs.readdir(dir, { withFileTypes: true });
  for (const d of dirents) {
    const rel = relPrefix ? `${relPrefix}/${d.name}` : d.name;
    if (d.isDirectory()) {
      out.push(...(await collectMusicFilesRecursive(path.join(dir, d.name), rel)));
    } else if (
      d.isFile() &&
      AUDIO_EXTS.has(path.extname(d.name).toLowerCase()) &&
      !/\(\d+\)\.[a-z0-9]+$/i.test(d.name) &&
      !EXCLUDED_TRACK_RE.test(d.name)
    ) {
      out.push({ name: d.name, relPath: rel, inSubdir: Boolean(relPrefix) });
    }
  }
  return out;
}

async function handleApi(req, res, urlPath) {
  if (urlPath === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true });
    return true;
  }

  if (urlPath === '/api/music' && req.method === 'GET') {
    try {
      const raw = await collectMusicFilesRecursive(MUSIC_DIR);
      raw.sort((a, b) => {
        if (a.inSubdir !== b.inSubdir) return a.inSubdir ? 1 : -1;
        return a.name.localeCompare(b.name, 'id', { numeric: true });
      });
      const seen = new Set();
      const unique = [];
      for (const item of raw) {
        const key = canonicalSongKey(item.name);
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push(item);
      }
      unique.sort((a, b) => {
        if (a.inSubdir !== b.inSubdir) return a.inSubdir ? -1 : 1;
        return a.name.localeCompare(b.name, 'id', { numeric: true });
      });

      sendJson(res, 200, {
        files: unique.map(({ name, relPath }) => ({
          name,
          url: `/music/${relPath
            .split('/')
            .map((seg) => encodeURIComponent(seg))
            .join('/')}`,
        })),
      });
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        sendJson(res, 200, { files: [] });
      } else {
        sendJson(res, 500, { error: 'Gagal membaca folder musik' });
      }
    }
    return true;
  }

  if (urlPath === '/api/entries' && req.method === 'GET') {
    try {
      const raw = await fs.readFile(ENTRIES_FILE, 'utf8');
      sendJson(res, 200, JSON.parse(raw));
    } catch (err) {
      if (err.code === 'ENOENT') {
        sendJson(res, 200, { bookTitle: 'DIARY 2026', entries: [] });
      } else {
        sendJson(res, 500, { error: 'Gagal membaca data diary' });
      }
    }
    return true;
  }

  if (urlPath === '/api/entries' && req.method === 'PUT') {
    try {
      const payload = await readBodyJson(req);
      if (!payload || !Array.isArray(payload.entries)) {
        sendJson(res, 400, { error: 'Format data tidak valid' });
        return true;
      }
      await fs.mkdir(DATA_DIR, { recursive: true });
      const tmpFile = `${ENTRIES_FILE}.tmp`;
      await fs.writeFile(tmpFile, JSON.stringify(payload, null, 2), 'utf8');
      await fs.rename(tmpFile, ENTRIES_FILE);
      sendJson(res, 200, { ok: true, count: payload.entries.length });
    } catch {
      sendJson(res, 400, { error: 'Gagal menyimpan catatan' });
    }
    return true;
  }

  return false;
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${HOST}:${PORT}`);
    const urlPath = reqUrl.pathname === '/' ? '/index.html' : reqUrl.pathname;

    if (urlPath.startsWith('/api/')) {
      const handled = await handleApi(req, res, urlPath);
      if (!handled) {
        sendJson(res, 404, { error: 'Endpoint tidak ditemukan' });
      }
      return;
    }

    if (
      (urlPath.startsWith('/music/') || urlPath.startsWith('/video/')) &&
      (req.method === 'GET' || req.method === 'HEAD')
    ) {
      const isVideoRoute = urlPath.startsWith('/video/');
      const prefix = isVideoRoute ? '/video/' : '/music/';
      const mediaRoot = isVideoRoute ? VIDEO_DIR : MUSIC_DIR;
      const allowedExts = isVideoRoute ? VIDEO_EXTS : AUDIO_EXTS;
      let decoded = '';
      try {
        decoded = decodeURIComponent(urlPath.slice(prefix.length));
      } catch {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Invalid filename');
        return;
      }

      const ext = path.extname(decoded).toLowerCase();
      const segs = decoded.split('/');
      const hasUnsafeSeg =
        !decoded ||
        decoded.includes('\0') ||
        decoded.includes('\\') ||
        segs.some((s) => !s || s === '.' || s === '..');
      const resolvedMusicRoot = path.resolve(mediaRoot);
      const audioPath = path.resolve(mediaRoot, ...segs);
      const isInsideMusicDir =
        audioPath.startsWith(`${resolvedMusicRoot}${path.sep}`);

      if (hasUnsafeSeg || !isInsideMusicDir || !allowedExts.has(ext)) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Invalid media path');
        return;
      }
      let stat;
      try {
        stat = await fs.stat(audioPath);
        if (!stat.isFile()) throw Object.assign(new Error('Not a file'), { code: 'ENOENT' });
      } catch (err) {
        if (err && err.code === 'ENOENT') {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not found');
          return;
        }
        throw err;
      }

      const total = stat.size;
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const rangeHeader = req.headers.range;

      if (rangeHeader) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
        if (!match || (match[1] === '' && match[2] === '')) {
          res.writeHead(416, { 'Content-Range': `bytes */${total}` });
          res.end();
          return;
        }

        let start;
        let end;
        if (match[1] === '') {
          const suffixLen = Number(match[2]);
          start = Math.max(0, total - suffixLen);
          end = Math.max(0, total - 1);
        } else {
          start = Number(match[1]);
          end = match[2] === '' ? total - 1 : Math.min(total - 1, Number(match[2]));
        }

        if (
          Number.isNaN(start) ||
          Number.isNaN(end) ||
          start < 0 ||
          start >= total ||
          start > end
        ) {
          res.writeHead(416, { 'Content-Range': `bytes */${total}` });
          res.end();
          return;
        }

        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': contentType,
          'Cache-Control': 'no-cache',
        });
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        createReadStream(audioPath, { start, end })
          .on('error', () => res.destroy())
          .pipe(res);
        return;
      }

      res.writeHead(200, {
        'Accept-Ranges': 'bytes',
        'Content-Length': total,
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
      });
      if (req.method === 'HEAD' || total === 0) {
        res.end();
        return;
      }
      createReadStream(audioPath)
        .on('error', () => res.destroy())
        .pipe(res);
      return;
    }

    let filePath = null;
    if (STATIC_ALLOWLIST.has(urlPath)) {
      filePath = path.join(__dirname, urlPath.slice(1));
    } else if (ILLUSTRATION_ROUTE_RE.test(urlPath)) {
      filePath = path.join(__dirname, 'illustrations', path.basename(urlPath));
    } else if (PHOTO_ROUTE_RE.test(urlPath)) {
      filePath = path.join(__dirname, 'photos', path.basename(urlPath));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    let content;
    try {
      content = await fs.readFile(filePath);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }
      throw err;
    }
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(content);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Diary 2026 berjalan di http://${HOST}:${PORT}`);
});
