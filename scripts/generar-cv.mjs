import { spawn, spawnSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const outputDir = path.join(root, 'public', 'cv');
const outputFile = path.join(outputDir, 'cristian-encarnacion-cv.pdf');
const distFile = path.join(dist, 'cv', 'cristian-encarnacion-cv.pdf');
const port = Number(process.env.CV_PORT ?? 4323);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

export function normalizeBase(rawBase = '/') {
  const withLeading = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function detectCompiledBase(html) {
  const assetMatch = html.match(/(?:href|src)="([^"]*?)_astro\//);
  if (assetMatch) {
    return normalizeBase(assetMatch[1] || '/');
  }

  const iconMatch = html.match(/href="([^"]*?)favicon\.svg"/);
  if (iconMatch) {
    return normalizeBase(iconMatch[1] || '/');
  }

  return '/';
}

export function detectChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;

  const candidates = [
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];

  for (const candidate of candidates) {
    if (candidate.startsWith('/')) {
      const exists = spawnSync('test', ['-x', candidate]).status === 0;
      if (exists) return candidate;
      continue;
    }

    const result = spawnSync('which', [candidate], { stdio: 'ignore' });
    if (result.status === 0) return candidate;
  }

  throw new Error(
    'No se encontró Chrome o Chromium. Define CHROME_PATH con la ruta al ejecutable.',
  );
}

async function resolveTargetBase() {
  const cvHtmlPath = path.join(dist, 'cv', 'index.html');
  let html;
  try {
    html = await readFile(cvHtmlPath, 'utf8');
  } catch {
    throw new Error('Falta dist/cv/index.html. Ejecuta "npm run build" antes de generar el PDF.');
  }

  return process.env.BASE_PATH ? normalizeBase(process.env.BASE_PATH) : detectCompiledBase(html);
}

export function createStaticServer(distDir, base, failedAssets = []) {
  const normalizedDist = path.resolve(distDir);

  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? '/', 'http://127.0.0.1');
      const pathname = decodeURIComponent(url.pathname);

      let relative = null;
      if (pathname.startsWith(base)) {
        relative = pathname.slice(base.length);
      } else if (pathname.startsWith('/_astro/')) {
        relative = pathname.slice(1);
      }

      if (relative === null) {
        if (pathname !== '/favicon.ico') failedAssets.push(`404 ${pathname}`);
        response.writeHead(404);
        response.end('Not found');
        return;
      }

      if (relative === '' || relative.endsWith('/')) {
        relative += 'index.html';
      }

      const filePath = path.resolve(normalizedDist, relative);
      if (filePath !== normalizedDist && !filePath.startsWith(`${normalizedDist}${path.sep}`)) {
        response.writeHead(403);
        response.end('Forbidden');
        return;
      }

      const data = await readFile(filePath);
      response.writeHead(200, {
        'content-type': mimeTypes[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      });
      response.end(data);
    } catch {
      const pathname = (request.url ?? '').split('?')[0];
      if (pathname && pathname !== '/favicon.ico') {
        failedAssets.push(`404 ${pathname}`);
      }
      response.writeHead(404);
      response.end('Not found');
    }
  });
}

function isHarmlessChromeNoise(line) {
  return /mime_util_xdg\.cc.*Invalid mime\.cache/i.test(line);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.waiters = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', () => reject(new Error('No se pudo conectar a Chrome DevTools.')), {
        once: true,
      });
    });

    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (!entry) return;
        this.pending.delete(msg.id);
        if (msg.error) entry.reject(new Error(msg.error.message || 'Error en CDP'));
        else entry.resolve(msg.result);
        return;
      }

      if (msg.method && this.waiters.has(msg.method)) {
        const list = this.waiters.get(msg.method);
        this.waiters.delete(msg.method);
        for (const resolve of list) resolve(msg.params);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  once(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Tiempo agotado esperando ${method}`)), timeoutMs);
      const list = this.waiters.get(method) ?? [];
      list.push((params) => {
        clearTimeout(timer);
        resolve(params);
      });
      this.waiters.set(method, list);
    });
  }

  close() {
    if (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING) {
      this.ws.close();
    }
  }
}

async function waitForDevToolsPort(child) {
  return new Promise((resolve, reject) => {
    let buffer = '';
    const timer = setTimeout(() => reject(new Error('Chrome no expuso puerto DevTools a tiempo.')), 12000);

    const onData = (chunk) => {
      const text = chunk.toString();
      buffer += text;
      const match = buffer.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
      if (match) {
        clearTimeout(timer);
        child.stderr.off('data', onData);
        resolve(Number(match[1]));
      }

      const filtered = text.split('\n').filter((line) => line && !isHarmlessChromeNoise(line) && !/DevTools listening/.test(line));
      if (filtered.length > 0) process.stderr.write(filtered.join('\n') + '\n');
    };

    child.stderr.on('data', onData);
    child.once('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome terminó prematuramente con código ${code}.`));
    });
  });
}

