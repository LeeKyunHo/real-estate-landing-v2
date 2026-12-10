/* 
  공통 이미지 섹션 컴포넌트 (#location, #complex 등)
  - 기본: 상단 와이드 이미지 + 하단 설명 카드
  - compact 레이아웃(newsItems 포함 시): 좌측 소형 썸네일 + 우측 고해상도 텍스트 요약 카드
*/

export default function ImageSection({
  sectionId,
  engTitle,
  sectionTitle,
  headlineLine1,
  headlineHighlight,
  sectionDescription,
  items,
  altBg = false,
}) {
  return (
    <section
      id={sectionId}
      className={`landing-section ${altBg ? "landing-section--alt" : ""}`}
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
          {items.map((item, index) => {
            if (item.layout === "compact" && item.newsItems) {
              return (
                <article
                  className="content-card content-card--compact"
                  key={`${sectionId}-${index}`}
                >
                  <div className="compact-news">
                    <div className="compact-news__thumb-wrap">
                      <img
                        src={item.imagePath}
                        alt={item.title}
                        className="compact-news__thumb"
                        loading="lazy"
                      />
                      <span className="compact-news__caption">관련 보도 원문</span>
                    </div>

                    <div className="compact-news__body">
                      <div className="content-card__title-row">
                        <h3 className="content-card__title">{item.title}</h3>
                        {item.highlight && (
                          <span className="content-card__chip">{item.highlight}</span>
                        )}
                      </div>
                      <p className="content-card__text compact-news__intro">
                        {item.description}
                      </p>

                      <div className="compact-news__list">
                        {item.newsItems.map((news, nIdx) => (
                          <div className="compact-news__item" key={nIdx}>
                            <span className="compact-news__press">{news.press}</span>
                            <h4 className="compact-news__headline">{news.headline}</h4>
                            <ul className="compact-news__points">
                              {news.points.map((pt, pIdx) => (
                                <li key={pIdx}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article className="content-card" key={`${sectionId}-${index}`}>
                {item.imagePath && (
                  <div
                    className={`content-card__image-wrap ${item.imageSize === "small" ? "content-card__image-wrap--small" : ""}`}
                  >
                    <img
                      src={item.imagePath}
                      alt={item.title}
                      className="content-card__image"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="content-card__body">
                  <div className="content-card__title-row">
                    <h3 className="content-card__title">{item.title}</h3>
                    {item.highlight && (
                      <span className="content-card__chip">{item.highlight}</span>
                    )}
                  </div>
                  <p className="content-card__text">{item.description}</p>
                  {item.note && <p className="content-card__note">※ {item.note}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
