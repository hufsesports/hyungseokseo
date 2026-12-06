// /api/auth — 관리자 페이지(Sveltia CMS)의 "GitHub로 로그인" 시작점.
// Cloudflare Pages 환경 변수 GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET 이 필요합니다.

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const provider = url.searchParams.get('provider') || 'github';

  if (provider !== 'github') {
    return new Response('Unsupported provider', { status: 400 });
  }
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return new Response(
      'GitHub 로그인이 아직 설정되지 않았습니다. Cloudflare Pages 환경 변수 GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET 을 등록하거나, 관리자 화면에서 "액세스 토큰으로 로그인"을 사용하세요.',
      { status: 501, headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
    );
  }

  const state = crypto.randomUUID().replaceAll('-', '');
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  authorize.searchParams.set('redirect_uri', `${url.origin}/api/callback`);
  authorize.searchParams.set('scope', url.searchParams.get('scope') || 'repo,user');
  authorize.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.toString(),
      'Set-Cookie': `oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      'Cache-Control': 'no-store',
    },
  });
}
