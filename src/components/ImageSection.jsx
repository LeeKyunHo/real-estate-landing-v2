/* 
  공통 이미지 섹션 컴포넌트 (#location, #complex 등)
  diling.kr/jeil-a6 1050px 중앙 프레임 & 하이라이트 헤드라인 스타일
*/

export default function ImageSection({
  sectionId,
  engTitle,
  sectionTitle,
  headlineLine1,
  headlineHighlight,
  sectionDescription,
  items,
  isAltBg = false,
}) {
  return (
    <section
      id={sectionId}
      className={`landing-section ${isAltBg ? "landing-section--alt" : ""}`}
    >
      <div className="landing-frame">
        <div className="section-heading">
          {engTitle && <p className="section-heading__eng">{engTitle}</p>}
          <h2 className="section-heading__title">{sectionTitle}</h2>
          <span className="section-heading__divider" />
          {(headlineLine1 || headlineHighlight) && (
            <p className="section-heading__headline">
              {headlineLine1}
              {headlineLine1 && headlineHighlight && <br />}
              {headlineHighlight && (
                <mark className="section-heading__highlight">{headlineHighlight}</mark>
              )}
            </p>
          )}
          {sectionDescription && (
            <p className="section-heading__desc">{sectionDescription}</p>
          )}
        </div>

        <div className="content-card-list">
          {items.map((item, index) => (
            <article className="content-card" key={`${sectionId}-${index}`}>
              <div className="content-card__image-wrap">
                <img
                  src={item.imagePath}
                  alt={item.title}
                  className="content-card__image"
                  loading="lazy"
                />
              </div>

              <div className="content-card__body">
                <div className="content-card__title-row">
                  <h3 className="content-card__title">{item.title}</h3>
                  {item.highlight && (
                    <span className="content-card__chip">{item.highlight}</span>
                  )}
                </div>
                <p className="content-card__text">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
