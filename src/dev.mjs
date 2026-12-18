import { execFile } from 'node:child_process';
import { watch } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
const port = Number(process.argv[2] ?? 5173);
const host = '127.0.0.1';
const run = promisify(execFile);
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2'
};

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Choose a port between 1 and 65535.');
}

async function build() {
  const { stdout, stderr } = await run(process.execPath, ['src/build.mjs'], { cwd: root });
  if (stderr) process.stderr.write(stderr);
  process.stdout.write(stdout);
}

await build();
let timer;
let building = false;
let queued = false;

async function rebuild() {
  queued = true;
  if (building) return;
  building = true;
  while (queued) {
    queued = false;
    try {
      await build();
    } catch (error) {
      console.error(error.stderr?.trim() || error.message);
    }
  }
  building = false;
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  try {
    const url = new URL(request.url, 'http://' + host);
    const pathname = decodeURIComponent(url.pathname);
    const target = resolve(output, '.' + pathname);
    if (target !== output && !target.startsWith(output + sep)) {
      response.writeHead(404).end('Not found');
      return;
    }

    const directory = (await stat(target)).isDirectory();
    if (directory && !url.pathname.endsWith('/')) {
      response.writeHead(302, { Location: url.pathname + '/' + url.search }).end();
      return;
    }

    const file = directory ? join(target, 'index.html') : target;
    const bytes = await readFile(file);
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Length': bytes.length,
      'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream'
    }).end(request.method === 'HEAD' ? undefined : bytes);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

server.listen(port, host, () => {
  for (const directory of ['src', 'public']) {
    watch(join(root, directory), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(rebuild, 100);
    });
  }
  console.log('Aarna Studio is running at http://' + host + ':' + port + '/');
});
