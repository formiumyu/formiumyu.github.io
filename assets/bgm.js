/* BGM: 첫 방문 때 로딩 화면 → 켜기/끄기 선택, 이후 오른쪽 아래가 아닌 왼쪽 아래 버튼으로 언제든 켜고 끄기.
   선택은 localStorage(다음 방문에도), "이번 방문에 이미 물어봄"은 sessionStorage에 둬요.
   음악 파일만 바꾸려면 assets/bgm/miumyu-loop.mp3 를 같은 이름으로 바꾸면 돼요. */
(function () {
  var me = document.currentScript || [].slice.call(document.scripts).filter(function (s) { return /assets\/bgm\.js/.test(s.src); })[0], SRC = new URL("bgm/miumyu-loop.mp3", me.src).href, XSRC = new URL("bgm/miumyu-xmas.mp3", me.src).href;
  /* 한국 시간 12월 25일 하루는 크리스마스 곡(미리보기에선 크리스마스 보기를 켰을 때) */
  function isXmas() {
    if (window.MIU_XMAS_PREVIEW) { var off = null; try { off = sessionStorage.getItem("miumyu-xmas-preview-off"); } catch (e) {} return off !== "1"; }
    var k = new Date(Date.now() + 9 * 3600 * 1000); return k.getUTCMonth() === 11 && k.getUTCDate() === 25;
  }
  function pick() { return isXmas() ? XSRC : SRC; }
  var KEY = "miumyu-bgm", ASK = "miumyu-bgm-asked", POS = "miumyu-bgm-pos";
  // 미리보기 화면처럼 저장소가 막힌 곳에서도 같은 방문 동안 기억하도록, window.name에도 같이 적어 둬요
  var NM = "miumyuBGM:", mem = {};
  try { if (window.name.indexOf(NM) === 0) mem = JSON.parse(window.name.slice(NM.length)) || {}; } catch (e) { mem = {}; }
  function keep(k, v) { mem[k] = v; try { if (!window.name || window.name.indexOf(NM) === 0) window.name = NM + JSON.stringify(mem); } catch (e) {} }
  function mk(store) {
    return {get: function (k) { var v = null; try { v = window[store].getItem(k); } catch (e) {} return v != null ? v : (k in mem ? mem[k] : null); },
            set: function (k, v) { try { window[store].setItem(k, v); } catch (e) {} keep(k, v); }};
  }
  var ls = mk("localStorage"), ss = mk("sessionStorage");
  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var css = "#bgmBtn,#bgmGate,#bgmGate *{font-family:\"Jua\",\"Gowun Dodum\",sans-serif!important;box-sizing:border-box}"
    + "#bgmBtn{position:fixed;left:16px;bottom:16px;z-index:60;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 14px;border:2px solid #7c2d12;border-radius:10px;background:#fff7ed;color:#7c2d12;font-size:15px;box-shadow:3px 3px 0 #7c2d12;cursor:pointer}"
    + "#bgmBtn[aria-pressed=true]{background:#c2410c;color:#fff}"
    + "#bgmBtn{bottom:calc(16px + env(safe-area-inset-bottom,0px))}@media(max-width:600px){#bgmBtn{left:10px;bottom:calc(12px + env(safe-area-inset-bottom,0px));min-height:36px;padding:4px 11px;font-size:13px}}"
    + "#bgmBtn:focus-visible,#bgmGate button:focus-visible{outline:2px dashed currentColor;outline-offset:-6px}#bgmGate .win:focus{outline:none}"
    + "#bgmBtn .eq{display:inline-flex;gap:2px;align-items:flex-end;height:12px}#bgmBtn .eq i{width:3px;background:currentColor;height:4px}"
    + "#bgmBtn[aria-pressed=true] .eq i{animation:bgmEq .9s ease-in-out infinite}#bgmBtn .eq i:nth-child(2){animation-delay:.3s}#bgmBtn .eq i:nth-child(3){animation-delay:.6s}"
    + "@keyframes bgmEq{0%,100%{height:3px}50%{height:12px}}"
    + "#bgmGate{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;background:#fff7ed;background-image:linear-gradient(rgba(194,65,12,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(194,65,12,.08) 1px,transparent 1px);background-size:28px 28px;transition:opacity .35s ease}"
    + "#bgmGate.out{opacity:0;pointer-events:none}"
    + "#bgmGate .win{width:min(360px,100%);border:3px solid #7c2d12;border-radius:12px;background:#fff;box-shadow:6px 6px 0 #7c2d12;overflow:hidden}"
    + "#bgmGate .bar{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:#c2410c;color:#fff;font-size:15px}"
    + "#bgmGate .bar span{display:inline-flex;gap:4px}#bgmGate .bar i{display:inline-block;width:12px;height:12px;border:2px solid #fff;border-radius:2px}"
    + "#bgmGate .body{padding:22px 20px 24px;text-align:center;color:#431407}"
    + "#bgmGate .ld{font-size:18px;margin:0 0 14px;letter-spacing:.04em}#bgmGate .ld b{display:inline-block;min-width:2.2em;text-align:right;font-variant-numeric:tabular-nums}"
    + "#bgmGate .track{height:16px;border:2px solid #7c2d12;border-radius:6px;padding:2px;background:#fff7ed}"
    + "#bgmGate .fill{height:100%;width:0;border-radius:3px;background:repeating-linear-gradient(90deg,#ea580c 0 10px,#fb923c 10px 14px);transition:width 1.1s steps(11)}"
    + "#bgmGate .ask{display:none}#bgmGate.ready .load{display:none}#bgmGate.ready .ask{display:block}"
    + "#bgmGate .q{font-size:20px;margin:0 0 6px}#bgmGate .s{font-size:14px;color:#9a3412;margin:0 0 18px;font-family:\"Gowun Dodum\",sans-serif!important}"
    + "#bgmGate .btns{display:flex;gap:10px;justify-content:center}"
    + "#bgmGate button{min-height:44px;min-width:108px;padding:8px 16px;border:2px solid #7c2d12;border-radius:10px;font-size:17px;cursor:pointer;box-shadow:3px 3px 0 #7c2d12}"
    + "#bgmGate .on{background:#c2410c;color:#fff}#bgmGate .off{background:#fff;color:#7c2d12}"
    + "@media(prefers-reduced-motion:reduce){#bgmGate,#bgmGate .fill{transition:none}#bgmBtn .eq i{animation:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var cur = pick(), audio = typeof Audio === "function" ? new Audio(cur) : document.createElement("audio"); audio.src = cur; audio.loop = true; audio.preload = "none"; audio.volume = 0.35;
  var btn = document.createElement("button"); btn.type = "button"; btn.id = "bgmBtn";
  btn.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="lb"></span>';
  var lb = btn.querySelector(".lb");
  function setBtn(on) { btn.setAttribute("aria-pressed", on ? "true" : "false"); lb.textContent = on ? "BGM 끄기" : "BGM 켜기"; btn.setAttribute("aria-label", on ? "BGM 끄기 (배경음악)" : "BGM 켜기 (배경음악)"); }
  function posKey() { return cur === XSRC ? POS + "-xmas" : POS; }
  function play() {
    var w = pick(); if (w !== cur) { cur = w; audio.src = w; }
    var t = parseFloat(ss.get(posKey()) || "0"); if (t && !audio.currentTime) { try { audio.currentTime = t; } catch (e) {} }
    var p = audio.play(); setBtn(true);
    if (p && p.catch) p.catch(function () { setBtn(false); waitGesture(); });
  }
  function stop() { audio.pause(); setBtn(false); }
  // 페이지를 옮겨 와서 브라우저가 자동 재생을 막으면, 첫 클릭·터치 때 이어서 틀어요
  function waitGesture() {
    var go = function (e) { if (e && e.target && e.target.closest && e.target.closest("#bgmBtn")) return; off(); if (ls.get(KEY) === "on") play(); };
    var off = function () { ["pointerdown", "keydown"].forEach(function (n) { document.removeEventListener(n, go, true); }); };
    ["pointerdown", "keydown"].forEach(function (n) { document.addEventListener(n, go, true); });
  }
  btn.addEventListener("click", function () { if (audio.paused) { ls.set(KEY, "on"); play(); } else { ls.set(KEY, "off"); stop(); } });
  addEventListener("pagehide", function () { if (!audio.paused) ss.set(posKey(), String(audio.currentTime)); });

  function mountBtn() { document.body.appendChild(btn); setBtn(false); }
  function gate() {
    var g = document.createElement("div"); g.id = "bgmGate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-label", "배경음악 선택");
    g.innerHTML = '<div class="win"><div class="bar"><b>Miumyu_log.exe</b><span aria-hidden="true"><i></i><i></i><i></i></span></div><div class="body">'
      + '<div class="load"><p class="ld">Loading <b class="pc">0</b>%</p><div class="track"><div class="fill"></div></div></div>'
      + '<div class="ask"><p class="q">BGM을 켤까요?</p><p class="s">언제든 왼쪽 아래 버튼으로 바꿀 수 있어요.</p><div class="btns"><button type="button" class="on">♪ 켜기</button><button type="button" class="off">끄기</button></div></div>'
      + '</div></div>';
    ss.set(ASK, "1");
    document.body.appendChild(g); document.documentElement.classList.remove("bgm-pre"); var prev = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    var fill = g.querySelector(".fill"), pc = g.querySelector(".pc"), t0 = 0, DUR = reduce ? 0 : 1200;
    function tick(t) { if (!t0) t0 = t; var k = DUR ? Math.min(1, (t - t0) / DUR) : 1; pc.textContent = Math.round(k * 100); if (k < 1) requestAnimationFrame(tick); else setTimeout(function () { g.classList.add("ready"); var w = g.querySelector(".win"); w.tabIndex = -1; w.focus({preventScroll: true}); }, reduce ? 0 : 200); }
    requestAnimationFrame(function () { fill.style.width = "100%"; requestAnimationFrame(tick); });
    function close(on) {
      ss.set(ASK, "1"); ls.set(KEY, on ? "on" : "off"); if (on) play(); else stop();
      document.documentElement.style.overflow = prev; g.classList.add("out"); setTimeout(function () { g.remove(); btn.focus({preventScroll: true}); }, reduce ? 0 : 380);
    }
    g.querySelector(".on").addEventListener("click", function () { close(true); });
    g.querySelector(".off").addEventListener("click", function () { close(false); });
    g.addEventListener("keydown", function (e) { if (e.key === "Escape" && g.classList.contains("ready")) close(false); });
  }
  if (window.MIU_XMAS_PREVIEW) window.MIU_BGM_GATE = function () { if (!document.getElementById("bgmGate")) gate(); }; /* 미리보기 전용: 로딩 화면 다시 보기 */
  function start() {
    mountBtn();
    if (!ss.get(ASK)) gate();
    else if (ls.get(KEY) === "on") play();
    if (!document.getElementById("bgmGate")) document.documentElement.classList.remove("bgm-pre");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
