/* 미우뮤 로그 내 정보 (메뉴의 "로그인" 버튼으로 오는 곳)
   - 로그인은 방명록과 같은 구글 로그인을 써요. 여기서 로그인하면 방명록에서도 로그인돼 있어요.
   - 보여 주는 것: 로그인 여부, 방명록 닉네임, 관리자·차단 표시, 로그아웃, 탈퇴.
     닉네임 정하기는 방명록 화면에서 해요(동의 안내를 거기서 보여 주기 때문).
   - 로그인 뒤 "원래 보던 페이지로" 돌아가는 주소는 이 사이트 안 주소만 받아요.
   - 서버 쪽 규칙은 방명록 함수(gb_me, gb_leave) 그대로예요. 새 SQL 없음.
   - 미리보기(claude.ai 화면 안)에서는 예시 화면만 보여 줘요. */
(function () {
  var root = document.getElementById("acct"); if (!root) return;
  var G = window.MIU_GB || {}, S = window.MIU_POLL || {};
  var box = root.querySelector(".gb-me"), msg = root.querySelector(".gb-msg");
  var PREVIEW = !!window.MIU_XMAS_PREVIEW;
  var BACK_KEY = "miumyu-login-back";

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, cls, fn) { var b = el("button", cls || "gb-b", text); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  function link(text, href, cls) { var a = el("a", cls || null, text); a.href = href; return a; }
  function say(t, kind) { msg.textContent = t || ""; msg.className = "gb-msg" + (kind ? " " + kind : ""); }
  function navLabel(on) { var a = document.querySelector("nav .links a.nav-login"); if (a) a.textContent = on ? "내 정보" : "로그인"; }

  /* 다른 사이트가 이 페이지를 몰래 끼워 넣고 버튼을 누르게 하는 것(클릭재킹) 막기 */
  if (!PREVIEW && window.top !== window.self) {
    var fw = el("p", "gb-note", "내 정보는 미우뮤 로그 사이트에서 직접 열어야 볼 수 있어요. ");
    var fa = link("새 창에서 열기", location.href); fa.target = "_blank"; fa.rel = "noopener";
    fw.appendChild(fa); box.replaceChildren(fw); return;
  }

  /* 로그인 뒤 돌아갈 곳: 이 사이트 안의 주소만. 다른 사이트·이상한 주소면 버림 */
  function backPath() {
    var p = null; try { p = sessionStorage.getItem(BACK_KEY); } catch (e) {}
    if (typeof p !== "string" || p.length > 300 || p.charAt(0) !== "/" || p.charAt(1) === "/" || p.indexOf("\\") >= 0 || /[\u0000-\u001f\u007f]/.test(p)) return null;
    try {
      var u = new URL(p, location.origin);
      if (u.origin !== location.origin || u.protocol !== location.protocol) return null;
      if (/\/archive\/account\.html$/.test(u.pathname)) return null;
      return u.pathname + u.search + u.hash;
    } catch (e) { return null; }
  }

  var api, sb = null;
  if (PREVIEW) api = demoApi();
  else if (G.enabled && S.url && S.key && window.supabase && window.supabase.createClient) {
    sb = window.supabase.createClient(S.url, S.key, { auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "miumyu-gb-auth" } });
    api = {
      session: function () { return sb.auth.getSession().then(function (r) { return r.data && r.data.session; }); },
      login: function () {
        var back = location.origin + location.pathname;   // 언제나 이 페이지로 돌아옴 (Supabase에 넣어 둔 주소만 허용돼요)
        return sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } })
          .then(function (r) { if (r.error) throw r.error; });
      },
      logout: function () { return sb.auth.signOut(); },
      me: function () { return sb.rpc("gb_me").then(function (r) { if (r.error) throw r.error; return r.data; }); },
      leave: function () { return sb.rpc("gb_leave").then(function (r) { if (r.error) throw r.error; return r.data; }); }
    };
  } else {
    box.replaceChildren(el("p", "gb-note", "로그인은 준비 중이에요. 곧 열릴 예정이에요."));
    return;
  }

  function demoApi() {
    var mode = "out";
    var bar = el("div", "gb-demo");
    bar.appendChild(el("span", null, "미리보기 예시 화면:"));
    [["out", "로그인 전"], ["join", "닉네임 정하기 전"], ["in", "회원"], ["admin", "관리자"], ["ban", "차단된 회원"]].forEach(function (x) {
      bar.appendChild(btn(x[1], "gb-b", function () { mode = x[0]; say("미리보기 예시예요. 실제로 로그인되지 않아요.", "warn"); start(); }));
    });
    root.insertBefore(bar, root.firstChild);
    function ok(v) { return new Promise(function (r) { setTimeout(function () { r(v); }, 60); }); }
    return {
      session: function () { return ok(mode === "out" ? null : { user: {} }); },
      login: function () { mode = "in"; say("미리보기에서는 구글 로그인 대신 로그인된 화면을 보여 줘요.", "warn"); return ok().then(start); },
      logout: function () { mode = "out"; return ok(); },
      me: function () { return ok({ login: true, joined: mode !== "join", nickname: mode === "join" ? null : (mode === "admin" ? "제작자_솔" : "밍나_01"), banned: mode === "ban", admin: mode === "admin" }); },
      leave: function () { mode = "out"; return ok("ok"); }
    };
  }

  function backLink() {
    var p = backPath(); if (!p) return null;
    var a = link("원래 보던 페이지로 돌아가기", p, "gb-b ac-back");
    a.addEventListener("click", function () { try { sessionStorage.removeItem(BACK_KEY); } catch (e) {} });
    return a;
  }

  function drawOut() {
    navLabel(false);
    box.replaceChildren();
    box.appendChild(el("h3", null, "로그인"));
    box.appendChild(el("p", "gb-note", "미우뮤 로그는 구글 계정으로 로그인해요. 지금은 방명록에 글을 남길 때 써요. 사이트 구경과 방명록 읽기는 로그인 없이 할 수 있어요."));
    var b = btn("구글로 로그인", "btn gb-login", function () {
      b.disabled = true; say("구글 로그인 화면으로 가는 중…");
      api.login().catch(function () { b.disabled = false; say("로그인을 시작하지 못했어요. 잠시 뒤 다시 눌러 주세요.", "warn"); });
    });
    box.appendChild(b);
    var s = el("p", "gb-small");
    s.append("로그인하면 구글 계정 이메일·이름·프로필 사진 주소가 Supabase 로그인 기록에 저장돼요. 다른 방문자에게는 보이지 않아요. 자세한 내용은 ");
    s.appendChild(link("개인정보 안내", "privacy.html")); s.append("에 있어요. 만 14세 미만은 로그인하지 말아 주세요.");
    box.appendChild(s);
    var bl = backLink(); if (bl) { var r = el("div", "ac-acts"); r.appendChild(bl); box.appendChild(r); }
  }

  function drawIn(me) {
    navLabel(true);
    box.replaceChildren();
    box.appendChild(el("h3", null, "내 정보"));
    var who = el("p", "gb-note");
    if (me.joined && me.nickname) {
      who.append(document.createTextNode("방명록 닉네임: "), el("b", null, me.nickname));
      if (me.admin) who.appendChild(el("span", "gb-badge", "관리자"));
    } else {
      who.textContent = "구글로 로그인했어요. 방명록 닉네임은 아직 안 정했어요.";
    }
    box.appendChild(who);
    if (me.banned) box.appendChild(el("p", "gb-note warn", "이 계정은 방명록 글쓰기가 막혔어요."));
    var row = el("div", "ac-acts");
    var bl = backLink(); if (bl) row.appendChild(bl);
    row.appendChild(link(me.joined ? "방명록 가기" : "방명록에서 닉네임 정하기", "guestbook.html", "gb-b"));
    row.appendChild(btn("로그아웃", "gb-b", logout));
    var lv = btn("탈퇴하기", "gb-b gb-danger", function () { leaveAsk(row); });
    row.appendChild(lv);
    box.appendChild(row);
    box.appendChild(el("p", "gb-small", "다른 방문자에게는 닉네임과 방명록 글만 보여요. 이메일은 보이지 않아요."));
  }

  function leaveAsk(row) {
    if (box.querySelector(".gb-sure")) return;
    var sure = el("div", "gb-sure");
    sure.appendChild(el("p", null, "탈퇴하면 닉네임, 내가 쓴 방명록 글, 신고 기록, 로그인 기록(이메일 등)이 모두 지워지고 되돌릴 수 없어요."));
    var yes = btn("탈퇴 확정", "gb-b gb-danger", function () {
      yes.disabled = true; say("지우는 중…");
      api.leave().then(function (st) {
        if (st !== "ok" && st !== "ok_data_only") { yes.disabled = false; say(st === "login" ? "로그인이 풀렸어요. 다시 로그인해 주세요." : "잠시 문제가 생겼어요. 잠시 뒤 다시 해 주세요.", "warn"); return; }
        return api.logout().then(function () {
          say(st === "ok" ? "탈퇴했어요. 정보와 글을 모두 지웠어요." : "탈퇴했어요. 방명록 정보와 글은 지웠고, 로그인 기록은 제작자가 따로 지울 거예요.", "ok");
          drawOut();
        });
      }).catch(function () { yes.disabled = false; say("잠시 문제가 생겼어요. 잠시 뒤 다시 해 주세요.", "warn"); });
    });
    sure.append(yes, btn("취소", "gb-b", function () { sure.remove(); }));
    row.after(sure);
  }

  function logout() { say(""); return api.logout().then(function () { say("로그아웃했어요.", "ok"); drawOut(); }); }

  function start() {
    var q = new URLSearchParams(location.search);
    if (q.has("error") || q.has("error_description")) say("로그인을 마치지 못했어요. 다시 해 주세요.", "warn");
    return api.session().then(function (s) {
      if (q.has("code") || q.has("error")) { try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} }
      if (!s) { drawOut(); return; }
      return api.me().then(function (me) {
        if (!me || !me.login) drawOut(); else drawIn(me);
      });
    }).catch(function () { drawOut(); say("정보를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.", "warn"); });
  }
  if (sb) sb.auth.onAuthStateChange(function (ev) { if (ev === "SIGNED_OUT") drawOut(); });
  start();
})();
