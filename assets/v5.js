/* 미우뮤 로그 v5: 스크롤하면 구역이 아래에서 떠오르게 해요. 움직임 줄이기 설정이면 아무것도 하지 않아요. */
(function(){
 if(!('IntersectionObserver' in window))return;
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var sel=['h2.ttl','h2.ttl+.lead','header.page>*','.nums>div','.games','.chars-h','.chars','#log .lstats>div','#log .lgo>a','#log .ltwo','#log .lbars','#official .stl','#sns .sns','section.blk>*:not(h2.ttl)','#tl>section'].join(',');
 function run(){
  var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('nav')&&!e.classList.contains('rv')});
  if(!els.length)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
  var last=null,k=0;
  els.forEach(function(e){
   if(e.parentNode===last)k++;else{k=0;last=e.parentNode}
   e.style.transitionDelay=Math.min(k,5)*70+'ms';
   e.classList.add('rv');io.observe(e);
  });
  document.documentElement.classList.add('rv');
  window.addEventListener('beforeprint',function(){els.forEach(function(e){e.classList.add('in')})});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* v6: 현재 위치 표시(홈 › 페이지)와 맨 위로 버튼. 내용은 바꾸지 않아요. */
(function(){
 function run(){
  var cur=document.querySelector('nav.top .links a[aria-current=page]'), h=document.querySelector('header.page');
  if(cur&&h&&!h.querySelector('.crumb')){
   var home=document.querySelector('nav.top .logo');
   var c=document.createElement('nav');c.className='crumb';c.setAttribute('aria-label','현재 위치');
   c.innerHTML='<a></a><span class="sep" aria-hidden="true">›</span><span aria-current="page"></span>';
   c.firstChild.href=home?home.getAttribute('href'):'../index.html';c.firstChild.textContent='홈';
   c.lastChild.textContent=cur.classList.contains('nav-login')?'내 정보':cur.textContent.trim();
   h.insertBefore(c,h.firstChild);
  }
  if(!document.querySelector('.totop')){
   var b=document.createElement('a');b.className='totop';b.href='#';b.setAttribute('aria-label','맨 위로');b.textContent='↑';
   b.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
   document.body.appendChild(b);
   var f=function(){b.classList.toggle('on',window.scrollY>600)};window.addEventListener('scroll',f,{passive:true});f();
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* 메뉴 "로그인" 버튼: 로그인돼 있으면 "내 정보"로 보여 주고, 누르면 지금 보던 주소를 기억(로그인 뒤 돌아오기용, 사이트 안 주소만, 서버로 안 보냄) */
(function(){var a=document.querySelector("nav .links a.nav-login");if(!a)return;var on=false;
try{var s=JSON.parse(localStorage.getItem("miumyu-gb-auth")||"null");on=!!(s&&(s.refresh_token||(s.currentSession&&s.currentSession.refresh_token)))}catch(e){}
a.textContent=on?"내 정보":"로그인";
a.addEventListener("click",function(){try{if(!/\/archive\/account\.html$/.test(location.pathname))sessionStorage.setItem("miumyu-login-back",location.pathname+location.search+location.hash)}catch(e){}});})();
