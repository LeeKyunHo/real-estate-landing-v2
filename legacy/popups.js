/* 예전에 쓰던 팝업 보관용입니다. 사이트에서 불러오지 않으며 배포에도 포함되지 않습니다.
   다시 쓰려면 해당 현장 파일의 popup에 붙여 넣고, 이미지는 legacy/images에서 public/images로 옮깁니다. */

/* 호반써밋 첨단3지구: 2026-12-19까지 사용 */
export const hobanPopup = {
  variant: "brand",
  imagePath: "/images/hoban/hero/hero-main.jpg",
  script: "Hoban Summit Cheomdan",
  logoIcon: false,
  logoSmall: "HOBAN",
  logoLines: ["SUMMIT"],
  eyebrow: "광주연구개발특구 첨단3지구 A7BL · A8BL",
  headline: "AI 도시 첨단3지구",
  headlineAccent: "호반써밋",
  headlineTail: " 805세대",
  sub: "분양가 상한제 적용 · 지금 바로 계약 가능",
  subLead: "호반써밋 첨단3지구",
  subStrong: "7BL · 8BL",
  offer: {
    label: "평당 분양가",
    amount: "1,500만 원대",
    note: "분양가 상한제 적용 · 블록·타입·층별 분양가는 상담 시 안내해 드립니다.",
  },
  chips: ["전용 84~135㎡", "총 11개동", "광주 북구 첨단3지구"],
  note: "이미지는 CG로 실제와 다를 수 있으며, 주변 개발계획은 관계기관 사정에 따라 변경될 수 있습니다.",
};

/* 제일풍경채 첨단3지구 A6BL: 2026-12-19까지 사용 */
export const pungkyungchaePopup = {
  variant: "event",
  kicker: "방문고객",
  title: "선착순 이벤트",
  rows: [
    { iconPath: "/images/pungkyungchae/event/icon-calendar.png", label: "기간", value: "2026.12.11(금) ~ 소진 시까지" },
    { iconPath: "/images/pungkyungchae/event/icon-people.png", label: "대상", value: "방문예약 접수 후 방문고객 (선착순 50팀)" },
    { iconPath: "/images/pungkyungchae/event/icon-gift.png", label: "혜택", value: "3단 우산 + 타월세트", gold: true },
  ],
  giftImage: "/images/pungkyungchae/event/gift.jpg",
  giftAlt: "3단 우산과 타월세트",
  note: "사은품은 소진 시 종료되며 구성은 변경될 수 있습니다. 자세한 내용은 문의해 주세요.",
};
