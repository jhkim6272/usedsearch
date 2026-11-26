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
  ['맥북', 'macbook'],
  ['아이맥', 'imac'],
  ['맥미니', 'mac mini'],
  ['에어팟', 'airpods', '에팟'],
  ['애플워치', 'apple watch', '애플 워치'],
  ['애플펜슬', 'apple pencil', '애플 펜슬'],
  ['갤럭시', 'galaxy', '갤럭'],
  ['갤럭시탭', 'galaxy tab', '갤탭'],
  ['갤럭시버즈', 'galaxy buds', '버즈'],
  ['갤럭시워치', 'galaxy watch', '갤워치'],
  ['삼성', 'samsung'],
  ['엘지', 'lg'],
  ['그램', 'gram', 'lg그램'],
  ['닌텐도', 'nintendo'],
  ['스위치', 'switch'],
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

  // 스포츠 · 아웃도어 · 캐주얼 추가
  ['룰루레몬', 'lululemon', '룰루'],
  ['언더아머', 'under armour', 'underarmour'],
  ['휠라', 'fila'],
  ['리복', 'reebok'],
  ['미즈노', 'mizuno'],
  ['데상트', 'descente'],
  ['코오롱스포츠', 'kolon sport', '코오롱'],
  ['블랙야크', 'black yak', 'blackyak'],
  ['네파', 'nepa'],
  ['k2', 'k2', '케이투'],
  ['컬럼비아', 'columbia', '콜롬비아'],
  ['몽벨', 'montbell', '몽벨'],
  ['그라미치', 'gramicci'],
  ['노티카', 'nautica'],
  ['게스', 'guess'],
  ['캘빈클라인', 'calvin klein', 'ck'],
  ['마르니', 'marni'],
  ['메종미하라야스히로', 'maison mihara yasuhiro', '미하라'],
  ['오프화이트', 'off-white', 'off white'],
  ['피어오브갓', 'fear of god', 'fog', '에센셜', 'essentials'],
  ['비비안웨스트우드', 'vivienne westwood', '비비안'],
  ['르메르', 'lemaire'],
  ['아워레가시', 'our legacy'],
  ['폴스미스', 'paul smith'],
  ['산드로', 'sandro'],
  ['마쥬', 'maje'],
  ['띠어리', 'theory'],
  ['키스', 'kith'],
  ['베이프', 'bape', 'a bathing ape'],
  ['뉴에라', 'new era'],
  ['헬리한센', 'helly hansen'],
  ['카피탈', 'kapital'],
  ['이자벨마랑', 'isabel marant'],
  ['알렉산더맥퀸', 'alexander mcqueen', '맥퀸'],
  ['릭오웬스', 'rick owens'],
  ['크롬하츠', 'chrome hearts'],
  ['골든구스', 'golden goose'],
  ['세인트제임스', 'saint james'],
  ['마틴로즈', 'martine rose'],
  ['바버', 'barbour'],
  ['아페쎄', 'a.p.c.', 'apc', '아페세'],
  ['자크뮈스', 'jacquemus', '자크무스'],
  ['오라리', 'auralee'],
  ['나나미카', 'nanamica'],
  ['엔지니어드가먼츠', 'engineered garments'],
  ['비즈빔', 'visvim'],

  // 전자 · 가전 추가
  ['애플', 'apple'],
  ['비츠', 'beats'],
  ['jbl', 'jbl', '제이비엘'],
  ['오디오테크니카', 'audio-technica', '오테크'],
  ['소니카메라', 'sony alpha', 'a7'],
  ['올림푸스', 'olympus'],
  ['리코', 'ricoh', 'gr'],
  ['파나소닉', 'panasonic'],
  ['콘탁스', 'contax'],
  ['핫셀블라드', 'hasselblad'],
  ['마이크로소프트', 'microsoft', 'ms', '서피스', 'surface'],
  ['델', 'dell'],
  ['에이서', 'acer'],
  ['msi', 'msi'],
  ['레이저', 'razer'],
  ['커세어', 'corsair'],
  ['체리', 'cherry'],
  ['해피해킹', 'hhkb', 'happy hacking'],
  ['오큘러스', 'oculus', '메타퀘스트', 'meta quest', '퀘스트'],
  ['코웨이', 'coway'],
  ['쿠쿠', 'cuckoo'],
  ['위닉스', 'winix'],
  ['필립스', 'philips'],
  ['브라운', 'braun'],
  ['테팔', 'tefal'],
  ['키친에이드', 'kitchenaid'],
  ['르크루제', 'le creuset', '르쿠르제'],
  ['스타우브', 'staub'],
  ['휘슬러', 'fissler'],
  ['wmf', 'wmf'],
  ['드리미', 'dreame'],
  ['에코백스', 'ecovacs'],
  ['아이로봇', 'irobot', '룸바', 'roomba'],

  // 취미 · 생활 추가
  ['반다이', 'bandai', '건담', 'gundam', '건프라'],
  ['산리오', 'sanrio'],
  ['디즈니', 'disney'],
  ['몰스킨', 'moleskine'],
  ['라미', 'lamy'],
  ['펠리칸', 'pelikan'],
  ['파카', 'parker'],
  ['자이언트', 'giant'],
  ['스페셜라이즈드', 'specialized'],
  ['트렉', 'trek'],
  ['캐논데일', 'cannondale'],
  ['삼천리', 'samchuly'],
  ['나이키골프', 'nike golf'],
  ['젝시오', 'xxio'],
  ['미즈노골프', 'mizuno golf'],
  ['요넥스', 'yonex'],
  ['윌슨', 'wilson'],
  ['헤드', 'head'],
  ['바볼랏', 'babolat'],
  ['다이와', 'daiwa'],
  ['시마노', 'shimano'],
  ['펜더', 'fender'],
  ['깁슨', 'gibson'],
  ['야마하', 'yamaha'],
  ['롤랜드', 'roland'],
  ['코닥', 'kodak'],
  ['폴라로이드', 'polaroid'],
  ['인스탁스', 'instax', '체키'],
  ['아이코스', 'iqos'],
  ['조말론', 'jo malone', '조 말론'],
  ['딥티크', 'diptyque'],
  ['르라보', 'le labo'],
  ['바이레도', 'byredo'],
];

