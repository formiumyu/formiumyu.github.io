// 미우뮤로그 공통 도우미. 코스 데이터 T는 assets/cos.js (work/build_timeline.ps1이 만듦)
// T의 한 줄: [처음 입은 날, 캐릭터, 작품, 행사, 본계 글 id, [[다시 입은 날, 행사/의상, 글 id], ...]]
const BASE = "2026-12-16"; // 수집 기준일
const X = id => "https://x.com/miumyu_cosplay/status/" + id;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const md = d => { const p = d.split("-"); return (+p[1]) + "." + String(+p[2]).padStart(2, "0"); };
const ymd = d => { const p = d.split("-"); return p[0].slice(2) + "." + (+p[1]) + "." + (+p[2]); };
const wears = r => r[5].length + 1;
const baseText = () => { const p = BASE.split("-"); return `${p[0]}년 ${+p[1]}월 ${+p[2]}일 기준`; };
document.querySelectorAll("[data-base]").forEach(e => e.textContent = baseText());
