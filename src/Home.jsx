/* 첫 화면: 분양 현장 목록. 종료되었거나 없는 주소로 들어오면 안내 문구와 함께 보여줍니다. */
import { SITE_NAME, defaultContact } from "./projects/common.js";
import { openProjects } from "./projects/index.js";
import "./App.css";

export default function Home({ isNotice = false, endedName }) {
  const credits = [...new Set(openProjects.map(({ card }) => card.credit).filter(Boolean))];
  const hasProjects = openProjects.length > 0;

  let title = "전남광주통합특별시 분양 현장";
  let lead = "관심 있는 현장을 선택해 정보를 확인하고 방문을 예약하세요.";
  if (endedName) {
    title = `${endedName} 분양 안내가 종료되었습니다`;
    lead = "지금 안내 중인 다른 현장을 확인해 보세요.";
  } else if (isNotice) {
    title = "페이지를 찾을 수 없습니다";
    lead = "주소가 바뀌었거나 안내가 종료된 페이지입니다. 지금 안내 중인 현장을 확인해 보세요.";
  }
  if (!hasProjects) lead = "새로운 분양 현장을 준비하고 있습니다.";

  return (
    <div className="home">
      <header className="home__header">
        <a href="/" className="home__brand">
          {SITE_NAME}
        </a>
        <a href={defaultContact.phoneHref} className="home__call">
          {defaultContact.phone}
        </a>
      </header>

      <main className="home__main">
        <h1 className="home__title">{title}</h1>
        <p className="home__lead">{lead}</p>

        <div className="home__grid">
          {openProjects.map(({ id, name, card }) => (
            <a className="home-card" href={`/${id}/`} key={id}>
              <img className="home-card__img" src={card.imagePath} alt="" />
              <div className="home-card__body">
                <p className="home-card__location">{card.location}</p>
                <h2 className="home-card__name">{name}</h2>
                <p className="home-card__highlight">
                  {card.highlight} <small>{card.note}</small>
                </p>
                <ul className="home-card__facts">
                  {card.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <span className="home-card__more">현장 보기</span>
              </div>
            </a>
          ))}
        </div>
      </main>

      <footer className="home__footer">
        <p>궁금한 점은 편하게 문의하세요.</p>
        <div className="home__actions">
          <a href={defaultContact.phoneHref} className="home__action home__action--call">
            전화 상담
          </a>
          <a
            href={defaultContact.kakaoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="home__action home__action--kakao"
          >
            카카오톡 상담
          </a>
        </div>
        <p className="home__notice">
          담당자 {defaultContact.manager} · 이미지는 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.
          {credits.map((credit) => (
            <span className="footer__notice" key={credit}>
              {credit}
            </span>
          ))}
        </p>
        <a href="/privacy/" className="privacy-link">
          개인정보처리방침
        </a>
      </footer>
    </div>
  );
}
