export const config = {
  matcher: [
    '/',
    '/index.html',
    '/embed',
    '/embed.html',
    '/embed/:path*',
    '/projects/:path*',
    '/js/projects-data.js',
    '/api/oembed',
  ],
};

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0 && a.length > 0;
}

export default function middleware(request) {
  const requiredToken = process.env.MCP3D_EMBED_TOKEN;

  // Fail-open ONLY while MCP3D_EMBED_TOKEN is not configured in Vercel Env Vars
  if (!requiredToken) {
    return;
  }

  const url = new URL(request.url);
  let provided = url.searchParams.get('k') || '';

  // For /api/oembed?url=..., also accept ?k= embedded inside the target url param
  if (!provided && url.pathname === '/api/oembed') {
    const inner = url.searchParams.get('url');
    if (inner) {
      try {
        provided = new URL(inner).searchParams.get('k') || '';
      } catch {
        provided = '';
      }
    }
  }

  if (!timingSafeEqual(provided, requiredToken)) {
    return new Response('Acesso negado: token ?k= invalido ou ausente.', {
      status: 401,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
        'Cache-Control': 'private, no-store',
      },
    });
  }

  return new Response(null, {
    headers: {
      'x-middleware-next': '1',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Referrer-Policy': 'no-referrer',
      'Cache-Control': 'private, no-store',
    },
  });
}
