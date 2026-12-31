/* 미우뮤 로그 "알림 받기" (웹 푸시)
   - 방문자가 버튼을 누를 때만 브라우저 허용 창이 떠요. 들어오자마자 묻지 않아요.
   - 받는 사람 목록에는 구독 정보(주소·암호 키)만 저장해요. 이름·이메일 같은 건 없어요.
   - 아이폰·아이패드는 홈 화면에 추가한 아이콘으로 열어야 받을 수 있어요(iOS 16.4 이상).
   - 설정: assets/push-config.js 의 vapidPublicKey, Supabase 주소·키는 poll-config.js 것을 같이 씀 */
(function () {
  var box = document.getElementById("pushBox"); if (!box) return;
  var C = window.MIU_PUSH || {}, S = window.MIU_POLL || {};
  // 켜고 끄기 스위치: push-config.js 의 enabled 가 false면 칸을 숨기고 아무것도 하지 않음
  if (C.enabled === false) { box.hidden = true; return; }
  box.hidden = false;
  var swUrl = new URL("../sw.js", (document.currentScript && document.currentScript.src) || location.href).href;
  var msg = box.querySelector(".ps-msg"), btn = box.querySelector(".ps-on"), off = box.querySelector(".ps-off"), how = box.querySelector(".ps-how"), code = box.querySelector(".ps-code");
  var ua = navigator.userAgent || "";
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var framed = window.top !== window;
  var supported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  var ready = !!(C.vapidPublicKey && S.url && S.key);

  function say(t, kind) { msg.textContent = t; msg.className = "ps-msg" + (kind ? " " + kind : ""); }
  function show(el, v) { if (el) el.hidden = !v; }
  function b64ToBytes(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; var r = atob(s), a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function bytesToB64u(buf) { var a = new Uint8Array(buf), s = ""; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function rpc(name, body) {
    var h = { apikey: S.key, "Content-Type": "application/json" };
    if (/^eyJ/.test(S.key)) h.Authorization = "Bearer " + S.key;
    return fetch(S.url.replace(/\/$/, "") + "/rest/v1/rpc/" + name, { method: "POST", headers: h, body: JSON.stringify(body) })
      .then(function (r) { return r.ok ? r.json() : "error"; }).catch(function () { return "error"; });
  }
  function devCode(endpoint) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve("");
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(endpoint)).then(function (h) {
      return Array.from(new Uint8Array(h)).slice(0, 4).map(function (x) { return (x < 16 ? "0" : "") + x.toString(16); }).join("");
    });
  }
  function onState(sub) {
    show(how, false);
    if (sub) {
      say("알림을 받고 있어요. 굿즈 판매나 행사처럼 큰 소식이 있을 때만 보내요.", "ok");
      show(btn, false); show(off, true);
      if (location.hash === "#code") devCode(sub.endpoint).then(function (c) { if (code) { code.textContent = c ? "이 기기 코드 " + c : ""; show(code, !!c); } });
      else show(code, false);
    } else {
      say("굿즈 판매나 행사처럼 큰 소식이 있을 때만 알림을 보내요.");
      show(btn, true); btn.disabled = false; show(off, false); show(code, false);
      if (!framed && Notification.permission === "default") askCard();
    }
  }
  /* 들어올 때 뜨는 안내 카드: 브라우저 허용 창은 누를 때만 뜰 수 있어서(파이어폭스·사파리·아이폰은 그냥 띄우면 막힘),
     먼저 사이트 카드로 묻고 "알림 받기"를 누르면 그때 허용 창을 띄워요. "나중에"를 누르면 7일 동안 안 물어요. */
  var ASK_KEY = "miumyu-push-ask", ASK_DAYS = 7;
  function askLater() { try { var t = +localStorage.getItem(ASK_KEY); return t && Date.now() - t < ASK_DAYS * 864e5; } catch (e) { return false; } }
  function askCard() {
    if (askLater() || document.getElementById("pushAsk")) return;
    var st = document.createElement("style");
    st.textContent = "#pushAsk{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));z-index:90;transform:translate(-50%,20px);opacity:0;transition:opacity .3s ease,transform .3s ease;width:min(420px,calc(100% - 24px));padding:14px 16px;border:2px solid #9a3412;border-radius:14px;background:#fff7ed;box-shadow:4px 4px 0 #9a3412;color:#431407;font-size:14.5px;line-height:1.55;word-break:keep-all}"
      + "#pushAsk.on{opacity:1;transform:translate(-50%,0)}#pushAsk b{display:block;font-size:16px;margin-bottom:2px}#pushAsk p{margin:0}"
      + "#pushAsk .pa-b{display:flex;gap:8px;margin-top:10px;justify-content:flex-end}#pushAsk button{min-height:40px;padding:8px 16px;border-radius:999px;font:inherit;font-weight:700;cursor:pointer}"
      + "#pushAsk .pa-y{border:0;background:#c2410c;color:#fff}#pushAsk .pa-y:hover{background:#9a3412}#pushAsk .pa-n{border:1.5px solid #c2410c;background:#fff;color:#9a3412}#pushAsk button:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}"
      + "@media(prefers-reduced-motion:reduce){#pushAsk{transition:none}}";
    var c = document.createElement("div"); c.id = "pushAsk"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", "알림 받기 안내");
    c.innerHTML = '<b>미우뮤 큰 소식, 알림으로 받을래요?</b><p>굿즈 판매나 행사처럼 큰 소식이 있을 때만 보내요.</p><div class="pa-b"><button type="button" class="pa-n">나중에</button><button type="button" class="pa-y">알림 받기</button></div>';
    function close() { c.classList.remove("on"); setTimeout(function () { c.remove(); st.remove(); }, 320); }
    c.querySelector(".pa-n").addEventListener("click", function () { try { localStorage.setItem(ASK_KEY, String(Date.now())); } catch (e) {} close(); });
    c.querySelector(".pa-y").addEventListener("click", function () { close(); btn.click(); try { box.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} });
    function go() { document.head.appendChild(st); document.body.appendChild(c); requestAnimationFrame(function () { c.classList.add("on"); }); }
    // 로딩 화면(BGM 고르는 창)이 끝난 뒤 조금 있다가 보여 줘요
    var tries = 0;
    (function wait() {
      var g = document.getElementById("bgmGate");
      if ((g && !g.classList.contains("out")) || document.documentElement.classList.contains("bgm-pre")) { if (++tries < 240) setTimeout(wait, 500); return; }
      setTimeout(go, 1500);
    })();
  }
  var regP = null;
  function reg() {
    if (!regP) regP = navigator.serviceWorker.register(swUrl, { scope: new URL("./", swUrl).href })
      .then(function () { return navigator.serviceWorker.ready; });
    return regP;
  }

  // 0) 미리보기(claude.ai 화면 안): 브라우저가 알림을 허락하지 않으니 모습만 보여 줌
  if (window.MIU_XMAS_PREVIEW) {
    say("굿즈 판매나 행사처럼 큰 소식이 있을 때만 알림을 보내요."); show(btn, true); btn.disabled = false;
    btn.addEventListener("click", function () { say("미리보기에서는 실제로 켜지지 않아요. 공개 사이트에서 설정을 마친 뒤 시험할 수 있어요.", "warn"); });
    askCard();
    return;
  }
  // 1) 쓸 수 없는 경우들
  if (!ready) { say("알림 기능은 준비 중이에요."); show(btn, true); btn.disabled = true; return; }
  if (isIOS && !standalone) {
    say("아이폰·아이패드에서는 사파리로 이 사이트를 홈 화면에 추가한 뒤, 그 아이콘으로 열어야 알림을 받을 수 있어요(iOS 16.4 이상).");
    show(how, true); show(btn, false); return;
  }
  if (!supported) {
    say(isIOS ? "이 기기에서는 알림을 받을 수 없어요. iOS 16.4 이상이 필요해요."
              : "이 브라우저에서는 알림을 받을 수 없어요. 크롬·엣지·파이어폭스·사파리 최신 버전에서 열어 주세요.");
    show(btn, false); return;
  }
  if (Notification.permission === "denied") {
    say("이 브라우저에서 알림을 거절해 둔 상태예요. 주소창 왼쪽의 사이트 설정에서 알림을 '허용'으로 바꾸면 다시 켤 수 있어요.", "warn");
    show(btn, false); return;
  }

  // 2) 지금 상태 (이미 받는 중인지). 허용 창은 띄우지 않음
  reg().then(function (r) { return r.pushManager.getSubscription(); }).then(onState, function () {
    say(framed ? "미리보기 화면 안에서는 알림을 시험할 수 없어요. 공개 사이트에서 시험해 주세요." : "알림 기능을 불러오지 못했어요. 새로고침해 주세요.", "warn");
    show(btn, false);
  });

  // 3) 켜기: 누를 때만 허용 창
  btn.addEventListener("click", function () {
    btn.disabled = true; say("허용 창이 뜨면 '허용'을 눌러 주세요.");
    var permP = Notification.permission === "granted" ? Promise.resolve("granted") : Notification.requestPermission();
    Promise.resolve(permP).then(function (p) {
      if (p !== "granted") { say(p === "denied" ? "알림을 거절했어요. 다시 켜려면 사이트 설정에서 알림을 '허용'으로 바꿔 주세요." : "알림을 켜지 않았어요.", "warn"); btn.disabled = p === "denied"; return; }
      return reg().then(function (r) {
        return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(C.vapidPublicKey) });
      }).then(function (sub) {
        var j = sub.toJSON(), k = j.keys || {};
        return rpc("push_subscribe", { p_endpoint: sub.endpoint, p_p256dh: k.p256dh || bytesToB64u(sub.getKey("p256dh")), p_auth: k.auth || bytesToB64u(sub.getKey("auth")) })
          .then(function (res) {
            if (res === "ok") { onState(sub); return; }
            sub.unsubscribe();
            say(res === "too_many" ? "지금 신청이 많아요. 잠시 뒤 다시 눌러 주세요." : res === "full" ? "지금은 알림 신청을 받지 않아요." : "저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.", "warn");
            btn.disabled = false;
          });
      });
    }).catch(function () { say("알림을 켜지 못했어요. 잠시 뒤 다시 눌러 주세요.", "warn"); btn.disabled = false; });
  });

  // 기기 코드는 주소 끝이 #code일 때만 보임(시험용)
  window.addEventListener("hashchange", function () { reg().then(function (r) { return r.pushManager.getSubscription(); }).then(onState, function () {}); });

  // 4) 끄기
  off.addEventListener("click", function () {
    off.disabled = true;
    reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (sub) {
      if (!sub) { onState(null); return; }
      var k = sub.toJSON().keys || {};
      return rpc("push_unsubscribe", { p_endpoint: sub.endpoint, p_auth: k.auth || "" }).then(function () { return sub.unsubscribe(); }).then(function () { onState(null); say("알림을 껐어요. 언제든 다시 켤 수 있어요."); });
    }).catch(function () { say("끄지 못했어요. 잠시 뒤 다시 눌러 주세요.", "warn"); }).then(function () { off.disabled = false; });
  });
})();
