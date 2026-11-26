// 4개 중고거래 사이트를 동시에 검색해서 같은 형식으로 돌려주는 핵심 로직
// 반환 형식: { source, id, title, price, status: 'selling'|'reserved'|'sold', date(ISO), url, image, location }

import { expandQuery, recommend } from '../public/dict.mjs';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const BASE_HEADERS = { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9' };
const TIMEOUT_MS = 8000;

async function get(url, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...opts, headers: { ...BASE_HEADERS, ...(opts.headers || {}) }, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
  } finally {
    clearTimeout(t);
  }
}

// 문자열 안의 따옴표/이스케이프를 고려해서 "key":[ ... ] 배열만 잘라 JSON으로 파싱
function extractArray(text, key) {
  const k = text.indexOf(`"${key}":[`);
  if (k < 0) return null;
  let depth = 0, start = -1, inStr = false, esc = false;
  for (let p = k + key.length + 3; p < text.length; p++) {
    const c = text[p];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') { inStr = true; continue; }
    if (c === '[') { if (depth === 0) start = p; depth++; }
    else if (c === ']') { depth--; if (depth === 0) return JSON.parse(text.slice(start, p + 1)); }
  }
  return null;
}

/* ---------------- 번개장터 ---------------- */
const BUNJANG_SORT = { recent: 'date', price_asc: 'price_asc', price_desc: 'price_desc', relevance: 'score' };
const BUNJANG_STATUS = { SELLING: 'selling', RESERVED: 'reserved', SOLD_OUT: 'sold' };

export async function searchBunjang(q, { sort = 'recent', includeSold = false } = {}) {
  const url =
    'https://api.bunjang.co.kr/api/search/v8/web/search?q=' + encodeURIComponent(q) +
    '&policyKey=mw.product.keyword&size=60&sort=' + (BUNJANG_SORT[sort] || 'date') +
    (includeSold ? '&status=SELLING,RESERVED,SOLD_OUT' : '');
  const j = await (await get(url, { headers: { Accept: 'application/json', Referer: 'https://m.bunjang.co.kr/' } })).json();
  const list = j?.data?.responses?.mainGrid?.searchResponse?.data || [];
  return list
    .filter((x) => x && !x.ad && x.type === 'PRODUCT' && x.pid)
    .map((x) => ({
      source: 'bunjang',
      id: String(x.pid),
      title: x.name,
      price: Number(x.price) || 0,
      status: BUNJANG_STATUS[x.status] || 'selling',
      date: x.updatedAt || null,
      url: `https://m.bunjang.co.kr/products/${x.pid}`,
      image: (x.productImage || '').replace('{res}', '300'),
      location: '',
    }));
}

/* ---------------- 당근 ---------------- */
const DAANGN_STATUS = { Ongoing: 'selling', Reserved: 'reserved', Closed: 'sold' };

// 서버가 해외 IP라 당근이 다른 기준으로 결과를 줌 → 한국 접속 기본값과 같은 동네(서울 신당동)를 지정
const DAANGN_REGION = process.env.DAANGN_REGION || '신당동-28';
export async function searchDaangn(q) {
  const url = 'https://www.daangn.com/kr/search/buy-sell/?q=' + encodeURIComponent(q) + '&in=' + encodeURIComponent(DAANGN_REGION);
  const html = await (await get(url, { headers: { Accept: 'text/html' } })).text();
  const list = extractArray(html, 'buySellArticles') || [];
  return list.map((x) => ({
    source: 'daangn',
    id: x.id || x.href,
    title: x.title,
    price: Number(x.price) || 0,
    status: DAANGN_STATUS[x.status] || 'selling',
    date: x.boostedAt || x.createdAt || null,
    url: 'https://www.daangn.com' + x.href,
    image: x.thumbnail || '',
    location: x.region?.name || '',
  }));
}

/* ---------------- 중고나라 ---------------- */
const JOONGNA_SORT = { recent: 'RECENT_SORT', price_asc: 'PRICE_ASC_SORT', price_desc: 'PRICE_DESC_SORT', relevance: 'RECOMMEND_SORT' };
const JOONGNA_STATUS = { 0: 'selling', 1: 'reserved', 2: 'reserved', 3: 'sold' };

export async function searchJoongna(q, { sort = 'recent', includeSold = false } = {}) {
  const url =
    'https://web.joongna.com/search/' + encodeURIComponent(q) +
    '?sort=' + (JOONGNA_SORT[sort] || 'RECENT_SORT') +
    (includeSold ? '&excludeSoldOutProductYn=N' : '');
  const html = await (await get(url, { headers: { Accept: 'text/html' } })).text();
  // Next.js 서버 컴포넌트 데이터(self.__next_f.push)를 이어 붙인 뒤 items 배열을 찾음
  const chunks = [...html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)].map((m) => JSON.parse(m[1]));
  const list = extractArray(chunks.join(''), 'items') || [];
  return list
    .filter((x) => x && x.seq && x.objectType !== 'ad')
    .map((x) => ({
      source: 'joongna',
      id: String(x.seq),
      title: x.title,
      price: Number(x.price) || 0,
      status: JOONGNA_STATUS[x.state] || 'selling',
      // sortDate는 한국시간 "YYYY-MM-DD HH:mm:ss"
      date: x.sortDate ? x.sortDate.replace(' ', 'T') + '+09:00' : null,
      url: `https://web.joongna.com/product/${x.seq}`,
      image: x.url || '',
      location: x.mainLocationName || '',
    }));
}

