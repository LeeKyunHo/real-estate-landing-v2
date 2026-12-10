import { useState } from "react";
import { useSite } from "../projects/SiteContext";
import { scrollToSection } from "../utils/scroll";

export default function EventPopup() {
  const { id, contact, popup } = useSite();
  const [isOpen, setIsOpen] = useState(() => {
    try {
      const lastSeen = Number(localStorage.getItem(`eventPopupSeen:${id}`));
      const now = Date.now();
      const oneDay = 24 * 60 * 60 * 1000;
      return !lastSeen || now - lastSeen > oneDay;
    } catch {
      return false;
    }
  });

  const closePopup = () => {
    setIsOpen(false); // 저장 안함 → 다음 방문 시 다시 표시
  };

  const hideToday = () => {
    try {
      localStorage.setItem(`eventPopupSeen:${id}`, Date.now().toString());
    } catch {
      // ignore
    }
    setIsOpen(false);
  };

  if (!popup || !isOpen) return null;

  if (popup.variant === "brand") {
    const goReserve = () => {
      setIsOpen(false);
      setTimeout(() => scrollToSection("reservation"), 50);
    };
    return (
      <div className="popup-overlay" role="dialog" aria-modal="true" aria-label={popup.headline}>
        <div className="popup brand">
          <button type="button" onClick={closePopup} className="evt__x" aria-label="닫기">×</button>
          <div className="brand__img" style={{ backgroundImage: `url(${popup.imagePath})` }}>
            {popup.script && <span className="brand__script">{popup.script}</span>}
          </div>
          <div className="brand__content">
            <div className="brand__logo">
              {popup.logoIcon !== false && (
                <svg viewBox="0 0 60 60" aria-hidden="true">
                  <path d="M2 30 L30 8 L58 30 L30 52 Z M30 20 L16 30 L30 40 L24 30 Z" fill="var(--color-primary)" fillRule="evenodd" />
                </svg>
              )}
              <span>
                <small>{popup.logoSmall}</small>
                {popup.logoLines.map((l) => (
                  <b key={l}>{l}</b>
                ))}
              </span>
            </div>
            <p className="brand__eyebrow">{popup.eyebrow}</p>
            <p className="brand__headline">
              {popup.headline}
              <br />
              <em>{popup.headlineAccent}</em>
              {popup.headlineTail}
            </p>
            <p className="brand__sub">
              {popup.sub}
              <br />
              {popup.subLead} <strong>{popup.subStrong}</strong>
            </p>
            {popup.offer && (
              <div className="brand__offer">
                <span className="brand__offer-label">{popup.offer.label}</span>
                <strong className="brand__offer-amount">{popup.offer.amount}</strong>
                {popup.offer.note && <span className="brand__offer-note">{popup.offer.note}</span>}
              </div>
            )}
            <div className="brand__actions">
              <button type="button" className="brand__reserve" onClick={goReserve}>
                방문예약 신청
              </button>
              <a href={contact.phoneHref} className="brand__call">
                전화문의
              </a>
            </div>
            {popup.chips && (
              <div className="brand__chips">
                {popup.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            )}
            {popup.note && <p className="promo__note">{popup.note}</p>}
            <div className="popup-buttons">
              <button type="button" onClick={closePopup} className="popup-close">
                닫기
              </button>
              <button type="button" onClick={hideToday} className="popup-hide">
                오늘 하루 보지 않기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (popup.variant === "event") {
    return (
      <div className="popup-overlay" role="dialog" aria-modal="true" aria-label={popup.title}>
        <div className="popup evt">
          <button type="button" onClick={closePopup} className="evt__x" aria-label="닫기">×</button>
          <div className="evt__top">
            <p className="evt__kicker">{popup.kicker}</p>
            <p className="evt__title">{popup.title}</p>
            <ul className="evt__rows">
              {popup.rows.map((r) => (
                <li key={r.label}>
                  {r.iconPath ? (
                    <img className="evt__icon evt__icon--img" src={r.iconPath} alt="" aria-hidden="true" />
                  ) : (
                    <span className="evt__icon" aria-hidden="true">{r.icon}</span>
                  )}
                  <span className="evt__label">{r.label}</span>
                  <span className={r.gold ? "evt__value evt__value--gold" : "evt__value"}>{r.value}</span>
                </li>
              ))}
            </ul>
            {popup.giftImage ? (
              <img className="evt__gift-img" src={popup.giftImage} alt={popup.giftAlt || ""} />
            ) : (
              popup.giftEmoji && <div className="evt__gift" aria-hidden="true">{popup.giftEmoji}</div>
            )}
          </div>

          {popup.festa && (
            <div className="evt__festa">
              <p className="evt__festa-title">
                <span>{popup.festa.brand}</span> {popup.festa.title}
              </p>
              <p className="evt__festa-meta">{popup.festa.meta}</p>
              <ol className="evt__prizes">
                {popup.festa.prizes.map((z, i) => (
                  <li key={z}>
                    <b>{i + 1}등</b>
                    {z}
                  </li>
                ))}
              </ol>
              {popup.festa.note && <p className="evt__festa-note">{popup.festa.note}</p>}
            </div>
          )}

          <div className="evt__body">
            <div className="popup-big__actions evt__actions">
              <a href={contact.phoneHref} className="popup-big__call evt__call">
                전화 {contact.phone}
              </a>
              <a href={contact.kakaoHref} target="_blank" rel="noopener noreferrer" className="popup-btn popup-big__kakao">
                카카오톡 상담하기
              </a>
            </div>
            {popup.note && <p className="promo__note">{popup.note}</p>}
            <div className="popup-buttons">
              <button type="button" onClick={closePopup} className="popup-close">
                닫기
              </button>
              <button type="button" onClick={hideToday} className="popup-hide">
                오늘 하루 보지 않기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (popup.variant === "promo") {
    return (
      <div className="popup-overlay" role="dialog" aria-modal="true" aria-label={popup.headline}>
        <div className="popup promo">
          <div className="promo__head">
            {popup.slogan && <p className="promo__slogan">{popup.slogan}</p>}
            <div className="promo__brand">
              <span className="promo__name">{popup.siteName}</span>
              {popup.tag && <span className="promo__tag">{popup.tag}</span>}
            </div>
          </div>

          <div className="promo__main">
            {popup.lead && <p className="promo__lead">{popup.lead}</p>}
            <p className="promo__headline">
              <span className="promo__gold">{popup.headline}</span> {popup.headlineTail}
            </p>
            {popup.details && (
              <ul className="promo__details">
                {popup.details.map((d) => (
                  <li key={d.label}>
                    <span>{d.label}</span>
                    <strong>{d.value}</strong>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {popup.gift && (
            <div className={popup.gift.imagePath ? "promo__gift promo__gift--photo" : "promo__gift"}>
              {popup.gift.imagePath ? (
                <img className="promo__gift-img" src={popup.gift.imagePath} alt={popup.gift.title} />
              ) : (
                <span className="promo__gift-icon" aria-hidden="true">🍷🎁</span>
              )}
              <div className="promo__gift-text">
                <strong>{popup.gift.title}</strong>
                <span>{popup.gift.sub}</span>
              </div>
              {popup.gift.badge && <span className="promo__gift-badge">{popup.gift.badge}</span>}
            </div>
          )}

          <a href={contact.phoneHref} className="promo__call" style={popup.imagePath ? { "--promo-bg": `url(${popup.imagePath})` } : undefined}>
            <span className="promo__call-label">예약/상담</span>
            <span className="promo__call-num">{contact.phone}</span>
            <span className="promo__call-sub">{popup.siteName} 모델하우스 방문예약</span>
          </a>

          <div className="promo__body">
            <a href={contact.kakaoHref} target="_blank" rel="noopener noreferrer" className="popup-btn promo__kakao">
              카카오톡 상담하기
            </a>
            {popup.note && <p className="promo__note">{popup.note}</p>}
            <div className="popup-buttons">
              <button type="button" onClick={closePopup} className="popup-close">
                닫기
              </button>
              <button type="button" onClick={hideToday} className="popup-hide">
                오늘 하루 보지 않기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (popup.variant === "big") {
    return (
      <div className="popup-overlay" role="dialog" aria-modal="true" aria-label={popup.amount}>
        <div className="popup popup--big">
          <div className="popup-big__top">
            {popup.eyebrow && <p className="popup-big__eyebrow">{popup.eyebrow}</p>}
            <p className="popup-big__label">{popup.label}</p>
            <p className="popup-big__amount">{popup.amount}</p>
          </div>
          {popup.description && <p className="popup-big__desc">{popup.description}</p>}
          {popup.note && <p className="popup-big__note">{popup.note}</p>}

          <div className="popup-big__actions">
            <a href={contact.phoneHref} className="popup-big__call">
              전화 {contact.phone}
            </a>
            <a href={contact.kakaoHref} target="_blank" rel="noopener noreferrer" className="popup-btn popup-big__kakao">
              카카오톡 상담하기
            </a>
          </div>

          {popup.keyword && (
            <p className="popup-big__extra">
              카카오톡 상담 시 <strong>&ldquo;{popup.keyword}&rdquo;</strong>라고 남겨주시면 {popup.reward}
            </p>
          )}

          <div className="popup-buttons">
            <button type="button" onClick={closePopup} className="popup-close">
              닫기
            </button>
            <button type="button" onClick={hideToday} className="popup-hide">
              오늘 하루 보지 않기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="popup-overlay" role="dialog" aria-modal="true">
      <div className="popup">
        <h2>{popup.title}</h2>
        <p>
          카카오톡 상담 시<br />
          <strong>&ldquo;{popup.keyword}&rdquo;</strong>라고 남겨주시면<br />
          {popup.reward}
        </p>

        <a
          href={contact.kakaoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="popup-btn"
        >
          카카오톡 상담하기
        </a>

        <div className="popup-buttons">
          <button type="button" onClick={closePopup} className="popup-close">
            닫기
          </button>

          <button type="button" onClick={hideToday} className="popup-hide">
            오늘 하루 보지 않기
          </button>
        </div>
      </div>
    </div>
  );
}
