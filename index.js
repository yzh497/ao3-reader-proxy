export default {
  async fetch(request) {
    const u = new URL(request.url);
    const q = u.searchParams.get('url');
    const target = q ? q : decodeURIComponent(u.pathname.replace(/^\//, ''));
    if (!target.startsWith('https://archiveofourown.org/')) {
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
};
