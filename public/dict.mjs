// 검색어 사전 + 오타 교정 + 한/영 변환 + 자동완성
// 서버(lib/search.mjs)와 화면(index.html) 양쪽에서 같이 씀
// 항목 형식: [대표 한글명, 영문명, ...다른 표기/줄임말/흔한 오타]
// → 새 브랜드는 여기 한 줄만 추가하면 됨

export const DICT = [
  // 시계
  ['롤렉스', 'rolex', '로렉스'],
  ['오메가', 'omega'],
  ['세이코', 'seiko', '세이꼬'],
  ['카시오', 'casio'],
  ['지샥', 'g-shock', 'gshock', '지쇼크'],
  ['태그호이어', 'tag heuer', 'tagheuer', '태그 호이어'],
  ['까르띠에', 'cartier', '카르티에', '까르티에'],
  ['튜더', 'tudor', '튜도르'],
  ['해밀턴', 'hamilton'],
  ['티쏘', 'tissot', '티소'],
  ['브라이틀링', 'breitling'],
  ['파텍필립', 'patek philippe', '파텍 필립', 'patek'],
  ['오데마피게', 'audemars piguet', '오데마 피게', 'ap'],
  ['론진', 'longines'],
  ['시티즌', 'citizen'],
  ['오리엔트', 'orient'],
  ['가민', 'garmin'],
  ['파네라이', 'panerai'],
  ['위블로', 'hublot'],
  ['노모스', 'nomos'],
  ['미도', 'mido'],
  ['스와치', 'swatch'],
  ['다니엘웰링턴', 'daniel wellington', 'dw'],

  // 명품 · 패션잡화
  ['샤넬', 'chanel'],
  ['루이비통', 'louis vuitton', '루이뷔통', '루이비똥', 'lv'],
  ['구찌', 'gucci'],
  ['프라다', 'prada'],
  ['에르메스', 'hermes', '에르메스'],
  ['디올', 'dior', '크리스찬디올'],
  ['셀린느', 'celine', '셀린'],
  ['보테가베네타', 'bottega veneta', '보테가', 'bottega'],
  ['생로랑', 'saint laurent', '입생로랑', 'ysl'],
  ['발렌시아가', 'balenciaga', '발렌'],
  ['버버리', 'burberry'],
  ['몽클레어', 'moncler', '몽클레르', '몽끌레르'],
  ['미우미우', 'miu miu', 'miumiu'],
  ['고야드', 'goyard'],
  ['펜디', 'fendi'],
  ['로에베', 'loewe'],
  ['발렌티노', 'valentino'],
  ['페라가모', 'ferragamo', '살바토레페라가모'],
  ['지방시', 'givenchy'],
  ['톰브라운', 'thom browne', '톰 브라운'],
  ['메종마르지엘라', 'maison margiela', '마르지엘라', 'margiela'],
  ['아크네스튜디오', 'acne studios', '아크네'],
  ['티파니', 'tiffany', '티파니앤코'],
  ['반클리프', 'van cleef', '반클리프아펠', 'vca'],
  ['불가리', 'bvlgari', 'bulgari'],
  ['몽블랑', 'montblanc', 'mont blanc'],
  ['코치', 'coach'],
  ['마이클코어스', 'michael kors', 'mk'],
  ['롱샴', 'longchamp'],
  ['젠틀몬스터', 'gentle monster', '젠몬'],

  // 의류 · 신발
  ['나이키', 'nike'],
  ['조던', 'jordan', '에어조던'],
  ['아디다스', 'adidas'],
  ['뉴발란스', 'new balance', '뉴발', 'nb'],
  ['스투시', 'stussy', '스튜시'],
  ['슈프림', 'supreme'],
  ['노스페이스', 'the north face', 'north face', '노페', 'tnf'],
  ['파타고니아', 'patagonia'],
  ['아크테릭스', "arc'teryx", 'arcteryx', '아크'],
  ['칼하트', 'carhartt'],
  ['폴로', 'polo ralph lauren', 'polo', '랄프로렌', 'ralph lauren'],
  ['컨버스', 'converse'],
  ['반스', 'vans'],
  ['아식스', 'asics'],
  ['살로몬', 'salomon'],
  ['호카', 'hoka', '호카오네오네'],
  ['닥터마틴', 'dr martens', '닥마'],
  ['꼼데가르송', 'comme des garcons', '꼼데', 'cdg'],
  ['메종키츠네', 'maison kitsune', '키츠네'],
  ['아미', 'ami paris', 'ami'],
  ['스톤아일랜드', 'stone island', '스톤'],
  ['캐나다구스', 'canada goose', '캐구'],
  ['무스너클', 'moose knuckles'],
  ['유니클로', 'uniqlo'],
  ['자라', 'zara'],
  ['디스커버리', 'discovery'],
  ['내셔널지오그래픽', 'national geographic', '내셔널지오'],
  ['버켄스탁', 'birkenstock'],
  ['어그', 'ugg'],
  ['크록스', 'crocs'],
  ['푸마', 'puma'],
  ['오니츠카타이거', 'onitsuka tiger', '오니츠카'],
  ['리바이스', "levi's", 'levis'],
  ['라코스테', 'lacoste'],
  ['타미힐피거', 'tommy hilfiger', '타미'],
  ['마르디메크르디', 'mardi mercredi', '마르디'],
  ['디젤', 'diesel'],

  // 전자기기 · 애플
  ['아이폰', 'iphone', '아이퐁', '아이펀', '아이포'],
  ['아이패드', 'ipad', '아패'],
  ['맥북', 'macbook', '맥북프로', '맥북에어'],
  ['아이맥', 'imac'],
  ['맥미니', 'mac mini'],
  ['에어팟', 'airpods', '에어팟프로', '에팟'],
  ['애플워치', 'apple watch', '애플 워치'],
  ['애플펜슬', 'apple pencil', '애플 펜슬'],
  ['갤럭시', 'galaxy', '갤럭'],
  ['갤럭시탭', 'galaxy tab', '갤탭'],
  ['갤럭시버즈', 'galaxy buds', '버즈'],
  ['갤럭시워치', 'galaxy watch', '갤워치'],
  ['삼성', 'samsung'],
  ['엘지', 'lg'],
  ['그램', 'gram', 'lg그램'],
  ['닌텐도', 'nintendo', '닌텐도스위치'],
  ['스위치', 'switch', '닌텐도 스위치'],
  ['플레이스테이션', 'playstation', '플스', 'ps5', 'ps4'],
  ['엑스박스', 'xbox'],
  ['스팀덱', 'steam deck'],
  ['소니', 'sony'],
  ['다이슨', 'dyson'],
  ['보스', 'bose'],
  ['휴고보스', 'hugo boss', 'boss'],
  ['젠하이저', 'sennheiser'],
  ['마샬', 'marshall'],
  ['뱅앤올룹슨', 'bang & olufsen', 'b&o', '뱅앤울룹슨'],
  ['캐논', 'canon'],
  ['니콘', 'nikon'],
  ['후지필름', 'fujifilm', '후지'],
  ['라이카', 'leica'],
  ['고프로', 'gopro'],
  ['인스타360', 'insta360'],
  ['디제이아이', 'dji', '오즈모'],
  ['로지텍', 'logitech'],
  ['레노버', 'lenovo'],
  ['에이수스', 'asus'],
  ['샤오미', 'xiaomi'],
  ['로보락', 'roborock'],
  ['갤럭시플립', 'galaxy flip', '플립', 'z플립'],
  ['갤럭시폴드', 'galaxy fold', '폴드', 'z폴드'],
  ['킨들', 'kindle'],
  ['그래픽카드', 'gpu', '지포스', 'rtx'],

  // 생활 · 취미
  ['레고', 'lego'],
  ['이케아', 'ikea'],
  ['스타벅스', 'starbucks', '스벅'],
  ['브롬톤', 'brompton'],
  ['발뮤다', 'balmuda'],
  ['스메그', 'smeg'],
  ['네스프레소', 'nespresso'],
  ['드롱기', 'delonghi', '드롱기'],
  ['브레빌', 'breville'],
  ['스토케', 'stokke'],
  ['부가부', 'bugaboo'],
  ['헬리녹스', 'helinox'],
  ['스노우피크', 'snow peak', 'snowpeak'],
  ['코베아', 'kovea'],
  ['허먼밀러', 'herman miller', '허밀'],
  ['시디즈', 'sidiz'],
  ['테일러메이드', 'taylormade', '테메'],
  ['타이틀리스트', 'titleist'],
  ['캘러웨이', 'callaway'],
  ['핑', 'ping'],
  ['포켓몬', 'pokemon', '포켓몬카드'],
  ['베어브릭', 'bearbrick', 'be@rbrick'],
];

