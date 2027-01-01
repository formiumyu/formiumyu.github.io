/* 미우뮤 로그 방명록 설정
   - enabled: true로 바꾸면 방명록이 열려요. false면 "준비 중"으로 보여요.
     켜기 전에 Supabase에서 guestbook_supabase.sql Run, 구글 로그인 설정을 먼저 끝내요.
   - policyVer: 개인정보 안내문 버전(바꾸면 가입할 때 이 값이 동의 기록에 남아요)
   - Supabase 주소와 publishable 키는 투표 설정(poll-config.js)의 것을 같이 써요.
     비밀 키(service_role/secret, 구글 Client Secret)는 절대 여기 넣지 마세요. */
window.MIU_GB = {
  enabled: true,
  policyVer: "2026-12-27"
};
