/* 
  프리미엄 섹션 (#premium) - diling.kr/jeil-a6 2열 포토 카드 그리드 벤치마킹
*/


export default function PremiumSection(content) {
  return (
    <section id={content.sectionId} className={`landing-section ${content.altBg ? "landing-section--alt" : ""}`}>
      <div className="landing-frame">
        <div className="section-heading">
          <p className="section-heading__eng">{content.engTitle}</p>
          <h2 className="section-heading__title">{content.sectionTitle}</h2>
          <span className="section-heading__divider" />
          <p className="section-heading__lead">{content.headline}</p>
        </div>

        <div className="premium-grid">
          {content.items.map((item, idx) => (
            <article className="premium-card" key={idx}>
              <div className="premium-card__media">
                <img
                  src={item.imagePath}
                  alt={item.title}
                  className="premium-card__img"
                  loading="lazy"
                />
                <span className="premium-card__badge">{item.badge}</span>
              </div>

              <div className="premium-card__body">
                <h3 className="premium-card__title">{item.title}</h3>
                <p className="premium-card__emphasis">{item.emphasis}</p>
                <p className="premium-card__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
