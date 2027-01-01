const ALLOWED_HOSTS = new Set([
  'mcp-3d.vercel.app',
  'localhost',
  '127.0.0.1',
]);

const ALLOWED_PARAMS = new Set([
  'project', 'theme', 'shader', 'panel', 'cam', 'phase', 'rotate', 'pins', 'ui', 'k',
]);

const TITLES = {
  growbox: 'GrowBox 3D — Cesto Preto 100L',
  'cubensis-box': 'Cubensis Box 3D — Monotub v3.1 (55L)',
  hidroponic: 'Aquaponia 1.000L 3D — Sistema Completo',
};

const escapeAttr = (str) => String(str)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

export default function handler(req, res) {
  const defaultBase = 'https://mcp-3d.vercel.app';
  const rawUrl = String(req.query?.url || `${defaultBase}/embed?project=growbox`);
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return res.status(400).json({ error: 'Unsupported URL protocol' });
  }

  const hostOk = ALLOWED_HOSTS.has(parsed.hostname) || parsed.hostname.endsWith('.vercel.app');
  if (!hostOk) {
    return res.status(403).json({ error: 'Host not allowed' });
  }

  const pathMatch = parsed.pathname.match(/\/embed\/([^/?#]+)/);
  const rawProject = parsed.searchParams.get('project') || (pathMatch ? pathMatch[1] : 'growbox');
  const project = Object.prototype.hasOwnProperty.call(TITLES, rawProject) ? rawProject : 'growbox';
  const title = TITLES[project];

  const width = Math.min(Math.max(parseInt(req.query?.maxwidth || '960', 10) || 960, 320), 1920);
  const height = Math.min(Math.max(parseInt(req.query?.maxheight || '560', 10) || 560, 260), 1080);

  const safeParams = new URLSearchParams();
  for (const [k, v] of parsed.searchParams.entries()) {
    if (ALLOWED_PARAMS.has(k) && v.length <= 64) {
      safeParams.set(k, v);
    }
  }
  safeParams.set('project', project);

  const safeOrigin = hostOk ? parsed.origin : defaultBase;
  const safeEmbed = `${safeOrigin}/embed?${safeParams.toString()}`;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(200).json({
    version: '1.0',
    type: 'rich',
    provider_name: 'MCP 3D',
    provider_url: safeOrigin,
    title,
    width,
    height,
    html: `<iframe src="${escapeAttr(safeEmbed)}" width="${width}" height="${height}" style="border:0;border-radius:16px;overflow:hidden;" allow="fullscreen; xr-spatial-tracking" loading="lazy"></iframe>`,
  });
}
