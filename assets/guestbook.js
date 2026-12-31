/* 미우뮤 로그 방명록 (구글 로그인 + 닉네임 + 짧은 글)
   - 글 목록은 누구나 읽어요. 쓰기·지우기·신고는 구글로 로그인하고 닉네임을 정한 사람만.
   - 서버 쪽 규칙(글자 수, 횟수 제한, 신고 3번이면 숨김, 차단)은 Supabase 함수(gb_*)에 있어요. guestbook_supabase.sql
   - 다른 방문자에게는 닉네임·글·시각만 보여요. 이메일은 목록에 오지 않아요.
   - 설정: assets/gb-config.js (enabled), Supabase 주소·키는 poll-config.js 것을 같이 써요.
   - 미리보기(claude.ai 화면 안)에서는 예시 글로 모양만 보여 줘요. 저장되지 않아요. */
(function () {
  var root = document.getElementById("gb"); if (!root) return;
  var G = window.MIU_GB || {}, S = window.MIU_POLL || {};
  var meBox = root.querySelector(".gb-me"), msg = root.querySelector(".gb-msg"), list = root.querySelector(".gb-list"), more = root.querySelector(".gb-more");
  var PREVIEW = !!window.MIU_XMAS_PREVIEW;
  var VER = G.policyVer || "2026-12-26";
  var MAX = 1000;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, cls, fn) { var b = el("button", cls || "gb-b", text); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  function navLabel(on) { var a = document.querySelector("nav .links a.nav-login"); if (a) a.textContent = on ? "내 정보" : "로그인"; }
  function say(t, kind) { msg.textContent = t || ""; msg.className = "gb-msg" + (kind ? " " + kind : ""); }
  function when(iso) {
    var d = new Date(iso); if (isNaN(d)) return "";
    var k = new Date(d.getTime() + 9 * 3600e3), p = function (n) { return (n < 10 ? "0" : "") + n; };
    return String(k.getUTCFullYear()).slice(2) + "." + (k.getUTCMonth() + 1) + "." + k.getUTCDate() + " " + p(k.getUTCHours()) + ":" + p(k.getUTCMinutes());
  }
  var TXT = {
    login: "로그인이 풀렸어요. 다시 로그인해 주세요.", closed: "지금은 방명록에 새 글을 받지 않아요.", not_joined: "닉네임을 먼저 정해 주세요.",
    banned: "이 계정은 방명록 글쓰기가 막혔어요.", bad_body: "글은 1~1000자, 줄바꿈은 20번까지 쓸 수 있어요.", too_fast: "조금 있다가 다시 남겨 주세요.",
    dup: "똑같은 글을 이미 남겼어요.", too_many: "글을 많이 남겨서 잠시 막혔어요. 나중에 다시 남겨 주세요.", busy: "지금 글이 많이 올라오고 있어요. 잠시 뒤에 다시 남겨 주세요.",
    need_agree: "개인정보 수집·이용에 동의해야 가입할 수 있어요.", need_age: "만 14세 이상만 가입할 수 있어요.", bad_nick: "닉네임은 한글·영어·숫자·_ 로 2~12자예요.",
    reserved: "그 닉네임은 쓸 수 없어요. 다른 닉네임을 골라 주세요.", taken: "이미 누가 쓰는 닉네임이에요.", not_found: "이미 지워졌거나 숨겨진 글이에요.",
    already: "이미 신고한 글이에요.", self: "내 글은 신고할 수 없어요.", no_permission: "관리자만 할 수 있어요.", admin: "관리자 글은 차단할 수 없어요.", too_new: "가입하고 30분이 지나야 신고할 수 있어요.", rename_wait: "닉네임은 하루에 한 번만 바꿀 수 있어요.",
    error: "잠시 문제가 생겼어요. 잠시 뒤 다시 해 주세요."
  };
  function text(st) { return TXT[st] || TXT.error; }

  /* 다른 사이트가 이 페이지를 몰래 끼워 넣고 버튼을 누르게 하는 것(클릭재킹) 막기: 끼워진 화면에서는 버튼을 안 보여 줌 */
  if (!PREVIEW && window.top !== window.self) {
    var fw = el("p", "gb-note", "방명록은 미우뮤 로그 사이트에서 직접 열어야 쓸 수 있어요. ");
    var fa = el("a", null, "새 창에서 열기"); fa.href = location.href; fa.target = "_blank"; fa.rel = "noopener";
    fw.appendChild(fa); meBox.replaceChildren(fw); list.replaceChildren(); if (more) more.hidden = true;
    return;
  }

  /* ── 서버 연결 (진짜) 또는 예시(미리보기) ── */
  var api, sb = null;
  if (PREVIEW) api = demoApi();
  else if (G.enabled && S.url && S.key && window.supabase && window.supabase.createClient) {
    sb = window.supabase.createClient(S.url, S.key, { auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "miumyu-gb-auth" } });
    api = realApi(sb);
  } else {
    meBox.replaceChildren(el("p", "gb-note", "방명록은 준비 중이에요. 곧 열릴 예정이에요."));
    return;
  }

  function realApi(sb) {
    function call(name, args) {
      return sb.rpc(name, args || {}).then(function (r) { if (r.error) throw r.error; return r.data; });
    }
    return {
      session: function () { return sb.auth.getSession().then(function (r) { return r.data && r.data.session; }); },
      login: function () {
        var back = location.origin + location.pathname;
        return sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } })
          .then(function (r) { if (r.error) throw r.error; });
      },
      logout: function () { return sb.auth.signOut(); },
      me: function () { return call("gb_me"); },
      list: function (before) { return call("gb_list", { p_before: before || null, p_limit: 30 }); },
      join: function (nick, age, agree) { return call("gb_join", { p_nickname: nick, p_age14: age, p_agree: agree, p_ver: VER }); },
      post: function (body) { return call("gb_post", { p_body: body }); },
      del: function (id) { return call("gb_delete", { p_id: id }); },
      report: function (id, why) { return call("gb_report", { p_id: id, p_reason: why || null }); },
      hide: function (id, on) { return call("gb_admin_hide", { p_id: id, p_hide: on }); },
      ban: function (id, on) { return call("gb_admin_ban", { p_id: id, p_ban: on }); },
      leave: function () { return call("gb_leave"); }
    };
  }

  /* 예시: 미리보기에서 화면을 바꿔 가며 볼 수 있게. 아무것도 저장하지 않아요 */
  function demoApi() {
    var now = Date.now(), m = 60e3, id = 6;
    var posts = [
      { id: 5, nickname: "제작자_솔", body: "방명록을 열었어요! 미우뮤 님 응원 한마디씩 남겨 주세요.", created_at: new Date(now - 30 * m).toISOString(), mine: false, by_admin: true, hidden: false, reports: 0 },
      { id: 4, nickname: "데니아최고", body: "코미케 산드로네 너무 기대돼요!!\n일본 가시는 길 조심하세요", created_at: new Date(now - 95 * m).toISOString(), mine: false, by_admin: false, hidden: false, reports: 0 },
      { id: 3, nickname: "밍나_01", body: "굿즈 주문 성공했어요 ㅠㅠ 핫피 빨리 받고 싶다", created_at: new Date(now - 300 * m).toISOString(), mine: true, by_admin: false, hidden: false, reports: 0 },
      { id: 2, nickname: "도배러", body: "광고 광고 광고", created_at: new Date(now - 400 * m).toISOString(), mine: false, by_admin: false, hidden: true, reports: 3 },
      { id: 1, nickname: "산드로네짱", body: "사이트 예쁘네요 ㅎㅎ", created_at: new Date(now - 1440 * m).toISOString(), mine: false, by_admin: false, hidden: false, reports: 0 }
    ];
    var mode = "out";
    var bar = el("div", "gb-demo");
    bar.appendChild(el("span", null, "미리보기 예시 화면:"));
    [["out", "로그인 전"], ["join", "가입 화면"], ["in", "글쓰기"], ["admin", "관리자"]].forEach(function (x) {
      bar.appendChild(btn(x[1], "gb-b", function () { mode = x[0]; say("미리보기 예시예요. 실제로 저장되지 않아요.", "warn"); start(); }));
    });
    root.insertBefore(bar, root.firstChild);
    function ok(v) { return new Promise(function (r) { setTimeout(function () { r(v); }, 60); }); }
    return {
      session: function () { return ok(mode === "out" ? null : { user: {} }); },
      login: function () { mode = "join"; say("미리보기에서는 구글 로그인 대신 가입 화면을 보여 줘요.", "warn"); return ok().then(start); },
      logout: function () { mode = "out"; return ok(); },
      me: function () { return ok({ login: true, joined: mode !== "join", nickname: mode === "admin" ? "제작자_솔" : "밍나_01", banned: false, admin: mode === "admin" }); },
      list: function () { return ok(posts.filter(function (p) { return mode === "admin" || !p.hidden; }).map(function (p) { var q = {}; for (var k in p) q[k] = p[k]; if (mode !== "admin") { q.hidden = false; q.reports = 0; } if (mode === "out") q.mine = false; return q; })); },
      join: function (nick, age, agree) { if (!agree) return ok("need_agree"); if (!age) return ok("need_age"); if (!/^[가-힣A-Za-z0-9_]{2,12}$/.test(nick)) return ok("bad_nick"); mode = "in"; return ok("ok"); },
      post: function (body) { body = String(body || "").trim(); if (!body || body.length > MAX) return ok("bad_body"); posts.unshift({ id: id++, nickname: "밍나_01", body: body, created_at: new Date().toISOString(), mine: true, by_admin: false, hidden: false, reports: 0 }); return ok("ok"); },
      del: function (i) { posts = posts.filter(function (p) { return p.id !== i; }); return ok("ok"); },
      report: function () { return ok("ok"); },
      hide: function (i, on) { posts.forEach(function (p) { if (p.id === i) { p.hidden = on; if (!on) p.reports = 0; } }); return ok("ok"); },
      ban: function () { return ok("ok"); },
      leave: function () { mode = "out"; return ok("ok"); }
    };
  }

  /* ── 상태 ── */
  var ME = null, last = null;

  function drawOut() {
    navLabel(false);
    meBox.replaceChildren();
    var p = el("p", "gb-note", "글은 누구나 읽을 수 있어요. 글을 남기려면 구글 계정으로 로그인하고 닉네임을 정해 주세요.");
    var b = btn("구글로 로그인하고 글 남기기", "btn gb-login", function () {
      b.disabled = true; say("구글 로그인 화면으로 가는 중…");
      api.login().catch(function () { b.disabled = false; say("로그인을 시작하지 못했어요. 잠시 뒤 다시 눌러 주세요.", "warn"); });
    });
    var s = el("p", "gb-small");
    s.append("다른 방문자에게는 닉네임과 글만 보여요. 로그인할 때 받는 정보는 ");
    var a = el("a", null, "개인정보 안내"); a.href = "privacy.html"; s.appendChild(a); s.append("에 있어요.");
    meBox.append(p, b, s);
  }

  function drawJoin() {
    meBox.replaceChildren();
    var f = el("form", "gb-join"); f.noValidate = true;
    f.appendChild(el("h3", null, "방명록 가입"));
    var lab = el("label", "gb-lab", "닉네임"); lab.htmlFor = "gbNick";
    var nick = el("input", "gb-in"); nick.id = "gbNick"; nick.maxLength = 12; nick.autocomplete = "off"; nick.placeholder = "2~12자, 한글·영어·숫자·_";
    var box = el("div", "gb-agree");
    box.appendChild(el("p", "gb-agree-h", "[필수] 개인정보 수집·이용 동의"));
    var dl = el("dl");
    [["모으는 항목", "구글 계정 이메일·이름·프로필 사진 주소·계정 번호(구글 로그인 때 받음), 닉네임, 쓴 글과 시각, 신고 기록, 동의 기록"],
     ["쓰는 목적", "방명록 로그인과 본인 확인, 닉네임으로 글 보여 주기, 도배·악성 글 막기"],
     ["보관 기간", "탈퇴할 때까지 (탈퇴하면 바로 지워요). 차단된 채 탈퇴하면 다시 가입을 막는 확인 값(이메일로 만든 되돌릴 수 없는 값)만 1년 동안 남아요. 방명록을 닫으면 모두 지워요."],
     ["거부할 권리", "동의하지 않아도 돼요. 그러면 가입과 글쓰기만 안 되고, 사이트 구경과 방명록 읽기는 그대로 돼요."]].forEach(function (r) {
      dl.append(el("dt", null, r[0]), el("dd", null, r[1]));
    });
    box.appendChild(dl);
    var full = el("p", "gb-small"); var a = el("a", null, "개인정보 안내 전체 보기"); a.href = "privacy.html"; full.appendChild(a); box.appendChild(full);
    function check(id, t) { var w = el("label", "gb-chk"); var c = el("input"); c.type = "checkbox"; c.id = id; w.append(c, document.createTextNode(" " + t)); return [w, c]; }
    var c1 = check("gbAgree", "위 개인정보 수집·이용에 동의해요 (필수)"), c2 = check("gbAge", "만 14세 이상이에요 (필수)");
    var row = el("div", "gb-row");
    var go = btn("가입하기", "btn gb-go"); go.type = "submit";
    var out = btn("로그아웃", "gb-b", logout);
    row.append(go, out);
    f.append(lab, nick, box, c1[0], c2[0], el("p", "gb-small", "만 14세 미만은 가입할 수 없어요."), row);
    f.addEventListener("submit", function (e) {
      e.preventDefault(); go.disabled = true; say("저장하는 중…");
      api.join(nick.value.trim(), c2[1].checked, c1[1].checked).then(function (st) {
        go.disabled = false;
        if (st === "ok") { say("가입했어요! 이제 글을 남길 수 있어요.", "ok"); return start(); }
        say(text(st), "warn");
      }).catch(function () { go.disabled = false; say(text("error"), "warn"); });
    });
    meBox.appendChild(f);
  }

  function drawWrite() {
    navLabel(true);
    meBox.replaceChildren();
    var top = el("div", "gb-who");
    var who = el("p"); who.append(el("b", null, ME.nickname || ""), document.createTextNode(" 님으로 쓰는 중"));
    if (ME.admin) who.appendChild(el("span", "gb-badge", "관리자"));
    top.append(who, btn("로그아웃", "gb-b", logout), btn("탈퇴하기", "gb-b gb-leave", leaveAsk));
    meBox.appendChild(top);
    if (ME.banned) { meBox.appendChild(el("p", "gb-note warn", text("banned"))); return; }
    var f = el("form", "gb-write");
    var lab = el("label", "sr", "방명록 글"); lab.htmlFor = "gbBody";
    var ta = el("textarea", "gb-ta"); ta.id = "gbBody"; ta.maxLength = MAX; ta.rows = 3; ta.placeholder = "미우뮤 님께 응원 한마디! (1000자까지)";
    var cnt = el("span", "gb-cnt", "0/" + MAX);
    ta.addEventListener("input", function () { cnt.textContent = ta.value.length + "/" + MAX; });
    var go = btn("남기기", "btn gb-go"); go.type = "submit";
    var row = el("div", "gb-row"); row.append(cnt, go);
    f.append(lab, ta, row, el("p", "gb-small", "욕설·광고·다른 사람 정보는 숨기거나 지울 수 있어요. 신고가 3번 모이면 자동으로 숨겨져요."));
    f.addEventListener("submit", function (e) {
      e.preventDefault(); if (!ta.value.trim()) { say(text("bad_body"), "warn"); return; }
      go.disabled = true; say("남기는 중…");
      api.post(ta.value).then(function (st) {
        go.disabled = false;
        if (st === "ok") { ta.value = ""; cnt.textContent = "0/" + MAX; say("남겼어요!", "ok"); return load(); }
        say(text(st), "warn"); if (st === "login") start();
      }).catch(function () { go.disabled = false; say(text("error"), "warn"); });
    });
    meBox.appendChild(f);
  }

  function leaveAsk(e) {
    var b = e.currentTarget, top = b.parentNode;
    if (top.querySelector(".gb-sure")) return;
    var sure = el("div", "gb-sure");
    sure.appendChild(el("p", null, "탈퇴하면 닉네임, 내가 쓴 글, 신고 기록, 로그인 기록(이메일 등)이 모두 지워지고 되돌릴 수 없어요."));
    var yes = btn("탈퇴 확정", "gb-b gb-danger", function () {
      yes.disabled = true; say("지우는 중…");
      api.leave().then(function (st) {
        if (st !== "ok" && st !== "ok_data_only") { yes.disabled = false; say(text(st), "warn"); return; }
        return api.logout().then(function () {
          say(st === "ok" ? "탈퇴했어요. 정보와 글을 모두 지웠어요." : "탈퇴했어요. 방명록 정보와 글은 지웠고, 로그인 기록은 제작자가 따로 지울 거예요.", "ok");
          ME = null; drawOut(); load();
        });
      }).catch(function () { yes.disabled = false; say(text("error"), "warn"); });
    });
    sure.append(yes, btn("취소", "gb-b", function () { sure.remove(); }));
    top.after(sure);
  }

  function logout() { say(""); return api.logout().then(function () { ME = null; drawOut(); load(); }); }

  /* ── 목록 ── */
  function item(p) {
    var li = el("li", "gb-it" + (p.hidden ? " is-hidden" : "") + (p.by_admin ? " by-admin" : ""));
    var head = el("p", "gb-h");
    head.appendChild(el("b", "gb-nick", p.nickname));
    if (p.by_admin) head.appendChild(el("span", "gb-badge", "제작자"));
    var t = el("time", null, when(p.created_at)); t.dateTime = p.created_at; head.appendChild(t);
    if (p.hidden) head.appendChild(el("span", "gb-tag", "숨김"));
    if (p.reports) head.appendChild(el("span", "gb-tag", "신고 " + p.reports));
    li.append(head, el("p", "gb-body", p.body));
    var acts = el("div", "gb-acts");
    function act(label, fn, cls) { acts.appendChild(btn(label, "gb-a" + (cls ? " " + cls : ""), function (e) { var b = e.currentTarget; b.disabled = true; fn().then(function (st) { if (st === "ok") return load(true); b.disabled = false; say(text(st), "warn"); }).catch(function () { b.disabled = false; say(text("error"), "warn"); }); })); }
    if (ME && ME.joined) {
      if (p.mine || ME.admin) act("지우기", function () { return api.del(p.id); });
      if (!p.mine && !ME.admin && !ME.banned) acts.appendChild(btn("신고", "gb-a", function () { reportAsk(li, p); }));
      if (ME.admin && !p.by_admin) {
        act(p.hidden ? "다시 보이기" : "숨기기", function () { return api.hide(p.id, !p.hidden); });
        act("글쓴이 차단", function () { return api.ban(p.id, true); }, "gb-danger");
      }
    }
    if (acts.childNodes.length) li.appendChild(acts);
    return li;
  }
  function reportAsk(li, p) {
    if (li.querySelector(".gb-rep")) return;
    var f = el("form", "gb-rep");
    var lab = el("label", "sr", "신고 이유"); lab.htmlFor = "gbRep" + p.id;
    var why = el("input", "gb-in"); why.id = "gbRep" + p.id; why.maxLength = 100; why.placeholder = "이유 (안 적어도 돼요)";
    var go = btn("신고하기", "gb-b gb-danger"); go.type = "submit";
    f.append(lab, why, go, btn("취소", "gb-b", function () { f.remove(); }));
    f.addEventListener("submit", function (e) {
      e.preventDefault(); go.disabled = true;
      api.report(p.id, why.value.trim()).then(function (st) {
        if (st === "ok") { f.remove(); say("신고했어요. 고마워요.", "ok"); return load(true); }
        go.disabled = false; say(text(st), "warn");
      }).catch(function () { go.disabled = false; say(text("error"), "warn"); });
    });
    li.appendChild(f);
  }
  function load(keep) {
    return api.list(null).then(function (rows) {
      rows = rows || [];
      list.replaceChildren.apply(list, rows.map(item));
      if (!rows.length) list.appendChild(el("li", "gb-empty", "아직 글이 없어요. 첫 글을 남겨 주세요!"));
      last = rows.length ? rows[rows.length - 1].id : null;
      more.hidden = rows.length < 30;
    }).catch(function () { if (!keep) say("방명록을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.", "warn"); });
  }
  more.addEventListener("click", function () {
    more.disabled = true;
    api.list(last).then(function (rows) {
      rows = rows || []; rows.forEach(function (p) { list.appendChild(item(p)); });
      if (rows.length) last = rows[rows.length - 1].id;
      more.hidden = rows.length < 30; more.disabled = false;
    }).catch(function () { more.disabled = false; say(text("error"), "warn"); });
  });

  function start() {
    // 구글 로그인에서 돌아왔을 때 주소에 붙은 값 정리 / 거절·오류 안내
    var q = new URLSearchParams(location.search);
    if (q.has("error") || q.has("error_description")) say("로그인을 마치지 못했어요. 다시 해 주세요.", "warn");
    return api.session().then(function (s) {
      if (q.has("code") || q.has("error")) { try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} }
      if (!s) { ME = null; drawOut(); return load(); }
      return api.me().then(function (me) {
        ME = me || null;
        if (!ME || !ME.login) { drawOut(); }
        else if (!ME.joined) { drawJoin(); }
        else { drawWrite(); }
        return load();
      });
    }).catch(function () { ME = null; drawOut(); return load(); });
  }
  if (sb) sb.auth.onAuthStateChange(function (ev) { if (ev === "SIGNED_OUT") { ME = null; drawOut(); } });
  start();
})();
