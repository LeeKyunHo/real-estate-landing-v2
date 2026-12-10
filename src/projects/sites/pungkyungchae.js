/*
  첨단3지구 제일풍경채 A6BL 콘텐츠 데이터
  사진: 2026.12.01 견본주택 직접 촬영본 (public/images/pungkyungchae)
  수치: 입주자 교육자료(2026.11.30판)의 사업개요·공급 정보. 공개 자료(입주자모집공고)로 확인 후 게시할 것.
*/
import { defaultContact } from "../common.js";

const IMG = "/images/pungkyungchae";
const MODEL_NOTE = "견본주택 단지 모형 사진으로 실제와 다를 수 있습니다.";
const UNIT_NOTE = "견본주택 전시 모형 사진으로 실제와 다를 수 있습니다.";
const CG_NOTE = "CG·투시도·배치도는 이해를 돕기 위한 것으로 실제와 다를 수 있으며 인허가와 설계 변경에 따라 달라질 수 있습니다.";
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

  popup: {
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
    festa: {
      brand: "풍경채.",
      title: "NEW BEGINNING FESTA",
      meta: "대상: 제일풍경채 견본주택 방문고객 · 추첨: 12월 13일(일) 15:00",
      prizes: ["삼성 드럼 세탁기", "LG 코드제로 로봇청소기", "테팔 매직핸즈 인덕션 5종", "매직셰프 에어프라이어", "락앤락 비스프리 5p"],
      note: "응모권은 견본주택 방문 시 작성하실 수 있습니다.",
    },
    note: "사은품은 준비 수량 소진 시 조기 종료되며, 경품 구성은 현장 사정에 따라 변경될 수 있습니다.",
  },
  header: { logoText: "제일풍경채 A6BL", logoSub: "첨단3지구 638세대" },

  hero: {
    eyebrow: "광주 북구 월출동 첨단3지구 제일풍경채 A6BL",
    headlineAccent: "1차 계약금 1,000만 원",
    headlineSub: "첨단3지구 638세대 제일풍경채",
    ribbons: [
      "2029년 8월 입주 · 분양가 상한제 적용",
      "지금 계약 시 300만 원 상당 혜택",
      "지상 20층 · 11개동 · 세대당 주차 1.6대",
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
      imagePath: `${IMG}/bird.jpg`,
      imageAlt: "첨단3지구 제일풍경채 A6BL 조감도",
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
      type: "images",
      sectionId: "advantage",
      menuLabel: "분양가·입주",
      engTitle: "PRICE & MOVE-IN",
      sectionTitle: "분양가와 입주 시기",
      sectionDescription: "분양가는 예상이며 변동될 수 있습니다. 상담 시 타입별로 안내해 드립니다.",
      items: [
        {
          title: "분양가 상한제 적용 공공택지",
          highlight: "평당 1,600만 원 기준(예상)",
          description:
            "첨단3지구는 분양가 상한제가 적용되는 공공택지입니다. 각사 모집공고 기준으로 비교한 광주 주요 단지의 평당 분양가는 약 1,714만 원~2,455만 원(예정 단지 2,100만 원~2,800만 원)이고, 제일풍경채는 평당 1,600만 원을 기준으로 합니다. 비교 단지보다 낮은 분양가를 예상합니다.",
          note: "예상 분양가이며 추후 변동될 수 있습니다. 출처: 각사 모집공고(분양 시점이 서로 다름).",
        },
        {
          title: "2029년 8월 입주 예정",
          highlight: "광주 2029년 입주 단지는 제일풍경채뿐",
          description:
            "한국부동산원 입주예정물량 기준 광주의 입주 예정 세대는 2026년 14,901세대, 2027년 8,427세대, 2028년 1,098세대, 2029년 638세대(제일풍경채), 2030년 4,315세대입니다. 입주 일정은 공사 진행에 따라 달라질 수 있습니다.",
          note: "출처: 한국부동산원 주택공급정보 입주예정물량(2026~2030, 세대 기준). 공급 흐름은 변동될 수 있습니다.",
          imagePath: `${IMG}/move-in.jpg`,
        },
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
        { title: "견본주택 둘러보기", src: "/videos/pungkyungchae/shorts.mp4", poster: `${IMG}/shorts-poster.jpg` },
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
          imagePath: `${IMG}/dev-map.jpg`,
          note: "지도 속 개발계획은 변경될 수 있습니다. 지도에는 제일풍경채 A6BL과 주변 산업·주거 부지가 표시되어 있습니다.",
          description:
            "삼성전자 광주사업장 2,400억 원대 투자(2028년 상반기 가동 예정), 앰코 광주공장 3조 원 규모 투자(2028년 가동 예정)가 추진되고 있습니다.",
        },
        {
          title: "국립심뇌혈관센터",
          highlight: "2029년 완공 목표",
          imagePath: `${IMG}/dev-plan.jpg`,
          note: "지구개발계획 이미지는 이해를 돕기 위한 것으로 변경될 수 있습니다. 첨단3지구는 AI·R&D 1공구, 주거·상업·제조 3공구 등으로 나뉘어 개발이 계획되어 있습니다.",
          description: "첨단3지구 내 총사업비 769억 원 규모로 설립이 추진되는 국가 심혈관질환 연구시설입니다.",
        },
        {
          title: "광주 의료특화 산업단지",
          highlight: "2029년 준공 목표",
          imagePath: `${IMG}/medical.jpg`,
          note: "기사와 사업개요를 정리한 자료입니다. 사업 일정은 관계기관 사정에 따라 변경될 수 있습니다.",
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
      type: "images",
      sectionId: "complex",
      menuLabel: "단지안내",
      altBg: true,
      engTitle: "SITE PLAN",
      sectionTitle: "단지안내",
      sectionDescription: "11개 동이 학림천을 따라 길게 이어지는 배치입니다.",
      items: [
        {
          title: "단지 모형",
          description: "견본주택에 전시된 단지 모형입니다. 단지 앞 도로와 학림천 쪽 조경 계획을 볼 수 있습니다.",
          note: MODEL_NOTE,
          imagePath: `${IMG}/model-1.jpg`,
        },
        {
          title: "단지 배치도",
          highlight: "601동 ~ 611동 · 총 638세대",
          description:
            "단지는 601동부터 611동까지 11개 동입니다. 타입별 세대수는 84A 282세대, 84B 35세대, 115A 127세대, 129A 194세대입니다. 단지 안에는 어린이놀이터와 커뮤니티 시설이 배치되어 있습니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/siteplan.jpg`,
        },
        {
          title: "동 사이 거리(인동거리)",
          highlight: "단지 폭 약 157m · 길이 약 410m",
          description:
            "동과 동 사이 거리를 표시한 도면입니다. 표시된 동 간 거리는 대부분 약 47m~63m입니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/distance.jpg`,
        },
        {
          title: "동·호수 배치도",
          highlight: "최고 20층",
          description:
            "동별로 층과 호수가 어떤 타입인지 색으로 구분한 표입니다. 파란색은 84A, 보라색은 84B, 주황색은 115A, 연한 주황색은 129A를 나타냅니다. 자세한 동·호수 배정은 상담 시 안내해 드립니다.",
          note: "동·호수 구성은 공급 과정에서 달라질 수 있습니다.",
          imagePath: `${IMG}/units-map.jpg`,
        },
      ],
    },

    {
      type: "cards",
      sectionId: "premium",
      menuLabel: "시설",
      engTitle: "COMMUNITY",
      sectionTitle: "커뮤니티",
      headline: "단지 안에서 운동하고 공부하고\n아이를 맡기는 생활 시설",
      items: [
        {
          badge: "ACTIVE",
          title: "주민공동시설 6가지",
          emphasis: "피트니스 · GX룸 · 골프연습장 · GDR룸",
          description: "작은도서관, 주민라운지와 함께 운동 시설을 단지 안에 계획했습니다.",
          imagePath: `${IMG}/community-1.jpg`,
        },
        {
          badge: "STUDY",
          title: "스터디라운지 · 주민문화센터",
          emphasis: "독서실 · 1인 독서실 · 그룹스터디룸",
          description: "1층에 스터디라운지와 독서실, 주민문화센터를 계획해 아이와 어른 모두 이용할 수 있게 했습니다.",
          imagePath: `${IMG}/community-2.jpg`,
        },
        {
          badge: "FAMILY",
          title: "맘스라운지 · 어린이집",
          emphasis: "다함께돌봄 · 키즈센터",
          description: "단지 안에서 아이를 돌보고 맡길 수 있는 어린이집, 다함께돌봄센터, 키즈센터를 함께 계획했습니다.",
          imagePath: `${IMG}/community-3.jpg`,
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
            { title: "계약면적", value: "160.7400㎡ (48.62평)" },
          ],
          images: [
            { src: `${IMG}/unit-84a.jpg`, alt: "84A 견본주택 입구", caption: `84A 견본주택 · ${UNIT_NOTE}`, portrait: true },
            { src: `${IMG}/plan-84a.jpg`, alt: "84A 평면도", caption: `84A 평면도 · ${PLAN_NOTE}` },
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
            { title: "계약면적", value: "161.1300㎡ (48.74평)" },
          ],
          images: [
            { src: `${IMG}/unit-84b.jpg`, alt: "84B 전시 모형", caption: `84B · ${UNIT_NOTE}`, portrait: true },
            { src: `${IMG}/plan-84b.jpg`, alt: "84B 평면도", caption: `84B 평면도 · ${PLAN_NOTE}` },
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
            { title: "계약면적", value: "218.6391㎡ (66.14평)" },
          ],
          images: [
            { src: `${IMG}/unit-115a.jpg`, alt: "115A 전시 모형", caption: `115A · ${UNIT_NOTE}`, portrait: true },
            { src: `${IMG}/plan-115a.jpg`, alt: "115A 평면도", caption: `115A 평면도 · ${PLAN_NOTE}` },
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
            { title: "계약면적", value: "244.8225㎡ (74.06평)" },
          ],
          images: [
            { src: `${IMG}/plan-129a.jpg`, alt: "129A 평면도", caption: `129A 평면도 · ${PLAN_NOTE}` },
          ],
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
          title: "지금 계약하시면 300만 원 상당 혜택",
          highlight: "계약 고객 혜택",
          description:
            "지금 계약하시는 고객께 300만 원 상당의 혜택을 드립니다. 혜택 구성은 상담 시 자세히 안내해 드립니다.",
          note: "혜택 내용은 현장 사정에 따라 변경될 수 있습니다.",
        },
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
