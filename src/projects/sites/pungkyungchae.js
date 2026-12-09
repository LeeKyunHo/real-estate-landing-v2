/*
  첨단3지구 제일풍경채 A6BL 콘텐츠 데이터
  사진: 2026.12.01 견본주택 직접 촬영본 (public/images/pungkyungchae)
  수치: 입주자 교육자료(2026.11.30판)의 사업개요·공급 정보. 공개 자료(입주자모집공고)로 확인 후 게시할 것.
*/
import { defaultContact } from "../common.js";

const IMG = "/images/pungkyungchae";
const MODEL_NOTE = "견본주택 단지 모형 사진으로 실제와 다를 수 있습니다.";
const UNIT_NOTE = "견본주택 전시 모형 사진으로 실제와 다를 수 있습니다.";
const PLAN_NOTE = "평면과 면적은 타입별로 다르며 입주자모집공고를 확인하세요.";

const site = {
  id: "pungkyungchae",
  status: "open",
  name: "첨단3지구 제일풍경채 A6BL",

  meta: {
    title: "첨단3지구 제일풍경채 A6BL | 모델하우스 방문예약",
    description:
      "광주 북구 월출동 첨단3지구 제일풍경채 A6BL · 지하 1층~지상 20층 638세대 · 전용 84·115·129㎡ · 1차 계약금 1,000만 원 · 방문예약 상담",
    image: `${IMG}/og.jpg`,
  },

  card: {
    location: "광주 북구 월출동 · 첨단3지구",
    highlight: "1차 계약금 1,000만 원",
    note: "계약금 5% 중 1차분",
    facts: ["638세대", "최고 20층", "전용 84~129㎡"],
    imagePath: `${IMG}/hero.jpg`,
  },

  contact: defaultContact,
  header: { logoText: "제일풍경채 A6BL", logoSub: "첨단3지구 638세대" },

  hero: {
    eyebrow: "광주 북구 월출동 첨단3지구 제일풍경채 A6BL",
    headlineAccent: "1차 계약금 1,000만 원",
    headlineSub: "첨단3지구 638세대 제일풍경채",
    ribbons: [
      "지하 1층 ~ 지상 20층 · 총 11개동",
      "세대당 주차 1.6대 (1,026대)",
    ],
    footnote: "총 계약금 5% 중 1차 1,000만 원 · 2차분은 계약 후 7일 이내 납부",
    buttonText: "방문예약 상담신청",
    imagePath: `${IMG}/hero.jpg`,
  },

  sections: [
    {
      type: "overview",
      sectionId: "overview",
      menuLabel: "사업안내",
      engTitle: "BUSINESS OVERVIEW",
      sectionTitle: "사업안내",
      headline: "광주 첨단3지구에 들어서는\n638세대 제일풍경채",
      imagePath: `${IMG}/model-3.jpg`,
      imageAlt: "첨단3지구 제일풍경채 A6BL 단지 모형",
      specs: [
        { label: "단지명", value: "첨단3지구 제일풍경채 A6BL" },
        { label: "위치", value: "광주광역시 북구 월출동 810-6번지 일원" },
        { label: "규모", value: "지하 1층 ~ 지상 20층, 총 11개동" },
        { label: "세대수", value: "638세대 (84A 282 · 84B 35 · 115A 127 · 129A 194)" },
        { label: "전용면적", value: "84㎡ · 115㎡ · 129㎡" },
        { label: "대지면적", value: "44,749㎡ (약 13,537평)" },
        { label: "건폐율 / 용적률", value: "18.65% / 201.26%" },
        { label: "주차 대수", value: "1,026대 (세대당 1.60대)" },
        { label: "입주 예정", value: "2029년 8월" },
        { label: "브랜드", value: "제일풍경채 (제일건설)" },
      ],
    },
    {
      type: "video",
      menuLabel: "영상",
      sectionId: "video",
      engTitle: "VIDEO",
      sectionTitle: "영상으로 보기",
      items: [
        { title: "견본주택 둘러보기", src: "/videos/pungkyungchae/shorts.mp4", poster: `${IMG}/shorts-poster.jpg` },
      ],
    },
    {
      type: "images",
      sectionId: "complex",
      menuLabel: "단지안내",
      altBg: true,
      engTitle: "COMPLEX",
      sectionTitle: "단지안내",
      sectionDescription: "견본주택에 전시된 단지 모형입니다.",
      items: [
        {
          title: "단지 모형",
          highlight: "첨단3지구 A6BL",
          description: "단지와 인접 도로, 조경 계획을 한눈에 볼 수 있는 모형입니다.",
          note: MODEL_NOTE,
          imagePath: `${IMG}/model-1.jpg`,
        },
        {
          title: "도로와 단지 배치",
          description: "단지 앞 도로와 주변 녹지 계획을 확인하세요.",
          note: MODEL_NOTE,
          imagePath: `${IMG}/model-2.jpg`,
        },
      ],
    },
    {
      type: "images",
      sectionId: "location",
      menuLabel: "입지환경",
      engTitle: "LOCATION & VISION",
      sectionTitle: "입지환경",
      headlineLine1: "AI·R&D 산업과 국책 연구·의료시설이",
      headlineHighlight: "함께 계획된 첨단3지구",
      sectionDescription: "아래 개발계획은 관계기관 사정에 따라 변경·지연될 수 있습니다.",
      items: [
        {
          title: "삼성전자·앰코 투자",
          highlight: "직주근접 수요 기대",
          description:
            "삼성전자 광주사업장 2,400억 원대 투자(2028년 상반기 가동 예정), 앰코 광주공장 3조 원 규모 투자(2028년 가동 예정)가 추진되고 있습니다.",
        },
        {
          title: "국립심뇌혈관센터",
          highlight: "2029년 완공 목표",
          description: "첨단3지구 내 총사업비 769억 원 규모로 설립이 추진되는 국가 심혈관질환 연구시설입니다.",
        },
        {
          title: "광주 의료특화 산업단지",
          highlight: "2029년 준공 목표",
          description:
            "북구 월출동 일원 약 46만㎡, 총사업비 2,671억 원 규모로 조성이 추진 중입니다.",
        },
        {
          title: "교통과 교육",
          description:
            "호남고속도로·북문로·빛고을로를 이용할 수 있고, 상무~첨단 연결도로와 인근 학교 신설이 예정되어 있습니다. (가칭, 일정은 변경될 수 있음)",
        },
      ],
    },
    {
      type: "tabs",
      sectionId: "floor_plan",
      menuLabel: "타입안내",
      altBg: true,
      engTitle: "UNIT PLAN",
      sectionTitle: "타입안내",
      sectionDescription: "타입을 선택하면 세대수와 면적을 볼 수 있습니다.",
      tabs: [
        {
          id: "84a",
          label: "84A",
          shortLabel: "84A",
          badge: "282세대",
          accentColor: "#1f3a5f",
          summary: [
            { title: "구조", value: "4Bay 판상형" },
            { title: "전용면적", value: "84.99㎡ (25.71평)" },
            { title: "공급면적", value: "111.05㎡ (33.59평)" },
          ],
          images: [
            { src: `${IMG}/unit-84a.jpg`, alt: "84A 견본주택 입구", caption: `84A 견본주택 · ${UNIT_NOTE}`, portrait: true },
          ],
        },
        {
          id: "84b",
          label: "84B",
          shortLabel: "84B",
          badge: "35세대",
          accentColor: "#1f3a5f",
          summary: [
            { title: "구조", value: "타워형 (2면 개방)" },
            { title: "전용면적", value: "84.99㎡ (25.71평)" },
            { title: "공급면적", value: "111.44㎡ (33.71평)" },
          ],
          images: [
            { src: `${IMG}/unit-84b.jpg`, alt: "84B 전시 모형", caption: `84B · ${UNIT_NOTE}`, portrait: true },
          ],
        },
        {
          id: "115a",
          label: "115A",
          shortLabel: "115A",
          badge: "127세대",
          accentColor: "#1f3a5f",
          summary: [
            { title: "구조", value: "4Bay 판상형" },
            { title: "전용면적", value: "115.99㎡ (35.09평)" },
            { title: "공급면적", value: "150.83㎡ (45.63평)" },
          ],
          images: [
            { src: `${IMG}/unit-115a.jpg`, alt: "115A 전시 모형", caption: `115A · ${UNIT_NOTE}`, portrait: true },
          ],
        },
        {
          id: "129a",
          label: "129A",
          shortLabel: "129A",
          badge: "194세대",
          accentColor: "#1f3a5f",
          summary: [
            { title: "구조", value: "4Bay 판상형" },
            { title: "전용면적", value: "129.99㎡ (39.32평)" },
            { title: "공급면적", value: "168.83㎡ (51.07평)" },
          ],
          images: [],
        },
      ],
    },
    {
      type: "images",
      sectionId: "contract",
      menuLabel: "계약조건",
      engTitle: "CONTRACT",
      sectionTitle: "계약조건",
      sectionDescription: `분양가는 타입과 층에 따라 다릅니다. 상담 시 안내해 드립니다. ${PLAN_NOTE}`,
      items: [
        {
          title: "계약금 5%, 1차 1,000만 원",
          description: "계약금 5% 중 1차분 1,000만 원을 먼저 내고, 2차분은 계약 후 7일 이내에 납부합니다.",
        },
        {
          title: "중도금 60% · 잔금 35%",
          description: "중도금은 6회에 나누어 납부하고, 잔금은 입주지정기간에 납부합니다.",
          note: "중도금 대출·이자 조건 등 자세한 내용은 입주자모집공고를 확인하세요.",
        },
      ],
    },
  ],

  reservation: {
    messagePlaceholder: "관심 타입(84㎡ / 115㎡ / 129㎡)이나 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "© 2026 첨단3지구 제일풍경채 A6BL. All rights reserved.",
    notices: [
      "사업지: 광주광역시 북구 월출동 810-6번지 일원",
      "본 사이트의 사진은 견본주택 촬영본으로 실제와 다를 수 있습니다. 마감재·시설은 인허가와 설계 변경에 따라, 주변 개발계획은 관계기관 사정에 따라 변경될 수 있습니다. 계약 전 입주자모집공고를 확인하세요.",
    ],
  },
};

export default site;
