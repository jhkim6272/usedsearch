import { searchAll } from '../../lib/search.mjs';

export default async (req) => {
  const u = new URL(req.url);
  const q = (u.searchParams.get('q') || '').trim();
  if (!q) return Response.json({ error: '검색어(q)를 입력해 주세요.' }, { status: 400 });

  const sources = (u.searchParams.get('sources') || 'daangn,bunjang,joongna,fruits').split(',').filter(Boolean);
  const sort = u.searchParams.get('sort') || 'recent';
  const includeSold = u.searchParams.get('sold') !== '0';
  const smart = u.searchParams.get('exact') !== '1';

  const data = await searchAll(q.slice(0, 60), { sources, sort, includeSold, smart });
  return Response.json(data, { headers: { 'Cache-Control': 'public, max-age=60' } });
};

export const config = { path: '/api/search' };
