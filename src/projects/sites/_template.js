/*
  새 현장 양식. 이 파일을 <id>.js로 복사해 내용을 채우고 ../index.js에 등록합니다.
  비어 있는 항목이나 없는 사진이 있으면 빌드가 멈추고 알려줍니다.
*/
import { defaultContact } from "../common.js";

const IMG = "/images/NEW-ID"; // public/images/<id> 폴더

const site = {
  id: "new-id", // 주소가 됩니다: /new-id/ (광고에 쓴 뒤에는 바꾸지 않기)
  status: "open", // "open" 안내 중, "closed" 종료
  name: "", // 예약 메일에 표시할 현장명

  // 검색 결과와 카카오톡 공유 미리보기
  meta: { title: "", description: "", image: `${IMG}/og.jpg` },

  // 첫 화면 카드
  card: { location: "", highlight: "", note: "", facts: [""], imagePath: `${IMG}/card.jpg` },

  // 색상 (선택). 쓸 수 있는 이름은 App.css 맨 위 참고
  theme: { "--color-primary": "#a8644b" },

  contact: defaultContact, // 번호가 다르면 { ...defaultContact, phone: "", phoneHref: "tel:" }
  header: { logoText: "", logoSub: "" },

  hero: {
    eyebrow: "",
    headlineAccent: "",
    headlineSub: "",
    ribbons: ["", ""],
    footnote: "",
    buttonText: "방문예약 상담신청",
    imagePath: `${IMG}/hero.jpg`,
  },

  // 적은 순서대로 화면에 나옵니다. 필요 없는 섹션은 지우면 됩니다.
  // menuLabel이 있으면 상단 메뉴에 자동으로 추가됩니다.
  sections: [
    {
      type: "overview", // 대표 사진 + 요약표
      sectionId: "overview",
      menuLabel: "사업안내",
      engTitle: "OVERVIEW",
      sectionTitle: "사업안내",
      headline: "",
      imagePath: `${IMG}/overview.jpg`,
      imageAlt: "",
      specs: [{ label: "단지명", value: "" }],
    },
    {
      type: "video", // 쇼츠 영상 (세로)
      sectionId: "video",
      menuLabel: "영상",
      altBg: true,
      engTitle: "VIDEO",
      sectionTitle: "영상으로 보기",
      items: [{ title: "", src: "/videos/NEW-ID/60.mp4", poster: `${IMG}/poster.jpg` }],
    },
    {
      type: "images", // 큰 사진 + 설명 (imagePath를 빼면 글만 표시)
      sectionId: "location",
      menuLabel: "입지환경",
      engTitle: "LOCATION",
      sectionTitle: "입지환경",
      sectionDescription: "",
      items: [{ title: "", highlight: "", description: "", note: "", imagePath: `${IMG}/map.jpg` }],
    },
    {
      type: "cards", // 2열 사진 카드
      sectionId: "premium",
      menuLabel: "프리미엄",
      altBg: true,
      engTitle: "PREMIUM",
      sectionTitle: "프리미엄",
      headline: "",
      items: [{ badge: "", title: "", emphasis: "", description: "", imagePath: `${IMG}/premium.jpg` }],
    },
    {
      type: "tabs", // 평형별 탭
      sectionId: "floor_plan",
      menuLabel: "타입안내",
      engTitle: "UNIT PLAN",
      sectionTitle: "타입안내",
      sectionDescription: "",
      tabs: [
        {
          id: "84",
          label: "84㎡",
          shortLabel: "84㎡",
          badge: "",
          accentColor: "#2e4a7d",
          summary: [{ title: "전용면적", value: "" }],
          images: [{ src: `${IMG}/plan-84.jpg`, alt: "", caption: "" }],
        },
      ],
    },
  ],

  // popup: { title: "", keyword: "", reward: "" }, // 이벤트가 있을 때만
  reservation: {
    surveyName: "현장 짧은 이름", // 설문 질문에 들어가는 이름. Meta 광고 양식과 같게 씁니다.
    // hours: "매일 10:00 ~ 18:00",
    messagePlaceholder: "관심 타입이나 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "",
    notices: ["본 사이트의 CG와 이미지는 이해를 돕기 위한 것으로 실제와 다를 수 있습니다."],
  },
};

export default site;
