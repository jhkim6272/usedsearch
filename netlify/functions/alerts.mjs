import { getStore } from '@netlify/blobs';
import { handleAlertsAPI } from '../../lib/alerts.mjs';

export const blobStore = () => {
  const s = getStore({ name: 'usedsearch-alerts', consistency: 'strong' });
  return {
    load: () => s.get('data', { type: 'json' }),
    save: (obj) => s.setJSON('data', obj),
  };
};

export default async (req) => {
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : null;
  const r = await handleAlertsAPI(
    { method: req.method, body, key: req.headers.get('x-access-key') },
    blobStore(),
    process.env.ACCESS_KEY || ''
  );
  return Response.json(r.json, { status: r.status });
};

export const config = { path: '/api/alerts' };
