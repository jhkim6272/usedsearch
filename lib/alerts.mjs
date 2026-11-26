// 검색어 알림: 저장된 검색어를 주기적으로 검색해서 새 매물이 올라오면 알림
// 저장소(store)는 밖에서 넣어줌 → 내 PC에선 JSON 파일, Netlify에선 Netlify Blobs
//   store = { load(): Promise<object|null>, save(obj): Promise<void> }

import { searchAll } from './search.mjs';

const MAX_ALERTS = 20;
const SEEN_CAP = 800;     // 이미 본 매물 기억 개수 (알림별)
const RECENT_CAP = 40;    // 알림별로 보관하는 새 매물 목록

const empty = () => ({ alerts: [], settings: { ntfyTopic: '' } });
const SOURCE_NAME = { daangn: '당근', bunjang: '번개장터', joongna: '중고나라', fruits: '후르츠' };

export async function loadData(store) {
  const d = (await store.load()) || empty();
  d.alerts ||= [];
  d.settings ||= { ntfyTopic: '' };
  return d;
}

// 화면에 보낼 때는 내부용 seen 목록은 빼고 보냄
export const publicView = (d) => ({
  settings: d.settings,
  alerts: d.alerts.map(({ seen, ...a }) => a),
});

export async function addAlert(store, { q, minPrice = 0, maxPrice = 0, sources }) {
  const d = await loadData(store);
  q = String(q || '').trim().slice(0, 60);
  if (!q) throw new Error('검색어가 비어 있어요');
  if (d.alerts.length >= MAX_ALERTS) throw new Error(`알림은 최대 ${MAX_ALERTS}개까지예요`);
  if (d.alerts.some((a) => a.q === q && a.minPrice === minPrice && a.maxPrice === maxPrice)) throw new Error('이미 등록된 알림이에요');
  const alert = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    q, minPrice: Number(minPrice) || 0, maxPrice: Number(maxPrice) || 0,
    sources: Array.isArray(sources) && sources.length ? sources : Object.keys(SOURCE_NAME),
    createdAt: new Date().toISOString(), lastChecked: null, lastError: null,
    seen: [], recent: [], initialized: false,
  };
  d.alerts.push(alert);
  // 등록할 때 지금 있는 매물을 '이미 본 것'으로 기록 (안 그러면 처음에 알림 폭탄)
  await checkOne(alert, d.settings, { notify: false });
  await store.save(d);
  return d;
}

export async function removeAlert(store, id) {
  const d = await loadData(store);
  d.alerts = d.alerts.filter((a) => a.id !== id);
  await store.save(d);
  return d;
}

export async function saveSettings(store, settings) {
  const d = await loadData(store);
  const topic = String(settings.ntfyTopic ?? d.settings.ntfyTopic ?? '').trim();
  if (topic && !/^[A-Za-z0-9_-]{6,64}$/.test(topic)) throw new Error('ntfy 주제 이름은 영문·숫자·-·_ 6~64자로 해 주세요');
  d.settings.ntfyTopic = topic;
  await store.save(d);
  return d;
}

const priceOk = (a, it) => (!a.minPrice || it.price >= a.minPrice) && (!a.maxPrice || it.price <= a.maxPrice);

