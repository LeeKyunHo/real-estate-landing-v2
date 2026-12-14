/* 현장 쇼츠 영상 섹션  */

export default function VideoSection(content) {
  return (
    <section id={content.sectionId} className={`landing-section ${content.altBg ? "landing-section--alt" : ""}`}>
      <div className="landing-frame">
        <div className="section-heading">
          <p className="section-heading__eng">{content.engTitle}</p>
          <h2 className="section-heading__title">{content.sectionTitle}</h2>
          <span className="section-heading__divider" />
        </div>

        <div className="video-grid">
          {content.items.map((item) => (
            <figure className="video-card" key={item.src}>
              <video
                className="video-card__player"
                src={item.src}
                poster={item.poster}
                controls
                playsInline
                preload="none"
                aria-label={item.title}
              />
              <figcaption className="video-card__title">{item.title}</figcaption>
            </figure>
          ))}
        </div>
        {content.note && <p className="video-note">{content.note}</p>}
      </div>
    </section>
  );
}
