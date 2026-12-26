/* 미우뮤 로그 알림 설정
   - vapidPublicKey: 알림용 공개 키(공개돼도 되는 값). 비어 있으면 "준비 중"으로 보이고 아무것도 저장되지 않아요.
     비밀 키(VAPID 비밀 키, service_role/secret 키)는 절대 여기 넣지 마세요. 비밀 키는 Supabase 비밀 값 칸에만 넣어요.
   - enabled: false면 홈의 "알림 받기" 칸이 안 보이고 새 신청도 안 받아요. 다시 켜려면 true로 바꿔요.
     (이미 신청한 목록과 Supabase 설정은 그대로 남아요.)
   - Supabase 주소와 publishable 키는 투표 설정(poll-config.js)의 것을 같이 써요. */
window.MIU_PUSH = {
  enabled: true,
  vapidPublicKey: "BFg4zYl0JzsL6D0GblKf6jdeRYoK3ZiZTPxnAh--3hOn2KorEXLa6qakvS2uj6HO7HwMU4uJTG0QxSiCY2F4s7E"
};