async function checkOne(alert, settings, { notify = true } = {}) {
  try {
    const r = await searchAll(alert.q, { sources: alert.sources, sort: 'recent', includeSold: false, smart: true });
    const seen = new Set(alert.seen);
    // 사이트별로 처음 성공한 검사는 '기준'만 잡음 (그 사이트가 처음에 실패했다가 나중에 되살아나도 알림 폭탄 안 나게)
    const baseSrc = new Set(alert.baseSources || []);
    const okSrc = Object.entries(r.sources).filter(([, s]) => s.ok).map(([k]) => k);
    const fresh = r.items.filter((it) => {
      const key = it.source + ':' + it.id;
      if (seen.has(key)) return false;
      if (!baseSrc.has(it.source)) { seen.add(key); return false; }
      return it.status === 'selling' && priceOk(alert, it);
    });
    fresh.forEach((it) => seen.add(it.source + ':' + it.id));
    alert.baseSources = [...new Set([...baseSrc, ...okSrc])];
    alert.seen = [...seen].slice(-SEEN_CAP);
    alert.lastChecked = new Date().toISOString();
    const failed = Object.entries(r.sources).filter(([, s]) => !s.ok).map(([k]) => SOURCE_NAME[k]);
    alert.lastError = failed.length ? failed.join(', ') + ' 불러오기 실패' : null;

    if (!alert.initialized) { alert.initialized = true; return []; }   // 첫 검사는 기준만 잡음
    if (!fresh.length) return [];
    const foundAt = new Date().toISOString();
    const add = fresh.map((it) => ({ ...it, foundAt }));
    alert.recent = [...add, ...(alert.recent || [])].slice(0, RECENT_CAP);
    if (notify) await pushNtfy(settings.ntfyTopic, alert, add);
    return add;
  } catch (e) {
    alert.lastChecked = new Date().toISOString();
    alert.lastError = String(e.message || e);
    return [];
  }
}

export async function checkAll(store) {
  const d = await loadData(store);
  const found = {};
  // 너무 많은 요청이 한꺼번에 나가지 않게 2개씩 순서대로
  for (let i = 0; i < d.alerts.length; i += 2) {
    await Promise.all(d.alerts.slice(i, i + 2).map(async (a) => { found[a.id] = await checkOne(a, d.settings); }));
  }
  await store.save(d);
  return { data: d, found };
}

/* ---------- ntfy 휴대폰 푸시 ---------- */
const won = (n) => (n ? n.toLocaleString('ko-KR') + '원' : '가격없음');

export async function pushNtfy(topic, alert, items) {
  if (!topic || !items.length) return;
  const top = items.slice(0, 3);
  const first = items[0];
  const body = {
    topic,
    title: `'${alert.q}' 새 매물 ${items.length}개`,
    message: top.map((it) => `[${SOURCE_NAME[it.source]}] ${it.title} · ${won(it.price)}`).join('\n') + (items.length > 3 ? `\n외 ${items.length - 3}개` : ''),
    click: items.length === 1 ? first.url : undefined,
    tags: ['bell'],
  };
  if (first.image && /^https:/.test(first.image)) body.attach = first.image;
  try {
    await fetch('https://ntfy.sh/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  } catch {}
}

export async function testNtfy(topic) {
  if (!topic) throw new Error('ntfy 주제 이름을 먼저 저장해 주세요');
  const res = await fetch('https://ntfy.sh/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, title: '중고 통합검색 알림 테스트', message: '이 알림이 보이면 연결 완료! 새 매물이 올라오면 이렇게 알려줄게요.', tags: ['white_check_mark'] }),
  });
  if (!res.ok) throw new Error('ntfy 전송 실패 (HTTP ' + res.status + ')');
}

/* ---------- API 처리 (로컬 서버 / Netlify 공용) ---------- */
// 사이트 주소를 아는 사람 누구나 알림을 건드릴 수 있으니, ACCESS_KEY 환경변수를 정하면 그 키가 있어야만 쓸 수 있게 함
export async function handleAlertsAPI({ method, body, key }, store, accessKey) {
  if (accessKey && key !== accessKey) return { status: 401, json: { error: '접속 키가 필요해요', needKey: true } };
  if (method === 'GET') return { status: 200, json: publicView(await loadData(store)) };
  const b = body || {};
  try {
    let d;
    if (b.action === 'add') d = await addAlert(store, b);
    else if (b.action === 'remove') d = await removeAlert(store, b.id);
    else if (b.action === 'settings') d = await saveSettings(store, b);
    else if (b.action === 'test') { await testNtfy((await loadData(store)).settings.ntfyTopic); d = await loadData(store); }
    else if (b.action === 'check') d = (await checkAll(store)).data;
    else return { status: 400, json: { error: '알 수 없는 요청' } };
    return { status: 200, json: publicView(d) };
  } catch (e) {
    return { status: 400, json: { error: String(e.message || e) } };
  }
}
