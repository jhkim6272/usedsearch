// Netlify 예약 함수: 10분마다 저장된 검색어를 확인해서 새 매물이 있으면 ntfy로 알림
import { getStore } from '@netlify/blobs';
import { checkAll } from '../../lib/alerts.mjs';

export default async () => {
  const s = getStore({ name: 'usedsearch-alerts', consistency: 'strong' });
  await checkAll({
    load: () => s.get('data', { type: 'json' }),
    save: (obj) => s.setJSON('data', obj),
  });
};

export const config = { schedule: '*/10 * * * *' };
