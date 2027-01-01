/* 크리스마스 하루 장식: 한국 시간 12월 25일 0:00 ~ 23:59에만 켜짐 (방문자 기기 시간대와 상관없음)
   - 페이지를 열어 둔 채 0시를 넘겨도 30초 안에 켜지고 꺼짐
   - 움직임 줄이기 설정이면 눈은 멈춰 있고 전구도 깜빡이지 않음
   - 25일에는 새소식 창·로딩 화면 제목 줄이 빨강·초록으로 바뀌고 윗부분에 도트 눈이 쌓임, 로딩 화면엔 눈·산타 모자
   - 홈 위 레트로 창 도트 글자는 빨강(ALWAYS)·초록(MIUMYU)에 눈 덮인 윗줄, 산타 모자·눈송이·작은 트리. 이름 띠는 이름마다 산타 모자
   - 숨은 산타 모자 찾기: 홈·프로필·코스 타임라인(사진으로 보기)·일정 캘린더·법전에 금빛 모자 하나씩, 다 찾으면 완료 도장. 기록은 브라우저에만
   - 미리보기 전용: window.MIU_XMAS_PREVIEW가 있으면 날짜와 상관없이 켜고, 끄고 켜는 버튼을 보여 줌 */
(function () {
  var P = !!window.MIU_XMAS_PREVIEW, KEY = "miumyu-xmas-preview-off";
  var root = document.documentElement, on = false, nodes = [];
  var RIBBON = true; /* 메뉴 아래 "밍나 여러분! 모두들 해피밍뮤마스~" 띠 (false로 바꾸면 빠져요) */

  function isXmasKST(ms) {
    var k = new Date(ms + 9 * 3600 * 1000);
    return k.getUTCMonth() === 11 && k.getUTCDate() === 25;
  }
  var pvOff = false; try { pvOff = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  function want() { return P ? !pvOff : isXmasKST(Date.now()); }

  var css =
    ".xm-lights{position:fixed;left:0;right:0;top:0;height:9px;z-index:60;pointer-events:none;" +
      "background:radial-gradient(circle at 6px 4px,#dc2626 3px,transparent 3.5px) 0 0/48px 9px repeat-x," +
      "radial-gradient(circle at 18px 4px,#16a34a 3px,transparent 3.5px) 0 0/48px 9px repeat-x," +
      "radial-gradient(circle at 30px 4px,#f59e0b 3px,transparent 3.5px) 0 0/48px 9px repeat-x," +
      "radial-gradient(circle at 42px 4px,#2563eb 3px,transparent 3.5px) 0 0/48px 9px repeat-x;" +
      "animation:xmBlink 1.6s steps(2,jump-none) infinite}" +
    "@keyframes xmBlink{0%{filter:none}100%{filter:brightness(1.35) saturate(1.2)}}" +
    ".xm-snow{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden}" +
    ".xm-snow i{position:absolute;top:-12px;display:block;background:#9ec1e6;border-radius:1px;opacity:.7;animation:xmFall linear infinite}" +
    "@keyframes xmFall{to{transform:translate3d(var(--dx,0),110vh,0)}}" +
    ".xm-ribbon{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:12px auto 0;padding:7px 14px;max-width:min(560px,calc(100% - 32px));" +
      "border:2px solid #166534;border-radius:999px;background:#fff;color:#14532d;font-size:15px;line-height:1.4;text-align:center;box-shadow:0 4px 0 #166534}" +
    ".xm-ribbon b{color:#b91c1c}" +
    ".xm-ribbon:has(.xm-rbev){border-radius:22px}.xm-rbev{flex-basis:100%;margin:2px 0 0;padding:4px 10px;min-height:36px;border:0;border-top:1px dashed #86efac;background:none;color:#b45309;font:inherit;font-weight:700;cursor:pointer}.xm-rbev u{color:#b91c1c;text-underline-offset:3px}.xm-rbev:focus-visible{outline:3px solid #b91c1c;outline-offset:2px;border-radius:8px}" +
    ".xmas .logo{position:relative}" +
    ".xmas .logo::before{content:\"\";position:absolute;left:-.34em;top:-.3em;width:.95em;height:.75em;pointer-events:none;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='6' y='1' width='3' height='1' fill='%23dc2626'/><rect x='4' y='2' width='6' height='1' fill='%23dc2626'/><rect x='3' y='3' width='8' height='2' fill='%23dc2626'/><rect x='2' y='5' width='9' height='2' fill='%23b91c1c'/><rect x='9' y='0' width='2' height='1' fill='%23b91c1c'/><rect x='11' y='1' width='2' height='2' fill='%23f8fafc'/><rect x='1' y='7' width='11' height='3' fill='%23f8fafc'/><rect x='1' y='9' width='11' height='1' fill='%23cbd5e1'/></svg>\") no-repeat center/contain;image-rendering:pixelated;transform:rotate(-18deg)}" +
    ".xm-snow i.b{width:3px!important;height:3px!important;border-radius:0;box-shadow:3px 0 0 #9ec1e6,-3px 0 0 #9ec1e6,0 3px 0 #9ec1e6,0 -3px 0 #9ec1e6;opacity:.75}" +
    ".xm-phat{position:absolute;top:-30px;right:4px;width:66px;height:52px;z-index:3;pointer-events:none;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='6' y='1' width='3' height='1' fill='%23dc2626'/><rect x='4' y='2' width='6' height='1' fill='%23dc2626'/><rect x='3' y='3' width='8' height='2' fill='%23dc2626'/><rect x='2' y='5' width='9' height='2' fill='%23b91c1c'/><rect x='9' y='0' width='2' height='1' fill='%23b91c1c'/><rect x='11' y='1' width='2' height='2' fill='%23f8fafc'/><rect x='1' y='7' width='11' height='3' fill='%23f8fafc'/><rect x='1' y='9' width='11' height='1' fill='%23cbd5e1'/></svg>\") no-repeat center/contain;image-rendering:pixelated;transform:rotate(22deg)}" +
    ".xm-tree{position:fixed;left:18px;bottom:66px;width:84px;height:auto;z-index:40;pointer-events:none;image-rendering:pixelated}" +
    ".xm-tree .xm-star{animation:xmBlink 1.2s steps(2,jump-none) infinite}" +
    "@media(max-width:600px){.xm-phat{top:-24px;right:6px;width:52px;height:41px}.xmas .logo::before{top:-.12em;left:-.3em;width:.85em;height:.68em}.xm-tree{width:58px;left:10px;bottom:calc(58px + env(safe-area-inset-bottom))}.xm-ribbon{font-size:14px}}" +
    "@media(prefers-reduced-motion:reduce){.xm-lights,.xm-tree .xm-star{animation:none}.xm-snow i{animation:none;transform:translateY(var(--y,30vh))}}" +
    /* 레트로 창(새소식·로딩 화면): 제목 줄 빨강 + 초록 띠, 윗부분에 도트 눈 */
    ".xmas .news{border-color:#14532d;box-shadow:5px 5px 0 #14532d}" +
    ".xmas .news-bar,.xmas #bgmGate .bar{position:relative;background:#b91c1c!important;border-bottom:4px solid #15803d;padding-top:15px!important;color:#fff;text-shadow:0 1px 0 #7f1d1d}" +
    ".xmas .news-bar::before,.xmas #bgmGate .bar::before{content:\"\";position:absolute;left:0;right:0;top:0;height:11px;pointer-events:none;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 6' shape-rendering='crispEdges'><g fill='%23ffffff'><rect x='0' y='0' width='24' height='2'/><rect x='0' y='2' width='6' height='1'/><rect x='1' y='3' width='3' height='1'/><rect x='2' y='4' width='1' height='1'/><rect x='9' y='2' width='8' height='1'/><rect x='10' y='3' width='5' height='1'/><rect x='12' y='4' width='2' height='1'/><rect x='13' y='5' width='1' height='1'/><rect x='20' y='2' width='4' height='1'/><rect x='21' y='3' width='2' height='1'/></g><g fill='%23dbeafe'><rect x='0' y='1' width='24' height='1' opacity='.0'/><rect x='4' y='2' width='2' height='1'/><rect x='15' y='2' width='2' height='1'/><rect x='3' y='3' width='1' height='1'/><rect x='14' y='3' width='1' height='1'/></g></svg>\") 0 0/44px 11px repeat-x;image-rendering:pixelated}" +
    ".xmas .news-bar i{background:linear-gradient(90deg,#bbf7d0 0 11px,transparent 11px 16px,#fff 16px 27px,transparent 27px 32px,#bbf7d0 32px 43px)}" +
    /* 로딩 화면: 내리는 도트 눈, 창에 산타 모자, 사탕 막대 */
    ".xmas #bgmGate::before{content:\"\";position:absolute;inset:0;pointer-events:none;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' shape-rendering='crispEdges'><g fill='%2393c5fd' opacity='.75'><rect x='8' y='10' width='4' height='4'/><rect x='70' y='22' width='3' height='3'/><rect x='38' y='48' width='4' height='4'/><rect x='96' y='60' width='4' height='4'/><rect x='18' y='84' width='3' height='3'/><rect x='60' y='96' width='4' height='4'/><rect x='104' y='108' width='3' height='3'/></g></svg>\") 0 0/120px 120px;animation:xmGate 9s linear infinite;image-rendering:pixelated}" +
    "@keyframes xmGate{to{background-position:30px 120px}}" +
    ".xmas #bgmGate .win{position:relative;overflow:visible;border-color:#14532d;box-shadow:6px 6px 0 #14532d}" +
    ".xmas #bgmGate .bar{border-radius:9px 9px 0 0}" +
    ".xmas #bgmGate .bar i{border-color:#bbf7d0!important}" +
    ".xmas #bgmGate .win::before{content:\"\";position:absolute;left:-26px;top:-34px;width:64px;height:50px;z-index:2;pointer-events:none;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='6' y='1' width='3' height='1' fill='%23dc2626'/><rect x='4' y='2' width='6' height='1' fill='%23dc2626'/><rect x='3' y='3' width='8' height='2' fill='%23dc2626'/><rect x='2' y='5' width='9' height='2' fill='%23b91c1c'/><rect x='9' y='0' width='2' height='1' fill='%23b91c1c'/><rect x='11' y='1' width='2' height='2' fill='%23f8fafc'/><rect x='1' y='7' width='11' height='3' fill='%23f8fafc'/><rect x='1' y='9' width='11' height='1' fill='%23cbd5e1'/></svg>\") no-repeat center/contain;image-rendering:pixelated;transform:rotate(-20deg)}" +
    ".xmas #bgmGate .track{border-color:#14532d}" +
    ".xmas #bgmGate .fill{background:repeating-linear-gradient(90deg,#dc2626 0 8px,#fff 8px 11px,#16a34a 11px 19px,#fff 19px 22px)}" +
    ".xmas #bgmGate .load::after{content:\"밍나 여러분! 모두들 해피밍뮤마스~\";display:block;margin-top:14px;word-break:keep-all;color:#b91c1c;font-size:16px}" +
    ".xmas #bgmGate button{border-color:#14532d;box-shadow:3px 3px 0 #14532d}.xmas #bgmGate .on{background:#b91c1c}" +
    "@media(max-width:600px){.xmas #bgmGate .win::before{left:-14px;top:-28px;width:50px;height:39px}}" +
    "@media(prefers-reduced-motion:reduce){.xmas #bgmGate::before{animation:none}}" +
    /* 홈 위 레트로 창(도트 글자): 글자 빨강·초록, 맨 윗줄은 눈, 제목 줄 빨강·작은 창 초록, 반짝이는 노랑 별 */
    ".xmas .retro-home svg{overflow:visible}.xmas .retro-home svg > rect[width=\"5.2\"]{display:none}" +
    ".xmas .retro-home rect[width=\"5.2\"][fill=\"#f06a1a\"]{fill:#16a34a}.xmas .retro-home rect[width=\"5.2\"][fill=\"#9a3412\"]{fill:#14532d}" +
    ".xmas .retro-home rect[width=\"5.2\"][fill=\"#f06a1a\"]:is([y^=\"6\"],[y^=\"7\"],[y^=\"8\"],[y^=\"9\"]){fill:#dc2626}.xmas .retro-home rect[width=\"5.2\"][fill=\"#9a3412\"]:is([y^=\"6\"],[y^=\"7\"],[y^=\"8\"],[y^=\"9\"]){fill:#7f1d1d}" +
    ".xmas .retro-home rect[width=\"5.2\"][fill=\"#f06a1a\"]:is([y=\"62\"],[y=\"112\"]){fill:#fff}" +
    ".xmas .retro-home rect[width=\"262\"][fill=\"#c2410c\"],.xmas .retro-home rect[width=\"68\"][fill=\"#c2410c\"],.xmas .retro-home rect[width=\"108\"][fill=\"#c2410c\"]{fill:#b91c1c}.xmas .retro-home rect[width=\"182\"][fill=\"#f06a1a\"]{fill:#15803d}" +
    ".xmas .retro-home rect[stroke=\"#9a3412\"]{stroke:#14532d}.xmas .retro-home rect[opacity=\".25\"]{fill:#14532d}" +
    ".xmas .retro-home g[stroke=\"#c2410c\"]{stroke:#b91c1c}.xmas .retro-home path[stroke=\"#f06a1a\"]{stroke:#15803d}.xmas .retro-home text[fill=\"#9a3412\"]{fill:#14532d}" +
    ".xmas .retro-home rect[width=\"4\"][fill=\"#f06a1a\"]{fill:#facc15;animation:xmBlink 1.2s steps(2,jump-none) infinite}.xmas .retro-home rect[width=\"3\"][fill=\"#c2410c\"]{fill:#dc2626}" +
    /* 이름 띠: 이름마다 첫 글자에 도트 산타 모자 */
    ".xmas .marq{padding-top:28px}.xmas .marq a{position:relative;display:inline-block}" +
    ".xmas .marq a::before{content:\"\";position:absolute;left:-.2em;top:-.12em;width:.86em;height:.68em;pointer-events:none;background:no-repeat center/contain;image-rendering:pixelated}" +
    ".xmas .marq span:nth-child(5n+1) a::before{background-image:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='6' y='1' width='3' height='1' fill='%23dc2626'/><rect x='4' y='2' width='6' height='1' fill='%23dc2626'/><rect x='3' y='3' width='8' height='2' fill='%23dc2626'/><rect x='2' y='5' width='9' height='2' fill='%23b91c1c'/><rect x='9' y='0' width='2' height='1' fill='%23b91c1c'/><rect x='11' y='1' width='2' height='2' fill='%23f8fafc'/><rect x='1' y='7' width='11' height='3' fill='%23f8fafc'/><rect x='1' y='9' width='11' height='1' fill='%23cbd5e1'/></svg>\");transform:rotate(-20deg)}" +
    ".xmas .marq span:nth-child(5n+2) a::before{background-image:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='12' y='0' width='2' height='2' fill='%23facc15'/><rect x='10' y='1' width='2' height='1' fill='%2316a34a'/><rect x='8' y='2' width='4' height='1' fill='%2316a34a'/><rect x='6' y='3' width='5' height='1' fill='%2316a34a'/><rect x='5' y='4' width='5' height='1' fill='%2316a34a'/><rect x='4' y='5' width='6' height='1' fill='%2315803d'/><rect x='3' y='6' width='8' height='1' fill='%2315803d'/><rect x='2' y='7' width='10' height='1' fill='%2315803d'/><rect x='1' y='8' width='12' height='2' fill='%23dc2626'/><rect x='1' y='9' width='12' height='1' fill='%23991b1b'/><rect x='3' y='8' width='1' height='1' fill='%23facc15'/><rect x='7' y='8' width='1' height='1' fill='%23facc15'/><rect x='11' y='8' width='1' height='1' fill='%23facc15'/></svg>\");transform:rotate(-6deg)}" +
    ".xmas .marq span:nth-child(5n+3) a::before{background-image:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='6' y='1' width='3' height='1' fill='%23dc2626'/><rect x='4' y='2' width='6' height='1' fill='%23dc2626'/><rect x='3' y='3' width='8' height='2' fill='%23dc2626'/><rect x='2' y='5' width='9' height='2' fill='%23b91c1c'/><rect x='9' y='0' width='2' height='1' fill='%23b91c1c'/><rect x='11' y='1' width='2' height='2' fill='%23f8fafc'/><rect x='1' y='7' width='11' height='3' fill='%23f8fafc'/><rect x='1' y='9' width='11' height='1' fill='%23cbd5e1'/></svg>\");transform:scaleX(-1) rotate(-14deg)}" +
    ".xmas .marq span:nth-child(5n+4) a::before{background-image:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='6' y='0' width='2' height='2' fill='%23f8fafc'/><rect x='4' y='2' width='6' height='1' fill='%232563eb'/><rect x='3' y='3' width='8' height='1' fill='%23f8fafc'/><rect x='2' y='4' width='10' height='1' fill='%232563eb'/><rect x='2' y='5' width='10' height='1' fill='%23f8fafc'/><rect x='2' y='6' width='10' height='1' fill='%232563eb'/><rect x='1' y='7' width='12' height='3' fill='%231d4ed8'/><rect x='1' y='8' width='12' height='1' fill='%2393c5fd'/></svg>\");transform:rotate(-8deg)}" +
    ".xmas .marq span:nth-child(5n+5) a::before{background-image:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 11' shape-rendering='crispEdges'><rect x='3' y='0' width='1' height='7' fill='%2392400e'/><rect x='1' y='1' width='1' height='2' fill='%2392400e'/><rect x='2' y='3' width='1' height='1' fill='%2392400e'/><rect x='4' y='2' width='1' height='1' fill='%2392400e'/><rect x='5' y='1' width='1' height='1' fill='%2392400e'/><rect x='10' y='0' width='1' height='7' fill='%2392400e'/><rect x='12' y='1' width='1' height='2' fill='%2392400e'/><rect x='11' y='3' width='1' height='1' fill='%2392400e'/><rect x='9' y='2' width='1' height='1' fill='%2392400e'/><rect x='8' y='1' width='1' height='1' fill='%2392400e'/><rect x='1' y='7' width='12' height='2' fill='%237c2d12'/><rect x='6' y='7' width='2' height='2' fill='%23facc15'/><rect x='6' y='9' width='2' height='1' fill='%23b45309'/></svg>\");transform:none;top:-.18em;width:.9em}" +
    ".xmas .marq span:after{color:#dc2626}.xmas .marq span:nth-child(4n+2):after{color:#16a34a}.xmas .marq span:nth-child(4n+3):after{color:#d97706;content:\"\\2605\"}.xmas .marq span:nth-child(4n+4):after{color:#2563eb;content:\"\\2744\\FE0E\"}" +
    "@media(prefers-reduced-motion:reduce){.xmas .retro-home rect[width=\"4\"]{animation:none}}" +
    /* 숨은 산타 모자 찾기 (25일 하루 놀이) */
    ".xm-hunt{position:absolute;z-index:6;width:44px;height:44px;padding:6px;border:0;border-radius:12px;background:none;cursor:pointer;animation:xmHunt 2.4s ease-in-out infinite}" +
    ".xm-hunt i{display:block;width:100%;height:100%;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 12' shape-rendering='crispEdges'><rect x='10' y='0' width='3' height='3' fill='%23fde047'/><rect x='11' y='1' width='1' height='1' fill='%23fff'/><rect x='8' y='2' width='3' height='1' fill='%23f59e0b'/><rect x='6' y='3' width='5' height='1' fill='%23f59e0b'/><rect x='4' y='4' width='7' height='2' fill='%23fbbf24'/><rect x='3' y='6' width='9' height='2' fill='%23d97706'/><rect x='6' y='5' width='1' height='1' fill='%23fff7ed'/><rect x='1' y='8' width='12' height='3' fill='%23fff7ed'/><rect x='1' y='10' width='12' height='1' fill='%23fcd34d'/></svg>\") no-repeat center/contain;image-rendering:pixelated;filter:drop-shadow(0 0 3px #fde047)}" +
    ".xm-hunt:focus-visible{outline:3px solid #b91c1c;outline-offset:2px}.xm-hunt.got{animation:none;opacity:.45;cursor:default}.xm-hunt.got i{filter:grayscale(.3)}" +
    ".xm-hunt.pop i{animation:xmPop .6s ease-out}@keyframes xmPop{40%{transform:scale(1.6) rotate(-12deg)}100%{transform:none}}" +
    "@keyframes xmHunt{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) translateY(-2px)}}" +
    ".xm-hunt.inl{position:relative;display:inline-block;vertical-align:middle;width:40px;height:40px;margin-left:6px}" +
    ".xm-hc{position:fixed;right:18px;bottom:78px;z-index:45;display:flex;align-items:center;gap:6px;min-height:44px;padding:6px 14px 6px 8px;border:2px solid #14532d;border-radius:999px;background:#fff;color:#14532d;font:700 15px/1.2 \"Jua\",system-ui,sans-serif;box-shadow:3px 3px 0 #14532d;cursor:pointer}" +
    ".xm-hc i{width:28px;height:24px;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 12' shape-rendering='crispEdges'><rect x='10' y='0' width='3' height='3' fill='%23fde047'/><rect x='11' y='1' width='1' height='1' fill='%23fff'/><rect x='8' y='2' width='3' height='1' fill='%23f59e0b'/><rect x='6' y='3' width='5' height='1' fill='%23f59e0b'/><rect x='4' y='4' width='7' height='2' fill='%23fbbf24'/><rect x='3' y='6' width='9' height='2' fill='%23d97706'/><rect x='6' y='5' width='1' height='1' fill='%23fff7ed'/><rect x='1' y='8' width='12' height='3' fill='%23fff7ed'/><rect x='1' y='10' width='12' height='1' fill='%23fcd34d'/></svg>\") no-repeat center/contain;image-rendering:pixelated}.xm-hc b{color:#b91c1c}" +
    ".xm-hp{position:fixed;right:18px;bottom:132px;z-index:46;width:min(300px,calc(100% - 36px));padding:14px 16px;border:2px solid #14532d;border-radius:14px;background:#fff;color:#1f2937;box-shadow:4px 4px 0 #14532d;font-size:14px;line-height:1.5}" +
    ".xm-hp h4{margin:0 0 8px;font-size:16px;color:#b91c1c}.xm-hp ol{margin:0;padding:0;list-style:none}.xm-hp li{display:grid;grid-template-columns:1.4em 1fr;gap:2px 6px;padding:5px 0;border-top:1px dashed #d1d5db}" +
    ".xm-hp li:first-child{border-top:0}.xm-hp li b{grid-column:1}.xm-hp li span{grid-column:2}.xm-hp li small{grid-column:2;color:#6b7280}.xm-hp li.ok span{color:#15803d}.xm-hp a{color:#b91c1c}" +
    ".xm-st{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:18px;background:rgba(20,83,45,.45)}" +
    ".xm-st .card{position:relative;width:min(340px,100%);padding:26px 22px 20px;border:3px solid #14532d;border-radius:16px;background:#fffdf7;box-shadow:6px 6px 0 #14532d;text-align:center;color:#14532d}" +
    ".xm-st .stamp{display:grid;place-items:center;width:150px;height:150px;margin:6px auto 14px;border:5px double #b91c1c;border-radius:50%;color:#b91c1c;font:400 22px/1.25 \"Jua\",system-ui,sans-serif;transform:rotate(-10deg);background:rgba(254,226,226,.45)}" +
    ".xm-st .stamp small{display:block;font-size:13px;margin-top:4px}.xm-st p{margin:6px 0;font-size:15px}.xm-st button{margin-top:12px;min-height:44px;padding:8px 22px;border:2px solid #14532d;border-radius:10px;background:#b91c1c;color:#fff;font:700 15px system-ui,sans-serif;cursor:pointer;box-shadow:3px 3px 0 #14532d}" +
    ".xm-st .hat{position:absolute;left:-18px;top:-26px;width:64px;height:55px;background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 12' shape-rendering='crispEdges'><rect x='10' y='0' width='3' height='3' fill='%23fde047'/><rect x='11' y='1' width='1' height='1' fill='%23fff'/><rect x='8' y='2' width='3' height='1' fill='%23f59e0b'/><rect x='6' y='3' width='5' height='1' fill='%23f59e0b'/><rect x='4' y='4' width='7' height='2' fill='%23fbbf24'/><rect x='3' y='6' width='9' height='2' fill='%23d97706'/><rect x='6' y='5' width='1' height='1' fill='%23fff7ed'/><rect x='1' y='8' width='12' height='3' fill='%23fff7ed'/><rect x='1' y='10' width='12' height='1' fill='%23fcd34d'/></svg>\") no-repeat center/contain;image-rendering:pixelated;transform:rotate(-16deg)}" +
    ".xm-st .card{width:min(460px,100%);max-height:calc(100vh - 36px);overflow:auto}.xm-st h3{margin:4px 0 4px;font:400 26px/1.2 \"Jua\",system-ui,sans-serif;color:#b91c1c}" +
    ".xm-st .pic{display:grid;place-items:center;aspect-ratio:16/9;margin:10px 0 4px;border:2px solid #14532d;border-radius:8px;background:#fff7ed;overflow:hidden;color:#6b7280;font-size:14px}.xm-st .pic img{display:block;width:100%;height:auto}" +
    ".xm-st .sm{font-size:13px;color:#6b7280;margin:4px 0}.xm-st .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}" +
    ".xm-st .row a,.xm-st .row button{display:inline-flex;align-items:center;justify-content:center;margin:0;min-height:44px;padding:8px 16px;border:2px solid #14532d;border-radius:10px;font:700 15px system-ui,sans-serif;text-decoration:none;cursor:pointer;box-shadow:3px 3px 0 #14532d}" +
    ".xm-st .b1{background:#b91c1c;color:#fff}.xm-st .b2{background:#fff;color:#14532d}.xm-st .xm-goldbtn{background:#fef3c7;color:#92400e;border-color:#b45309;box-shadow:3px 3px 0 #b45309}" +
    ".xm-gb2{min-height:36px;padding:4px 12px;border:2px solid #b45309;border-radius:999px;background:#fef3c7;color:#92400e;font:700 13px system-ui,sans-serif;cursor:pointer}" +
    /* 금빛 모드 */
    ".xm-goldfx{position:fixed;inset:0;z-index:4;pointer-events:none;background:radial-gradient(ellipse at 50% 0,rgba(253,224,71,.32),transparent 62%),rgba(250,204,21,.07);mix-blend-mode:multiply}" +
    ".xm-gsnow{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden}.xm-gsnow i{position:absolute;top:-12px;display:block;background:#facc15;border-radius:1px;box-shadow:0 0 5px #fde047;opacity:.85;animation:xmFall linear infinite}" +
    ".xm-gold .xm-lights{background:radial-gradient(circle at 6px 4px,#facc15 3px,transparent 3.5px) 0 0/24px 9px repeat-x,radial-gradient(circle at 18px 4px,#f59e0b 3px,transparent 3.5px) 0 0/24px 9px repeat-x}" +
    ".xm-gold .xm-ribbon{border-color:#b45309;box-shadow:0 4px 0 #b45309;background:#fffbeb}.xm-gold .xm-hc{border-color:#b45309;box-shadow:3px 3px 0 #b45309;background:#fffbeb}" +
    ".xm-gold .news-bar{background:#d97706!important;border-bottom-color:#b45309}.xm-gold .news{border-color:#92400e;box-shadow:5px 5px 0 #92400e}" +
    ".xm-gold .retro-home rect[width=\"262\"][fill=\"#c2410c\"],.xm-gold .retro-home rect[width=\"68\"][fill=\"#c2410c\"],.xm-gold .retro-home rect[width=\"108\"][fill=\"#c2410c\"]{fill:#d97706}.xm-gold .retro-home rect[width=\"182\"][fill=\"#f06a1a\"]{fill:#ca8a04}" +
    ".xm-gold .retro-home rect[width=\"5.2\"][fill=\"#f06a1a\"]{fill:#eab308}.xm-gold .retro-home rect[width=\"5.2\"][fill=\"#f06a1a\"]:is([y^=\"6\"],[y^=\"7\"],[y^=\"8\"],[y^=\"9\"]){fill:#f59e0b}.xm-gold .retro-home rect[width=\"5.2\"][fill=\"#9a3412\"]{fill:#92400e}.xm-gold .retro-home rect[stroke=\"#9a3412\"]{stroke:#92400e}.xm-gold .retro-home rect[opacity=\".25\"]{fill:#92400e}" +
    "@media(prefers-reduced-motion:reduce){.xm-gsnow i{animation:none;transform:translateY(var(--y,30vh))}}" +
    "@media print{.xm-goldfx,.xm-gsnow{display:none}}" +
    ".xm-hc em{font-style:normal}.xm-st .hat{display:none}@media(max-width:600px){.xm-hunt{width:38px;height:38px;padding:4px}.xm-hunt.inl{width:36px;height:36px}.xm-tree{width:46px!important}.xm-hc{bottom:74px;right:12px;font-size:14px;padding:4px 10px 4px 6px;gap:4px}.xm-hc em{display:none}.xm-hc i{width:24px;height:20px}.xm-hp{right:12px;bottom:126px}}" +
    "@media(prefers-reduced-motion:reduce){.xm-hunt,.xm-hunt.pop i{animation:none}}" +
    "@media print{.xm-lights,.xm-snow,.xm-tree,.xm-ribbon,.xm-phat,.xm-hunt,.xm-hc,.xm-hp,.xm-st{display:none}}" +
    ".xm-pvw{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:110;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:max-content;max-width:calc(100% - 120px)}.xm-pv{font:14px/1.2 system-ui,sans-serif;padding:9px 14px;min-height:40px;border-radius:999px;border:2px solid #166534;background:#f0fdf4;color:#14532d;cursor:pointer}";

  var TREE = '<svg class="xm-tree" viewBox="0 0 26 20" aria-hidden="true" shape-rendering="crispEdges">' +
    '<g class="xm-star" fill="#facc15"><rect x="7" y="0" width="2" height="1"/><rect x="6" y="1" width="4" height="1"/><rect x="7" y="2" width="2" height="1"/></g>' +
    '<g fill="#15803d"><rect x="6" y="3" width="4" height="2"/><rect x="5" y="5" width="6" height="2"/><rect x="4" y="7" width="8" height="2"/>' +
    '<rect x="5" y="9" width="6" height="1"/><rect x="3" y="10" width="10" height="2"/><rect x="2" y="12" width="12" height="2"/><rect x="1" y="14" width="14" height="2"/></g>' +
    '<g fill="#166534"><rect x="4" y="8" width="8" height="1"/><rect x="2" y="13" width="12" height="1"/></g>' +
    '<g fill="#dc2626"><rect x="7" y="5" width="1" height="1"/><rect x="5" y="8" width="1" height="1"/><rect x="10" y="11" width="1" height="1"/><rect x="4" y="14" width="1" height="1"/></g>' +
    '<g fill="#3b82f6"><rect x="9" y="7" width="1" height="1"/><rect x="6" y="12" width="1" height="1"/><rect x="11" y="14" width="1" height="1"/></g>' +
    '<g fill="#f59e0b"><rect x="8" y="9" width="1" height="1"/><rect x="3" y="11" width="1" height="1"/><rect x="8" y="14" width="1" height="1"/></g>' +
    '<rect x="7" y="16" width="2" height="2" fill="#92400e"/><rect x="5" y="18" width="6" height="2" fill="#b91c1c"/><rect x="7" y="18" width="2" height="2" fill="#facc15"/>' +
    '<rect x="15" y="15" width="5" height="5" fill="#16a34a"/><rect x="17" y="15" width="1" height="5" fill="#fde68a"/><rect x="15" y="17" width="5" height="1" fill="#fde68a"/><rect x="16" y="14" width="1" height="1" fill="#fde68a"/><rect x="18" y="14" width="1" height="1" fill="#fde68a"/>' +
    '<rect x="21" y="17" width="4" height="3" fill="#dc2626"/><rect x="22" y="17" width="1" height="3" fill="#f8fafc"/><rect x="21" y="18" width="4" height="1" fill="#f8fafc"/></svg>';

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstChild; }

  /* 홈 위 레트로 창에 얹는 것: 제목 줄·작은 창 위 쌓인 눈, 산타 모자, 도트 눈송이, 작은 트리 */
  function heroDeco() {
    var sv = document.querySelector(".retro-home svg"); if (!sv) return null;
    var g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "xm-hero"); g.setAttribute("shape-rendering", "crispEdges");
    var h = "", i;
    function cap(x0, x1, y) { /* 울퉁불퉁 쌓인 눈 */
      for (var x = x0, k = 0; x < x1; x += 10, k++) { var t = (k % 3 === 0) ? 3 : (k % 3 === 1 ? 1 : 2);
        h += '<rect x="' + x + '" y="' + (y - t - 1.5) + '" width="10" height="' + (5.5 + t) + '" fill="#c7d6e8"/>'; }
      for (x = x0, k = 0; x < x1; x += 10, k++) { t = (k % 3 === 0) ? 3 : (k % 3 === 1 ? 1 : 2); h += '<rect x="' + x + '" y="' + (y - t) + '" width="10" height="' + (4 + t) + '" fill="#fff"/>'; }
      h += '<rect x="' + x0 + '" y="' + (y + 4) + '" width="' + (x1 - x0) + '" height="1.5" fill="#c7d6e8"/>';
    }
    cap(10, 268, 9); cap(164, 342, 155);
    var fl = [[26, 50], [252, 56], [142, 46], [24, 150], [120, 162], [36, 104]];
    for (i = 0; i < fl.length; i++) { var x = fl[i][0], y = fl[i][1];
      h += '<g fill="#93c5fd"><rect x="' + x + '" y="' + (y - 3) + '" width="2" height="2"/><rect x="' + (x - 3) + '" y="' + y + '" width="2" height="2"/><rect x="' + x + '" y="' + y + '" width="2" height="2"/><rect x="' + (x + 3) + '" y="' + y + '" width="2" height="2"/><rect x="' + x + '" y="' + (y + 3) + '" width="2" height="2"/></g>'; }
    /* 산타 모자 (왼쪽 위 모서리) */
    var hat = [[6,1,3,1,"#dc2626"],[4,2,6,1,"#dc2626"],[3,3,8,2,"#dc2626"],[2,5,9,2,"#b91c1c"],[9,0,2,1,"#b91c1c"],[11,1,2,2,"#f8fafc"],[1,7,11,3,"#f8fafc"],[1,9,11,1,"#cbd5e1"]];
    h += '<g transform="translate(-18 -12) rotate(-18 21 16) scale(3)">';
    for (i = 0; i < hat.length; i++) { var r = hat[i]; h += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + r[4] + '"/>'; }
    h += '</g>';
    /* 작은 트리 (오른쪽, 별 아래) */
    h += '<g transform="translate(290 70) scale(2)"><rect x="7" y="0" width="2" height="2" fill="#facc15"/><g fill="#15803d"><rect x="6" y="2" width="4" height="3"/><rect x="5" y="5" width="6" height="3"/><rect x="4" y="8" width="8" height="3"/><rect x="3" y="11" width="10" height="3"/><rect x="2" y="14" width="12" height="3"/></g>' +
      '<g fill="#dc2626"><rect x="7" y="6" width="1" height="1"/><rect x="5" y="12" width="1" height="1"/><rect x="10" y="15" width="1" height="1"/></g><g fill="#93c5fd"><rect x="9" y="9" width="1" height="1"/><rect x="4" y="15" width="1" height="1"/></g>' +
      '<rect x="7" y="17" width="2" height="3" fill="#92400e"/></g>';
    /* 25일엔 ALWAYS / MIUMYU 대신 HAPPY / MIUMAS (해피밍뮤마스) */
    var FONT = { H: ["#...#","#...#","#...#","#####","#...#","#...#","#...#"], A: [".###.","#...#","#...#","#####","#...#","#...#","#...#"],
      P: ["####.","#...#","#...#","####.","#....","#....","#...."], Y: ["#...#","#...#",".#.#.","..#..","..#..","..#..","..#.."],
      M: ["#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#"], I: ["#####","..#..","..#..","..#..","..#..","..#..","#####"],
      U: ["#...#","#...#","#...#","#...#","#...#","#...#",".###."], S: [".####","#....","#....",".###.","....#","....#","####."] };
    function word(w, y0) { var x0 = 46.8 + (35 - (w.length * 6 - 1)) * 2.6, sh = "", fg = "";
      for (var li = 0; li < w.length; li++) { var b = FONT[w[li]];
        for (var r = 0; r < 7; r++) for (var c2 = 0; c2 < 5; c2++) if (b[r][c2] === "#") {
          var px = +(x0 + (li * 6 + c2) * 5.2).toFixed(1), py = +(y0 + r * 5.2).toFixed(1);
          sh += '<rect x="' + +(px + 2.6).toFixed(1) + '" y="' + +(py + 2.6).toFixed(1) + '" width="5.2" height="5.2" fill="#9a3412"/>';
          fg += '<rect x="' + px + '" y="' + py + '" width="5.2" height="5.2" fill="#f06a1a"/>'; } }
      return sh + fg; }
    h += '<g class="xm-word">' + word("HAPPY", 62) + word("MIUMAS", 112) + '</g>';
    /* 작은 창: 오늘도 코스 중? / 네! → 숨은 모자 찾았나요? / 찾으러 가기! (누르면 힌트 창) */
    [].forEach.call(sv.querySelectorAll("text.r-j"), function (t) { if (t.getAttribute("data-xm")) return;
      var o = t.textContent, n = o === "오늘도 코스 중?" ? "숨은 모자 찾았나요?" : (o === "네!" ? "찾으러 가기!" : null);
      if (n) { t.setAttribute("data-xm", o); t.textContent = n; } });
    [].forEach.call(sv.querySelectorAll('rect[width="68"][y="214"]'), function (r) { r.setAttribute("data-xmx", r.getAttribute("x")); r.setAttribute("x", "199"); r.setAttribute("width", "108"); });
    if (hPage()) h += '<rect class="xm-popbtn" x="199" y="214" width="108" height="24" rx="5" fill="transparent" style="cursor:pointer;pointer-events:all"/>';
    var tt = sv.querySelector("title"); if (tt && !tt.getAttribute("data-xm")) { tt.setAttribute("data-xm", tt.textContent); tt.textContent = "크리스마스 레트로 창 Miumyu_log.exe 안에 Happy Miumas(해피밍뮤마스), 작은 창에 숨은 모자 찾았나요?"; }
    g.innerHTML = h; sv.appendChild(g); return g;
  }
  function heroOff() {
    [].forEach.call(document.querySelectorAll(".retro-home text.r-j[data-xm]"), function (t) { t.textContent = t.getAttribute("data-xm"); t.removeAttribute("data-xm"); });
    [].forEach.call(document.querySelectorAll(".retro-home rect[data-xmx]"), function (r) { r.setAttribute("x", r.getAttribute("data-xmx")); r.setAttribute("width", "68"); r.removeAttribute("data-xmx"); }); var tt = document.querySelector(".retro-home svg title[data-xm]"); if (tt) { tt.textContent = tt.getAttribute("data-xm"); tt.removeAttribute("data-xm"); } }

  /* 숨은 산타 모자 찾기: 여섯 페이지에 금빛 모자 하나씩. 찾은 기록은 이 브라우저(localStorage)에만 남아요 */
  var HUNT = [
    { id: "home", page: "홈", hint: "소개 글 상자 근처" },
    { id: "profile", page: "프로필", hint: "키를 적은 곳 근처" },
    { id: "timeline", page: "코스 타임라인", hint: "사진으로 보기에서 산드로네 카드" },
    { id: "calendar", page: "일정 캘린더", hint: "12월 25일 칸" },
    { id: "law", page: "미우뮤 법전", hint: "가장 먼저 나오는 조항 근처" },
    { id: "note", page: "제작자 소개란", hint: "제작자 소개 글 끝" }
  ];
  var huntObs = [], huntTimer = null, huntTick = null;
  function kstYear() { return new Date(Date.now() + 9 * 3600 * 1000).getUTCFullYear(); }
  function hKey() { return "miumyu-hunt-" + kstYear(); }
  function hGot() { try { return JSON.parse(localStorage.getItem(hKey()) || "[]"); } catch (e) { return []; } }
  function hSave(a) { try { localStorage.setItem(hKey(), JSON.stringify(a)); } catch (e) {} }
  function hPage() {
    var p = location.pathname;
    if (/\/archive\/profile\.html$/.test(p)) return "profile";
    if (/\/archive\/timeline\.html$/.test(p)) return "timeline";
    if (/\/archive\/calendar\.html$/.test(p)) return "calendar";
    if (/\/archive\/law\.html$/.test(p)) return "law";
    if (!/\/(archive|2026)\//.test(p)) return "home";
    if (/\/archive\/note\.html$/.test(p)) return "note";
    if (/\/archive\//.test(p)) return "other"; /* 모자는 없고 숫자 버튼만 */
    return "";
  }
  function hLink(id) {
    var inA = /\/archive\//.test(location.pathname);
    var f = { home: "index.html", profile: "profile.html", timeline: "timeline.html#gallery", calendar: "calendar.html", law: "law.html", note: "note.html" }[id];
    return id === "home" ? (inA ? "../index.html" : "index.html") : (inA ? f : "archive/" + f);
  }
  function hBtn(id, inline) {
    var b = document.createElement("button"); b.type = "button"; b.className = "xm-hunt" + (inline ? " inl" : ""); b.setAttribute("data-hunt", id);
    b.innerHTML = "<i></i>"; var got = hGot().indexOf(id) >= 0;
    if (got) b.classList.add("got");
    b.setAttribute("aria-label", got ? "찾은 숨은 산타 모자" : "숨은 산타 모자");
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); hFind(id, b); });
    return b;
  }
  function hFind(id, b) {
    var a = hGot(); if (a.indexOf(id) >= 0) return;
    a.push(id); hSave(a);
    b.classList.add("got", "pop"); b.setAttribute("aria-label", "찾은 숨은 산타 모자");
    hCount(true);
    if (a.length >= HUNT.length) { try { if (!localStorage.getItem(hKey() + "-done")) localStorage.setItem(hKey() + "-done", String(Date.now())); } catch (e) {} setTimeout(hStamp, 500); }
  }
  function hCount(found) {
    var c = document.querySelector(".xm-hc"); if (!c) return;
    var n = hGot().length;
    c.innerHTML = "<i></i><span><em>숨은 모자 </em><b>" + n + "</b>/" + HUNT.length + "</span>";
    c.setAttribute("aria-label", "숨은 모자 " + n + "/" + HUNT.length + " (산타 모자 " + HUNT.length + "개 중 " + n + "개 찾음), 눌러서 힌트 보기");
    if (found) { var t = document.createElement("span"); t.textContent = " 찾았다!"; t.style.color = "#b91c1c"; c.appendChild(t); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 1800); }
    var p = document.querySelector(".xm-hp"); if (p && !p.hidden) hPanel(p);
  }
  /* 힌트는 한국 시간 낮 12시 25분부터 보여요 */
  function hintOpen() { if (P) return false; /* 미리보기에선 힌트 숨김 */ var k = new Date(Date.now() + 9 * 3600 * 1000); return k.getUTCHours() * 60 + k.getUTCMinutes() >= 12 * 60 + 25; }
  function hPanel(p) {
    var a = hGot(), ho = hintOpen();
    p.innerHTML = "<h4>숨은 산타 모자 찾기</h4><p style='margin:0 0 8px'>여섯 페이지에 금빛 모자가 하나씩 숨어 있어요. 다 찾으면 자랑용 완료 카드와 금빛 모드가 열려요.</p>" +
      (ho || a.length >= HUNT.length ? "" : "<p style='margin:0 0 8px;color:#b45309'><b>힌트는 낮 12시 25분에 열려요.</b></p>") + "<ol>" +
      HUNT.map(function (h, i) { var ok = a.indexOf(h.id) >= 0;
        return "<li class='" + (ok ? "ok" : "") + "'><b>" + (ok ? "✓" : (i + 1)) + "</b><span>" + (ok ? h.page + " 찾음" : "<a href='" + hLink(h.id) + "'>" + h.page + "</a>") + "</span>" + (ok || !ho ? "" : "<small>힌트: " + h.hint + "</small>") + "</li>"; }).join("") + "</ol>" +
      (a.length >= HUNT.length ? "<p style='margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center'><a href='#' class='xm-again'>완료 카드 다시 보기</a><button type='button' class='xm-goldbtn xm-gb2' aria-pressed='false'>금빛 모드 켜기</button></p>" : "");
    var ag = p.querySelector(".xm-again"); if (ag) ag.addEventListener("click", function (e) { e.preventDefault(); hStamp(); });
    var gb = p.querySelector(".xm-goldbtn"); if (gb) { gb.addEventListener("click", goldToggle); goldApply(); }
  }
  /* 다 찾으면: 자랑용 완료 카드(그림 저장) + 금빛 모드(켜고 끄기) */
  var HATPX = [[10,0,3,3,"#fde047"],[11,1,1,1,"#fff"],[8,2,3,1,"#f59e0b"],[6,3,5,1,"#f59e0b"],[4,4,7,2,"#fbbf24"],[3,6,9,2,"#d97706"],[6,5,1,1,"#fff7ed"],[1,8,12,3,"#fff7ed"],[1,10,12,1,"#fcd34d"]];
  function hDoneAt() { var v = 0; try { v = +localStorage.getItem(hKey() + "-done") || 0; } catch (e) {} return v; }
  function kstText(ms) { var k = new Date(ms + 9 * 3600 * 1000), z = function (n) { return (n < 10 ? "0" : "") + n; };
    return k.getUTCFullYear() + "." + (k.getUTCMonth() + 1) + "." + k.getUTCDate() + " " + z(k.getUTCHours()) + ":" + z(k.getUTCMinutes()); }
  function drawCard(ms) {
    var W = 1200, H = 675, c = document.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d"); if (!x) return null;
    var F = '"Jua", "Black Han Sans", sans-serif';
    x.fillStyle = "#fff7ed"; x.fillRect(0, 0, W, H);
    x.strokeStyle = "rgba(240,106,26,.10)"; x.lineWidth = 2;
    for (var g = 0; g < W; g += 30) { x.beginPath(); x.moveTo(g, 0); x.lineTo(g, H); x.stroke(); }
    for (g = 0; g < H; g += 30) { x.beginPath(); x.moveTo(0, g); x.lineTo(W, g); x.stroke(); }
    x.fillStyle = "#14532d"; x.fillRect(52, 52, 1120, 590);
    x.fillStyle = "#fffdf7"; x.fillRect(36, 36, 1120, 590);
    x.strokeStyle = "#14532d"; x.lineWidth = 8; x.strokeRect(36, 36, 1120, 590);
    x.fillStyle = "#b91c1c"; x.fillRect(40, 40, 1112, 74);
    x.fillStyle = "#15803d"; x.fillRect(40, 114, 1112, 8);
    x.fillStyle = "#fff"; for (var k = 0, sx = 40; sx < 1152; sx += 24, k++) x.fillRect(sx, 40, Math.min(24, 1152 - sx), (k % 3 === 0) ? 14 : (k % 3 === 1 ? 7 : 10));
    x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#fff"; x.font = "34px " + F; x.fillText("Miumyu_log.exe", 66, 84);
    x.fillRect(1030, 70, 30, 30); x.fillRect(1074, 70, 30, 30); x.fillStyle = "#b91c1c"; x.fillRect(1036, 88, 18, 5); x.fillRect(1081, 77, 16, 16); x.fillStyle = "#fff"; x.fillRect(1085, 81, 8, 8);
    x.textAlign = "center"; x.fillStyle = "#b91c1c"; x.font = "92px " + F; x.fillText("해피밍뮤마스 완료!", W / 2, 218);
    x.fillStyle = "#14532d"; x.font = "40px " + F; x.fillText("숨은 산타 모자 " + HUNT.length + "개를 모두 찾았어요", W / 2, 296);
    var sc = 8, hw = 14 * sc, gap = 30, tot = HUNT.length * hw + (HUNT.length - 1) * gap, hx = (W - tot) / 2;
    for (var h = 0; h < HUNT.length; h++) { var ox = hx + h * (hw + gap), oy = 338 + (h % 2 ? 10 : 0);
      x.fillStyle = "rgba(20,83,45,.18)"; x.fillRect(ox + 1 * sc + 6, oy + 8 * sc + 6, 12 * sc, 3 * sc);
      for (var r = 0; r < HATPX.length; r++) { var q = HATPX[r]; x.fillStyle = q[4] === "#fff7ed" ? "#fde68a" : q[4]; x.fillRect(ox + q[0] * sc, oy + q[1] * sc, q[2] * sc, q[3] * sc); } }
    x.fillStyle = "#92400e"; x.font = "38px " + F; x.fillText("완료 시각 " + kstText(ms) + " (한국 시간)", W / 2, 516);
    x.fillStyle = "#14532d"; x.font = "30px " + F; x.textAlign = "center"; x.fillText("밍나 여러분! 모두들 해피밍뮤마스~", W / 2, 584);
    return c;
  }
  function goldOn() { var v = false; try { v = localStorage.getItem(hKey() + "-gold") === "1"; } catch (e) {} return v && hGot().length >= HUNT.length; }
  var goldNodes = [];
  function goldApply() {
    var g = goldOn(); root.classList.toggle("xm-gold", g);
    if (g && !goldNodes.length) {
      var fx = document.createElement("div"); fx.className = "xm-goldfx"; fx.setAttribute("aria-hidden", "true");
      var sn = document.createElement("div"); sn.className = "xm-gsnow"; sn.setAttribute("aria-hidden", "true");
      var n = window.innerWidth < 600 ? 24 : 48;
      for (var i = 0; i < n; i++) { var f = document.createElement("i"), z = 3 + Math.round(Math.random() * 4);
        f.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + z + "px;height:" + z + "px;animation-duration:" + (7 + Math.random() * 8).toFixed(1) +
          "s;animation-delay:-" + (Math.random() * 15).toFixed(1) + "s;--dx:" + Math.round(Math.random() * 60 - 30) + "px;--y:" + Math.round(Math.random() * 90) + "vh";
        sn.appendChild(f); }
      document.body.appendChild(fx); document.body.appendChild(sn); goldNodes = [fx, sn];
    }
    if (!g) { goldNodes.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); goldNodes = []; }
    [].forEach.call(document.querySelectorAll(".xm-goldbtn"), function (b) { b.textContent = g ? "금빛 모드 끄기" : "금빛 모드 켜기"; b.setAttribute("aria-pressed", String(g)); });
  }
  function goldToggle() { try { localStorage.setItem(hKey() + "-gold", goldOn() ? "0" : "1"); } catch (e) {} goldApply(); }
  function hStamp() {
    if (document.querySelector(".xm-st")) return;
    var ms = hDoneAt() || Date.now();
    var w = document.createElement("div"); w.className = "xm-st"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", "해피밍뮤마스 완료");
    var share = "미우뮤 로그 숨은 산타 모자 " + HUNT.length + "개를 다 찾았어요! 해피밍뮤마스~ https://formiumyu.github.io/";
    w.innerHTML = "<div class='card'><span class='hat' aria-hidden='true'></span><h3>해피밍뮤마스 완료!</h3>" +
      "<p><b>숨은 산타 모자 " + HUNT.length + "개를 모두 찾았어요!</b></p><div class='pic'><span>카드 만드는 중…</span></div>" +
      "<p class='sm'>휴대폰에선 카드 그림을 길게 눌러 저장해도 돼요.</p>" +
      "<div class='row'><a class='b1 xm-save' href='#' download='miumyu-xmas-" + kstYear() + ".png'>카드 저장</a>" +
      "<a class='b2 xm-x' href='https://x.com/intent/post?text=" + encodeURIComponent(share) + "' target='_blank' rel='noopener'>X에 글 쓰기</a></div>" +
      "<p class='sm xm-xnote' role='status'></p>" +
      "<div class='row'><button type='button' class='b2 xm-goldbtn' aria-pressed='false'>금빛 모드 켜기</button><button type='button' class='b2 xm-close'>닫기</button></div>" +
      "<p class='sm'>금빛 모드는 오늘 하루, 이 브라우저에서만 바뀌어요.</p></div>";
    function close() { if (w.parentNode) w.parentNode.removeChild(w); document.removeEventListener("keydown", esc); }
    function esc(e) { if (e.key === "Escape") close(); }
    w.querySelector(".xm-close").addEventListener("click", close);
    w.querySelector(".xm-goldbtn").addEventListener("click", goldToggle);
    w.addEventListener("click", function (e) { if (e.target === w) close(); });
    document.addEventListener("keydown", esc);
    document.body.appendChild(w); nodes.push(w); goldApply(); w.querySelector(".xm-close").focus();
    var fl = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('92px "Jua"'), document.fonts.load('92px "Black Han Sans"')]).catch(function () {}) : Promise.resolve();
    fl.then(function () {
      var c = drawCard(ms), pic = w.querySelector(".pic"), sv = w.querySelector(".xm-save"); if (!c || !pic) return;
      var u; try { u = c.toDataURL("image/png"); } catch (e) { return; }
      pic.innerHTML = ""; var im = new Image(); im.src = u; im.alt = "해피밍뮤마스 완료 카드, 완료 시각 " + kstText(ms); pic.appendChild(im);
      sv.href = u;
      if (c.toBlob) c.toBlob(function (bl) { blob = bl; }, "image/png");
    });
    /* X에 글 쓰기: 휴대폰은 공유 창으로 카드 그림+글을 함께 넘기고, PC는 카드 그림을 복사한 뒤 X 글쓰기 창을 열어요(붙여넣기 하면 사진이 들어가요) */
    var blob = null, xb = w.querySelector(".xm-x"), xn = w.querySelector(".xm-xnote");
    xb.addEventListener("click", function (e) {
      var coarse = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
      var file = null; try { if (blob && typeof File === "function") file = new File([blob], "miumyu-xmas-" + kstYear() + ".png", { type: "image/png" }); } catch (er) {}
      if (coarse && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        e.preventDefault();
        navigator.share({ files: [file], text: share }).catch(function (er) { if (!er || er.name !== "AbortError") window.open(xb.href, "_blank", "noopener"); });
        return;
      }
      var go = function () { window.open(xb.href, "_blank", "noopener"); };
      if (blob && navigator.clipboard && window.ClipboardItem) {
        e.preventDefault();
        var p; try { p = navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); } catch (er) { p = Promise.reject(er); }
        p.then(function () { xn.textContent = "카드 그림을 복사했어요. X 글쓰기 창에서 붙여넣기(Ctrl+V)하면 사진이 들어가요."; go(); },
          function () { xn.textContent = "그림 복사가 안 됐어요. 카드 저장 후 X 글쓰기 창에 사진을 직접 넣어 주세요."; go(); });
      } else { xn.textContent = "카드 저장 후 X 글쓰기 창에 사진을 직접 넣어 주세요."; }
    });
    w.querySelector(".xm-save").addEventListener("click", function (e) { if (this.getAttribute("href") === "#") e.preventDefault(); });
  }
  function hPlace() {
    var pg = hPage(), t, b;
    if (pg === "home" && (t = document.querySelector(".me-intro")) && !t.querySelector(".xm-hunt")) {
      if (getComputedStyle(t).position === "static") t.style.position = "relative";
      b = hBtn("home"); b.style.cssText = "right:6px;bottom:6px"; t.appendChild(b); nodes.push(b);
    }
    if (pg === "profile" && !document.querySelector(".xm-hunt")) {
      var dd = [].filter.call(document.querySelectorAll("dd"), function (d) { return /163cm/.test(d.textContent); })[0];
      if (dd) { b = hBtn("profile", true); dd.appendChild(b); nodes.push(b); }
    }
    if (pg === "note" && !document.querySelector(".xm-hunt")) {
      var np = document.querySelector("#makerNote > p");
      if (np) { b = hBtn("note", true); np.appendChild(b); nodes.push(b); }
    }
    if (pg === "law" && !document.querySelector(".xm-hunt")) {
      var h3 = [].filter.call(document.querySelectorAll("h3"), function (h) { return /제0조/.test(h.textContent); })[0];
      if (h3) { b = hBtn("law", true); h3.appendChild(b); nodes.push(b); }
    }
    if (pg === "timeline") {
      var card = [].filter.call(document.querySelectorAll(".gal-c"), function (c) { var n = c.querySelector(".gal-nm"); return n && n.textContent.trim() === "산드로네"; })[0];
      if (card && !card.querySelector(".xm-hunt")) { b = hBtn("timeline"); b.style.cssText = "right:4px;top:30px"; card.appendChild(b); }
    }
    if (pg === "calendar") {
      var grid = document.querySelector("[data-d]") && document.querySelector("[data-d]").parentNode;
      var old = document.querySelector(".xm-hunt[data-hunt=calendar]");
      var cell = document.querySelector('[data-d="' + kstYear() + '-12-25"]');
      if (!cell) { if (old && old.parentNode) old.parentNode.removeChild(old); }
      else {
        if (getComputedStyle(grid).position === "static") grid.style.position = "relative";
        b = old && old.parentNode === grid ? old : hBtn("calendar");
        if (b.parentNode !== grid) grid.appendChild(b); var bw = b.offsetWidth || 44;
        b.style.left = (cell.offsetLeft + cell.offsetWidth - bw - 1) + "px"; b.style.top = (cell.offsetTop + cell.offsetHeight - bw - 1) + "px";
        if (b.parentNode !== grid) grid.appendChild(b);
      }
    }
  }
  function huntOn() {
    if (!hPage()) return;
    var c = document.createElement("button"); c.type = "button"; c.className = "xm-hc"; c.setAttribute("aria-expanded", "false");
    var p = document.createElement("div"); p.className = "xm-hp"; p.hidden = true;
    c.addEventListener("click", function () { p.hidden = !p.hidden; c.setAttribute("aria-expanded", String(!p.hidden)); if (!p.hidden) hPanel(p); });
    document.body.appendChild(c); document.body.appendChild(p); nodes.push(c, p); hCount();
    hPlace(); goldApply();
    if (window.MutationObserver) { var mo = new MutationObserver(function () { hPlace(); }); mo.observe(document.body, { childList: true, subtree: true }); huntObs.push(mo); }
    window.addEventListener("resize", hPlace); huntTimer = setTimeout(hPlace, 800);
    huntTick = setInterval(function () { var hp = document.querySelector(".xm-hp"); if (hp && !hp.hidden) hPanel(hp); }, 30000);
  }
  function huntOff() {
    huntObs.forEach(function (o) { o.disconnect(); }); huntObs = []; window.removeEventListener("resize", hPlace); clearTimeout(huntTimer); clearInterval(huntTick); root.classList.remove("xm-gold"); goldNodes.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); goldNodes = [];
    [].forEach.call(document.querySelectorAll(".xm-hunt"), function (b) { if (b.parentNode) b.parentNode.removeChild(b); });
  }

  function turnOn() {
    if (on || !document.body) return; on = true;
    root.classList.add("xmas");
    var st = document.createElement("style"); st.id = "xmCss"; st.textContent = css; document.head.appendChild(st); nodes.push(st);
    var lights = document.createElement("div"); lights.className = "xm-lights"; lights.setAttribute("aria-hidden", "true");
    document.body.appendChild(lights); nodes.push(lights);
    var snow = document.createElement("div"); snow.className = "xm-snow"; snow.setAttribute("aria-hidden", "true");
    var n = window.innerWidth < 600 ? 22 : 40;
    for (var i = 0; i < n; i++) {
      var f = document.createElement("i"), s = 3 + Math.round(Math.random() * 3);
      if (i % 5 === 0) f.className = "b";
      f.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + s + "px;height:" + s + "px;animation-duration:" + (9 + Math.random() * 10).toFixed(1) +
        "s;animation-delay:-" + (Math.random() * 18).toFixed(1) + "s;--dx:" + Math.round(Math.random() * 60 - 30) + "px;--y:" + Math.round(Math.random() * 90) + "vh";
      snow.appendChild(f);
    }
    document.body.appendChild(snow); nodes.push(snow);
    var tree = el(TREE); document.body.appendChild(tree); nodes.push(tree);
    var hd = heroDeco(); if (hd) nodes.push(hd);
    var pb = document.querySelector(".xm-popbtn"); if (pb) pb.addEventListener("click", function () { var hc = document.querySelector(".xm-hc"), hp = document.querySelector(".xm-hp"); if (hc && hp && hp.hidden) hc.click(); if (hc) hc.focus(); });
    huntOn();
    var pass = document.querySelector(".stage .badge");
    if (pass) { var ph = document.createElement("span"); ph.className = "xm-phat"; ph.setAttribute("aria-hidden", "true"); pass.appendChild(ph); nodes.push(ph); }
    if (RIBBON) {
      var nav = document.querySelector("body > nav");
      var rb = document.createElement("p"); rb.className = "xm-ribbon";
      rb.innerHTML = "<b>밍나 여러분! 모두들 해피밍뮤마스~</b><span>12월 25일 하루만 크리스마스 버전입니다~</span>" +
        (hPage() ? "<button type='button' class='xm-rbev'>오늘의 이벤트: 숨은 산타 모자 " + HUNT.length + "개 찾기!" + (P ? "" : " <u>힌트 보기</u>") + "</button>" : "");
      var ev = rb.querySelector(".xm-rbev");
      if (ev) ev.addEventListener("click", function () { var c = document.querySelector(".xm-hc"), hp = document.querySelector(".xm-hp");
        if (c && hp && hp.hidden) c.click(); if (c) c.focus(); });
      if (nav && nav.parentNode) nav.parentNode.insertBefore(rb, nav.nextSibling); else document.body.insertBefore(rb, document.body.firstChild);
      nodes.push(rb);
    }
  }
  function turnOff() {
    if (!on) return; on = false;
    huntOff(); heroOff();
    root.classList.remove("xmas");
    nodes.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); nodes = [];
  }
  function sync() { if (want()) turnOn(); else turnOff(); }

  function previewButton() {
    if (!P || !document.body) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "xm-pv";
    function label() { b.textContent = on ? "미리보기: 원래 배경 보기" : "미리보기: 크리스마스 배경 보기"; }
    b.addEventListener("click", function () {
      pvOff = on; try { if (pvOff) sessionStorage.setItem(KEY, "1"); else sessionStorage.removeItem(KEY); } catch (e) {}
      sync(); label();
    });
    var s0 = document.createElement("style"); s0.id = "xmPvCss"; s0.textContent = css.slice(css.indexOf(".xm-pvw")); document.head.appendChild(s0);
    var wrap = document.createElement("div"); wrap.className = "xm-pvw"; wrap.appendChild(b);
    var g = document.createElement("button"); g.type = "button"; g.className = "xm-pv"; g.textContent = "미리보기: 로딩 화면 다시 보기";
    g.addEventListener("click", function () { if (window.MIU_BGM_GATE) window.MIU_BGM_GATE(); });
    wrap.appendChild(g);
    var r = document.createElement("button"); r.type = "button"; r.className = "xm-pv"; r.textContent = "미리보기: 찾은 모자 지우기";
    r.addEventListener("click", function () { try { localStorage.removeItem(hKey()); } catch (e) {} location.reload(); });
    wrap.appendChild(r);
    label(); document.body.appendChild(wrap);
  }

  window.MIU_XMAS = { isXmasKST: isXmasKST, sync: sync, isOn: function () { return on; } };
  function start() { sync(); previewButton(); setInterval(sync, 30000); document.addEventListener("visibilitychange", function () { if (!document.hidden) sync(); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* 2026년 12월 26~27일(한국 시간): 굿즈 판매 날 띠 → 26일 12시부터 '방명록 나옴!' 띠. 26일 0시에 켜지고 28일 0시에 꺼짐, 다른 해에는 안 켜짐.
   - 0:00~11:59는 GOODS_TEXT(사용자 문구 그대로), 12:00부터는 GOODS_AFTER (비워 두면 하루 종일 같은 문구)
   - 페이지를 열어 둔 채여도 26일 0시·12시·27일 0시에 새로고침 없이 바로 바뀜
   - 미리보기 전용: 아래 버튼으로 26일 모습을 바로 볼 수 있음 */
(function () {
  var GOODS_TEXT = "오늘은 굿즈사는날! 12시 대기 해야겠지?";
  var GOODS_AFTER = "방명록 나옴!"; /* 12월 26일 밤: 굿즈 문구 대신 방명록 소식 (사용자 문구) */
  var GOODS_URL = "https://witchform.com/deposit_form.php?idx=1112046";
  var GB_PAGE = /\/archive\//.test(location.pathname) ? "guestbook.html" : "archive/guestbook.html";
  function after() { var k = kst(Date.now()); return !!GOODS_AFTER && (k.getUTCDate() === 27 || k.getUTCHours() >= 12); }
  var P = !!window.MIU_XMAS_PREVIEW, KEY = "miumyu-goods-preview", XKEY = "miumyu-xmas-preview-off";
  var bar = null, pv = false; try { pv = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  function kst(ms) { return new Date(ms + 9 * 3600 * 1000); }
  function isGoodsKST(ms) { var k = kst(ms); return k.getUTCFullYear() === 2026 && k.getUTCMonth() === 11 && (k.getUTCDate() === 26 || k.getUTCDate() === 27); } /* 27일은 방명록 띠로 하루 더 (28일 0시에 꺼짐) */
  function want() { return P ? pv : isGoodsKST(Date.now()); }
  function text() { return after() ? GOODS_AFTER : GOODS_TEXT; }
  var css = ".gd-bar{display:flex;flex-direction:column;align-items:center;gap:10px;margin:16px auto 0;padding:16px 22px 18px;max-width:min(680px,calc(100% - 32px));box-sizing:border-box;" +
      "border:3px solid #9a3412;border-radius:24px;background:#fff7ed;color:#431407;text-align:center;box-shadow:0 5px 0 #9a3412;position:relative;z-index:6}" +
    ".gd-bar b{font-size:clamp(20px,3.4vw,28px);line-height:1.35;word-break:keep-all;color:#9a3412}" +
    ".gd-bar a{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:9px 22px;border-radius:999px;background:#c2410c;color:#fff!important;font-weight:700;font-size:17px;text-decoration:none!important;box-shadow:0 3px 0 #7c2d12}" +
    ".gd-bar a[hidden]{display:none!important}.gd-bar a:hover{background:#9a3412}.gd-bar a:focus-visible{outline:3px solid #f59e0b;outline-offset:3px}" +
    "@media (max-width:600px){.gd-bar{padding:14px 14px 16px;border-radius:20px}.gd-bar a{font-size:16px;padding:9px 18px}}";
  function on() {
    if (bar || !document.body) return;
    if (!document.getElementById("gdCss")) { var s = document.createElement("style"); s.id = "gdCss"; s.textContent = css; document.head.appendChild(s); }
    bar = document.createElement("div"); bar.className = "gd-bar";
    bar.innerHTML = "<b></b><a></a>";
    bar.querySelector("b").textContent = text(); link();
    var nav = document.querySelector("body > nav");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav.nextSibling); else document.body.insertBefore(bar, document.body.firstChild);
  }
  /* 12시 전: 윗치폼 버튼(새 창), 12시부터: 방명록 버튼(같은 창, 방명록 페이지에서는 버튼 숨김) */
  function link() {
    var a = bar && bar.querySelector("a"); if (!a) return;
    if (after()) { a.textContent = "방명록 쓰러 가기"; a.href = GB_PAGE; a.removeAttribute("target"); a.removeAttribute("rel"); a.hidden = /guestbook\.html$/.test(location.pathname); }
    else { a.textContent = "윗치폼에서 구매하기"; a.href = GOODS_URL; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
  }
  function off() { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }
  function sync() { try { if (!P && window.MIU_XMAS && window.MIU_XMAS.isOn()) window.MIU_XMAS.sync(); } catch (e) {} if (want()) { on(); var b = bar && bar.querySelector("b"); if (b && b.textContent !== text()) b.textContent = text(); link(); } else off(); }
  function previewButton() {
    if (!P) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "xm-pv";
    b.textContent = pv ? "미리보기: 굿즈 띠 끄기" : "미리보기: 26일 굿즈 띠 보기";
    b.addEventListener("click", function () {
      try { if (pv) { sessionStorage.removeItem(KEY); sessionStorage.removeItem(XKEY); } else { sessionStorage.setItem(KEY, "1"); sessionStorage.setItem(XKEY, "1"); } } catch (e) {}
      location.reload();
    });
    var w = document.querySelector(".xm-pvw"); if (w) w.appendChild(b); else document.body.appendChild(b);
  }
  window.MIU_GOODS = { isGoodsKST: isGoodsKST, sync: sync, isOn: function () { return !!bar; } };
  /* 26일 0시, 12시, 27일 0시에 맞춰 바로 다시 그림 (30초 확인과 별도) */
  function edges() {
    var now = Date.now(), base = Date.UTC(2026, 11, 26) - 9 * 3600 * 1000;
    [base, base + 12 * 3600 * 1000, base + 24 * 3600 * 1000, base + 48 * 3600 * 1000].forEach(function (t) {
      var d = t - now; if (d > 0 && d < 2147483000) setTimeout(sync, d + 50);
    });
  }
  function start() { sync(); previewButton(); edges(); setInterval(sync, 30000); document.addEventListener("visibilitychange", function () { if (!document.hidden) sync(); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* 2026년 12월 28일(한국 시간) 하루: "내일 코미케!" 띠 (사용자 문구). 28일 0시에 켜지고 29일 0시에 꺼짐, 다른 날·다른 해에는 안 켜짐.
   - 굿즈 띠와 같은 모양(.gd-bar)을 다시 씀. 버튼은 없음
   - 페이지를 열어 둔 채여도 29일 0시에 새로고침 없이 바로 꺼짐
   - 미리보기 전용: 날짜와 상관없이 보이고, 아래 버튼으로 끄고 켤 수 있음 */
(function () {
  var TEXT = "내일 코미케!";
  var P = !!window.MIU_XMAS_PREVIEW, KEY = "miumyu-comike-preview-off";
  var bar = null, pvOff = false; try { pvOff = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  function isDayKST(ms) { var k = new Date(ms + 9 * 3600 * 1000); return k.getUTCFullYear() === 2026 && k.getUTCMonth() === 11 && k.getUTCDate() === 28; }
  function want() { return P ? !pvOff : isDayKST(Date.now()); }
  var css = ".gd-bar{display:flex;flex-direction:column;align-items:center;gap:10px;margin:16px auto 0;padding:16px 22px 18px;max-width:min(680px,calc(100% - 32px));box-sizing:border-box;" +
      "border:3px solid #9a3412;border-radius:24px;background:#fff7ed;color:#431407;text-align:center;box-shadow:0 5px 0 #9a3412;position:relative;z-index:6}" +
    ".gd-bar b{font-size:clamp(20px,3.4vw,28px);line-height:1.35;word-break:keep-all;color:#9a3412}" +
    "@media (max-width:600px){.gd-bar{padding:14px 14px 16px;border-radius:20px}}";
  function on() {
    if (bar || !document.body) return;
    if (!document.getElementById("gdCss") && !document.getElementById("cmCss")) { var s = document.createElement("style"); s.id = "cmCss"; s.textContent = css; document.head.appendChild(s); }
    bar = document.createElement("div"); bar.className = "gd-bar cm-bar"; bar.setAttribute("role", "note");
    bar.innerHTML = "<b></b>"; bar.querySelector("b").textContent = TEXT;
    var nav = document.querySelector("body > nav");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav.nextSibling); else document.body.insertBefore(bar, document.body.firstChild);
  }
  function off() { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }
  function sync() { if (want()) on(); else off(); }
  function previewButton() {
    if (!P) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "xm-pv";
    b.textContent = pvOff ? "미리보기: 코미케 띠 보기" : "미리보기: 코미케 띠 끄기";
    b.addEventListener("click", function () { try { if (pvOff) sessionStorage.removeItem(KEY); else sessionStorage.setItem(KEY, "1"); } catch (e) {} location.reload(); });
    var w = document.querySelector(".xm-pvw"); if (w) w.appendChild(b); else document.body.appendChild(b);
  }
  window.MIU_COMIKE = { isDayKST: isDayKST, sync: sync, isOn: function () { return !!bar; } };
  function edges() {
    var now = Date.now(), base = Date.UTC(2026, 11, 28) - 9 * 3600 * 1000;
    [base, base + 24 * 3600 * 1000].forEach(function (t) { var d = t - now; if (d > 0 && d < 2147483000) setTimeout(sync, d + 50); });
  }
  function start() { sync(); previewButton(); edges(); setInterval(sync, 30000); document.addEventListener("visibilitychange", function () { if (!document.hidden) sync(); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* 2027년 1월 1일~3일(한국 시간): 새해 인사 띠. 1일 0시에 켜지고 4일 0시에 꺼짐, 다른 해에는 안 켜짐.
   - 굿즈 띠와 같은 모양(.gd-bar)을 다시 씀. 버튼은 없음
   - 미리보기 전용: 날짜와 상관없이 보임 */
(function () {
  var TEXT = ["밍나 여러분!", "2027년 새해 복 많이 받으세요"], SUB = "올해도 미우뮤 로그를 잘 부탁드려요";
  var P = !!window.MIU_XMAS_PREVIEW;
  var bar = null;
  var A = Date.UTC(2026, 11, 31, 15), B = Date.UTC(2027, 0, 3, 15);
  function want() { var n = Date.now(); return P || (n >= A && n < B); }
  var css = ".gd-bar{display:flex;flex-direction:column;align-items:center;gap:6px;margin:16px auto 0;padding:16px 22px 18px;max-width:min(680px,calc(100% - 32px));box-sizing:border-box;" +
      "border:3px solid #9a3412;border-radius:24px;background:#fff7ed;color:#431407;text-align:center;box-shadow:0 5px 0 #9a3412;position:relative;z-index:6}" +
    ".gd-bar b{font-size:clamp(20px,3.4vw,28px);line-height:1.35;word-break:keep-all;color:#9a3412}" +
    ".ny-bar b i{font-style:normal;display:inline-block}.ny-bar span{font-size:17px;line-height:1.5;word-break:keep-all;color:#7c2d12}" +
    "@media (max-width:600px){.gd-bar{padding:14px 14px 16px;border-radius:20px}}";
  function on() {
    if (bar || !document.body) return;
    if (!document.getElementById("nyCss")) { var s = document.createElement("style"); s.id = "nyCss"; s.textContent = css; document.head.appendChild(s); }
    bar = document.createElement("div"); bar.className = "gd-bar ny-bar"; bar.setAttribute("role", "note");
    bar.innerHTML = "<b><i></i> <i></i></b><span></span>"; var ii = bar.querySelectorAll("b i"); ii[0].textContent = TEXT[0]; ii[1].textContent = TEXT[1]; bar.querySelector("span").textContent = SUB;
    var nav = document.querySelector("body > nav");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav.nextSibling); else document.body.insertBefore(bar, document.body.firstChild);
  }
  function off() { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }
  function sync() { if (want()) on(); else off(); }
  function start() { sync(); var d = B - Date.now(); if (d > 0 && d < 2147483000) setTimeout(sync, d + 50); setInterval(sync, 30000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
