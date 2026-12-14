import { spawn, spawnSync } from 'node:child_process';
import { copyFile, mkdir, readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const rawBase = process.env.BASE_PATH ?? '/';
const base = `${rawBase.startsWith('/') ? '' : '/'}${rawBase}${rawBase.endsWith('/') ? '' : '/'}`;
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
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

function detectChrome() {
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

async function ensurePage() {
  try {
    await stat(path.join(dist, 'cv', 'index.html'));
  } catch {
    throw new Error('Falta dist/cv/index.html. Ejecuta "npm run build" antes de generar el PDF.');
  }
}

function createStaticServer() {
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? '/', 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);

      if (!pathname.startsWith(base)) {
        response.writeHead(404);
        response.end('Not found');
        return;
      }

      let relative = pathname.slice(base.length);
      if (relative === '' || relative.endsWith('/')) {
        relative += 'index.html';
      }

      const filePath = path.join(dist, relative);
      if (!filePath.startsWith(dist)) {
        response.writeHead(403);
        response.end('Forbidden');
        return;
      }

      const data = await readFile(filePath);
      response.writeHead(200, {
        'content-type': mimeTypes[path.extname(filePath)] ?? 'application/octet-stream',
      });
      response.end(data);
    } catch {
      response.writeHead(404);
      response.end('Not found');
    }
  });
}

function isHarmlessChromeNoise(line) {
  return /mime_util_xdg\.cc.*Invalid mime\.cache/i.test(line);
}

async function generatePdf(chrome) {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--no-pdf-header-footer',
    '--virtual-time-budget=10000',
    `--print-to-pdf=${outputFile}`,
    `http://localhost:${port}${base}cv/`,
  ];

  await new Promise((resolve, reject) => {
    const child = spawn(chrome, args, { stdio: ['ignore', 'inherit', 'pipe'] });
    child.stderr.on('data', (chunk) => {
      const lines = chunk.toString().split('\n');
      const filtered = lines.filter((line) => line && !isHarmlessChromeNoise(line));
      if (filtered.length > 0) {
        process.stderr.write(filtered.join('\n') + '\n');
      }
    });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Chrome terminó con código ${code}.`));
    });
  });
}

async function main() {
  await ensurePage();
  await mkdir(outputDir, { recursive: true });

  const chrome = detectChrome();
  const server = createStaticServer();

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, resolve);
  });

  try {
    await generatePdf(chrome);
  } finally {
    server.close();
  }

  const info = await stat(outputFile);
  if (info.size === 0) {
    throw new Error('El PDF se generó vacío.');
  }

  await copyFile(outputFile, distFile);
  console.log(`CV generado: public/cv/cristian-encarnacion-cv.pdf (${info.size} bytes)`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
