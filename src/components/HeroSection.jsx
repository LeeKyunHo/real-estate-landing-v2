/* 
  메인 비주얼 섹션 (diling.kr/jeil-a6 벤치마킹)
  - 고해상도 조감도 배경 + 상하단 그라데이션 오버레이
  - 초대형 강조 분양가 헤드라인 + 사선 리본 뱃지 2단 + 헤어라인 서브카피
*/

import { headerContent, heroContent } from "../data/siteContent";
import { scrollToSection } from "../utils/scroll";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${heroContent.imagePath})`,
      }}
    >
      <div className="hero__overlay">
        <div className="hero__content">
          <p className="hero__eyebrow">{heroContent.eyebrow}</p>

          <h1 className="hero__title">
            <span className="hero__title-accent">{heroContent.headlineAccent}</span>
            <span className="hero__title-sub">{heroContent.headlineSub}</span>
          </h1>

          <div className="hero__ribbons">
            {heroContent.ribbons.map((text, idx) => (
              <div
                key={idx}
                className={`hero__ribbon ${idx === 1 ? "hero__ribbon--gold" : ""}`}
              >
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="hero__footnote-wrap">
            <span className="hero__hairline" />
            <p className="hero__footnote">{heroContent.footnote}</p>
            <span className="hero__hairline" />
          </div>

          <div className="hero__actions">
            <button
              className="hero__button hero__button--primary"
              type="button"
              onClick={() => scrollToSection("reservation")}
            >
              {heroContent.buttonText}
            </button>
            <a
              href={headerContent.phoneHref}
              className="hero__button hero__button--outline"
            >
              대표문의 {headerContent.phone}
            </a>
          </div>
        </div>

        <button
          className="scroll-indicator"
          type="button"
          onClick={() => scrollToSection("overview")}
          aria-label="사업안내 섹션으로 스크롤"
        >
          ↓
        </button>
      </div>
    </section>
  );
}
