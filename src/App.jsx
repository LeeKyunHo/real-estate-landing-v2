/* 
  호반써밋 첨단3지구 랜딩페이지 전체 구조

  1. Header
  2. Hero (메인 비주얼)
  3. 프리미엄 & 가격경쟁력
  4. 입지환경 & 개발호재
  5. 단지안내 & 청약 포인트
  6. 모델하우스 방문예약
  7. Footer & 하단 고정 CTA 바
*/

import "./App.css";
import EventPopup from "./components/EventPopup";
import Header from "./components/Header";
import Hero from "./components/HeroSection";
import ImageSection from "./components/ImageSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import BottomCTA from "./components/BottomCTA";

import {
  premiumContent,
  locationContent,
  complexContent,
} from "./data/siteContent";

function App() {
  return (
    <>
      <EventPopup />
      <Header />
      <Hero />

      <ImageSection
        sectionId={premiumContent.sectionId}
        sectionTitle={premiumContent.sectionTitle}
        sectionDescription={premiumContent.sectionDescription}
        items={premiumContent.items}
      />

      <ImageSection
        sectionId={locationContent.sectionId}
        sectionTitle={locationContent.sectionTitle}
        sectionDescription={locationContent.sectionDescription}
        items={locationContent.items}
      />

      <ImageSection
        sectionId={complexContent.sectionId}
        sectionTitle={complexContent.sectionTitle}
        sectionDescription={complexContent.sectionDescription}
        items={complexContent.items}
      />

      <ContactSection />
      <Footer />
      <BottomCTA />
    </>
  );
}

export default App;
