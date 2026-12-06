// /api/callback — GitHub가 로그인 후 돌려보내는 곳. 토큰을 받아 관리자 창(opener)에 전달합니다.
// Decap/Sveltia CMS의 postMessage 규약: 'authorizing:github' → 'authorization:github:success:{...}'

const page = (origin, status, payload) => `<!doctype html><html><head><meta charset="utf-8"><title>Signing in…</title></head>
<body><p>${status === 'success' ? '로그인되었습니다. 이 창은 자동으로 닫힙니다.' : '로그인에 실패했습니다.'}</p>
<script>
(function () {
  var origin = ${JSON.stringify(origin)};
  var msg = 'authorization:github:${status}:' + ${JSON.stringify(JSON.stringify(payload))};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener && window.opener.postMessage(msg, origin);
    window.removeEventListener('message', receive);
    setTimeout(function () { window.close(); }, 500);
  }
  window.addEventListener('message', receive, false);
  window.opener && window.opener.postMessage('authorizing:github', origin);
})();
</script></body></html>`;

const html = (body, extra = {}) =>
  new Response(body, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...extra } });

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = request.headers.get('Cookie') || '';
  const saved = (cookie.match(/(?:^|;\s*)oauth_state=([^;]+)/) || [])[1];
  const clear = { 'Set-Cookie': 'oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0' };

  if (!code || !state || !saved || state !== saved) {
    return html(page(url.origin, 'error', { provider: 'github', error: 'Invalid OAuth state' }), clear);
  }

  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'hyungseokseo-cms-auth' },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });
    const data = await res.json();
    if (!data.access_token) {
      return html(page(url.origin, 'error', { provider: 'github', error: data.error_description || data.error || 'No token' }), clear);
    }
    return html(page(url.origin, 'success', { provider: 'github', token: data.access_token }), clear);
  } catch (err) {
    return html(page(url.origin, 'error', { provider: 'github', error: String(err) }), clear);
  }
}