/* ---------- 한글 자모 처리 ---------- */
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

// '롤렉스' → 'ㄹㅗㄹㄹㅔㄱㅅㅡ'  (오타 비교를 글자가 아니라 자모 단위로 해서 '롤렉시'도 가깝게 잡힘)
export function toJamo(s) {
  let out = '';
  for (const ch of s) {
    const c = ch.charCodeAt(0) - 0xac00;
    if (c >= 0 && c < 11172) out += CHO[Math.floor(c / 588)] + JUNG[Math.floor((c % 588) / 28)] + JONG[c % 28];
    else out += ch;
  }
  return out;
}
// '롤렉스' → 'ㄹㄹㅅ'
export function toChosung(s) {
  let out = '';
  for (const ch of s) {
    const c = ch.charCodeAt(0) - 0xac00;
    out += c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch;
  }
  return out;
}
const isChosungOnly = (s) => /^[ㄱ-ㅎ]+$/.test(s);
const hasHangul = (s) => /[가-힣]/.test(s);
export const norm = (s) => String(s).toLowerCase().replace(/[\s\-_'.&@]/g, '');

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m || !n) return m || n;
  let prev = Array.from({ length: n + 1 }, (_, i) => i), pprev = prev;
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], pprev[j - 2] + 1);
    }
    pprev = prev; prev = cur;
  }
  return prev[n];
}

