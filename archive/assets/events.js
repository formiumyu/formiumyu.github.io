// 코스 데이터 T에서 행사 목록 만들기.
// 처음 입은 줄의 행사 칸 + 다시 입은 기록 중 행사 이름으로 보이는 것(아래 낱말이 든 것)만 씀.
// "체육복", "수영복", "사복" 같은 의상 메모는 행사가 아니라서 뺌. 광고 촬영도 뺌.
const EV_WORD = /코믹월드|코코페|AGF|지스타|페스|팝콘|플레이엑스포|부천|호요|상하이|베이징|IJOY|INZONE|acosta|COSCON|서울콘|띵조|마텐데|마치텐시|팝업|컨벤션|Frontier|축제|카페|퀴즈쇼|공식방송|바캉스|용산|네코비무|퍼레이드|코스트릿|롯데월드|에버랜드|몰루제|블리전|원더페스티벌|콜라보|시민의 날|어린이날|세빛섬|퍼레이드|이벤트|카니발|스토어|염야성연|파티/;
// 코스 없이 다녀온 행사 (사용자가 알려 준 것만)
const EXTRA_EV = [["2026-12-13", "일러스타 파티 (놀러갔음!)"]];
function eventList() {
  const map = new Map();
  const add = (d, e, c, id) => {
    if (!e || /광고/.test(e) || !EV_WORD.test(e)) return;
    const name = e.replace(/\s*\((?:[^)]*ver|수영복|에반게리온 콜라보)\)$/, "");
    const k = d + "|" + name;
    if (!map.has(k)) map.set(k, { d, e: name, cs: [] });
    map.get(k).cs.push({ c, id });
  };
  T.forEach(r => {
    add(r[0], r[3], r[1], r[4]);
    r[5].forEach(w => add(w[0], w[1], r[1], w[2]));
  });
  EXTRA_EV.forEach(([d, e]) => {
    const k = d + "|" + e;
    if (!map.has(k)) map.set(k, { d, e, cs: [] });
  });
  // 같은 이름의 행사가 3일 안에 이어지면 하나로 합침 (예: 서코 토·일)
  // 팝업은 기간이 길어서 7일 안이면 합침 (예: DJMAX 팝업 7/4·7/11)
  const out = [];
  [...map.values()].sort((a, b) => a.d.localeCompare(b.d)).forEach(v => {
    const prev = [...out].reverse().find(o => o.e === v.e);
    if (prev && (Date.parse(v.d) - Date.parse(prev.d2)) / 864e5 <= (/팝업/.test(v.e) ? 7 : 3)) {
      prev.d2 = v.d; prev.cs.push(...v.cs);
    } else out.push({ d: v.d, d2: v.d, e: v.e, cs: v.cs });
  });
  return out;
}
