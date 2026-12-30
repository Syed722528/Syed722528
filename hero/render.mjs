// node render.mjs <outDir> "<query>"   renders room.html to PNG frames in headless Chrome
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const [out, query=''] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const html = fs.readFileSync(new URL('./room.html', import.meta.url));
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'hero-')); let child;
const body = r => new Promise(d => { const c = []; r.on('data', x => c.push(x)).on('end', () => d(Buffer.concat(c))); });
const srv = http.createServer(async (q, s) => { const u = new URL(q.url, 'http://x');
  if (u.pathname === '/') return s.end(html);
  const b = await body(q);
  if (u.pathname === '/frame') fs.writeFileSync(path.join(out, String(u.searchParams.get('i')).padStart(4, '0') + '.png'), b);
  if (u.pathname === '/log') console.log(b.toString());
  s.end(); if (u.pathname === '/done') child.kill(); });
srv.listen(0, '127.0.0.1', () => { child = spawn(chrome, ['--headless=new', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--no-first-run', '--user-data-dir=' + prof, '--window-size=1700,900', `http://127.0.0.1:${srv.address().port}/?${query}`], { stdio: 'ignore' });
  child.on('exit', () => { srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(0); }, 400); }); });