/* ---------- 색인 ---------- */
const ENTRIES = DICT.map(([ko, en, ...rest]) => {
  const names = [ko, en, ...rest];
  return { ko, en, names, keys: names.map(norm), jamo: names.filter(hasHangul).map((n) => toJamo(norm(n))) };
});
const BY_KEY = new Map();
ENTRIES.forEach((e) => e.keys.forEach((k) => { if (!BY_KEY.has(k)) BY_KEY.set(k, e); }));

// 토큰 하나를 사전에서 찾기: 정확히 일치 → 앞부분 일치(아이폰15) → 오타 허용
function lookup(token) {
  const t = norm(token);
  if (!t) return null;
  if (BY_KEY.has(t)) return { entry: BY_KEY.get(t), rest: '', typo: false };

  // '아이폰15', '롤렉스서브마리너' 처럼 붙여 쓴 경우: 가장 긴 사전어로 시작하면 분리
  let best = null;
  for (const [k, e] of BY_KEY) {
    if (k.length >= 2 && t.startsWith(k) && (!best || k.length > best.k.length)) best = { k, e };
  }
  // 남는 부분이 모델명(15, s24, m1, pro 등 숫자·영문)일 때만 분리 → '아크릴'이 '아크테릭스+릴'로 쪼개지는 일 방지
  if (best && t.length > best.k.length) {
    const rest = token.slice(token.length - (t.length - best.k.length));
    if (/^[0-9a-z]+$/i.test(rest) && /[0-9]/.test(rest + (hasHangul(best.k) ? '' : '0'))) return { entry: best.e, rest, typo: false };
  }

  // 오타 허용 (너무 짧은 단어는 오교정 위험이 커서 제외)
  let cand = null;
  if (hasHangul(t)) {
    const tj = toJamo(t);
    if (tj.length < 5) return null;
    const limit = tj.length >= 10 ? 2 : 1;
    for (const e of ENTRIES) for (const j of e.jamo) {
      if (Math.abs(j.length - tj.length) > limit) continue;
      const d = lev(tj, j);
      if (d <= limit && (!cand || d < cand.d)) cand = { e, d };
    }
  } else if (/^[a-z]+$/.test(t) && t.length >= 4) {
    const limit = t.length >= 8 ? 2 : 1;
    const sorted = (x) => [...x].sort().join('');
    for (const e of ENTRIES) for (const k of e.keys) {
      if (hasHangul(k) || Math.abs(k.length - t.length) > limit) continue;
      if (t.length === 4 && sorted(k) !== sorted(t)) continue;
      const d = lev(t, k);
      if (d <= limit && (!cand || d < cand.d)) cand = { e, d };
    }
  }
  return cand ? { entry: cand.e, rest: '', typo: true } : null;
}

