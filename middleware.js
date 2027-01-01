export const config = {
  matcher: ['/embed', '/embed/:path*', '/projects/:path*', '/api/oembed'],
};

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export default function middleware(request) {
  const requiredToken = process.env.MCP3D_EMBED_TOKEN;

  // Fail-open ONLY when env var is not configured yet (prevents accidental lockout)
  if (!requiredToken) {
    return;
  }

  const url = new URL(request.url);
  let provided = url.searchParams.get('k') || '';

  // For /api/oembed?url=..., also allow token inside the target URL query string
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
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
        'Cache-Control': 'no-store',
      },
    });
  }

  // Authorized: continue with noindex header
  const response = new Response(null, {
    headers: {
      'x-middleware-next': '1',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Referrer-Policy': 'no-referrer',
    },
  });
  return response;
}