async function getPageWebSocketUrl(debugPort) {
  const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((res) => res.json());
  const page = targets.find((target) => target.type === 'page' && target.webSocketDebuggerUrl);
  if (page) return page.webSocketDebuggerUrl;
  const created = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' }).then((res) => res.json());
  return created.webSocketDebuggerUrl;
}

const waitAssetsScript = `(async () => {
  if (document.fonts) {
    await document.fonts.ready;
    for (const face of document.fonts) {
      if (face.status === 'unloaded') {
        try { await face.load(); } catch {}
      }
    }
    await document.fonts.ready;
  }
  const imgs = Array.from(document.images);
  await Promise.all(imgs.map(async (img) => {
    if (!img.complete) {
      await new Promise((res) => {
        img.addEventListener('load', res, { once: true });
        img.addEventListener('error', res, { once: true });
      });
    }
    if (typeof img.decode === 'function') {
      try { await img.decode(); } catch {}
    }
  }));
  await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
  return {
    brokenImages: imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src),
  };
})()`;

async function generatePdfWithCdp(chrome, pageUrl) {
  const userDataDir = await mkdtemp(path.join(os.tmpdir(), 'cv-chrome-'));
  const child = spawn(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );

  let client;
  try {
    const debugPort = await waitForDevToolsPort(child);
    const wsUrl = await getPageWebSocketUrl(debugPort);
    client = new CdpClient(wsUrl);
    await client.connect();

    await client.send('Page.enable');
    await client.send('Runtime.enable');

    const loadPromise = client.once('Page.loadEventFired');
    await client.send('Page.navigate', { url: pageUrl });
    await loadPromise;

    const evalResult = await client.send('Runtime.evaluate', {
      expression: waitAssetsScript,
      awaitPromise: true,
      returnByValue: true,
    });

    const brokenImages = evalResult?.result?.value?.brokenImages ?? [];
    if (brokenImages.length > 0) {
      throw new Error(`No se pudieron cargar imágenes del CV: ${brokenImages.join(', ')}`);
    }

    await client.send('Emulation.setEmulatedMedia', { media: 'print' });
    await client.send('Runtime.evaluate', {
      expression: 'new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))',
      awaitPromise: true,
    });

    const pdf = await client.send('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
    });

    await writeFile(outputFile, Buffer.from(pdf.data, 'base64'));
  } finally {
    client?.close();
    if (!child.killed) child.kill('SIGTERM');
    await rm(userDataDir, { recursive: true, force: true });
  }
}

async function main() {
  const base = await resolveTargetBase();
  await mkdir(outputDir, { recursive: true });

  const chrome = detectChrome();
  const failedAssets = [];
  const server = createStaticServer(dist, base, failedAssets);

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });

  const actualPort = server.address().port;
  const pageUrl = `http://127.0.0.1:${actualPort}${base}cv/`;

  try {
    await generatePdfWithCdp(chrome, pageUrl);
  } finally {
    server.close();
  }

  if (failedAssets.length > 0) {
    throw new Error(`Faltaron recursos al renderizar el CV: ${failedAssets.join(', ')}`);
  }

  const info = await stat(outputFile);
  if (info.size === 0) {
    throw new Error('El PDF se generó vacío.');
  }

  await copyFile(outputFile, distFile);
  console.log(`CV generado (${base}): public/cv/cristian-encarnacion-cv.pdf (${info.size} bytes)`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
