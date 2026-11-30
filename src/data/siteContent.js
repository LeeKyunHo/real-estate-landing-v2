/* 
  호반써밋 첨단3지구 랜딩페이지 콘텐츠 데이터
  문구, 메뉴, 섹션별 이미지 경로를 한 곳에서 관리
*/

export const siteMenu = [
  { label: "홈", targetId: "home" },
  { label: "프리미엄", targetId: "premium" },
  { label: "입지·호재", targetId: "location" },
  { label: "단지·청약", targetId: "complex" },
  { label: "방문예약", targetId: "reservation" },
];

export const headerContent = {
  logoText: "호반써밋 첨단3지구",
};

export const heroContent = {
  subtitle: "광주 첨단3지구 마지막 분양가 상한제 · 평당 1,500만 원대",
  title: "호반써밋 첨단3지구",
  description:
    "삼성전자·앰코 3조 2,400억 투자 수혜와 국가 AI 집적단지 비전! 7BL·8BL 총 805세대 모델하우스 방문예약 접수 중입니다.",
  buttonText: "모델하우스 방문예약",
  imagePath: "/images/hero/hero-main.jpg",
};

/* 프리미엄 & 분양가 비교 섹션 */
export const premiumContent = {
  sectionId: "premium",
  sectionTitle: "프리미엄 & 가격경쟁력",
  sectionDescription:
    "분양가 상한제 적용으로 합리적인 분양가와 미래가치를 동시에 누리실 수 있습니다.",
  items: [
    {
      title: "광주 주요 단지 평당가 비교",
      description:
        "광주 신축 아파트 평당 1,714~2,800만 원대 시대, 첨단3지구 호반써밋은 평당 1,500만 원대의 합리적인 분양가로 공급됩니다.",
      imagePath: "/images/premium/price-compare.jpg",
    },
    {
      title: "분양가 상한제 공공택지 프리미엄",
      description:
        "분양가 상한제 적용 택지개발지구와 브랜드 대단지가 만나 검증된 미래가치를 기대할 수 있습니다.",
      imagePath: "/images/premium/godeok-chart.jpg",
    },
    {
      title: "호반써밋 첨단3지구 특별한 세 가지",
      description:
        "분양가 상한제 적용, 첨단3지구 내 첫 호반써밋 공급, 산업단지 특별공급(전국청약 가능) 혜택을 확인하세요.",
      imagePath: "/images/premium/special-3.jpg",
    },
    {
      title: "스마트 신도시 프리미엄 8",
      description:
        "북구 최대 신도시, 직주근접, 광역교통망, 도보권 학세권과 생활인프라를 모두 갖춘 완성형 신도시입니다.",
      imagePath: "/images/premium/premium-8.jpg",
    },
  ],
};

/* 입지환경 & 개발호재 섹션 */
export const locationContent = {
  sectionId: "location",
  sectionTitle: "입지환경 & 개발호재",
  sectionDescription:
    "삼성전자·앰코 3조 원대 투자와 AI 영재고, 광역 교통망이 만드는 광주의 새로운 중심지입니다.",
  items: [
    {
      title: "첨단3지구 입지 브로슈어",
      description:
        "광주 마지막 분양가 상한제 아파트, 7BL(84㎡ 356세대)·8BL(117·135㎡ 449세대) 핵심 입지를 한눈에 확인하실 수 있습니다.",
      imagePath: "/images/location/location-brochure.jpg",
    },
    {
      title: "첨단3지구 주요시설 현황 및 조감도",
      description:
        "1·2·3공구 AI 집적단지, 의료산업 클러스터, 초·중학교 및 7BL·8BL 단지 배치를 살펴보실 수 있습니다.",
      imagePath: "/images/location/facility-map.jpg",
    },
    {
      title: "위성 입지 & 광역 접근성",
      description:
        "상무지구~첨단산단 도로 개설 및 지하철 2호선(예정)으로 더욱 빨라지는 쾌속 교통망을 누립니다.",
      imagePath: "/images/location/satellite-map.jpg",
    },
    {
      title: "사통팔달 교통 여건",
      description:
        "호남고속도로, 빛고을대로, 상무~첨단산단 직결도로 등 도심과 산단을 잇는 핵심 교통축입니다.",
      imagePath: "/images/location/traffic-plan.jpg",
    },
    {
      title: "AI 영재고 & 국립심뇌혈관센터 호재",
      description:
        "GIST 부설 AI 영재고(665억)와 국립심뇌혈관센터(769억) 등 탄탄한 교육·의료 인프라가 조성됩니다.",
      imagePath: "/images/location/ai-school-medical.jpg",
    },
    {
      title: "국가 AI 집적단지 비전",
      description:
        "6,200억 규모 국가 AI 데이터센터와 연구개발 인프라가 모이는 대한민국 AI 중심도시로 성장합니다.",
      imagePath: "/images/location/ai-cluster-news.jpg",
    },
    {
      title: "삼성전자·앰코 3조 원대 투자 수혜",
      description:
        "대기업 및 글로벌 반도체·공조 산업 투자로 풍부한 직주근접 배후 수요가 기대됩니다.",
      imagePath: "/images/location/samsung-amkor-news.jpg",
    },
  ],
};

/* 단지안내 & 청약 포인트 섹션 */
export const complexContent = {
  sectionId: "complex",
  sectionTitle: "단지안내 & 청약 포인트",
  sectionDescription:
    "7BL·8BL 총 805세대 규모와 산업단지 특별공급·1순위 청약 조건을 안내해 드립니다.",
  items: [
    {
      title: "호반건설 · 호반써밋 브랜드",
      description:
        "시공능력평가 TOP10, 주택도시보증공사 AAA등급, 브랜드평가 TOP6의 신뢰할 수 있는 주거 브랜드입니다.",
      imagePath: "/images/complex/brand-hoban.jpg",
    },
    {
      title: "7BL 사업개요 (84A · 84B 타입 356세대)",
      description:
        "실수요자 선호도가 높은 국민평형 84㎡ 356세대 규모로 세대당 1.50대의 넉넉한 주차 공간을 제공합니다.",
      imagePath: "/images/complex/block7-overview.jpg",
    },
    {
      title: "8BL 사업개요 (117A · 117B · 135 타입 449세대)",
      description:
        "희소가치 높은 중대형 평형 449세대 규모로 세대당 1.64대의 여유로운 확장형 주차장을 갖췄습니다.",
      imagePath: "/images/complex/block8-overview.jpg",
    },
    {
      title: "산업단지 특별공급 핵심 포인트",
      description:
        "청약통장 불필요, 소득 기준 심사 없음, 대상자 확인서로 신청 가능한 광주 최초 산단 특공 기회입니다.",
      imagePath: "/images/complex/special-supply.jpg",
    },
    {
      title: "1순위 청약 체크포인트",
      description:
        "만 19세 이상 전국 청약 가능 여부와 세대주·청약통장 요건을 간편하게 확인하실 수 있습니다.",
      imagePath: "/images/complex/subscription-check.jpg",
    },
    {
      title: "청약 주요 특징 요약",
      description:
        "연구개발특구 전국청약 및 7BL·8BL 동시청약이 가능하며, 자세한 상담은 1844-0729로 문의해 주세요.",
      imagePath: "/images/complex/subscription-features.jpg",
    },
  ],
};

export const reservationContent = {
  sectionId: "reservation",
  sectionTitle: "모델하우스 방문예약",
  sectionDescription: "방문예약 등록 시 분양 정보와 일정 안내를 도와드립니다.",
};
