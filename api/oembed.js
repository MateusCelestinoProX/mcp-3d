const TITLES = {
  growbox: 'GrowBox 3D — Cesto Preto 100L',
  'cubensis-box': 'Cubensis Box 3D — Monotub v3.1 (55L)',
  hidroponic: 'Tilápia 1.000L 3D — Chácara SV',
};

export default function handler(req, res) {
  const rawUrl = String(req.query?.url || 'https://mcp-3d.vercel.app/embed?project=growbox');
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  const pathMatch = parsed.pathname.match(/\/embed\/([^/?#]+)/);
  const project = parsed.searchParams.get('project') || (pathMatch ? pathMatch[1] : 'growbox');
  const title = TITLES[project] || 'MCP 3D — Visualizador Interativo';
  const width = Math.min(Math.max(parseInt(req.query?.maxwidth || '960', 10) || 960, 320), 1920);
  const height = Math.min(Math.max(parseInt(req.query?.maxheight || '560', 10) || 560, 260), 1080);

  const safeEmbed = `${parsed.origin}/embed?${new URLSearchParams({
    ...Object.fromEntries(parsed.searchParams.entries()),
    project,
  }).toString()}`;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  return res.status(200).json({
    version: '1.0',
    type: 'rich',
    provider_name: 'MCP 3D',
    provider_url: parsed.origin,
    title,
    width,
    height,
    html: `<iframe src="${safeEmbed}" width="${width}" height="${height}" style="border:0;border-radius:16px;overflow:hidden;" allow="fullscreen; xr-spatial-tracking" loading="lazy"></iframe>`,
  });
}