/**
 * 검색어 확장
 *  '롤렉시 서브마리너' → { corrected: '롤렉스 서브마리너', variants: ['롤렉스 서브마리너', 'rolex 서브마리너'] }
 *  '세이코'          → { corrected: null, variants: ['세이코', 'seiko'] }
 *  'seiko 5'        → { corrected: null, variants: ['seiko 5', '세이코 5'] }
 */
export function expandQuery(q, { maxVariants = 3 } = {}) {
  const tokens = q.trim().split(/\s+/).filter(Boolean);
  let typo = false;
  const parts = tokens.map((tok) => {
    const hit = lookup(tok);
    if (!hit) return { text: tok, alts: [tok] };
    if (hit.typo) typo = true;
    const { ko, en } = hit.entry;
    const rest = hit.rest ? ' ' + hit.rest : '';
    const original = hit.typo ? ko + rest : tok;            // 오타면 대표명으로 교체
    const alts = [original, ko + rest, en + rest].filter((v, i, a) => a.findIndex((x) => norm(x) === norm(v)) === i);
    return { text: original, alts };
  });
  const base = parts.map((p) => p.text).join(' ');
  const variants = [base];
  // 각 단어를 한 번에 하나씩 다른 표기로 바꿔서 변형을 만듦
  for (let i = 0; i < parts.length && variants.length < maxVariants; i++) {
    for (const alt of parts[i].alts) {
      const v = parts.map((p, j) => (j === i ? alt : p.text)).join(' ');
      if (!variants.some((x) => norm(x) === norm(v))) variants.push(v);
      if (variants.length >= maxVariants) break;
    }
  }
  return { original: q.trim(), corrected: typo ? base : null, variants };
}

/** 자동완성: 앞글자, 초성(ㄹㄹㅅ), 영문 모두 지원 */
export function suggest(input, limit = 8) {
  const raw = input.trim();
  if (!raw) return [];
  if (/\s/.test(raw)) return [];          // 두 번째 단어부터는 사전 자동완성 안 함 (엉뚱한 조합 방지)
  const last = raw, head = '';
  const t = norm(last);
  if (!t) return [];
  const out = [];
  const push = (e, label) => { if (!out.some((o) => o.entry === e)) out.push({ entry: e, label }); };
  const tj = toJamo(t);
  for (const e of ENTRIES) {
    if (isChosungOnly(t)) { if (e.names.some((n) => hasHangul(n) && toChosung(norm(n)).startsWith(t))) push(e, e.ko); continue; }
    if (e.keys.some((k) => k.startsWith(t))) push(e, e.ko);
    else if (hasHangul(t) && e.jamo.some((j) => j.startsWith(tj))) push(e, e.ko); // '롤렉' 입력 중에도 매칭
  }
  if (!out.length) { const hit = lookup(last); if (hit) push(hit.entry, hit.entry.ko); }
  return out.slice(0, limit).map(({ entry }) => ({ text: head + entry.ko, sub: entry.en }));
}
