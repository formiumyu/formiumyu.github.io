// 미우뮤로그 공통 도우미. 코스 데이터 T는 assets/cos.js (work/build_timeline.ps1이 만듦)
// T의 한 줄: [처음 입은 날, 캐릭터, 작품, 행사, 본계 글 id, [[다시 입은 날, 행사/의상, 글 id], ...]]
const BASE = "2026-12-23"; // 수집 기준일
const X = id => /^https:/.test(id) ? id : "https://x.com/miumyu_cosplay/status/" + id; // 본계 글 id, 또는 다른 계정 글의 전체 주소
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const md = d => { const p = d.split("-"); return (+p[1]) + "." + String(+p[2]).padStart(2, "0"); };
const ymd = d => { const p = d.split("-"); return p[0].slice(2) + "." + (+p[1]) + "." + (+p[2]); };
// 하루짜리 날짜는 26.12.29, 이틀 이상은 12월 4~6 (달이 바뀌면 1월 31~2월 1)
const drange = (a, b) => { if (!b || a === b) return ymd(a); const p = a.split("-"), q = b.split("-"); return p[1] === q[1] ? `${+p[1]}월 ${+p[2]}~${+q[2]}` : `${+p[1]}월 ${+p[2]}~${+q[1]}월 ${+q[2]}`; };
const wears = r => r[5].length + 1;
const baseText = () => { const p = BASE.split("-"); return `${p[0]}년 ${+p[1]}월 ${+p[2]}일 기준`; };
document.querySelectorAll("[data-base]").forEach(e => e.textContent = baseText());
// X 글에 사진이 없는 링크 옆에 "사진링크 없음"을 붙여요. (2026-12-16 비공개 저장소 x_main.json과 대조한 24개)
const NP = new Set(["1946802425899434490","1976854322769281444","1925765172250960175"]);
// 처음 입은 날 글에 사진이 없으면(사진링크 없음) 사진이 있는 다른 날 글로 연결 (홈 목록·타임라인 이름)
const pid = r => [r[4], ...r[5].map(w => w[2])].find(i => i && !NP.has(String(i).split("/status/").pop())) || r[4];
const altPh = r => { const id = pid(r); if (id === r[4]) return ""; const w = r[5].find(x => x[2] === id); return w ? `<span class="altph" title="처음 입은 날 글에는 사진 링크가 없어서, 다시 입은 날의 사진 글로 연결했어요">사진은 ${ymd(w[0])}</span>` : ""; };
const markNP = root => (root.querySelectorAll ? root : document).querySelectorAll('a[href*="/status/"]').forEach(a => {
  const id = a.getAttribute("href").split("/status/")[1]; if (!id || !NP.has(id.split(/[?#]/)[0])) return;
  const n = a.nextElementSibling; if (n && n.classList.contains("np")) return;
  const s = document.createElement("span"); s.className = "np"; s.textContent = "사진링크 없음"; s.title = "이 X 글에는 사진이 없어요";
  a.after(s);
});
new MutationObserver(() => markNP(document)).observe(document.documentElement, {childList: true, subtree: true});
document.addEventListener("DOMContentLoaded", () => markNP(document));

// 날짜 미상(결측): 행사는 확인됐지만 며칠째 입었는지 모르는 착용 (정렬용 날짜|캐릭터)
const UNK = new Set([]); // 플래툰 2026은 11/28 AN-94, 11/29 신데렐라로 확인해서 비움
const isUnk = (d, cs) => cs.length > 0 && cs.every(c => UNK.has(d + "|" + c));
const unkD = `<span class="unk" title="플래툰 컨벤션(11.28~29) 중 어느 날 입었는지 확인되지 않아 날짜를 비워 뒀어요">날짜 미상</span>`;

// 수정요망: 날짜를 본인이 직접 쓴 글이 없어 다른 글로 짐작한 착용 (날짜|캐릭터 → 이유)
const CHK = new Map([["2023-11-19|디젤","본인이 입은 날짜를 직접 쓴 글은 없어요. 11월 19일 본계 글과 사진작가 지스타 디젤 사진 글로 짐작했어요."]]);
const chkM = (d, c) => CHK.has(d + "|" + c) ? `<span class="chk" title="${esc(CHK.get(d + "|" + c))}">⚠ 수정요망</span>` : "";

// 한 행사에 여러 벌: 같은 글이면 링크 하나, 글이 다르면 캐릭터마다 링크
function evLinks(cs) {
  const g = [];
  cs.forEach(c => {
    const same = c.id && g.find(x => x.id === c.id);
    if (same) same.n.push(c.c); else g.push({ id: c.id, n: [c.c], d: c.d });
  });
  return g.map(x => (x.id ? `<a href="${X(x.id)}" target="_blank" rel="noopener">${esc(x.n.join(" · "))}</a>` : esc(x.n.join(" · "))) + x.n.map(n => chkM(x.d || "", n)).join("")).join(" · ");
}
