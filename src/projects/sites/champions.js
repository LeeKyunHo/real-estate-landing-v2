/*
  올 뉴 챔피언스시티 1차 콘텐츠 데이터
  출처: 2026.11.25 PC 브리핑북, 계약자 카다로그, A1 이젤
*/

import { defaultContact } from "../common.js";

const IMG = "/images/champions";
const PLAN_NOTE = "평면도는 이해를 돕기 위한 것으로 실제와 다를 수 있습니다.";
const UNIT_NOTE = "견본주택 사진으로 유상옵션·전시품이 포함되어 있습니다.";

const photo = (file, label, note) => ({
  src: `${IMG}/${file}.jpg`,
  alt: `올 뉴 챔피언스시티 ${label}`,
  caption: `${label} · ${note}`,
});

const champions = {
  id: "champions",
  status: "open",
  name: "올 뉴 챔피언스시티 1차",

  meta: {
    title: "올 뉴 챔피언스시티 1차 | 전남광주통합특별시 모델하우스 방문예약",
    description:
      "전남광주통합특별시 북구 임동 올 뉴 챔피언스시티 1차 · 지상 최고 49층 3,216세대 · 계약금 5%, 1차 1,000만 원(펜트 제외) · 방문예약 상담",
    image: `${IMG}/og.jpg`,
  },

  card: {
    location: "전남광주통합특별시 북구 임동",
    highlight: "1차 계약금 1,000만 원",
    note: "총 계약금 5%, 펜트 제외",
    facts: ["3,216세대", "최고 49층", "전용 84~214㎡"],
    imagePath: `${IMG}/city.jpg`,
    credit: "The Hyundai Gwangju designed by © Herzog & de Meuron",
  },

  theme: {
    "--color-navy": "#350b00",
    "--color-navy-scrolled": "rgba(53, 11, 0, 0.94)",
    "--color-primary": "#c23a12",
    "--color-primary-hover": "#9f2d0b",
    "--color-gold": "#c5a46f",
    "--hero-ribbon": "linear-gradient(90deg, #4a1303 0%, #7a240a 100%)",
    "--hero-ribbon-accent": "linear-gradient(90deg, #b5320c 0%, #d9622f 100%)",
    "--hero-title-size": "clamp(26px, 8vw, 72px)",
  },

  contact: defaultContact,
  header: { logoText: "올 뉴 챔피언스시티", logoSub: "1차 3,216세대" },

  popup: {
    variant: "brand",
    imagePath: `${IMG}/hero.jpg`,
    script: "Gwangju Champions City",
    logoSmall: "ALL NEW",
    logoLines: ["CHAMPIONS", "CITY"],
    eyebrow: "주거·쇼핑·문화 복합도시",
    headline: "광주의 중심에",
    headlineAccent: "도시의 미래",
    headlineTail: "를 짓다",
    sub: "더현대 광주(예정)와 함께 시작하는",
    subLead: "챔피언스시티 1차",
    subStrong: "3,216세대",
    chips: ["최고 49층 · 12개동", "전용 84~214㎡", "광주 북구 임동"],
    note: "이미지는 CG로 실제와 다를 수 있으며, 주변 개발계획은 관계기관 사정에 따라 변경될 수 있습니다.",
  },

  hero: {
    eyebrow: "광주 북구 임동 올 뉴 챔피언스시티 1차",
    headlineAccent: "1차 계약금 1,000만 원",
    headlineSub: "광주 한복판, 최고 49층 새 아파트",
    ribbons: [
      "총 4,315세대 중 1차 3,216세대",
      "더현대 광주(예정)와 함께 들어서는 복합도시",
    ],
    footnote: "총 계약금 5% · 잔액은 계약 후 30일 이내 납부 (펜트 제외)",
    buttonText: "방문예약 상담신청",
    imagePath: `${IMG}/hero.jpg`,
  },

  sections: [
    {
      type: "overview",
      menuLabel: "사업안내",
      sectionId: "overview",
      engTitle: "BUSINESS OVERVIEW",
      sectionTitle: "사업안내",
      headline: "주거·쇼핑·문화·교육이 한곳에\n함께 계획된 복합용도개발(MXD)",
      imagePath: `${IMG}/tower.jpg`,
      imageAlt: "올 뉴 챔피언스시티 1차 투시도",
      specs: [
        { label: "단지명", value: "올 뉴 챔피언스시티 1차" },
        { label: "위치", value: "광주 북구 임동 100-1번지 일원" },
        { label: "규모", value: "지하 3층 ~ 지상 49층, 12개 동" },
        { label: "세대수", value: "1차 3,216세대 (전체 4,315세대 계획)" },
        { label: "전용면적", value: "84㎡ · 103㎡ · 112㎡ · 128㎡ · 펜트 200~214㎡" },
        { label: "주차 대수", value: "5,354대 (공동주택 4,825대, 세대당 1.5대)" },
        { label: "입주 예정", value: "2030년 11월" },
        { label: "시행 / 시공", value: "(주)챔피언스시티복합개발피에프브이 / 우미건설(주), (주)신영씨앤디" },
      ],
    },

    {
      type: "video",
      menuLabel: "영상",
      altBg: true,
      sectionId: "video",
      engTitle: "VIDEO",
      sectionTitle: "영상으로 보기",
      items: [
        { title: "1분 현장 소개", src: "/videos/champions/60.mp4", poster: `${IMG}/poster-champions-60.jpg` },
        { title: "30초 핵심 요약", src: "/videos/champions/30.mp4", poster: `${IMG}/poster-champions-30.jpg` },
      ],
    },

    {
      type: "images",
      menuLabel: "입지환경",
      sectionId: "location",
      engTitle: "LOCATION & VISION",
      sectionTitle: "입지환경",
      headlineLine1: "교통·상업·문화가 만나는",
      headlineHighlight: "광주의 중심, 임동",
      sectionDescription: "",
      items: [
        {
          title: "광주 주요 거점이 가까운 자리",
          highlight: "차량 약 15분 이내",
          description:
            "서광주IC, 죽봉대로, 무진대로로 광주 시내외를 오가기 편합니다. 신세계백화점, 종합버스터미널, 챔피언스필드도 가깝습니다.",
          note: "지역도는 실제와 차이가 있을 수 있으며, 상무광천선 등 예정 노선과 주변 개발계획은 변경·취소될 수 있습니다.",
          imagePath: `${IMG}/map.jpg`,
        },
        {
          title: "집 앞에서 누리는 복합도시",
          highlight: "더현대 광주 2029년 준공 예정",
          description:
            "더현대 광주(예정)와 챔피언스몰, 약 10,000평 문화공원, 특급호텔, 초등학교 신설이 함께 계획돼 있습니다.",
          note: "The Hyundai Gwangju designed by © Herzog & de Meuron. CG는 실제와 다를 수 있으며 개발계획은 변경·취소될 수 있습니다.",
          imagePath: `${IMG}/city.jpg`,
        },
      ],
    },

    {
      type: "cards",
      menuLabel: "프리미엄",
      altBg: true,
      sectionId: "premium",
      engTitle: "PREMIUM 6",
      sectionTitle: "프리미엄",
      headline: "집 안에서도, 단지 안에서도\n하루가 달라지는 여섯 가지",
      items: [
        {
          badge: "SKY 139",
          title: "44층 스카이라운지",
          emphasis: "무등산과 도심 조망",
          description: "전용 엘리베이터로 올라가는 라운지와 게스트하우스를 함께 계획했습니다.",
          imagePath: `${IMG}/sky.jpg`,
        },
        {
          badge: "POOL",
          title: "단지 안 실내수영장",
          emphasis: "25m × 4레인, 키즈풀",
          description: "아이와 어른이 사계절 이용할 수 있는 수영장입니다.",
          imagePath: `${IMG}/pool.jpg`,
        },
        {
          badge: "SPORTS",
          title: "실내체육관과 운동시설",
          emphasis: "피트니스 · GX · 필라테스 · 골프",
          description: "비가 오거나 미세먼지가 심한 날에도 편하게 운동할 수 있습니다.",
          imagePath: `${IMG}/gym.jpg`,
        },
        {
          badge: "GREEN",
          title: "약 33,000㎡ 단지 조경",
          emphasis: "센트럴파크 · 펫가든 · 그린플라자",
          description: "단지 안에서 산책과 휴식을 즐기는 넓은 녹지를 계획했습니다.",
          imagePath: `${IMG}/lawn.jpg`,
        },
        {
          badge: "HEIGHT",
          title: "더 높은 거실 천장",
          emphasis: "기본 2.4m, 우물천장 2.55m",
          description: "탁 트인 높이로 거실이 더 넓고 시원하게 느껴집니다.",
          imagePath: `${IMG}/living-84d.jpg`,
        },
        {
          badge: "KITCHEN",
          title: "주방과 다용도실 순환 동선",
          emphasis: "짧아진 집안일 동선",
          description: "주방과 다용도실이 막힘없이 이어지도록 설계했습니다. (타입별 상이)",
          imagePath: `${IMG}/kitchen-84a.jpg`,
        },
      ],
    },

    {
      type: "images",
      menuLabel: "계약조건",
      altBg: true,
      sectionId: "complex",
      engTitle: "SPECIAL BENEFIT",
      sectionTitle: "계약조건",
      sectionDescription: "타입과 층에 따른 분양가는 상담 시 안내해 드립니다.",
      items: [
        {
          title: "계약금 5%, 1차 1,000만 원",
          highlight: "펜트 제외",
          description: "계약할 때 1,000만 원을 내고, 나머지 계약금은 계약 후 30일 이내에 납부합니다.",
        },
        {
          title: "계약조건 안심보장제",
          highlight: "먼저 계약해도 소급 적용",
          description:
            "이후 분양가 할인, 중도금 무이자, 발코니 확장 무상제공으로 조건이 바뀌면 먼저 계약한 분께도 똑같이 적용합니다.",
          note: "동일 평형의 조건 변경에 한하며, 입주지정기간 개시일 전일까지 적용됩니다.",
        },
        {
          title: "6개월 후 전매 가능",
          highlight: "1차 중도금 납부 전",
          description: "전매 가능 시점과 조건은 상담 시 자세히 안내해 드립니다.",
          note: "관련 법령과 규제 변경에 따라 달라질 수 있으니 입주자모집공고를 확인하세요.",
        },
      ],
    },

    {
      type: "tabs",
      menuLabel: "타입안내",
      sectionId: "floor_plan",
      engTitle: "UNIT PLAN",
      sectionTitle: "타입안내",
      sectionDescription: "평형을 선택하면 면적과 대표 평면을 볼 수 있습니다.",
      tabs: [
        {
          id: "84",
          label: "84㎡",
          shortLabel: "84㎡",
          badge: "2,534세대",
          accentColor: "#8f2a0c",
          summary: [
            { title: "공급 타입", value: "84A · B · C · D · E · F" },
            { title: "전용면적", value: "84.95 ~ 84.98㎡" },
            { title: "공급면적", value: "112.43 ~ 114.46㎡" },
          ],
          images: [
            photo("living-84a", "84A 거실", UNIT_NOTE),
            photo("plan-84a", "84A 확장형 평면", PLAN_NOTE),
            photo("plan-84d", "84D 확장형 평면", PLAN_NOTE),
          ],
        },
        {
          id: "103",
          label: "103㎡",
          shortLabel: "103㎡",
          badge: "453세대",
          accentColor: "#8f2a0c",
          summary: [
            { title: "공급 타입", value: "103A1~A3 · 103B1~B3" },
            { title: "전용면적", value: "103.06 ~ 103.76㎡" },
            { title: "공급면적", value: "138.10 ~ 139.22㎡" },
          ],
          images: [
            photo("living-103a3", "103A3 거실", UNIT_NOTE),
            photo("plan-103a3", "103A3 확장형 평면", PLAN_NOTE),
          ],
        },
        {
          id: "112",
          label: "112㎡",
          shortLabel: "112㎡",
          badge: "131세대",
          accentColor: "#8f2a0c",
          summary: [
            { title: "공급 타입", value: "112A1 · A2 · A3" },
            { title: "전용면적", value: "112.08 ~ 112.87㎡" },
            { title: "공급면적", value: "149.54 ~ 150.44㎡" },
          ],
          images: [photo("plan-112a1", "112A1 확장형 평면", PLAN_NOTE)],
        },
        {
          id: "128",
          label: "128㎡",
          shortLabel: "128㎡",
          badge: "92세대",
          accentColor: "#8f2a0c",
          summary: [
            { title: "공급 타입", value: "128A1 · A2 · A3" },
            { title: "전용면적", value: "128.39 ~ 128.53㎡" },
            { title: "공급면적", value: "170.14 ~ 171.67㎡" },
          ],
          images: [
            photo("living-128a2", "128A2 거실", UNIT_NOTE),
            photo("plan-128a2", "128A2 확장형 평면", PLAN_NOTE),
          ],
        },
        {
          id: "pent",
          label: "펜트 200~214㎡",
          shortLabel: "펜트",
          badge: "6세대",
          accentColor: "#350b00",
          summary: [
            { title: "공급 타입", value: "214A · 200B · 209C · 214D · 211E · 207F" },
            { title: "전용면적", value: "200.48 ~ 214.87㎡" },
            { title: "공급면적", value: "272.68 ~ 291.31㎡" },
          ],
          images: [photo("pent", "펜트 거실·주방 참고 이미지", "CG로 실제와 다를 수 있습니다.")],
        },
      ],
    },
  ],

  reservation: {
    surveyName: "챔피언스시티", // 설문 질문에 들어가는 이름. Meta 광고 양식과 같게 씁니다.
    // 견본주택 운영시간이 확인되면 hours를 추가합니다.
    messagePlaceholder: "관심 타입(84㎡ / 103㎡ / 112㎡ / 128㎡)이나 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "© 2026 올 뉴 챔피언스시티 1차. All rights reserved.",
    notices: [
      "사업지: 광주 북구 임동 100-1번지 일원",
      "시행: (주)챔피언스시티복합개발피에프브이",
      "시공: 우미건설(주), (주)신영씨앤디",
      "본 사이트의 CG와 이미지는 이해를 돕기 위한 것으로 실제와 다를 수 있습니다. 세대 사진은 견본주택 촬영본으로 유상옵션과 전시품이 포함되어 있습니다.",
      "마감재·조경·단지 시설은 인허가와 설계 변경에 따라, 주변 개발계획은 사업주체 사정에 따라 변경·취소될 수 있습니다. 계약 전 입주자모집공고를 확인하세요.",
      "The Hyundai Gwangju designed by © Herzog & de Meuron",
    ],
  },
};

export default champions;
