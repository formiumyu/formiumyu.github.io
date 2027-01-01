/* 행사 안내 칸: 다가오는 일정 중 안내가 있는 행사를 캘린더 맨 위에 한 칸으로 보여 줘요.
   - 날짜는 한국 시간으로 세요. 행사 전엔 D-n, 행사 날엔 "오늘 1일차"처럼, 끝나면 칸이 저절로 사라져요.
   - 정보는 공식 안내에서 확인한 것만 적어요. 바뀌면 여기만 고치면 돼요. */
var EVINFO = [
 { start: "2027-01-09", end: "2027-01-10", name: "명일방주: 엔드필드 1주년 페스티벌",
   days: "27.1.9(토)~27.1.10(일)", time: "10:00~18:00, 이틀 모두",
   place: "킨텍스 제2전시장 10A홀", addr: "경기 고양시 일산서구 킨텍스로 217-60",
   ticket: "티켓링크 1일권 25,000원 (예매 수수료 1,000원 별도)",
   miu: "아델리아로 나온다.",
   ics: "assets/ics/endfield-1st-2027.ics",
   gcal: { t: "20270109T010000Z/20270109T090000Z", rr: "RRULE:FREQ=DAILY;COUNT=2" },
   way: "https://www.kintex.com/web/en/html/service/parking_transportation.do",
   info: "https://www.youtube.com/post/Ugkx9w9UCqMfJawuRUwSblnPFOleF0pU17BI",
   src: "엔드필드 공식 유튜브 안내 기준이다. 바뀔 수 있으니 가기 전에 공식 안내를 한 번 더 보면 된다." }
];
(function () {
  var box = document.getElementById("evInfo"); if (!box) return;
  var k = new Date(Date.now() + 324e5).toISOString().slice(0, 10); /* 한국 날짜 */
  var e = EVINFO.filter(function (x) { return x.end >= k; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; })[0];
  if (!e) { box.hidden = true; return; }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var dn = Math.round((Date.parse(e.start) - Date.parse(k)) / 864e5), dd;
  if (dn > 0) dd = "D-" + dn;
  else { var day = Math.round((Date.parse(k) - Date.parse(e.start)) / 864e5) + 1, last = Math.round((Date.parse(e.end) - Date.parse(e.start)) / 864e5) + 1;
    dd = "오늘 " + day + "일차" + (day === last && last > 1 ? " · 마지막 날" : ""); }
  var g = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.name) + "&dates=" + e.gcal.t +
    (e.gcal.rr ? "&recur=" + encodeURIComponent(e.gcal.rr) : "") + "&location=" + encodeURIComponent(e.place + ", " + e.addr) +
    "&details=" + encodeURIComponent(e.time + ". 미우뮤는 " + e.miu + " 공식 안내: " + e.info);
  var row = function (h, v) { return '<div class="evi-r"><dt>' + h + '</dt><dd>' + v + '</dd></div>'; };
  box.innerHTML = '<div class="evi-top"><span class="evi-k">행사 안내</span><span class="evi-dd' + (dn > 0 ? '' : ' now') + '">' + esc(dd) + '</span></div>' +
    '<h3 class="evi-h" id="evi-h">' + esc(e.name) + '</h3>' +
    '<dl class="evi-l">' + row("날짜", esc(e.days)) + row("운영 시간", esc(e.time)) +
    row("장소", esc(e.place) + '<small>' + esc(e.addr) + '</small>') + row("입장권", esc(e.ticket)) + row("미우뮤", esc(e.miu)) + '</dl>' +
    '<div class="evi-b">' +
    '<a class="evi-btn main" href="' + esc(e.ics) + '" type="text/calendar">내 캘린더에 저장</a>' +
    '<a class="evi-btn" href="' + esc(g) + '" target="_blank" rel="noopener">구글 캘린더</a>' +
    '<a class="evi-btn" href="' + esc(e.way) + '" target="_blank" rel="noopener">가는 길 (킨텍스)</a>' +
    '<a class="evi-btn" href="' + esc(e.info) + '" target="_blank" rel="noopener">공식 안내</a></div>' +
    '<p class="evi-src">' + esc(e.src) + '</p>';
  box.hidden = false;
})();
