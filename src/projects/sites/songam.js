import { defaultContact } from "../common.js";

/*
  송암공원 중흥S-클래스 SK VIEW 현장 데이터
  기존 송암공원 랜딩페이지 원본 이미지(11장)를 현재 멀티사이트 구조로 복구·고도화
*/

const IMG = "/images/songam";

const site = {
  id: "songam",
  status: "open",
  name: "송암공원 중흥S-클래스 SK VIEW",

  meta: {
    title: "송암공원 중흥S-클래스 SK VIEW | 모델하우스 방문예약",
    description:
      "광주 남구 송암공원 중흥S-클래스 SK VIEW 1,575세대 대단지 · 민간공원 특례사업 초품아 단지 모델하우스 방문예약 안내",
    image: `${IMG}/hero/hero-main.jpg`,
  },

  card: {
    location: "광주 남구 효천·송암공원 민간공원 특례사업",
    highlight: "1,575세대 대단지 초품아",
    note: "전용 84㎡ · 108㎡",
    facts: ["총 1,575세대", "송암근린공원 품은 숲세권"],
    imagePath: `${IMG}/hero/hero-main.jpg`,
  },

  theme: {
    "--color-primary": "#2f5d50",
    "--color-primary-hover": "#23483e",
  },

  contact: defaultContact,
  header: {
    logoText: "송암공원 중흥 SK뷰",
    logoSub: "1,575세대",
  },

  hero: {
    eyebrow: "광주 남구 민간공원 특례사업 유일의 초품아 대단지",
    headlineAccent: "송암공원 중흥 SK뷰",
    headlineSub: "약 37만㎡ 송암근린공원을 품은 1,575세대 랜드마크",
    ribbons: [
      "단지 바로 옆 초등학교 설립 계획 · 안심 초품아",
      "전용 84㎡ · 108㎡ 선호도 높은 중대형 대단지",
    ],
    footnote: "（중흥토건 · SK에코플랜트 컨소시엄 · 모델하우스 방문예약 접수 중）",
    buttonText: "방문예약 상담신청",
    imagePath: `${IMG}/hero/hero-main.jpg`,
  },

  sections: [
    {
      type: "overview",
      sectionId: "overview",
      menuLabel: "사업안내",
      engTitle: "BUSINESS OVERVIEW",
      sectionTitle: "사업안내",
      headline: "남구 효천·진월·봉선과 서구 풍암·금호를 잇는\n1,575세대 공원 특례 대단지",
      imagePath: `${IMG}/complex/complex-layout.jpg`,
      imageAlt: "송암공원 중흥S-클래스 SK VIEW 단지 배치도",
      specs: [
        { label: "단지명", value: "송암공원 중흥S-클래스 SK VIEW" },
        { label: "위치", value: "광주광역시 남구 송하동 일원 (송암근린공원 민간공원 특례사업)" },
        { label: "총 세대수", value: "총 1,575세대 (84㎡A 591 · 84㎡B 419 · 84㎡C 196 · 108㎡ 369)" },
        { label: "교육환경", value: "단지 바로 옆 초등학교(계획) · 효천·진월·봉선동 학원가 인접" },
        { label: "교통환경", value: "서문대로 · 송암IC · 효덕IC · 제2순환도로 · 효천역 쾌속 교통망" },
        { label: "자연환경", value: "약 37만㎡ 송암근린공원(생태학습장·야영장 등) 인접 숲세권" },
      ],
    },
    {
      type: "images",
      sectionId: "location",
      menuLabel: "입지환경",
      altBg: true,
      engTitle: "LOCATION & PREMIUM",
      sectionTitle: "입지환경",
      headlineLine1: "남구 효천·진월·봉선부터 서구 풍암·금호까지",
      headlineHighlight: "민간공원 특례사업 유일의 초품아 중심 입지",
      sectionDescription:
        "공원, 교육, 교통, 생활 인프라를 한눈에 확인하실 수 있습니다.",
      items: [
        {
          title: "입지 개요",
          highlight: "초품아 · 송암근린공원",
          description:
            "광역 입지와 서문대로·송암IC·효덕IC·제2순환도로 및 송암근린공원 생활 환경을 한눈에 확인할 수 있습니다.",
          imagePath: `${IMG}/location/location-overview.jpg`,
        },
        {
          title: "프리미엄 환경 1",
          highlight: "교육·문화 인프라",
          description:
            "공원, 교육, 문화 인프라를 중심으로 송암공원 중흥 SK뷰의 입지 가치를 확인할 수 있습니다.",
          imagePath: `${IMG}/location/location-premium.jpg`,
        },
        {
          title: "프리미엄 환경 2",
          highlight: "생활·미래 비전",
          description:
            "송암산단 도시재생 혁신지구와 효천역 디지털 콘텐츠밸트 등 지역 개발 비전을 확인하세요.",
          imagePath: `${IMG}/location/location-premium-2.jpg`,
        },
      ],
    },
    {
      type: "images",
      sectionId: "complex",
      menuLabel: "단지안내",
      engTitle: "COMPLEX & COMMUNITY",
      sectionTitle: "단지안내",
      sectionDescription:
        "단지 배치와 입주민을 위한 품격 있는 커뮤니티·부대시설 구성을 확인하실 수 있습니다.",
      items: [
        {
          title: "단지 배치도",
          highlight: "남향 위주 쾌적 배치",
          description:
            "채광과 통풍을 극대화한 단지의 전반적인 동 배치와 조경 계획을 확인하실 수 있습니다.",
          imagePath: `${IMG}/complex/complex-layout.jpg`,
        },
        {
          title: "커뮤니티 안내",
          highlight: "입주민 전용 공간",
          description:
            "입주민의 건강한 여가와 편의를 위한 다채로운 커뮤니티 공간 구성을 확인하실 수 있습니다.",
          imagePath: `${IMG}/complex/complex-community.jpg`,
        },
        {
          title: "부대시설 안내",
          highlight: "생활 편의 특화",
          description:
            "단지 내 주요 부대시설과 세부 공간 계획을 살펴보실 수 있습니다.",
          imagePath: `${IMG}/complex/complex-facility.jpg`,
        },
      ],
    },
    {
      type: "tabs",
      sectionId: "floor_plan",
      menuLabel: "평면안내",
      altBg: true,
      engTitle: "UNIT FLOOR PLAN",
      sectionTitle: "평면안내",
      sectionDescription:
        "선호도 높은 전용 84㎡ A·B·C 타입부터 여유로운 108㎡ 대형 평형까지 공간 구성을 확인하세요.",
      tabs: [
        {
          id: "84a",
          label: "84㎡A (591세대)",
          shortLabel: "84㎡A",
          badge: "591세대 · 4Bay 판상형",
          accentColor: "#5b1c5a",
          summary: [
            { title: "전용면적", value: "84.9499㎡ (25.70평)" },
            { title: "공급면적", value: "109.6795㎡ (33.18평)" },
            { title: "특징", value: "4Bay 판상형 · 팬트리 · 드레스룸 창호" },
          ],
          imagePath: `${IMG}/floorplan/floorplan.jpg`,
          imageAlt: "송암공원 중흥 SK뷰 84㎡A 평면도",
        },
        {
          id: "84b",
          label: "84㎡B (419세대)",
          shortLabel: "84㎡B",
          badge: "419세대 · 3면 개방 타워형",
          accentColor: "#6d285d",
          summary: [
            { title: "전용면적", value: "84.8803㎡ (25.68평)" },
            { title: "공급면적", value: "113.2471㎡ (34.26평)" },
            { title: "특징", value: "3면 창 거실 조망 · 안방 알파룸(옵션)" },
          ],
          imagePath: `${IMG}/floorplan/floorplan-2.jpg`,
          imageAlt: "송암공원 중흥 SK뷰 84㎡B 평면도",
        },
        {
          id: "84c",
          label: "84㎡C (196세대)",
          shortLabel: "84㎡C",
          badge: "196세대 · 3면 발코니 특화",
          accentColor: "#2f5d50",
          summary: [
            { title: "전용면적", value: "84.9831㎡ (25.71평)" },
            { title: "공급면적", value: "111.0238㎡ (33.58평)" },
            { title: "특징", value: "2면 창호 거실 · 알파룸(옵션) · 넉넉한 서비스면적" },
          ],
          imagePath: `${IMG}/floorplan/floorplan-3.jpg`,
          imageAlt: "송암공원 중흥 SK뷰 84㎡C 평면도",
        },
        {
          id: "108",
          label: "108㎡ (369세대)",
          shortLabel: "108㎡",
          badge: "369세대 · 4Bay 대형 판상형",
          accentColor: "#1f3a52",
          summary: [
            { title: "전용면적", value: "108.5276㎡ (32.83평)" },
            { title: "공급면적", value: "138.6611㎡ (41.94평)" },
            { title: "특징", value: "4Bay 대형 판상형 · 대형 다이닝 · 확장형 드레스룸" },
          ],
          imagePath: `${IMG}/floorplan/floorplan-4.jpg`,
          imageAlt: "송암공원 중흥 SK뷰 108㎡ 평면도",
        },
      ],
    },
  ],

  popup: {
    title: "🎁 방문예약 이벤트",
    keyword: "팝업 보고 왔어요",
    reward: "스타벅스 커피 쿠폰을 드립니다.",
  },

  reservation: {
    hours: "매일 10:00 ~ 18:00",
    messagePlaceholder: "관심 타입(84㎡A·B·C / 108㎡)이나 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "© 2026 송암공원 중흥S-클래스 SK VIEW. All rights reserved.",
    notices: [
      "사업지: 광주광역시 남구 송하동 일원 (송암근린공원 민간공원 특례사업)",
      "본 사이트의 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.",
      "마감재·조경·단지 시설 및 주변 개발계획은 인허가 및 관계기관 사정에 따라 변경될 수 있으니 계약 전 입주자모집공고를 확인하시기 바랍니다.",
    ],
  },
};

export default site;
