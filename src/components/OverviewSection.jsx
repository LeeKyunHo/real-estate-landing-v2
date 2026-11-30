/* 
  사업안내 섹션 (#overview) - diling.kr/jeil-a6 벤치마킹
  상단 조감도/현황 이미지 + 하단 얇은 수평 구분선 기반 요약 표
*/

import { overviewContent } from "../data/siteContent";

export default function OverviewSection() {
  return (
    <section id={overviewContent.sectionId} className="landing-section">
      <div className="landing-frame">
        <div className="section-heading">
          <p className="section-heading__eng">{overviewContent.engTitle}</p>
          <h2 className="section-heading__title">{overviewContent.sectionTitle}</h2>
          <span className="section-heading__divider" />
          <p className="section-heading__lead">{overviewContent.headline}</p>
        </div>

        <div className="overview-image-box">
          <img
            src={overviewContent.imagePath}
            alt={overviewContent.imageAlt}
            className="overview-image-box__img"
            loading="lazy"
          />
        </div>

        <dl className="overview-spec-table">
          {overviewContent.specs.map((spec, idx) => (
            <div className="overview-spec-row" key={idx}>
              <dt className="overview-spec-row__label">{spec.label}</dt>
              <dd className="overview-spec-row__value">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
