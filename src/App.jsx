/* 
  호반써밋 첨단3지구 랜딩페이지 전체 구조 (diling.kr/jeil-a6 벤치마킹)

  1. EventPopup (방문예약 이벤트 모달)
  2. Header (투명 -> 스크롤 시 다크 네이비 전환, 모바일 햄버거)
  3. Hero (조감도 배경 + 임팩트 헤드라인 + 사선 리본)
  4. OverviewSection (#overview: 사업안내 + 요약 스펙 표)
  5. ImageSection (#location: 입지환경)
  6. PremiumSection (#premium: 프리미엄 2열 포토 카드 그리드)
  7. ImageSection (#complex: 단지·청약안내)
  8. BlockTabSection (#floor_plan: 7BL/8BL 세그먼트 탭 바)
  9. ContactSection (#reservation: 쿨그레이 상담신청 카드 + 시간 그리드 + 약관 토글)
  10. Footer (클린 화이트 푸터) & BottomCTA (PC 원형 플로팅 / 모바일 하단 바)
*/

import "./App.css";
import EventPopup from "./components/EventPopup";
import Header from "./components/Header";
import Hero from "./components/HeroSection";
import OverviewSection from "./components/OverviewSection";
import ImageSection from "./components/ImageSection";
import PremiumSection from "./components/PremiumSection";
import BlockTabSection from "./components/BlockTabSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import BottomCTA from "./components/BottomCTA";

import { locationContent, complexContent } from "./data/siteContent";

function App() {
  return (
    <>
      <EventPopup />
      <Header />
      <Hero />
      <OverviewSection />

      <ImageSection
        sectionId={locationContent.sectionId}
        engTitle={locationContent.engTitle}
        sectionTitle={locationContent.sectionTitle}
        headlineLine1={locationContent.headlineLine1}
        headlineHighlight={locationContent.headlineHighlight}
        sectionDescription={locationContent.sectionDescription}
        items={locationContent.items}
      />

      <PremiumSection />

      <ImageSection
        sectionId={complexContent.sectionId}
        engTitle={complexContent.engTitle}
        sectionTitle={complexContent.sectionTitle}
        sectionDescription={complexContent.sectionDescription}
        items={complexContent.items}
        isAltBg
      />

      <BlockTabSection />
      <ContactSection />
      <Footer />
      <BottomCTA />
    </>
  );
}

export default App;
