/* 올해 최애 코스 투표 (Supabase REST, 함수 cast_vote·poll_top). 설정은 assets/poll-config.js
   - 선택지: 홈의 chars(캐릭터 (작품))·cid(그 코스 첫 X 글 id) 목록. id로 cid를 써서 이름이 바뀌어도 표가 유지돼요
   - 연결 전: 고르는 칸·버튼은 잠금, 숫자는 보여 주지 않음
   - 연결 후: 한 번 투표하면 그해 TOP N(실제 집계)만 보여 줌
   - 한 브라우저 1회: 브라우저에 만든 무작위 id를 같이 보내고, DB가 (연도, id) 중복을 막음 */
(function () {
  var C = window.MIU_POLL, box = document.getElementById("poll");
  var L = window.MIU_COS;
  if (!C || !box || !L) return;
  var chars = L.chars, cid = L.cid;
  function opt(c, id, d) { var m = c.match(/^(.*) \((.*)\)$/) || [c, c, ""]; var k = String(d || "").split("."); return { id: id, name: m[1], work: m[2], t: (+k[0] || 13) * 100 + (+k[1] || 0) }; }
  var OPTS = chars.map(function (c, i) { return opt(c, cid[i], L.cd && L.cd[i]); });
  /* 홈 목록 밖 후보(L.more: [캐릭터 (작품), 월.일, 첫 글 id])를 입은 날 순서로 끼워 넣음 */
  (L.more || []).forEach(function (r) { OPTS.push(opt(r[0], r[2], r[1])); });
  OPTS = OPTS.map(function (o, i) { o.i = i; return o; }).sort(function (a, b) { return a.t - b.t || a.i - b.i; });
  var byId = {}; OPTS.forEach(function (o) { byId[o.id] = o; });
  var ready = !!(C.url && C.key), KEY = "miumyu-fav-" + C.year;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function vid() {
    var k = "miumyu-voter", v = null;
    try { v = localStorage.getItem(k); } catch (e) {}
    if (!v) { v = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2); try { localStorage.setItem(k, v); } catch (e) {} }
    return v;
  }
  function voted() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function api(path, opt) {
    opt = opt || {};
    var h = { apikey: C.key, "Content-Type": "application/json" };
    if (/^eyJ/.test(C.key)) h.Authorization = "Bearer " + C.key; /* 예전 anon 키(JWT)만. 새 publishable 키(sb_publishable_)는 apikey 칸만 써요 */
    opt.headers = Object.assign(h, opt.headers || {});
    return fetch(C.url.replace(/\/$/, "") + "/rest/v1/" + path, opt);
  }
  var q = box.querySelector(".pl-q"), form = box.querySelector(".pl-form"), sel = box.querySelector(".pl-sel"), btn = box.querySelector(".pl-go"),
      res = box.querySelector(".pl-res"), msg = box.querySelector(".pl-msg"), nt = box.querySelector(".pl-note");
  q.textContent = C.question;
  sel.innerHTML = '<option value="">코스를 골라 주세요 (' + OPTS.length + '벌)</option>' + OPTS.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.name) + " · " + esc(o.work) + "</option>"; }).join("");
  nt.textContent = ready ? C.note : "투표는 준비 중이에요. 아직 눌러도 저장되지 않아요.";
  function lock(on) { sel.disabled = on; btn.disabled = on || !sel.value; }
  sel.addEventListener("change", function () { btn.disabled = !sel.value; });
  function drawTop(rows, mine, extra) {
    var tot = 0, c = {}; rows.forEach(function (x) { if (byId[x.option]) { c[x.option] = Number(x.votes) || 0; tot += c[x.option]; } });
    var list = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, C.top || 5);
    form.hidden = true;
    res.innerHTML = '<p class="pl-h">' + esc(C.year) + " 최애 코스 TOP " + (C.top || 5) + "</p>" + (list.length ? '<ol class="pl-top">' + list.map(function (id, i) {
      var o = byId[id], p = tot ? Math.round(c[id] * 100 / tot) : 0;
      return '<li class="pl-r' + (id === mine ? " me" : "") + '"><span class="pl-k">' + (i + 1) + '</span><span class="pl-l">' + esc(o.name) + ' <small>' + esc(o.work) + '</small>' + (id === mine ? ' <b>내 선택</b>' : "") + '</span><span class="pl-n">' + c[id] + '표</span><span class="pl-bar"><i style="width:' + p + '%"></i></span></li>';
    }).join("") + "</ol>" : '<p class="pl-empty">아직 표가 없어요.</p>');
    var mineTxt = mine && byId[mine] && list.indexOf(mine) < 0 ? " 내 선택: " + byId[mine].name + "." : "";
    msg.textContent = "지금까지 " + tot + "명이 투표했어요." + mineTxt + (extra ? " " + extra : "");
  }
  /* 보안 강화 SQL(poll_hardening.sql)을 Run하면 함수(rpc)로만 동작. 아직 Run 전이라 함수가 없으면(404) 예전 방식으로 */
  function rpc(name, body) { return api("rpc/" + name, { method: "POST", body: JSON.stringify(body) }); }
  function load(mine, extra) {
    rpc("poll_top", { p_year: C.year })
      .then(function (r) { return r.status === 404 ? api("poll_counts?year=eq." + encodeURIComponent(C.year) + "&select=option,votes") : r; })
      .then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (rows) { drawTop(rows, mine, extra); })
      .catch(function () { msg.textContent = "결과를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요."; });
  }
  if (!ready) { lock(true); box.classList.add("off"); return; }
  var mine = voted();
  /* 자동 마감: 한국 시간 다음 해 1월 1일 0시(서버 cast_vote도 같은 시각부터 표를 안 받음).
     바꾸려면 poll-config.js에 closeAt: "2027-01-01T00:00:00+09:00" 처럼 적어요 */
  var CLOSE = Date.parse(C.closeAt || (C.year + 1) + "-01-01T00:00:00+09:00");
  function isClosed() { return !isNaN(CLOSE) && Date.now() >= CLOSE; }
  function closeNow() {
    form.hidden = true; lock(true);
    var end = document.querySelector("#vote .pl-end"); if (end) end.innerHTML = "투표는 <b>12월 31일</b>에 마감됐어요.";
    nt.hidden = true; var m = voted(); load(m && m !== "1" ? m : null, "투표는 마감됐어요.");
  }
  if (C.showResult || isClosed()) { closeNow(); return; }
  if (!isNaN(CLOSE) && CLOSE - Date.now() < 2147483000) setTimeout(function () { if (isClosed()) closeNow(); }, CLOSE - Date.now() + 1000);
  if (mine) { load(mine); return; }
  lock(false);
  form.addEventListener("submit", function (e) {
    e.preventDefault(); var id = sel.value; if (!id || !byId[id]) return;
    if (isClosed()) { closeNow(); return; }
    lock(true); msg.textContent = "저장하는 중…";
    var who = vid();
    rpc("cast_vote", { p_year: C.year, p_option: id, p_voter: who })
      .then(function (r) {
        if (r.status !== 404) return r.ok ? r.json() : Promise.reject(r);
        return api("votes", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ year: C.year, option: id, voter: who }) })
          .then(function (o) { if (o.ok) return "ok"; if (o.status === 409) return "already"; return Promise.reject(o); });
      })
      .then(function (st) {
        if (st === "ok") { try { localStorage.setItem(KEY, id); } catch (e) {} load(id); return; }
        if (st === "already") { try { localStorage.setItem(KEY, "1"); } catch (e) {} load(null, "이 브라우저에서는 이미 투표했어요."); return; }
        if (st === "too_many") { msg.textContent = "같은 곳에서 표가 너무 많이 들어왔어요. 나중에 다시 눌러 주세요."; lock(false); return; }
        if (st === "closed") { load(null, "투표는 마감됐어요."); return; }
        return Promise.reject(st);
      })
      .catch(function () { msg.textContent = "저장하지 못했어요. 잠시 뒤 다시 눌러 주세요."; lock(false); });
  });
})();
