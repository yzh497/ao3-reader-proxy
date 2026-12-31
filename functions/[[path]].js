const PREFIX = 'https://archiveofourown.org/';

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
  const resp = await fetch(target, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36',
      'Accept-Language': 'zh-CN,zh;q=0.9'
    }
  });
  return new Response(await resp.text(), {
    status: resp.status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
