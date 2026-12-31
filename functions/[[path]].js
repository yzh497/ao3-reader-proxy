const PREFIX = 'https://archiveofourown.org/';

const BROWSER_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9,zh-CN;q=0.8,zh;q=0.7',
  'Referer': 'https://archiveofourown.org/',
  'Sec-Fetch-Dest': 'document',
  'Sec-Fetch-Mode': 'navigate',
  'Sec-Fetch-Site': 'same-origin',
  'Sec-Fetch-User': '?1',
  'Upgrade-Insecure-Requests': '1',
  'sec-ch-ua': '"Chromium";v="131", "Not_A Brand";v="24"',
  'sec-ch-ua-mobile': '?0',
  'sec-ch-ua-platform': '"Windows"'
};

const UPSTREAM_TIMEOUT_MS = 40000;

export async function onRequest(context) {
  const u = new URL(context.request.url);
  const q = u.searchParams.get('url');
  let target = q || '';
  if (!target) {
    try {
      target = decodeURIComponent(u.pathname.replace(/^\//, ''));
    } catch (e) {
      target = '';
    }
  }
  if (!target.startsWith(PREFIX)) {
    return new Response('仅允许转发 archiveofourown.org', { status: 403 });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  let resp;
  try {
    resp = await fetch(target, { headers: BROWSER_HEADERS, signal: controller.signal });
  } catch (e) {
    clearTimeout(timer);
    return new Response('upstream timeout', {
      status: 504,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Access-Control-Allow-Origin': '*' }
    });
  }
  clearTimeout(timer);
  return new Response(await resp.text(), {
    status: resp.status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
