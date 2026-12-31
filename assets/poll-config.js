/* 올해 최애 코스 투표 설정
   - url·key가 비어 있으면 "준비 중"으로 보이고, 눌러도 아무것도 저장되지 않아요.
   - key 칸에 Supabase의 publishable 키를 넣으면 바로 동작해요.
     (publishable 키는 공개돼도 되는 키예요. secret·service_role 키는 절대 넣지 마세요.)
   - 선택지는 홈의 "올해 입은 코스" 목록(44벌)에서 자동으로 가져와요. 따로 적을 필요 없어요.
   - 해가 바뀌면 year만 바꾸면 기록이 해마다 따로 쌓여요. */
window.MIU_POLL = {
  url: "https://bkjnpgzyyqvjqqkxedxd.supabase.co",
  key: "sb_publishable_6R_Oeau4Il014DJqIDQsMQ_CHZ4yo_1",            // 여기에 Supabase의 publishable 키(sb_publishable_로 시작)를 붙여 넣어요
  year: 2026,
  question: "2026년 최애 코스는?",
  top: 5,             // 결과에 보여 줄 순위 수
  showResult: false,  // 연말에 true로 바꾸면 투표를 닫고 모두에게 TOP 결과를 보여 줘요
  note: "한 브라우저에서 한 번만 투표할 수 있어요."
};
