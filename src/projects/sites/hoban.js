import { defaultContact } from "../common.js";

/* 
  호반써밋 첨단3지구 랜딩페이지 콘텐츠 데이터
  diling.kr/jeil-a6 벤치마킹 구조에 맞춘 섹션별 데이터 구성
*/

const heroContent = {
  eyebrow: "첨단3지구 호반써밋 A7BL · A8BL",
  headlineAccent: "평당 1,500만 원대",
  headlineSub: "광주 마지막 분양가 상한제 아파트",
  ribbons: [
    "삼성전자·앰코 3조 2,400억 투자 수혜",
    "산업단지 특별공급 · 청약통장 없이 신청 가능",
  ],
  footnote: "（7BL 356세대 · 8BL 449세대 총 805세대 선착순 방문예약）",
  buttonText: "방문예약 상담신청",
  imagePath: "/images/hoban/hero/hero-main.jpg",
};

/* 1. 사업안내 (#overview) */
const overviewContent = {
  sectionId: "overview",
  engTitle: "BUSINESS OVERVIEW",
  sectionTitle: "사업안내",
  headline: "국가 AI 집적단지와 함께 완성되는\n총 805세대 호반써밋 대단지",
  imagePath: "/images/hoban/location/facility-map.jpg",
  imageAlt: "호반써밋 첨단3지구 주요시설 현황 및 조감도",
  specs: [
    { label: "단지명", value: "호반써밋 첨단3지구 (A7BL · A8BL)" },
    { label: "위치", value: "광주연구개발특구 첨단3지구 내 A7BL, A8BL" },
    { label: "총 세대수", value: "총 805세대 (7BL 356세대 / 8BL 449세대)" },
    { label: "공급 타입", value: "7BL: 84㎡ A·B / 8BL: 117㎡ A·B · 135㎡" },
    { label: "주차 대수", value: "7BL 535대(세대당 1.50대) · 8BL 735대(세대당 1.64대)" },
    { label: "핵심 혜택", value: "분양가 상한제 적용 · 전국청약 · 산단 특별공급" },
  ],
};

/* 2. 입지환경 (#location) */
const locationContent = {
  sectionId: "location",
  engTitle: "LOCATION & VISION",
  sectionTitle: "입지환경",
  headlineLine1: "삼성전자·앰코 3조 투자와 AI 집적단지",
  headlineHighlight: "광주의 미래가 모이는 첨단3지구 핵심 입지",
  sectionDescription:
    "광역 도로망과 지하철 2호선(예정), AI 영재고와 의료 클러스터까지 갖춘 자족형 첨단 신도시입니다.",
  items: [
    {
      title: "첨단3지구 입지 브로슈어",
      highlight: "마지막 분양가 상한제",
      description:
        "7BL(84㎡) · 8BL(117·135㎡) 핵심 입지와 주변 산업·교육·생활 인프라를 한눈에 확인하세요.",
      imagePath: "/images/hoban/location/location-brochure.jpg",
    },
    {
      title: "위성 입지 & 광역 접근성",
      highlight: "상무~첨단산단 직결",
      description:
        "상무지구~첨단산단 도로 개설 및 지하철 2호선(예정)으로 더욱 빨라지는 쾌속 교통망을 누립니다.",
      imagePath: "/images/hoban/location/satellite-map.jpg",
    },
    {
      title: "사통팔달 교통 여건",
      highlight: "호남고속도로·빛고을대로",
      description:
        "광주 도심과 인근 산업단지를 빠르게 잇는 핵심 광역 교통축에 자리하고 있습니다.",
      imagePath: "/images/hoban/location/traffic-plan.jpg",
    },
    {
      title: "삼성전자·앰코 3조 2,400억 투자 수혜",
      highlight: "직주근접 배후수요",
      layout: "compact",
      description:
        "대기업 및 글로벌 반도체·공조 산업 대규모 투자로 첨단3지구 일대의 탄탄한 직주근접 배후 수요가 기대됩니다.",
      imagePath: "/images/hoban/location/samsung-amkor-news.jpg",
      newsItems: [
        {
          press: "국민일보 · 2026.09.21",
          headline: "삼성전자-플랙트 광주공장 착공… '파급효과' 기대",
          points: [
            "삼성전자 광주사업장 3캠퍼스 유휴부지에 2,400억여 원 투자",
            "유럽 최대 공조(HVAC) 기업 플랙트 그룹 연면적 21,800㎡(약 6,600평) 생산시설 건립",
            "2028년 초 본격 가동 예정으로 지역 산업 전반 파급효과 기대",
          ],
        },
        {
          press: "DealSite 경제TV · 2026.09.21",
          headline: "앰코, 광주공장에 1조원 투자에 이어 2조원 추가 투자",
          points: [
            "글로벌 반도체 후공정 기업 앰코테크놀로지코리아, 1조 원 + 2조 원 추가 투자 추진",
            "광주 첨단지구의 국내 대표 반도체 패키징 생산기지 도약 전망",
            "광주·장성 반도체 폐수처리 업무협약 체결 등 지자체 지원 본격화",
          ],
        },
      ],
    },
  ],
};

