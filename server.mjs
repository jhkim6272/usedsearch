// 내 컴퓨터에서 바로 돌리는 버전 (Node 18 이상만 있으면 됨, npm install 불필요)
// 실행: node server.mjs  →  브라우저에서 http://localhost:3000
// 검색어 알림은 이 창이 켜져 있는 동안 5분마다 확인함
import http from 'node:http';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { searchAll } from './lib/search.mjs';
import { handleAlertsAPI, checkAll } from './lib/alerts.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const ACCESS_KEY = process.env.ACCESS_KEY || '';
const CHECK_MINUTES = Number(process.env.CHECK_MINUTES) || 5;

// 알림 데이터는 data/alerts.json 에 저장
const DATA_FILE = join(root, 'data', 'alerts.json');
const fileStore = {
  async load() {
    try { return JSON.parse(await readFile(DATA_FILE, 'utf8')); } catch { return null; }
  },
  async save(obj) {
    await mkdir(dirname(DATA_FILE), { recursive: true });
    await writeFile(DATA_FILE + '.tmp', JSON.stringify(obj));
    await rename(DATA_FILE + '.tmp', DATA_FILE);
  },
};
// 같은 파일을 동시에 고치지 않도록 알림 작업은 한 줄로 세워서 처리
let queue = Promise.resolve();
const serial = (fn) => (queue = queue.then(fn, fn));

const STATIC = {
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json'],
  '/icon.svg': ['icon.svg', 'image/svg+xml'],
  '/dict.mjs': ['dict.mjs', 'text/javascript; charset=utf-8'],
};

function readBody(req) {
  return new Promise((resolve) => {
    let s = '';
    req.on('data', (c) => { s += c; if (s.length > 1e5) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(s || '{}')); } catch { resolve({}); } });
  });
}
const sendJSON = (res, status, obj) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };

http
  .createServer(async (req, res) => {
    const u = new URL(req.url, `http://${req.headers.host}`);
    try {
      if (u.pathname === '/api/search') {
        const q = (u.searchParams.get('q') || '').trim();
        if (!q) return sendJSON(res, 400, { error: '검색어(q)를 입력해 주세요.' });
        const data = await searchAll(q.slice(0, 60), {
          sources: (u.searchParams.get('sources') || 'daangn,bunjang,joongna,fruits').split(',').filter(Boolean),
          sort: u.searchParams.get('sort') || 'recent',
          includeSold: u.searchParams.get('sold') !== '0',
          smart: u.searchParams.get('exact') !== '1',
        });
        return sendJSON(res, 200, data);
      }
      if (u.pathname === '/api/alerts') {
        const body = req.method === 'POST' ? await readBody(req) : null;
        const r = await serial(() => handleAlertsAPI({ method: req.method, body, key: req.headers['x-access-key'] }, fileStore, ACCESS_KEY));
        return sendJSON(res, r.status, r.json);
      }
      const [file, type] = STATIC[u.pathname] || ['index.html', 'text/html; charset=utf-8'];
      const body = await readFile(join(root, 'public', file));
      res.writeHead(200, { 'Content-Type': type });
      res.end(body);
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('서버 오류: ' + e.message);
    }
  })
  // 0.0.0.0: 같은 와이파이에 있는 휴대폰에서도 접속 가능 (http://내PC의IP:3000)
  .listen(PORT, '0.0.0.0', () => console.log(`중고 통합검색 실행 중 → http://localhost:${PORT}  (알림 확인 주기 ${CHECK_MINUTES}분)`));

setInterval(() => {
  serial(async () => {
    const { data, found } = await checkAll(fileStore);
    const n = Object.values(found).reduce((s, a) => s + a.length, 0);
    if (data.alerts.length) console.log(new Date().toLocaleTimeString('ko-KR'), `알림 확인 완료 · 새 매물 ${n}개`);
  }).catch((e) => console.error('알림 확인 오류', e.message));
}, CHECK_MINUTES * 60 * 1000);
