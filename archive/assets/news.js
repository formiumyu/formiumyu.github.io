// 홈 "새소식" 창: 맨 위가 최신. 새 소식은 배열 맨 앞에 한 줄 덩어리로 넣으면 돼요.
// [날짜(YYYY-MM-DD), 제목, 설명(한두 줄), [[링크 이름, 원문 주소], ...], (사진은 넣고 싶을 때만) {img, w, h, alt, href, credit}]
// 본인 글이나 공식 안내에 나온 사실만 적고, 원문 링크를 꼭 달아요. 6개가 넘으면 나머지는 "지난 소식 더 보기"로 접혀요.
const NEWS=[
 ["2027-01-01","엔드필드 1주년 페스티벌은 아델리아","1월 9~10일 일산 KINTEX에서 열리는 명일방주: 엔드필드 1주년 페스티벌에 아델리아로 나온다고 인스타그램 공지방에 알렸다.",[["인스타그램","https://www.instagram.com/miumyu_cosplay/"],["코스커넥트 안내","https://x.com/Cosconnect_sns/status/2135749653249560649"]]],
 ["2026-12-31","인스타 팔로워 10만 달성","미우뮤 인스타그램 팔로워가 10만 명을 넘었다. 첫 코미케를 마친 날이자 2026년의 마지막 날이다. (압도적 축하를 보내시오)",[["인스타그램","https://www.instagram.com/miumyu_cosplay/"]]],
 ["2026-12-31","코미케 3일차, 카마로 마무리","마지막 날은 FGO 카마로 참가했다. 인생 첫 코미케였고, 날이 몹시 추웠다고 한다. 찍어 주신 분들께 감사 인사도 남겼다. 다음 행사는 아마 2월 이케부쿠로 아코스타다. 블리치 페스도 보러 일본에 또 간다고 한다. (역시 블리치 좋아 여성)", [["마감 글","https://x.com/miumyu_cosplay/status/2138511614634852767"],["감사 글","https://x.com/miumyu_cosplay/status/2138553429253615678"],["다음 행사 글","https://x.com/miumyu_cosplay/status/2138559268676936118"]]],
 ["2026-12-30","블리치 보러 놀러감!","오늘은 블리치 보러 놀러감!(블리치 좋아 여성)",[]],
 ["2026-12-29","코미케 1일차 일찍 마침","산드로네로 참가하고 일찍 마쳤다. 2일차는 쉬었고, 31일에 카마로 다시 참가했다. (아프지 마세요)",
  [["본계 글","https://x.com/miumyu_cosplay/status/2137824664814809109"],["부계 글","https://x.com/miumyu_3rd/status/2137848986069512215"],["찍은 분 사진","https://x.com/somchy_/status/2137847116785684663"]]],
 ["2026-12-28","코미케 참가하러 일본 도착","12월 28일 일본에 가서 도쿄 빅사이트에서 코미케 티켓 교환까지 마침. 12월 29일 1일차는 원신 산드로네로 참가함.",
  [["부계 글","https://x.com/miumyu_3rd/status/2137427070766694606"],["본계 글","https://x.com/miumyu_cosplay/status/2137454043534660017"]]],
 ["2026-12-25","미우뮤 연말 굿즈 선주문 안내","12월 26일 낮 12시부터 1월 8일 낮 12시까지 2주 동안 선주문을 받고, 1월 말부터 차례로 보냄. 포토북·키링·후드 집업·핫피 등이 있고, 핫피는 오버사이즈라 사실상 프리사이즈임. 지금도 판매 중이고, 선착순 선물만 끝나고 나머지는 아직 재고 있음. 세트는 한정 수량이고 주문이 많으면 일찍 마감될 수 있음. (물량 많이 풀어주셔서 감사합니다❤️)",
  [["굿즈 공지 글","https://x.com/miumyu_cosplay/status/2136359286725029929"],["핫피 사이즈 글","https://x.com/miumyu_cosplay/status/2136361819442942323"]],
  {img:"archive/img/news-goods-s.webp",w:1484,h:560,alt:"미우뮤 연말 굿즈 안내 그림 5장: 포토북·키링·장패드·체키바인더·핫피·티셔츠·후드 집업·세트 가격, 5만·10만·30만 원 특전",href:"archive/img/news-goods.webp",credit:"사진 미우뮤 @miumyu_cosplay · 누르면 크게 보여요"}],
 ["2026-12-23","엔드필드 1주년 페스티벌 이틀 참가","2027년 1월 9~10일 일산 KINTEX 제2전시장 10A홀에서 열리는 명일방주: 엔드필드 1주년 페스티벌에 코스플레이어 7명 중 한 명으로 이틀 모두 참가함.",
  [["본계 글","https://x.com/miumyu_cosplay/status/2135750796444930468"],["코스커넥트 안내","https://x.com/Cosconnect_sns/status/2135749653249560649"]]],
 ["2026-12-21","코미케 C109 코스 정해짐","12월 29일 1일차는 산드로네, 12월 31일 3일차는 카마(FGO) 코스. 2일차는 아직 미정.",
  [["본계 글","https://x.com/miumyu_cosplay/status/2134965951150051791"]]]
];
(function(){
 var box=document.getElementById("newsList");if(!box)return;
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function d(s){var p=s.split("-");return p[0].slice(2)+"."+(+p[1])+"."+(+p[2]);}
 function item(n,i){
  var ph=n[4]&&n[4].img?n[4]:null;
  return '<li class="nw'+(i===0?" new":"")+(ph?" has-ph":"")+'"><div class="nw-t"><p class="nw-k"><time datetime="'+esc(n[0])+'">'+d(n[0])+'</time>'+(i===0?'<b>NEW</b>':'')+'</p>'+
   '<h3>'+esc(n[1])+'</h3><p class="nw-s">'+esc(n[2])+'</p>'+
   (n[3]&&n[3].length?'<p class="nw-l">'+n[3].map(function(l){return '<a href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>';}).join("")+'</p>':'')+'</div>'+
   (ph?'<figure class="nw-ph"><a href="'+esc(ph.href)+'" target="_blank" rel="noopener" class="nw-pa"><img src="'+esc(ph.img)+'" width="'+(+ph.w)+'" height="'+(+ph.h)+'" alt="'+esc(ph.alt)+'" loading="lazy" decoding="async"></a><figcaption>'+esc(ph.credit)+'</figcaption></figure>':'')+'</li>';
 }
 var top=NEWS.slice(0,6),rest=NEWS.slice(6);
 box.innerHTML='<ol class="nw-list">'+top.map(item).join("")+'</ol>'+
  (rest.length?'<details class="nw-more"><summary>지난 소식 더 보기 ('+rest.length+'개)</summary><ol class="nw-list">'+rest.map(function(n,i){return item(n,i+4);}).join("")+'</ol></details>':'');
})();