// 흔한 오타 · 다른 표기 (대표 한글명 → 추가 표기)
const EXTRA_ALIASES = {
  '구찌': ['구치', '꾸찌'], '샤넬': ['샤낼', '샤널', '샤넬백'], '루이비통': ['루비통', '루이뷔똥'], '프라다': ['푸라다'],
  '에르메스': ['에르메스백', '애르메스'], '디올': ['디오르'], '셀린느': ['셀리느', '쎌린느'], '발렌시아가': ['발렌샤가'],
  '몽클레어': ['몽클', '몽클래어'], '스투시': ['스투씨', '스투쉬'], '슈프림': ['수프림', '슈프'], '나이키': ['나이끼', '나익키'],
  '아디다스': ['아디', '아디도스'], '뉴발란스': ['뉴발렌스'], '노스페이스': ['노스페이즈', '노쓰페이스'], '아크테릭스': ['아크테릭', '알크테릭스'],
  '롤렉스': ['롤랙스', '롤렉쓰'], '오메가': ['오매가'], '까르띠에': ['까르티에', '카르띠에'], '티쏘': ['티쑈'],
  '아이폰': ['아이펀', '아이포온', '앙폰'], '아이패드': ['아이페드', '아이팻'], '에어팟': ['에어팟츠', '에어팟스', '에어폿'], '맥북': ['멕북', '맥붘'],
  '갤럭시': ['겔럭시', '갤럭씨', '겔럭씨'], '플레이스테이션': ['플레이스테이숀', '플스5', '플스4'], '닌텐도': ['닌텐독', '닌텐더'],
  '다이슨': ['다이손', '다이쓴'], '레고': ['래고'], '스타벅스': ['스타벅', '스벅스'], '젠틀몬스터': ['젠틀몬'],
  '버버리': ['바바리', '버바리'], '컨버스': ['컨버즈', '컨버어스'], '반스': ['밴스'], '살로몬': ['살로먼'], '호카': ['호까'],
};
for (const row of DICT) if (EXTRA_ALIASES[row[0]]) row.push(...EXTRA_ALIASES[row[0]]);