/* 3. 프리미엄 (#premium) - 2열 포토 카드 그리드 */
const premiumContent = {
  sectionId: "premium",
  engTitle: "PREMIUM 6",
  sectionTitle: "프리미엄",
  headline: "합리적 분양가부터 미래가치까지\n호반써밋만의 확실한 프리미엄",
  items: [
    {
      badge: "PRICE",
      title: "광주 신축 대비 평당 1,500만 원대",
      emphasis: "평당 1,500만 원대 합리적 분양가",
      description: "광주 주요 신축(1,714~2,800만 원대) 대비 부담을 낮춘 분양가 상한제 단지입니다.",
      imagePath: "/images/hoban/premium/price-compare.jpg",
    },
    {
      badge: "VALUE",
      title: "분양가 상한제 공공택지 프리미엄",
      emphasis: "검증된 시세차익 기대감",
      description: "공공택지 분양가 상한제와 1군 브랜드가 만나 높은 희소가치를 자랑합니다.",
      imagePath: "/images/hoban/premium/godeok-chart.jpg",
    },
    {
      badge: "SPECIAL 3",
      title: "호반써밋만의 특별한 세 가지",
      emphasis: "분상제 · 브랜드 · 산단특공",
      description: "첨단3지구 내 첫 호반써밋 공급과 산업단지 특별공급 혜택을 모두 누리세요.",
      imagePath: "/images/hoban/premium/special-3.jpg",
    },
    {
      badge: "SMART CITY",
      title: "스마트 신도시 프리미엄 8",
      emphasis: "직주근접 · 학세권 · 에코 인프라",
      description: "초·중·고 예정 학세권과 중심상업지구, 쾌적한 공원 인프라를 도보로 누립니다.",
      imagePath: "/images/hoban/premium/premium-8.jpg",
    },
    {
      badge: "INFRA",
      title: "AI 영재고(665억) & 심뇌혈관센터(769억)",
      emphasis: "국책 교육·의료 인프라 집중",
      description: "GIST 부설 AI 영재고와 국립심뇌혈관센터 조성으로 미래 가치가 높아집니다.",
      imagePath: "/images/hoban/location/ai-school-medical.jpg",
    },
    {
      badge: "AI HUB",
      title: "6,200억 규모 국가 AI 집적단지",
      emphasis: "대한민국 AI 중심도시 성장",
      description: "국가 AI 데이터센터와 연구개발 인프라가 모이는 첨단 산업 벨트의 중심입니다.",
      imagePath: "/images/hoban/location/ai-cluster-news.jpg",
    },
  ],
};

/* 4. 단지·청약안내 (#complex) */
const complexContent = {
  sectionId: "complex",
  engTitle: "COMPLEX & SUBSCRIPTION",
  sectionTitle: "단지·청약안내",
  sectionDescription:
    "시공능력평가 TOP10 호반써밋 브랜드와 산업단지 특별공급 · 1순위 청약 핵심 포인트를 확인하세요.",
  items: [
    {
      title: "호반건설 · 호반써밋 브랜드",
      description:
        "시공능력평가 TOP10, 주택도시보증공사 AAA등급, 브랜드평가 TOP6의 신뢰할 수 있는 주거 브랜드입니다.",
      imagePath: "/images/hoban/complex/brand-hoban.jpg",
    },
    {
      title: "산업단지 특별공급 핵심 포인트",
      description:
        "청약통장 불필요, 소득 기준 심사 없음, 대상자 확인서로 신청 가능한 광주 최초 산단 특공 기회입니다.",
      imagePath: "/images/hoban/complex/special-supply.jpg",
    },
    {
      title: "1순위 청약 체크포인트",
      description:
        "만 19세 이상 전국 청약 가능 여부와 세대주·청약통장 요건을 간편하게 확인하실 수 있습니다.",
      imagePath: "/images/hoban/complex/subscription-check.jpg",
    },
    {
      title: "청약 주요 특징 요약",
      description:
        "연구개발특구 전국청약 및 7BL·8BL 동시청약이 가능하며, 자세한 상담은 1844-0729로 문의해 주세요.",
      imagePath: "/images/hoban/complex/subscription-features.jpg",
    },
  ],
};

