import { createClient } from 'redis';

function formatTimestamp(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const MM = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${yyyy}-${MM}-${dd}_${hh}-${mm}-${ss}`;
}

export async function GET() {
  const timestamp = formatTimestamp();
  const client = createClient({ url: process.env.REDIS_URL });
  await client.connect();
  await client.set(`last_ping_${timestamp}`, timestamp);
  await client.disconnect();
  return new Response(`OK: ${timestamp}`);
}