// 브랜드가 아닌 일반 상품명: 같은 뜻의 다른 표기 / 영어도 같이 검색 (오타 교정은 안 함)
export const GENERIC = [
  ['노트북', 'laptop', '랩탑', '랩톱'],
  ['운동화', 'sneakers', '스니커즈'],
  ['패딩', 'puffer', '다운재킷', '숏패딩', '롱패딩'],
  ['후드티', 'hoodie', '후디', '후드'],
  ['맨투맨', 'sweatshirt', '스웻셔츠'],
  ['바람막이', 'windbreaker', '윈드브레이커'],
  ['플리스', 'fleece', '후리스'],
  ['청바지', 'jeans', '데님', '진'],
  ['가디건', 'cardigan', '카디건'],
  ['티셔츠', 't-shirt', '티', '반팔티'],
  ['셔츠', 'shirt'],
  ['자켓', 'jacket', '재킷'],
  ['코트', 'coat'],
  ['가방', 'bag', '백'],
  ['백팩', 'backpack', '배낭'],
  ['크로스백', 'crossbody bag', '크로스 백'],
  ['지갑', 'wallet', '월렛'],
  ['카드지갑', 'card wallet', '카드홀더'],
  ['모자', 'cap', '볼캡', '캡'],
  ['비니', 'beanie'],
  ['선글라스', 'sunglasses', '썬글라스'],
  ['안경', 'glasses', '안경테'],
  ['목걸이', 'necklace'],
  ['반지', 'ring'],
  ['귀걸이', 'earring', '이어링'],
  ['팔찌', 'bracelet'],
  ['시계', 'watch', '손목시계'],
  ['스마트워치', 'smartwatch'],
  ['이어폰', 'earphone', '이어버드'],
  ['무선이어폰', 'wireless earbuds', '블루투스이어폰'],
  ['헤드폰', 'headphone', '헤드셋'],
  ['스피커', 'speaker', '블루투스스피커'],
  ['모니터', 'monitor'],
  ['키보드', 'keyboard', '기계식키보드'],
  ['마우스', 'mouse'],
  ['태블릿', 'tablet', '패드'],
  ['카메라', 'camera'],
  ['필름카메라', 'film camera'],
  ['미러리스', 'mirrorless'],
  ['렌즈', 'lens'],
  ['삼각대', 'tripod'],
  ['게임기', 'game console', '콘솔'],
  ['그래픽카드', 'gpu', '지포스', 'rtx', 'vga', '글카'],
  ['데스크탑', 'desktop', '본체', '컴퓨터'],
  ['청소기', 'vacuum', '무선청소기'],
  ['로봇청소기', 'robot vacuum'],
  ['공기청정기', 'air purifier'],
  ['에어프라이어', 'air fryer', '에프'],
  ['커피머신', 'coffee machine', '에스프레소머신', '커피메이커'],
  ['전기포트', 'electric kettle', '커피포트'],
  ['냉장고', 'refrigerator'],
  ['세탁기', 'washing machine'],
  ['건조기', 'dryer'],
  ['드라이기', 'hair dryer', '헤어드라이어'],
  ['자전거', 'bicycle', '로드자전거', '로드바이크'],
  ['킥보드', 'kickboard', '전동킥보드'],
  ['캠핑의자', 'camping chair'],
  ['텐트', 'tent'],
  ['유모차', 'stroller'],
  ['카시트', 'car seat'],
  ['의자', 'chair', '체어'],
  ['책상', 'desk', '데스크'],
  ['소파', 'sofa', '쇼파'],
  ['침대', 'bed', '매트리스'],
  ['향수', 'perfume'],
  ['골프채', 'golf club', '골프클럽'],
  ['드라이버', 'driver'],
  ['아이언', 'iron', '아이언세트'],
  ['퍼터', 'putter'],
  ['기타', 'guitar', '통기타', '일렉기타'],
  ['피아노', 'piano', '디지털피아노'],
  ['피규어', 'figure'],
  ['포토카드', 'photocard', '포카'],
  ['앨범', 'album'],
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
const mk = (generic) => ([ko, en, ...rest]) => {
  const names = [ko, en, ...rest];
  return { ko, en, names, generic, keys: names.map(norm), jamo: names.filter(hasHangul).map((n) => toJamo(norm(n))) };
};
const ENTRIES = [...DICT.map(mk(false)), ...GENERIC.map(mk(true))];
const BY_KEY = new Map();
ENTRIES.forEach((e) => e.keys.forEach((k) => { if (!BY_KEY.has(k)) BY_KEY.set(k, e); }));

/* ---------- 한/영 자판 전환 실수 교정 (dkdlvhs → 아이폰, ㅜㅑㅏㄷ → nike) ---------- */
const KEY2JAMO = { q: 'ㅂ', w: 'ㅈ', e: 'ㄷ', r: 'ㄱ', t: 'ㅅ', y: 'ㅛ', u: 'ㅕ', i: 'ㅑ', o: 'ㅐ', p: 'ㅔ', a: 'ㅁ', s: 'ㄴ', d: 'ㅇ', f: 'ㄹ', g: 'ㅎ', h: 'ㅗ', j: 'ㅓ', k: 'ㅏ', l: 'ㅣ', z: 'ㅋ', x: 'ㅌ', c: 'ㅊ', v: 'ㅍ', b: 'ㅠ', n: 'ㅜ', m: 'ㅡ' };
const JAMO2KEY = Object.fromEntries(Object.entries(KEY2JAMO).map(([k, v]) => [v, k]));
Object.assign(JAMO2KEY, { 'ㅃ': 'q', 'ㅉ': 'w', 'ㄸ': 'e', 'ㄲ': 'r', 'ㅆ': 't', 'ㅒ': 'o', 'ㅖ': 'p' });
const COMB_V = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' };
const COMB_F = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
const SPLIT_V = Object.fromEntries(Object.entries(COMB_V).map(([k, v]) => [v, k]));
const SPLIT_F = Object.fromEntries(Object.entries(COMB_F).map(([k, v]) => [v, k]));
const isV = (j) => JUNG.includes(j);
const isC = (j) => CHO.includes(j);

export function qwertyToHangul(str) {
  const s = [...str.toLowerCase()].map((c) => KEY2JAMO[c] || c);
  let out = '';
  for (let i = 0; i < s.length; ) {
    const c = s[i];
    if (isC(c) && isV(s[i + 1])) {
      let v = s[i + 1], j = i + 2;
      if (isV(s[j]) && COMB_V[v + s[j]]) { v = COMB_V[v + s[j]]; j++; }
      let f = '';
      if (JONG.includes(s[j]) && s[j] && !isV(s[j + 1])) {
        f = s[j]; j++;
        if (COMB_F[f + s[j]] && !isV(s[j + 1])) { f = COMB_F[f + s[j]]; j++; }
      }
      out += String.fromCharCode(0xac00 + CHO.indexOf(c) * 588 + JUNG.indexOf(v) * 28 + JONG.indexOf(f));
      i = j;
    } else { out += c; i++; }
  }
  return out;
}
export function hangulToQwerty(str) {
  let out = '';
  for (const ch of str) {
    const c = ch.charCodeAt(0) - 0xac00;
    let jamos = [];
    if (c >= 0 && c < 11172) {
      const v = JUNG[Math.floor((c % 588) / 28)], f = JONG[c % 28];
      jamos = [CHO[Math.floor(c / 588)], ...(SPLIT_V[v] || v), ...(f ? SPLIT_F[f] || f : '')];
    } else jamos = [...(SPLIT_V[ch] || SPLIT_F[ch] || ch)];
    out += jamos.map((j) => JAMO2KEY[j] ?? j).join('');
  }
  return out;
}

// 토큰 하나를 사전에서 찾기: 정확히 일치 → 붙여쓰기 분리(아이폰15, 나이키덩크) → 자판 전환 실수 → 오타 허용
function lookup(token, { convert = true } = {}) {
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
    let rest = token.slice(token.length - (t.length - best.k.length));
    if (/^[0-9a-z가-힣]+$/i.test(rest) && (/[0-9]/.test(rest) || (/^[a-z]+$/i.test(rest) && !hasHangul(best.k)))) {
      rest = rest.replace(/(\d)([가-힣a-z])/gi, '$1 $2').replace(/([가-힣])(\d)/g, '$1 $2');
      return { entry: best.e, rest, typo: false, split: /[가-힣]/.test(rest) };
    }
    // '나이키덩크', '루이비통가방': 3글자 이상 브랜드 + 2글자 이상 한글, 또는 뒷부분도 사전에 있는 말일 때만 분리
    // (보스턴백·스톤워싱·아크릴처럼 짧은 브랜드명으로 시작하는 일반 단어는 안 쪼갬)
    if (/^[가-힣]{2,}$/.test(rest) && ((!best.e.generic && /^[가-힣]{3,}$/.test(best.k)) || BY_KEY.has(norm(rest)))) {
      return { entry: best.e, rest, typo: false, split: true };
    }
  }

  // 자판 전환 실수: 영어 자판으로 친 한글(dkdlvhs → 아이폰), 한글 자판으로 친 영어(ㅜㅑㅏㄷ → nike)
  if (convert) {
    if (/^[a-z]{3,}[0-9]*$/.test(t)) {
      const h = qwertyToHangul(t);
      if (/^[가-힣]+[0-9]*$/.test(h)) {
        const hit = lookup(h, { convert: false });
        if (hit && !hit.typo) return { ...hit, typo: true, converted: h };
      }
    }
    if (/^[ㄱ-ㅣ가-힣]+$/.test(t)) {
      const k = hangulToQwerty(t);
      if (/^[a-z]{4,}$/.test(k) && BY_KEY.has(k) && !hasHangul(k)) {
        const e = BY_KEY.get(k);
        if (!e.generic) return { entry: e, rest: '', typo: true, converted: k };
      }
    }
  }

  // 오타 허용 (너무 짧은 단어는 오교정 위험이 커서 제외)
  let cand = null;
  if (hasHangul(t)) {
    const tj = toJamo(t);
    if (tj.length < 5) return null;
    const limit = tj.length >= 10 ? 2 : 1;
    for (const e of ENTRIES) for (const j of e.jamo) {
      if (e.generic || Math.abs(j.length - tj.length) > limit) continue;
      const d = lev(tj, j);
      if (d <= limit && (!cand || d < cand.d)) cand = { e, d };
    }
  } else if (/^[a-z]+$/.test(t) && t.length >= 4) {
    const limit = t.length >= 8 ? 2 : 1;
    const sorted = (x) => [...x].sort().join('');
    for (const e of ENTRIES) for (const k of e.keys) {
      if (e.generic || hasHangul(k) || Math.abs(k.length - t.length) > limit) continue;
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
    const { ko, en, names, generic } = hit.entry;
    const rest = hit.rest ? ' ' + hit.rest : '';
    const original = hit.typo || hit.split ? ko + rest : tok;  // 오타·자판실수·붙여쓰기면 대표명으로 교체
    // 일반 상품명은 한글 대표명 · 영어 · 다른 표기 하나까지, 브랜드는 한글 · 영어
    const third = names.slice(2).find((n) => norm(n).length >= 2);   // '티'·'백'·'진' 같은 한 글자 표기는 너무 넓어서 제외
    const pool = generic ? [ko, en, third].filter(Boolean) : [ko, en];
    const alts = [original, ...pool.map((n) => n + rest)].filter((v, i, a) => a.findIndex((x) => norm(x) === norm(v)) === i);
    return { text: original, alts, generic };
  });
  const base = parts.map((p) => p.text).join(' ');
  const variants = [base];
  // 각 단어를 한 번에 하나씩 다른 표기로 바꿔서 변형을 만듦
  const order = parts.map((p, i) => i).sort((a, b) => (parts[a].generic ? 1 : 0) - (parts[b].generic ? 1 : 0));
  for (const i of order) {
    if (variants.length >= maxVariants) break;
    for (const alt of parts[i].alts) {
      const v = parts.map((p, j) => (j === i ? alt : p.text)).join(' ');
      if (!variants.some((x) => norm(x) === norm(v))) variants.push(v);
      if (variants.length >= maxVariants) break;
    }
  }
  return { original: q.trim(), corrected: typo && norm(base) !== norm(q) ? base : null, variants };
}

