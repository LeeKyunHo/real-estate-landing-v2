/*
  중앙공원 롯데캐슬 시그니처 콘텐츠 데이터
  수치: 사전 교육자료(바론피앤에스, 2023.12 조사 기준)의 사업개요·블록별 공급표. 사이트 게시 허락 받음(2026.12.10).
  입주 예정(2027년 8월)은 클라이언트 확인 값. 분양가·계약조건은 상담으로 안내.
  이미지: 교육자료 속 조감도·배치도·공원 종합계획도 (public/images/lotte)
*/
import { defaultContact } from "../common.js";

const IMG = "/images/lotte";
const CG_NOTE = "조감도·배치도는 이해를 돕기 위한 CG로 실제와 다를 수 있으며 인허가와 설계 변경에 따라 달라질 수 있습니다.";
const PARK_NOTE = "공원 조성계획은 관계기관 사정에 따라 변경될 수 있습니다.";
const TYPE_NOTE = "블록별 공급 타입과 면적입니다. 잔여 세대와 분양가는 상담 시 안내해 드립니다.";

const site = {
  id: "lotte",
  status: "open",
  name: "중앙공원 롯데캐슬 시그니처",

  meta: {
    title: "중앙공원 롯데캐슬 시그니처 | 모델하우스 방문예약",
    description:
      "광주 서구 금호동·풍암동 빛고을중앙공원 롯데캐슬 시그니처 · 총 2,772세대 · 지하 3층~지상 28층 39개동 · 2027년 8월 입주 예정 · 방문예약 상담",
    image: `${IMG}/og.jpg`,
  },

  card: {
    location: "광주 서구 금호동·풍암동 · 빛고을중앙공원",
    highlight: "2027년 8월 입주 예정",
    note: "분양가·잔여 세대는 상담 시 안내",
    facts: ["총 2,772세대", "최고 28층", "전용 84~233㎡"],
    imagePath: `${IMG}/hero.jpg`,
  },

  theme: {
    "--color-primary": "#7a1f2b",
    "--color-primary-hover": "#5f1821",
  },

  contact: defaultContact,
  header: { logoText: "중앙공원 롯데캐슬", logoSub: "시그니처 2,772세대" },

  hero: {
    eyebrow: "광주 서구 빛고을중앙공원 · 민간공원 특례사업",
    headlineAccent: "중앙공원 롯데캐슬 시그니처",
    headlineSub: "약 74만 평 빛고을중앙공원 안에 들어서는 2,772세대",
    ribbons: [
      "2027년 8월 입주 예정",
      "롯데건설 시공 · 지상 28층 · 39개동",
      "분양가·잔여 세대는 상담사가 직접 안내",
    ],
    footnote: "블록·타입·층별 분양가와 계약조건은 전화나 방문예약 상담으로 안내해 드립니다.",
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
      headline: "빛고을중앙공원 1지구에 들어서는\n3개 블록 2,772세대",
      imagePath: `${IMG}/bird-1bl.jpg`,
      imageAlt: "중앙공원 롯데캐슬 시그니처 1BL 조감도",
      specs: [
        { label: "단지명", value: "중앙공원 롯데캐슬 시그니처" },
        { label: "위치", value: "광주광역시 서구 금호동·풍암동 일원 (빛고을중앙공원 1지구)" },
        { label: "사업 방식", value: "민간공원 조성 특례사업 (공원 92.2% · 비공원 7.8%)" },
        { label: "규모", value: "3개 블록, 지하 2~3층 ~ 지상 28층, 총 39개동" },
        { label: "세대수", value: "총 2,772세대 (1BL 929 · 2-1BL 915 · 2-2BL 928, 임대 408세대 포함)" },
        { label: "전용면적", value: "84㎡ ~ 233㎡ (펜트하우스 포함)" },
        { label: "주차 대수", value: "세대당 1.83~2.09대 (블록별 상이)" },
        { label: "입주 예정", value: "2027년 8월" },
        { label: "시공", value: "롯데건설" },
        { label: "분양가 · 계약조건", value: "상담 시 안내" },
      ],
    },
    {
      type: "images",
      sectionId: "location",
      menuLabel: "입지환경",
      altBg: true,
      engTitle: "LOCATION",
      sectionTitle: "입지환경",
      headlineLine1: "공원과 호수를 앞마당처럼 쓰는",
      headlineHighlight: "빛고을중앙공원 생활권",
      sectionDescription: "공원·도로·도시철도 계획은 관계기관 사정에 따라 변경·지연될 수 있습니다.",
      items: [
        {
          title: "약 74만 평 빛고을중앙공원",
          highlight: "풍암호수 · 마을숲 11곳 · 테마숲 5곳",
          description:
            "사업지 약 73.7만 평 가운데 92.2%(약 67.9만 평)가 공원으로 조성됩니다. 수면 약 3만 평의 풍암호수를 중심으로 놀이터·빗물정원·옥외헬스장이 있는 마을숲 11곳과 어울림·청년·치유·가족·활력의 숲 5곳이 계획되어 있습니다.",
          note: `공원 종합계획도입니다. ${PARK_NOTE}`,
          imagePath: `${IMG}/park.jpg`,
        },
        {
          title: "교통",
          highlight: "풍암IC · 제2순환도로",
          description:
            "풍암IC로 제2순환도로에 바로 올라 호남고속도로와 광주강진고속도로로 이어집니다. 광주 도시철도 2호선이 건설 중이며, 개통 시 월드컵경기장 인근 역을 이용할 수 있습니다.",
          note: "도시철도 개통 일정은 변경될 수 있습니다.",
        },
        {
          title: "교육과 생활",
          highlight: "화정초 · 화개초 · 광주중 · 롯데마트",
          description:
            "화정초, 화개초, 광주중, 마재초, 풍암고가 가깝습니다. 롯데마트·롯데아울렛과 월드컵경기장, 광주학생독립운동기념관(도서관)도 생활권 안에 있습니다.",
          note: "학교 배정과 거리는 블록과 출입구에 따라 다르며 실제와 다를 수 있습니다.",
        },
      ],
    },
    {
      type: "images",
      sectionId: "complex",
      menuLabel: "단지안내",
      engTitle: "SITE PLAN",
      sectionTitle: "단지안내",
      sectionDescription: "공원을 사이에 두고 1BL과 2BL(2-1BL·2-2BL)로 나뉘어 들어섭니다.",
      items: [
        {
          title: "2BL 조감도",
          highlight: "2-1BL 13개동 915세대 · 2-2BL 14개동 928세대",
          description: "2-1BL(서구 금호동 80번지 일원)과 2-2BL(서구 풍암동 569번지 일원)이 나란히 들어서는 모습입니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/bird-2bl.jpg`,
        },
        {
          title: "2BL 단지 배치도",
          description:
            "블록마다 주민공동시설과 어린이놀이터, 주민운동시설을 따로 갖추고, 웰니스가든·키즈가든 같은 커뮤니티 마당을 계획했습니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/siteplan-2bl.jpg`,
        },
        {
          title: "1BL 조감도",
          highlight: "12개동 929세대",
          description: "숲으로 둘러싸인 1BL은 전용 114㎡ 이상 중대형과 펜트하우스로만 구성됩니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/bird-1bl.jpg`,
        },
        {
          title: "1BL 단지 배치도",
          description:
            "101동~112동 사이에 중앙마당·잔디마당·놀이정원을 두고, 어린이집과 다함께돌봄센터, 썬큰 라운지가든을 계획했습니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/siteplan-1bl.jpg`,
        },
      ],
    },
    {
      type: "images",
      sectionId: "community",
      menuLabel: "커뮤니티",
      altBg: true,
      engTitle: "COMMUNITY",
      sectionTitle: "커뮤니티",
      sectionDescription: "블록마다 약 4,000㎡ 규모의 커뮤니티 시설이 계획되어 있습니다. 시설 구성은 변경될 수 있습니다.",
      items: [
        {
          title: "운동",
          highlight: "피트니스 · 골프연습장 · 사우나 · 멀티스포츠룸",
          description: "블록별로 피트니스와 실내 골프연습장, 사우나를 갖추고, 1BL과 2-2BL에는 멀티스포츠룸이 더해집니다.",
        },
        {
          title: "공부와 여가",
          highlight: "독서실 · 북카페 · L카페 · 스카이라운지",
          description: "독서실과 북카페(작은도서관), 입주민 카페를 두고, 28층 최상층에는 스카이라운지를 계획했습니다. 게스트룸도 함께 이용할 수 있습니다.",
        },
        {
          title: "아이와 어르신",
          highlight: "키즈클럽 · 다함께돌봄센터 · 실버클럽",
          description: "키즈클럽과 다함께돌봄센터, 맘스스테이션으로 아이를 돌보고, 실버클럽과 코인세탁실도 단지 안에 있습니다.",
        },
      ],
    },
    {
      type: "tabs",
      sectionId: "floor_plan",
      menuLabel: "타입안내",
      engTitle: "UNIT TYPE",
      sectionTitle: "타입안내",
      sectionDescription: "블록을 선택하면 타입별 세대수와 면적을 볼 수 있습니다.",
      tabs: [
        {
          id: "1bl",
          label: "1BL (929세대)",
          shortLabel: "1BL",
          badge: "12개동 · 중대형·펜트하우스",
          accentColor: "#7a1f2b",
          summary: [
            { title: "114㎡", value: "471세대 · 전용 114.96㎡ · 공급 146.20㎡" },
            { title: "119㎡A", value: "99세대 · 전용 119.94㎡ · 공급 152.33㎡" },
            { title: "119㎡B", value: "152세대 · 전용 119.95㎡ · 공급 152.31㎡" },
            { title: "135㎡A", value: "102세대 · 전용 135.97㎡ · 공급 172.78㎡" },
            { title: "135㎡B", value: "102세대 · 전용 135.98㎡ · 공급 173.14㎡" },
            { title: "펜트하우스", value: "211㎡ 2세대 · 233㎡ 1세대" },
          ],
          images: [{ src: `${IMG}/siteplan-1bl.jpg`, alt: "1BL 단지 배치도", caption: `1BL 단지 배치도 · ${TYPE_NOTE}` }],
        },
        {
          id: "2-1bl",
          label: "2-1BL (915세대)",
          shortLabel: "2-1BL",
          badge: "13개동 · 서구 금호동",
          accentColor: "#7a1f2b",
          summary: [
            { title: "121㎡", value: "144세대 · 전용 121.96㎡ · 공급 150.50㎡" },
            { title: "139㎡A", value: "185세대 · 전용 139.98㎡ · 공급 172.32㎡" },
            { title: "139㎡B·C·D", value: "174세대 (B 20 · C 77 · D 77) · 전용 약 140㎡" },
            { title: "166㎡", value: "4세대 · 전용 166.98㎡ · 지하 특화" },
            { title: "84㎡A·B", value: "408세대 (임대)" },
          ],
          images: [{ src: `${IMG}/siteplan-2bl.jpg`, alt: "2BL 단지 배치도", caption: `2BL 단지 배치도 · ${TYPE_NOTE}` }],
        },
        {
          id: "2-2bl",
          label: "2-2BL (928세대)",
          shortLabel: "2-2BL",
          badge: "14개동 · 서구 풍암동",
          accentColor: "#7a1f2b",
          summary: [
            { title: "84㎡A·B", value: "206세대 (A 175 · B 31) · 공급 약 113㎡" },
            { title: "102㎡", value: "164세대 · 전용 102.97㎡ · 공급 129.87㎡" },
            { title: "121㎡", value: "170세대 · 전용 121.96㎡ · 공급 153.13㎡" },
            { title: "139㎡A·B·C", value: "378세대 (A 123 · B 129 · C 126) · 전용 약 140㎡" },
            { title: "166㎡", value: "10세대 · 전용 166.98㎡ · 지하 특화" },
          ],
          images: [{ src: `${IMG}/bird-2bl.jpg`, alt: "2BL 조감도", caption: `2BL 조감도 · ${TYPE_NOTE}` }],
        },
      ],
    },
    {
      type: "images",
      sectionId: "contract",
      menuLabel: "분양조건",
      altBg: true,
      engTitle: "CONTRACT",
      sectionTitle: "분양조건",
      sectionDescription: "블록·타입·층에 따라 분양가와 계약조건이 다릅니다. 상담사가 잔여 세대와 함께 안내해 드립니다.",
      items: [
        {
          title: "2027년 8월 입주 예정",
          description: "입주 시기는 공사 진행에 따라 달라질 수 있습니다.",
        },
        {
          title: "분양가 · 계약조건은 상담으로 안내",
          highlight: "대표번호 1844-0729",
          description: "원하시는 블록과 타입을 말씀해 주시면 현재 남아 있는 세대와 분양가, 계약금·중도금 조건을 바로 확인해 안내해 드립니다.",
        },
        {
          title: "방문예약 후 견본주택 상담",
          description: "미리 예약하시면 관심 타입 위주로 기다림 없이 상담받으실 수 있습니다.",
        },
      ],
    },
  ],

  reservation: {
    messagePlaceholder: "관심 블록(1BL·2-1BL·2-2BL)과 타입, 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "© 2026 중앙공원 롯데캐슬 시그니처. All rights reserved.",
    notices: [
      "사업지: 광주광역시 서구 금호동·풍암동 일원 (빛고을중앙공원 1지구 민간공원 조성 특례사업)",
      "시공: 롯데건설",
      "본 사이트의 조감도·배치도는 CG로 실제와 다를 수 있으며, 공원·도로·도시철도 등 주변 계획은 관계기관 사정에 따라 변경·지연될 수 있습니다. 총 세대수에는 임대 세대가 포함되어 있습니다. 계약 전 입주자모집공고를 확인하세요.",
    ],
  },
};

export default site;
