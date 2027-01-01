const SCOPE = new URL("./", self.location).pathname, VIEW = SCOPE + "v/";
const NO = '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>페이지</title><p style="font:18px system-ui;text-align:center;margin-top:40vh">이 주소로는 열 수 없어요.</p>';
const TYPES = { html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8", json: "application/json", webmanifest: "application/manifest+json", txt: "text/plain; charset=utf-8", ics: "text/calendar; charset=utf-8", xml: "application/xml", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", ico: "image/x-icon", avif: "image/avif", woff2: "font/woff2", woff: "font/woff", ttf: "font/ttf", otf: "font/otf", mp3: "audio/mpeg", ogg: "audio/ogg", m4a: "audio/mp4", wav: "audio/wav", mp4: "video/mp4", webm: "video/webm" };
let keys = null;
const enc = new TextEncoder();
function b64(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function hex(buf) { return Array.from(new Uint8Array(buf).slice(0, 16), function (x) { return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
  function b64u(buf) { const u = new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
async function derive(k) {
  const base = await crypto.subtle.importKey("raw", b64(k), "HKDF", false, ["deriveKey"]);
  const p = (info) => ({ name: "HKDF", hash: "SHA-256", salt: new Uint8Array(32), info: enc.encode(info) });
  return [await crypto.subtle.deriveKey(p("miu-a"), base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]),
          await crypto.subtle.deriveKey(p("miu-n"), base, { name: "HMAC", hash: "SHA-256", length: 256 }, false, ["sign"])];
}
async function getKeys() {
  if (keys) return keys;
  const c = await caches.open("miu-k"), r = await c.match(SCOPE + "k");
  if (!r) return null;
  keys = await derive(await r.text());
  return keys;
}
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => {
  const k = e.data && e.data.k, port = e.ports && e.ports[0];
  if (typeof k !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(k)) { if (port) port.postMessage("no"); return; }
  e.waitUntil((async () => {
    keys = await derive(k);
    const c = await caches.open("miu-k"); await c.put(SCOPE + "k", new Response(k));
    if (port) port.postMessage("ok");
  })());
});
function notice(st) { return new Response(NO, { status: st, headers: { "Content-Type": "text/html; charset=utf-8" } }); }
async function serve(req, url) {
  const ks = await getKeys();
  if (!ks) return notice(403);
  let rel;
  try { rel = decodeURIComponent(url.pathname.slice(VIEW.length)); } catch (e) { return notice(404); }
  if (rel === "" || rel.endsWith("/")) rel += "index.html";
  const h = await crypto.subtle.sign("HMAC", ks[1], enc.encode(rel));
  const r = await fetch(SCOPE + "d/" + hex(h) + ".bin", { cache: "no-cache" });
  if (!r.ok) return notice(404);
  const u = new Uint8Array(await r.arrayBuffer());
  let body;
  try { body = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, ks[0], u.slice(12))); } catch (e) { return notice(403); }
  const ext = (rel.split(".").pop() || "").toLowerCase();
  const hd = { "Content-Type": TYPES[ext] || "application/octet-stream", "Accept-Ranges": "bytes", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
  const range = req.headers.get("Range"), m = range && /^bytes=(\d*)-(\d*)$/.exec(range);
  if (m && (m[1] || m[2])) {
    const n = body.length;
    let a = m[1] ? +m[1] : Math.max(0, n - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    if (a >= n || a > b) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + n } });
    hd["Content-Range"] = "bytes " + a + "-" + b + "/" + n;
    return new Response(body.slice(a, b + 1), { status: 206, headers: hd });
  }
  return new Response(body, { status: 200, headers: hd });
}
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(VIEW)) return;
  if (e.request.method !== "GET" && e.request.method !== "HEAD") return;
  e.respondWith(serve(e.request, url).catch(() => notice(500)));
});