/** 자동완성: 앞글자, 초성(ㄹㄹㅅ), 영문 모두 지원 */
export function suggest(input, limit = 8) {
  const raw = input.trim();
  if (!raw) return [];
  if (/\s/.test(raw)) return [];          // 두 번째 단어부터는 사전 자동완성 안 함 (엉뚱한 조합 방지)
  const last = raw, head = '';
  let t = norm(last);
  if (/^[a-z]{2,}$/.test(t)) { const h = qwertyToHangul(t); if (/^[가-힣]+[ㄱ-ㅣ]?$/.test(h) && !BY_KEY.has(t) && !ENTRIES.some((e) => e.keys.some((k) => k.startsWith(t)))) t = norm(h); }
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

/**
 * 추천 검색어 ("혹시 이걸 찾으셨나요?")
 *  - 사전에 없는 단어는 비슷한 브랜드·상품명을 느슨하게 찾아서 제안 (자동 교정보다 기준이 넉넉함)
 *  - 결과가 적으면 용량·색상·상태 같은 세부 단어를 뺀 넓은 검색어를 제안
 */
const SPEC_WORDS = /^(\d+(gb|g|tb|기가|테라|mm|cm|인치|호|사이즈|개)|\d{3,}|[smlx]{1,3}l?|free|프리|미개봉|새상품|새제품|정품|급처|급매|풀박스|풀박|s급|a급|b급|단순개봉|중고|택포|무료배송|블랙|화이트|실버|골드|블루|레드|그린|핑크|퍼플|그레이|네이비|베이지|black|white|silver|gold|blue|red|green|pink|gray|grey|navy|beige)$/i;
// 브랜드·상품명을 잘못 쓴 것 같은 단어에만 비슷한 말을 제안 (일반 단어에 엉뚱한 브랜드를 붙이지 않도록 기준을 좁게)
function nearest(token, max = 2) {
  const t = norm(token);
  if (!t || BY_KEY.has(t) || SPEC_WORDS.test(t) || /^\d+$/.test(t)) return [];
  const out = [];
  if (hasHangul(t)) {
    const tj = toJamo(t);
    if (tj.length < 4) return [];
    const limit = tj.length >= 7 ? 2 : 1;
    for (const e of ENTRIES) {
      let best = Infinity;
      for (const n of e.names) {
        if (!hasHangul(n)) continue;
        const k = norm(n), j = toJamo(k);
        if (t.length >= 2 && k.startsWith(t) && k.length > t.length) best = Math.min(best, 0.5);   // '로렉' → 로렉스
        else if (Math.abs(j.length - tj.length) <= limit) best = Math.min(best, lev(tj, j));
      }
      if (best <= limit) out.push({ e, d: best });
    }
  } else if (/^[a-z]{3,}$/.test(t)) {
    const limit = t.length >= 7 ? 2 : 1;
    const sorted = (x) => [...x].sort().join('');
    for (const e of ENTRIES) {
      let best = Infinity;
      for (const k of e.keys) {
        if (hasHangul(k)) continue;
        if (k.length === t.length && sorted(k) === sorted(t)) best = Math.min(best, 1);            // 'nkei' → nike
        else if (Math.abs(k.length - t.length) <= limit) best = Math.min(best, lev(t, k));
      }
      if (best <= limit) out.push({ e, d: best });
    }
  }
  return out.sort((a, b) => a.d - b.d || (a.e.generic ? 1 : 0) - (b.e.generic ? 1 : 0)).slice(0, max).map((x) => x.e.ko);
}

export function recommend(q, { resultCount = Infinity, corrected = null } = {}) {
  const tokens = q.trim().split(/\s+/).filter(Boolean);
  const out = [];
  const add = (text, why) => {
    text = text.replace(/\s+/g, ' ').trim();
    if (text && norm(text) !== norm(q) && (!corrected || norm(text) !== norm(corrected)) && !out.some((o) => norm(o.text) === norm(text))) out.push({ text, why });
  };
  // 1) 사전에서 못 알아본 단어 → 비슷한 말
  const fixes = tokens.map((tok) => (lookup(tok) ? [] : nearest(tok)));
  tokens.forEach((tok, i) => {
    for (const cand of fixes[i]) add(tokens.map((x, j) => (j === i ? cand : x)).join(' '), 'spell');
  });
  // 넓은 검색어에도 오타 난 단어는 고친 말로 넣음
  const fixed = tokens.map((t, i) => fixes[i][0] || t);
  // 2) 결과가 적을 때 → 세부 단어 빼기, 뒤에서부터 줄이기
  if (resultCount < 20 && tokens.length >= 2) {
    const core = fixed.filter((x) => !SPEC_WORDS.test(x));
    if (core.length && core.length < fixed.length) add(core.join(' '), 'broad');
    for (let n = fixed.length - 1; n >= 1 && out.length < 5; n--) add(fixed.slice(0, n).join(' '), 'broad');
  }
  return out.slice(0, 5);
}
