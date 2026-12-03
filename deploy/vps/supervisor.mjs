// Builds the site from Strapi, serves it, and rebuilds when Strapi calls /rebuild (internal network only).
// A failed build leaves the previous release running.
import { spawn } from 'node:child_process';
import { cpSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';

const WEB = '/app/web';
const RELEASES = `${WEB}/releases`;
let server;
let building = false;
let queued = false;

const run = (cmd, args) =>
  new Promise((resolve, reject) => {
    spawn(cmd, args, { cwd: WEB, stdio: 'inherit' }).on('exit', (code) =>
      code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`)),
    );
  });

function serve(dir) {
  const start = () => {
    server = spawn('node', [`${dir}/server/entry.mjs`], { cwd: WEB, stdio: 'inherit', env: { ...process.env, NODE_ENV: 'production' } });
    // If the site itself crashes, exit so Docker restarts the container.
    server.on('exit', (code, signal) => signal !== 'SIGTERM' && process.exit(code || 1));
  };
  if (!server) return start();
  server.removeAllListeners('exit');
  server.once('exit', start);
  server.kill('SIGTERM');
}

async function build() {
  if (building) return void (queued = true);
  building = true;
  try {
    await run('npx', ['astro', 'build']);
    await run('node', ['scripts/check-links.mjs']);
    // While the site is only for review, ask search engines to stay away.
    if ((process.env.NOINDEX ?? '1') === '1') writeFileSync(`${WEB}/dist/client/robots.txt`, 'User-agent: *\nDisallow: /\n');
    const name = String(Date.now());
    cpSync(`${WEB}/dist`, `${RELEASES}/${name}`, { recursive: true });
    rmSync(`${WEB}/dist`, { recursive: true, force: true });
    serve(`${RELEASES}/${name}`);
    for (const old of readdirSync(RELEASES).sort().slice(0, -2)) rmSync(`${RELEASES}/${old}`, { recursive: true, force: true });
    console.log(`[supervisor] release ${name} is live`);
  } catch (error) {
    console.error(`[supervisor] build failed: ${error.message}`);
    if (!server) process.exit(1);
  } finally {
    building = false;
    if (queued) {
      queued = false;
      build();
    }
  }
}

createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/rebuild') return void res.writeHead(404).end();
  res.writeHead(202).end();
  // Saving several entries in a row should give one build, not many.
  clearTimeout(createServer.timer);
  createServer.timer = setTimeout(build, 5000);
}).listen(9000);

for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => { server?.kill('SIGTERM'); process.exit(0); });

build();
