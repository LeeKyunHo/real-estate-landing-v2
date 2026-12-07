/* 
  메인 비주얼 섹션 (diling.kr/jeil-a6 벤치마킹)
  - 고해상도 조감도 배경 + 상하단 그라데이션 오버레이
  - 초대형 강조 분양가 헤드라인 + 사선 리본 뱃지 2단 + 헤어라인 서브카피
*/

import { useSite } from "../projects/SiteContext";
import { scrollToSection } from "../utils/scroll";

export default function Hero() {
  const { contact, hero, sections } = useSite();
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${hero.imagePath})`,
      }}
    >
      <div className="hero__overlay">
        <div className="hero__content">
          <p className="hero__eyebrow">{hero.eyebrow}</p>

          <h1 className="hero__title">
            <span className="hero__title-accent">{hero.headlineAccent}</span>
            <span className="hero__title-sub">{hero.headlineSub}</span>
          </h1>

          <div className="hero__ribbons">
            {hero.ribbons.map((text, idx) => (
              <div
                key={idx}
                className={`hero__ribbon ${idx === 1 ? "hero__ribbon--gold" : ""}`}
              >
                <span>{text}</span>
              </div>
            ))}
          </div>

          {hero.footnote && (
            <div className="hero__footnote-wrap">
              <span className="hero__hairline" />
              <p className="hero__footnote">{hero.footnote}</p>
              <span className="hero__hairline" />
            </div>
          )}

          <div className="hero__actions">
            <button
              className="hero__button hero__button--primary"
              type="button"
              onClick={() => scrollToSection("reservation")}
            >
              {hero.buttonText}
            </button>
            <a
              href={contact.phoneHref}
              className="hero__button hero__button--outline"
            >
              대표문의 {contact.phone}
            </a>
          </div>
        </div>

        <button
          className="scroll-indicator"
          type="button"
          onClick={() => scrollToSection(sections[0]?.sectionId || "reservation")}
          aria-label="다음 섹션으로 스크롤"
        >
          ↓
        </button>
      </div>
    </section>
  );
}
