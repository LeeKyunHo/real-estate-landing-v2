import { defaultContact } from "../common.js";

/*
  송암공원 중흥S-클래스 SK VIEW 현장 데이터
  기존 송암공원 랜딩페이지 원본 이미지(11장)를 현재 멀티사이트 구조로 복구·고도화
*/

const IMG = "/images/songam";
const PLAN_NOTE = "평면도는 이해를 돕기 위한 것으로 실제와 다를 수 있으며 옵션 선택에 따라 달라질 수 있습니다.";
const CG_NOTE = "CG·이미지는 이해를 돕기 위한 것으로 실제와 다를 수 있습니다.";

const site = {
  id: "songam",
  status: "open",
  name: "송암공원 중흥S-클래스 SK VIEW",

  meta: {
    title: "송암공원 중흥S-클래스 SK VIEW | 전남광주통합특별시 모델하우스 방문예약",
    description:
      "전남광주통합특별시 남구 송암공원 중흥S-클래스 SK VIEW · 지하 3층~지상 27층 17개동 1,575세대 · 2028년 1월 입주 예정 · 송암근린공원 민간공원 특례사업 · 모델하우스 방문예약 안내",
    image: `${IMG}/hero/hero-main.jpg`,
  },

  card: {
    location: "전남광주통합특별시 남구 송하동 · 송암근린공원",
    highlight: "1,575세대 대단지",
    note: "단지 옆 초등학교 계획",
    facts: ["1,575세대", "최고 27층", "전용 84~108㎡"],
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
    eyebrow: "광주 남구 송하동 · 송암근린공원 민간공원 특례사업",
    headlineAccent: "송암공원 중흥 SK뷰",
    headlineSub: "약 37만㎡ 송암근린공원 옆 1,575세대 대단지",
    ribbons: [
      "2028년 1월 입주 예정",
      "단지 바로 옆 초등학교 설립 계획(계획 단계)",
      "전용 84㎡ · 108㎡, 총 1,575세대",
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
        { label: "규모", value: "지하 3층 ~ 지상 27층, 17개동 (남향 위주 배치)" },
        { label: "총 세대수", value: "총 1,575세대 (84㎡A 591 · 84㎡B 419 · 84㎡C 196 · 108㎡ 369)" },
        { label: "주차 대수", value: "총 2,400대 (세대당 1.52대)" },
        { label: "입주 예정", value: "2028년 1월" },
        { label: "분양가 · 계약조건", value: "상담 시 안내" },
        { label: "교육환경", value: "단지 바로 옆 초등학교(계획) · 효천·진월·봉선동 학원가 인접" },
        { label: "교통환경", value: "서문대로 · 송암IC · 효덕IC · 제2순환도로 · 효천역 이용 가능" },
        { label: "자연환경", value: "약 37만㎡ 송암근린공원(생태학습장·야영장 등) 인접 숲세권" },
      ],
    },
    {
      type: "images",
      sectionId: "location",
      menuLabel: "입지환경",
      altBg: true,
      engTitle: "LOCATION & VISION",
      sectionTitle: "입지환경",
      headlineLine1: "남구 효천·진월·봉선과 서구 풍암·금호를 잇는",
      headlineHighlight: "송암근린공원 옆 중심 입지",
      sectionDescription: "초등학교 설립과 공원 조성 등 개발계획은 관계기관 사정에 따라 변경될 수 있습니다.",
      items: [
        {
          title: "주거·교통·교육 환경",
          highlight: "서문대로 · 송암IC · 효덕IC · 효천역",
          description:
            "지도 오른쪽 안내를 정리했습니다. 주거: 효천지구·진월지구와 생활권을 공유하고 송암공원과 자연환경을 함께 누립니다. 교통: 서문대로·송암IC, 효천역·효덕IC를 통한 제2순환도로로 시내외 이동이 편리합니다. 교육: 단지 옆 초등학교(계획)와 진월·봉선동 학원가가 가깝습니다. 편의: 송암공원 안 생태학습장·야영장 등 약 37만㎡ 규모 공원 조성, 송암산단 도시재생 혁신지구와 효천역 디지털 콘텐츠밸트 계획이 있습니다.",
          note: CG_NOTE,
          imagePath: `${IMG}/location/location-overview.jpg`,
        },
        {
          title: "단지 옆 초등학교 계획",
          highlight: "초등학교(계획) · 송암문화복지센터",
          description:
            "위성지도에는 단지(왼쪽)와 초등학교 계획 부지, 송암문화복지센터, 송암근린공원이 표시되어 있습니다. 단지 옆 초등학교는 설립 계획 단계이며, 인근에 인성고·효천중·효천초·광주대학교가 있습니다.",
          note: "민간공원특례사업 및 학교부지계획[출처: 광주광역시 고시 제2023-306호]. 이미지의 학군 프리미엄 그래프는 한국조세연구원 보고서 기반 참고 자료이며 이 단지의 가격을 보장하지 않습니다. " + CG_NOTE,
          imagePath: `${IMG}/location/location-premium.jpg`,
        },
      ],
    },

    {
      type: "cards",
      sectionId: "premium",
      menuLabel: "프리미엄",
      engTitle: "PREMIUM",
      sectionTitle: "프리미엄",
      headline: "공원과 학교, 커뮤니티를\n가까이에서 누리는 생활",
      items: [
        {
          badge: "PARK",
          title: "약 37만㎡ 송암근린공원",
          emphasis: "활빛마당 · 솔빛마당 · 늘빛마당",
          description: "공원은 활빛마당(운동·놀이), 솔빛마당, 늘빛마당으로 나뉘어 조성이 계획되어 있습니다. 활빛마당에는 송암문화복지센터, 공식 규격 축구장, 송암야영장, 모험놀이터, 발물놀이터가 포함됩니다. (조성계획 기준)",
          imagePath: `${IMG}/location/location-premium-2.jpg`,
        },
        {
          badge: "CULTURE",
          title: "송암문화복지센터 계획",
          emphasis: "수영장 · 체육관 · 클라이밍 · VR 체험관",
          description: "층별 계획: 1층 유아도서관·다목적체육관, 2층 문화교실·피트니스, 3층 체험관(IT·VR·AR)·동아리실, 4층 북카페(야외테라스), 지하 수영장(6개 레인과 유아풀)과 클라이밍장이 계획되어 있습니다. 시설 구성은 변경될 수 있습니다.",
          imagePath: `${IMG}/complex/complex-facility.jpg`,
        },
        {
          badge: "COMMUNITY",
          title: "단지 내 커뮤니티센터",
          emphasis: "휘트니스 · 실내골프연습장 · 다목적 체육시설",
          description: "지하 1층(B1)에 휘트니스센터·실내골프연습장·입주민회의실·다함께 돌봄센터, 지하 2층(B2)에 다목적 실내체육시설과 탁구장을 계획했습니다.",
          imagePath: `${IMG}/complex/complex-community.jpg`,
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
      sectionDescription: "101동~117동 배치입니다. 단지 안에는 어린이놀이터 1~4, 어린이집, 유아놀이터, 경로당, 독서실, 작은도서관, 근린생활시설이 계획되어 있고, 오른쪽에 초등학교 부지(계획)와 송암근린공원이 접해 있습니다.",
      items: [
        {
          title: "단지 배치도",
          highlight: "총 1,575세대",
          description: "84㎡A 591세대, 84㎡B 419세대, 84㎡C 196세대, 108㎡ 369세대로 구성됩니다. 주출입구는 북쪽 도로, 부출입구는 서쪽에 있습니다.",
          note: "단지 배치도는 CG로 실제 시공과 차이가 있을 수 있으며 출입구 디자인, 조경, 시설물 위치는 변경될 수 있습니다.",
          imagePath: `${IMG}/complex/complex-layout.jpg`,
        },
      ],
    },

    {
      type: "tabs",
      sectionId: "floor_plan",
      menuLabel: "타입안내",
      engTitle: "UNIT PLAN",
      sectionTitle: "타입안내",
      sectionDescription:
        "타입을 선택하면 세대수와 면적, 평면을 볼 수 있습니다.",
      tabs: [
        {
          id: "84a",
          label: "84㎡A (591세대)",
          shortLabel: "84㎡A",
          badge: "591세대 · 4Bay 판상형",
          accentColor: "#2f5d50",
          summary: [
            { title: "구성", value: "침실 2 · 거실 · 안방 · 욕실 2 · 주방 팬트리 · 드레스룸 · 파우더룸" },
            { title: "전용 / 주거공용", value: "84.9499㎡ (25.70평) / 24.7296㎡ (7.48평)" },
            { title: "공급 / 계약", value: "109.6795㎡ (33.18평) / 169.4258㎡ (51.25평)" },
            { title: "구조", value: "4Bay 판상형, 남향 위주 배치" },
            { title: "확장 시", value: "발코니 확장 면적 약 8.25평 (확장 기본형 기준)" },
            { title: "특징", value: "현관 신발장 양면 배치, 안방 드레스룸 창호로 환기, 주방특화(옵션) 선택 가능" },
          ],
          images: [{ src: `${IMG}/floorplan/floorplan.jpg`, alt: "송암공원 중흥 SK뷰 84㎡A 평면도", caption: `송암공원 중흥 SK뷰 84㎡A 평면도 · ${PLAN_NOTE}` }],
        },
        {
          id: "84b",
          label: "84㎡B (419세대)",
          shortLabel: "84㎡B",
          badge: "419세대 · 3면 개방 타워형",
          accentColor: "#2f5d50",
          summary: [
            { title: "구성", value: "침실 3(알파룸 포함) · 안방 · 욕실 2 · 거실 · 주방 · 팬트리 · 드레스룸" },
            { title: "전용 / 주거공용", value: "84.8803㎡ (25.68평) / 28.3668㎡ (8.58평)" },
            { title: "공급 / 계약", value: "113.2471㎡ (34.26평) / 172.9446㎡ (52.32평)" },
            { title: "구조", value: "개방감 높은 타워형, 거실 3면 창" },
            { title: "확장 시", value: "발코니 확장 면적 약 10.15평 (확장 기본형 기준)" },
            { title: "특징", value: "안방 알파룸(옵션), 거실 폭 약 5m의 개방형 거실" },
          ],
          images: [{ src: `${IMG}/floorplan/floorplan-2.jpg`, alt: "송암공원 중흥 SK뷰 84㎡B 평면도", caption: `송암공원 중흥 SK뷰 84㎡B 평면도 · ${PLAN_NOTE}` }],
        },
        {
          id: "84c",
          label: "84㎡C (196세대)",
          shortLabel: "84㎡C",
          badge: "196세대 · 3면 발코니 특화",
          accentColor: "#2f5d50",
          summary: [
            { title: "구성", value: "침실 2 · 알파룸(옵션) · 안방 · 욕실 2 · 거실 · 주방 팬트리 · 드레스룸 · 파우더룸" },
            { title: "전용 / 주거공용", value: "84.9831㎡ (25.71평) / 26.0407㎡ (7.88평)" },
            { title: "공급 / 계약", value: "111.0238㎡ (33.58평) / 170.7935㎡ (51.67평)" },
            { title: "구조", value: "거실 2면 창호, 넉넉한 서비스면적의 3면 발코니" },
            { title: "확장 시", value: "발코니 확장 면적 약 11.02평 (확장 기본형 기준)" },
            { title: "특징", value: "알파룸(옵션)과 팬트리, 드레스룸으로 수납 공간 구성" },
          ],
          images: [{ src: `${IMG}/floorplan/floorplan-3.jpg`, alt: "송암공원 중흥 SK뷰 84㎡C 평면도", caption: `송암공원 중흥 SK뷰 84㎡C 평면도 · ${PLAN_NOTE}` }],
        },
        {
          id: "108",
          label: "108㎡ (369세대)",
          shortLabel: "108㎡",
          badge: "369세대 · 4Bay 대형 판상형",
          accentColor: "#2f5d50",
          summary: [
            { title: "구성", value: "침실 2 · 안방 · 욕실 2 · 거실 · 주방 · 현관 팬트리 · 드레스룸 · 파우더룸" },
            { title: "전용 / 주거공용", value: "108.5276㎡ (32.83평) / 30.1335㎡ (9.12평)" },
            { title: "공급 / 계약", value: "138.6611㎡ (41.94평) / 214.9900㎡ (65.03평)" },
            { title: "구조", value: "4Bay 대형 판상형, 맞통풍 구조" },
            { title: "확장 시", value: "발코니 확장 면적 약 9.53평 (확장 기본형 기준)" },
            { title: "특징", value: "확장형 드레스룸(옵션)과 주방 팬트리(옵션), 거실 폭 약 5.1m" },
          ],
          images: [{ src: `${IMG}/floorplan/floorplan-4.jpg`, alt: "송암공원 중흥 SK뷰 108㎡ 평면도", caption: `송암공원 중흥 SK뷰 108㎡ 평면도 · ${PLAN_NOTE}` }],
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
      sectionDescription: "타입과 층에 따라 분양가와 계약조건이 다릅니다. 상담사가 잔여 세대와 함께 안내해 드립니다.",
      items: [
        {
          title: "2028년 1월 입주 예정",
          description: "입주 시기는 공사 진행에 따라 달라질 수 있습니다.",
        },
        {
          title: "분양가 · 계약조건은 상담으로 안내",
          highlight: "대표번호 1844-0729",
          description: "원하시는 타입을 말씀해 주시면 현재 남아 있는 세대와 분양가, 계약금·중도금 조건을 바로 확인해 안내해 드립니다.",
        },
        {
          title: "방문예약 후 견본주택 상담",
          description: "미리 예약하시면 관심 타입 위주로 기다림 없이 상담받으실 수 있습니다.",
        },
      ],
    },
  ],

  popup: {
    variant: "brand",
    imagePath: `${IMG}/hero/hero-main.jpg`,
    script: "Songam Park SK VIEW",
    logoIcon: false,
    logoSmall: "송암공원 중흥S-클래스",
    logoLines: ["SK VIEW"],
    eyebrow: "약 37만㎡ 송암근린공원 옆 숲세권",
    headline: "공원을 품은",
    headlineAccent: "1,575세대",
    headlineTail: " 대단지",
    sub: "2028년 1월 입주 예정 · 단지 옆 초등학교 계획",
    subLead: "송암공원 중흥 SK뷰",
    subStrong: "지금 계약 가능",
    offer: {
      label: "108㎡ 계약 시 현금 캐시백",
      amount: "1,500만 원",
      note: "지급 시기와 조건은 상담 시 안내 · 혜택은 조기 종료될 수 있습니다.",
    },
    chips: ["최고 27층 · 17개동", "전용 84~108㎡", "광주 남구 송하동"],
    note: "이미지는 CG로 실제와 다를 수 있으며, 초등학교 등 주변 계획은 관계기관 사정에 따라 변경될 수 있습니다.",
  },


  reservation: {
    surveyName: "송암공원", // 설문 질문에 들어가는 이름. Meta 광고 양식과 같게 씁니다.
    hours: "매일 10:00 ~ 18:00",
    messagePlaceholder: "관심 타입(84㎡A·B·C / 108㎡)이나 궁금하신 점을 적어주세요.",
  },

  footer: {
    copyright: "© 2026 송암공원 중흥S-클래스 SK VIEW. All rights reserved.",
    notices: [
      "사업지: 광주광역시 남구 송하동 일원 (송암근린공원 민간공원 특례사업)",
      "시공: 중흥토건 · SK에코플랜트 컨소시엄",
      "본 사이트의 CG와 이미지는 이해를 돕기 위한 것으로 실제와 다를 수 있습니다. 평면은 옵션 선택에 따라 달라질 수 있습니다.",
      "마감재·조경·단지 시설은 인허가와 설계 변경에 따라, 초등학교·공원·문화복지센터 등 주변 개발계획은 관계기관 사정에 따라 변경·지연·취소될 수 있습니다. 계약 전 입주자모집공고를 확인하세요.",
    ],
  },
};

export default site;
