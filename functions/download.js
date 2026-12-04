/**
 * /download — APK proxy
 * ------------------------------------------------------------
 * GitHub par redirect hone ke bajaye, file seedha isi domain se
 * download hoti hai (Content-Disposition: attachment).
 *
 * Source: GitHub Release asset
 */

const APK_URL = 'https://github.com/elitevishal/EliteWhatsp/releases/latest/download/EliteWhatsApp.apk';
const FALLBACK = 'https://github.com/elitevishal/EliteWhatsp/releases/latest';
const FILE_NAME = 'EliteWhatsApp.apk';

export async function onRequestGet(context) {
  try {
    const upstream = await fetch(APK_URL, {
      headers: { 'user-agent': 'EliteWhatsApp-Site/1.0', 'accept': '*/*' },
      redirect: 'follow',
      cf: { cacheEverything: true, cacheTtl: 3600 }
    });

    if (!upstream.ok || !upstream.body) {
      return Response.redirect(FALLBACK, 302);
    }

    const h = new Headers();
    h.set('Content-Type', 'application/vnd.android.package-archive');
    h.set('Content-Disposition', 'attachment; filename="' + FILE_NAME + '"');
    h.set('Cache-Control', 'public, max-age=3600');
    h.set('X-Content-Type-Options', 'nosniff');

    const len = upstream.headers.get('content-length');
    if (len) h.set('Content-Length', len);

    return new Response(upstream.body, { status: 200, headers: h });
  } catch (err) {
    return Response.redirect(FALLBACK, 302);
  }
}

export async function onRequestHead() {
  try {
    const r = await fetch(APK_URL, { method: 'HEAD', redirect: 'follow' });
    const h = new Headers();
    h.set('Content-Type', 'application/vnd.android.package-archive');
    const len = r.headers.get('content-length');
    if (len) h.set('Content-Length', len);
    return new Response(null, { status: r.ok ? 200 : 404, headers: h });
  } catch (e) {
    return new Response(null, { status: 404 });
  }
}
