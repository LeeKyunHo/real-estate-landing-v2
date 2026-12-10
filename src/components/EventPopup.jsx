import { useState } from "react";
import { useSite } from "../projects/SiteContext";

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
            <div className="promo__gift">
              <span className="promo__gift-icon" aria-hidden="true">🍷🎁</span>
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
