/**
 * /download — APK proxy (with Range support)
 * ------------------------------------------------------------
 * GitHub par redirect hone ke bajaye, file isi domain se aati hai.
 *
 * Range requests support karta hai — browser chunks mein download
 * kar sakta hai, resume bhi hota hai.
 */

const APK_URL = 'https://github.com/elitevishal/EliteWhatsp/releases/latest/download/EliteWhatsApp.apk';
const FALLBACK = 'https://github.com/elitevishal/EliteWhatsp/releases/latest';
const FILE_NAME = 'EliteWhatsApp.apk';

function buildHeaders(upstream, extra) {
  const h = new Headers();
  h.set('Content-Type', 'application/vnd.android.package-archive');
  h.set('Content-Disposition', 'attachment; filename="' + FILE_NAME + '"');
  h.set('Accept-Ranges', 'bytes');
  h.set('Cache-Control', 'public, max-age=86400');
  h.set('X-Content-Type-Options', 'nosniff');

  const len = upstream.headers.get('content-length');
  if (len) h.set('Content-Length', len);

  const cr = upstream.headers.get('content-range');
  if (cr) h.set('Content-Range', cr);

  if (extra) extra.forEach(function (v, k) { h.set(k, v); });
  return h;
}

export async function onRequestGet(context) {
  const req = context.request;
  const range = req.headers.get('range');

  const fetchOpts = {
    headers: { 'user-agent': 'EliteWhatsApp-Site/1.0', accept: '*/*' },
    redirect: 'follow'
  };
  if (range) fetchOpts.headers.range = range;

  try {
    const upstream = await fetch(APK_URL, fetchOpts);

    if (!upstream.ok && upstream.status !== 206) {
      return Response.redirect(FALLBACK, 302);
    }
    if (!upstream.body) {
      return Response.redirect(FALLBACK, 302);
    }

    return new Response(upstream.body, {
      status: upstream.status === 206 ? 206 : 200,
      headers: buildHeaders(upstream)
    });
  } catch (err) {
    return Response.redirect(FALLBACK, 302);
  }
}

export async function onRequestHead() {
  try {
    const r = await fetch(APK_URL, { method: 'HEAD', redirect: 'follow' });
    const h = buildHeaders(r);
    h.delete('Content-Disposition');
    return new Response(null, { status: r.ok ? 200 : 404, headers: h });
  } catch (e) {
    return new Response(null, { status: 404 });
  }
}
