/*
  예약 폼 맨 앞의 설문. Meta 광고 양식과 질문·답변을 똑같이 써야 신청을 답변별로 비교할 수 있습니다.
  화면(ContactSection)과 메일 발송(api/reservation.js)이 이 목록을 함께 씁니다.
  askDate: 방문일과 시간을 이어서 물을지 여부
*/
export const visitTimings = [
  { id: "today-tomorrow", label: "오늘이나 내일 갈 수 있어요", askDate: true },
  { id: "this-week", label: "이번 주 안에 갈게요", askDate: true },
  { id: "undecided", label: "일정 보고 정할게요", askDate: false },
  { id: "call-first", label: "📞 먼저 전화로 안내받을게요", askDate: false },
];

export const findVisitTiming = (id) => visitTimings.find((timing) => timing.id === id);

export const surveyQuestion = (shortName) => `🏡 ${shortName} 모델하우스 편하게 둘러보세요! 언제가 좋으세요?`;