/* 5. 타입·블록안내 (#floor_plan) - 세그먼트 탭 바 */
const blockTabContent = {
  sectionId: "floor_plan",
  engTitle: "UNIT & BLOCK PLAN",
  sectionTitle: "타입·블록안내",
  sectionDescription: "원하시는 블록 및 평형 타입을 선택하여 상세 사업개요와 면적 구성을 확인하세요.",
  tabs: [
    {
      id: "block7",
      label: "7BL · 84㎡ (356세대)",
      shortLabel: "7BL (84㎡)",
      badge: "총 356세대 · 국민평형",
      accentColor: "#2e4a7d",
      summary: [
        { title: "공급 타입", value: "84A (262세대) / 84B (94세대)" },
        { title: "전용 / 공급", value: "84.92㎡ (25.69평) / 115.61㎡ (34.97평)" },
        { title: "단지 규모", value: "5개동 · 주차 535대 (세대당 1.50대)" },
      ],
      imagePath: "/images/hoban/complex/block7-overview.jpg",
      imageAlt: "호반써밋 첨단3지구 7BL 사업개요 및 84타입 안내",
    },
    {
      id: "block8",
      label: "8BL · 117·135㎡ (449세대)",
      shortLabel: "8BL (117·135㎡)",
      badge: "총 449세대 · 중대형 희소가치",
      accentColor: "#a8644b",
      summary: [
        { title: "공급 타입", value: "117A (221) / 117B (77) / 135 (151세대)" },
        { title: "전용 / 공급", value: "117.95~135.94㎡ / 146.44~168.38㎡" },
        { title: "단지 규모", value: "6개동 · 주차 735대 (세대당 1.64대)" },
      ],
      imagePath: "/images/hoban/complex/block8-overview.jpg",
      imageAlt: "호반써밋 첨단3지구 8BL 사업개요 및 117·135타입 안내",
    },
  ],
};

const hoban = {
  id: "hoban",
  status: "open",
  name: "호반써밋 첨단3지구",

  meta: {
    title: "호반써밋 첨단3지구 | 모델하우스 방문예약",
    description:
      "광주 호반써밋 첨단3지구 모델하우스 방문예약 · 평당 1,500만 원대 분양가 상한제 · 7BL/8BL 805세대 안내",
    image: "/images/hoban/hero/hero-main.jpg",
  },

  card: {
    location: "광주 첨단3지구 A7BL · A8BL",
    highlight: "평당 1,500만 원대",
    note: "분양가 상한제 적용",
    facts: ["805세대", "전용 84~135㎡"],
    imagePath: "/images/hoban/hero/hero-main.jpg",
  },

  contact: defaultContact,
  header: { logoText: "호반써밋 첨단3지구", logoSub: "A7BL · A8BL" },
  hero: heroContent,

  sections: [
    { type: "overview", menuLabel: "사업안내", ...overviewContent },
    {
      type: "video",
      menuLabel: "영상",
      altBg: true,
      sectionId: "video",
      engTitle: "VIDEO",
      sectionTitle: "영상으로 보기",
      items: [
        { title: "현장 소개 영상", src: "/videos/hoban/shorts.mp4", poster: "/images/hoban/hero/shorts-poster.jpg" },
      ],
    },
    { type: "images", menuLabel: "입지환경", ...locationContent },
    { type: "cards", menuLabel: "프리미엄", altBg: true, ...premiumContent },
    { type: "images", menuLabel: "청약안내", ...complexContent },
    { type: "tabs", menuLabel: "타입안내", altBg: true, ...blockTabContent },
  ],

  popup: {
    title: "🎁 방문예약 이벤트",
    keyword: "팝업 보고 왔어요",
    reward: "스타벅스 커피 쿠폰을 드립니다.",
  },

  reservation: {
    hours: "매일 10:00 ~ 18:00",
    messagePlaceholder: "관심 타입(84㎡ / 117㎡ / 135㎡)이나 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "© 2026 호반써밋 첨단3지구 A7BL · A8BL. All rights reserved.",
    notices: [
      "사업지: 광주연구개발특구 첨단3지구 A7BL · A8BL",
      "시공: 호반건설",
      "본 사이트의 CG와 이미지는 이해를 돕기 위한 것으로 실제와 다를 수 있습니다. 평당가 비교와 시세 관련 내용은 출처 자료 기준이며 향후 변동될 수 있습니다.",
      "마감재·조경·단지 시설은 인허가와 설계 변경에 따라, 주변 개발계획(AI 집적단지, 지하철 2호선, 상무~첨단 도로 등)은 관계기관 사정에 따라 변경·취소될 수 있습니다. 계약 전 입주자모집공고를 확인하세요.",
    ],
  },
};

export default hoban;