/* ---------------- 후르츠패밀리 ---------------- */
const FRUITS_SORT = { recent: 'NEW', price_asc: 'LOW_PRICE', price_desc: 'HIGH_PRICE', relevance: 'RELEVANCE' };
const FRUITS_QUERY = `query Search($filter: ProductFilter!, $sort: String!, $limit: Int!, $offset: Int) {
  items: searchProducts(filter: $filter, sort: $sort, limit: $limit, offset: $offset) {
    id createdAt title brand price status resizedSmallImages size
  }
}`;

async function fruitsQuery(q, sort, sellingOnly) {
  const filter = { query: q };
  if (sellingOnly) filter.show_only = 'selling';
  const res = await get('https://web-server.production.fruitsfamily.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://fruitsfamily.com', Referer: 'https://fruitsfamily.com/' },
    body: JSON.stringify({ query: FRUITS_QUERY, variables: { filter, sort: FRUITS_SORT[sort] || 'NEW', limit: 50, offset: 0 } }),
  });
  const j = await res.json();
  if (j.errors) throw new Error(j.errors[0]?.message || 'GraphQL error');
  return j.data?.items || [];
}

export async function searchFruits(q, { sort = 'recent', includeSold = false } = {}) {
  let raw;
  if (!includeSold) raw = await fruitsQuery(q, sort, true);
  else {
    const [a, b] = await Promise.allSettled([fruitsQuery(q, sort, true), fruitsQuery(q, sort, false)]);
    if (a.status === 'rejected' && b.status === 'rejected') throw a.reason;
    const seen = new Set();
    raw = [...(a.value || []), ...(b.value || [])].filter((x) => !seen.has(x.id) && seen.add(x.id));
  }
  return raw.map((x) => {
    const slug = encodeURIComponent((x.title || 'product').slice(0, 60).trim().replace(/\s+/g, '-'));
    return {
      source: 'fruits',
      id: String(x.id),
      title: [x.brand, x.title].filter(Boolean).join(' · '),
      price: Number(x.price) || 0,
      status: x.status === 'sold' ? 'sold' : x.status === 'reserved' ? 'reserved' : 'selling',
      date: x.createdAt || null,
      url: `https://fruitsfamily.com/product/${Number(x.id).toString(36)}/${slug}`,
      image: (x.resizedSmallImages || [])[0] || '',
      location: x.size ? `사이즈 ${x.size}` : '',
    };
  });
}

/* ---------------- 통합 ---------------- */
export const SOURCES = {
  daangn: searchDaangn,
  bunjang: searchBunjang,
  joongna: searchJoongna,
  fruits: searchFruits,
};

// 중고나라의 연관 검색어 (예: 세이코 → 세이코 터틀, 세이코 빈티지)
export async function relatedKeywords(q) {
  try {
    const res = await get('https://search-api.joongna.com/v3/related-keyword/search?searchKeyword=' + encodeURIComponent(q), {
      headers: { Accept: 'application/json', Origin: 'https://web.joongna.com', Referer: 'https://web.joongna.com/' },
    });
    const j = await res.json();
    return (j?.data?.relatedKeywordList || []).map((x) => x.toSearch).filter(Boolean).slice(0, 10);
  } catch {
    return [];
  }
}

/**
 * smart=true 이면 검색어를 확장해서 같이 검색함
 *  - 오타 교정: 롤렉시 → 롤렉스
 *  - 한/영 표기: 세이코 + seiko, 노페 → 노스페이스 + the north face
 *  - 붙여쓴 모델명: 아이폰15 → iphone 15
 * 같은 상품이 여러 검색어에 걸리면 한 번만 보여줌
 */
export async function searchAll(q, { sources = Object.keys(SOURCES), sort = 'recent', includeSold = true, smart = true } = {}) {
  const picked = sources.filter((s) => SOURCES[s]);
  const exp = smart ? expandQuery(q) : { original: q, corrected: null, variants: [q] };
  const variants = exp.variants;

  const jobs = [];
  for (const s of picked) for (const v of variants) jobs.push({ s, v, p: SOURCES[s](v, { sort, includeSold }) });
  const [settled, related] = await Promise.all([
    Promise.allSettled(jobs.map((j) => j.p)),
    relatedKeywords(exp.corrected || q),
  ]);

  const items = [];
  const seen = new Set();
  const status = {};
  // 검색어 순서(교정된 원래 검색어 먼저)대로 합쳐서 정확도순이 자연스럽게 유지되게
  for (let vi = 0; vi < variants.length; vi++) {
    settled.forEach((r, i) => {
      const { s, v } = jobs[i];
      if (v !== variants[vi]) return;
      const st = (status[s] ||= { ok: false, count: 0, errors: [] });
      if (r.status === 'fulfilled') {
        st.ok = true;
        for (const it of r.value) {
          const key = it.source + ':' + it.id;
          if (seen.has(key)) continue;
          seen.add(key);
          items.push(it);
          st.count++;
        }
      } else {
        st.errors.push(String(r.reason?.name === 'AbortError' ? '응답 시간 초과' : r.reason?.message || r.reason));
      }
    });
  }
  for (const s of Object.keys(status)) {
    if (!status[s].ok) status[s].error = status[s].errors[0];
    delete status[s].errors;
  }
  // 추천 검색어: 맞춤법이 틀린 것 같은 단어 → 비슷한 상품명, 결과가 적으면 → 더 넓은 검색어
  const recommendations = recommend(q, { resultCount: items.length, corrected: smart ? exp.corrected : null });
  return { query: q, corrected: exp.corrected, variants, related, recommendations, sort, includeSold, sources: status, items };
}
