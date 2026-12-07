/*
  현장 페이지 공통 구조. 내용과 섹션 순서는 src/projects/sites/*.js에서 정합니다.
*/
import "./App.css";
import EventPopup from "./components/EventPopup";
import Header from "./components/Header";
import Hero from "./components/HeroSection";
import OverviewSection from "./components/OverviewSection";
import VideoSection from "./components/VideoSection";
import ImageSection from "./components/ImageSection";
import PremiumSection from "./components/PremiumSection";
import BlockTabSection from "./components/BlockTabSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import BottomCTA from "./components/BottomCTA";
import { SiteContext } from "./projects/SiteContext";

/* 섹션 type을 추가하면 build/validateProjects.js에도 추가합니다. */
const SECTION_COMPONENTS = {
  overview: OverviewSection,
  video: VideoSection,
  images: ImageSection,
  cards: PremiumSection,
  tabs: BlockTabSection,
};

function App({ site }) {
  return (
    <SiteContext.Provider value={site}>
      <EventPopup />
      <Header />
      <Hero />
      {site.sections.map((section) => {
        const Section = SECTION_COMPONENTS[section.type];
        return <Section key={section.sectionId} {...section} />;
      })}
      <ContactSection />
      <Footer />
      <BottomCTA />
    </SiteContext.Provider>
  );
}

export default App;
