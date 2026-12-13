// Cloudflare Pages Edge Function (_worker.js)
// Streams verified public media CDN files at 10Gbps edge speed (bypasses home-tunnel QUIC drops!)
const ALLOWED_HOST_SUFFIXES = [
  'douyinvod.com', 'zjcdn.com', 'bytevcloud.com', 'bytedance.com', 'ibytedtos.com', 'snssdk.com', 'douyinpic.com',
  'douyinstatic.com', 'byteimg.com', 'toutiaovod.com', 'amemv.com', 'pstatp.com', 'volccdn.com', 'douyin.com', 'bytecdn.cn', 'bytednsdoc.com',
  'xhscdn.com', 'xiaohongshu.com',
  'bilivideo.com', 'bilivideo.cn', 'hdslb.com', 'akamaized.net',
  'googlevideo.com', 'ytimg.com',
  'qq.com', 'qpic.cn', 'myqcloud.com',
  'tiktokcdn.com', 'tiktokcdn-us.com', 'musical.ly',
  'fbcdn.net', 'cdninstagram.com', 'twimg.com', 'vimeocdn.com', 'suno.ai', 'suno.com',
];

function isAllowedMediaHost(hostname) {
  const h = hostname.toLowerCase();
  return ALLOWED_HOST_SUFFIXES.some(s => h === s || h.endsWith('.' + s));
}

function b64UrlDecode(str) {
  const norm = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = norm.length % 4 ? '='.repeat(4 - (norm.length % 4)) : '';
  const bin = atob(norm + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/edge-dl') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' },
        });
      }
      try {
        const uEnc = url.searchParams.get('u') || '';
        const refEnc = url.searchParams.get('ref') || '';
        const fnRaw = (url.searchParams.get('fn') || 'snapvee-media.mp4').replace(/[^a-zA-Z0-9._-]/g, '_');
        if (!uEnc) return new Response('Missing target url', { status: 400 });

        const targetUrl = b64UrlDecode(uEnc);
        const parsed = new URL(targetUrl);
        if ((parsed.protocol !== 'https:' && parsed.protocol !== 'http:') || !isAllowedMediaHost(parsed.hostname)) {
          return new Response('Host not allowed for edge stream', { status: 403 });
        }

        const headers = new Headers({
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          'Accept': '*/*',
        });
        if (refEnc) {
          try { headers.set('Referer', b64UrlDecode(refEnc)); } catch {}
        }
        const range = request.headers.get('Range');
        if (range) headers.set('Range', range);

        const upstream = await fetch(targetUrl, { headers, redirect: 'follow' });
        if (!upstream.ok && upstream.status !== 206) {
          return new Response(`Upstream media HTTP ${upstream.status}`, { status: 502 });
        }

        const respHeaders = new Headers();
        respHeaders.set('Content-Type', upstream.headers.get('Content-Type') || 'application/octet-stream');
        const cl = upstream.headers.get('Content-Length');
        if (cl) respHeaders.set('Content-Length', cl);
        const cr = upstream.headers.get('Content-Range');
        if (cr) respHeaders.set('Content-Range', cr);
        respHeaders.set('Content-Disposition', `attachment; filename="${fnRaw}"`);
        respHeaders.set('Access-Control-Allow-Origin', '*');
        respHeaders.set('Cache-Control', 'no-store');

        return new Response(upstream.body, { status: upstream.status, headers: respHeaders });
      } catch (e) {
        return new Response('Edge download error: ' + (e?.message || 'unknown'), { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
