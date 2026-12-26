/* 미우뮤 로그 알림(웹 푸시) 서비스 워커
   - 알림을 받으면 바로 화면에 보여 줌 (안 보여 주는 알림은 사파리가 허락을 거둬 가요)
   - 알림을 누르면 이 사이트 안의 해당 페이지를 열어요 (다른 사이트 주소는 열지 않고 홈으로)
   - 페이지 저장(캐시)은 하지 않아요. 사이트 화면·크리스마스·굿즈 띠에는 영향 없음 */
const HOME = "/";
function safeUrl(u) {
  try {
    const x = new URL(u || HOME, self.location.origin);
    return x.origin === self.location.origin ? x.href : new URL(HOME, self.location.origin).href;
  } catch (e) { return new URL(HOME, self.location.origin).href; }
}
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (er) { d = { body: e.data ? e.data.text() : "" }; }
  const title = String(d.title || "미우뮤 로그").slice(0, 80);
  const opt = {
    body: String(d.body || "새 소식이 있어요.").slice(0, 300),
    icon: "/assets/icon/icon-192.png?v=2",
    badge: "/assets/icon/favicon-32.png?v=2",
    tag: d.tag ? String(d.tag).slice(0, 32) : undefined,
    data: { url: safeUrl(d.url) },
    lang: "ko"
  };
  e.waitUntil(self.registration.showNotification(title, opt));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = safeUrl(e.notification.data && e.notification.data.url);
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      if (c.url === url && "focus" in c) return c.focus();
    }
    return self.clients.openWindow(url);
  })());
});
