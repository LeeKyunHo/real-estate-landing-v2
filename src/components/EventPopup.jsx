import { useRef, useState } from "react";
import { useSite } from "../projects/SiteContext";
import { scrollToSection } from "../utils/scroll";

/* 공통 틀: 상단 ×와 하단 닫기 줄은 고정되고 가운데 내용만 줄어들거나 스크롤됩니다. */
function PopupShell({ className = "", label, onClose, onHideToday, children }) {
  return (
    <div className="popup-overlay" role="dialog" aria-modal="true" aria-label={label}>
      <div className={`popup ${className}`}>
        <button type="button" onClick={onClose} className="popup__x" aria-label="닫기">×</button>
        <div className="popup__scroll">{children}</div>
        <div className="popup-buttons">
          <button type="button" onClick={onHideToday} className="popup-hide">
            오늘 하루 보지 않기
          </button>
          <button type="button" onClick={onClose} className="popup-close">
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

/* 세로로 긴 배너: 좌우로 넘기고, 배너 안에서 위아래로 내려 봅니다. */
function BannerSlides({ banners }) {
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index) => {
    const track = trackRef.current;
    track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" });
  };

  const onScroll = (e) => {
    const { scrollLeft, clientWidth } = e.currentTarget;
    if (clientWidth) setCurrent(Math.round(scrollLeft / clientWidth));
  };

  return (
    <div className="bnr__view">
      <div className="bnr__track" ref={trackRef} onScroll={onScroll}>
        {banners.map((b, i) => (
          <div key={b.src} className="bnr__slide" tabIndex={0} role="group" aria-label={`배너 ${i + 1} / ${banners.length}`}>
            <img src={b.src} alt={b.alt} width="596" height="1800" />
          </div>
        ))}
      </div>
      {current > 0 && (
        <button type="button" className="bnr__arrow bnr__arrow--prev" onClick={() => goTo(current - 1)} aria-label="이전 배너">‹</button>
      )}
      {current < banners.length - 1 && (
        <button type="button" className="bnr__arrow bnr__arrow--next" onClick={() => goTo(current + 1)} aria-label="다음 배너">›</button>
      )}
      {banners.length > 1 && (
        <span className="bnr__count" aria-hidden="true">{current + 1} / {banners.length}</span>
      )}
    </div>
  );
}

export default function EventPopup() {
  const { id, contact, popup } = useSite();
  const [isOpen, setIsOpen] = useState(() => {
    try {
      const lastSeen = Number(localStorage.getItem(`eventPopupSeen:v2:${id}`));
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
      localStorage.setItem(`eventPopupSeen:v2:${id}`, Date.now().toString());
    } catch {
      // ignore
    }
    setIsOpen(false);
  };

  if (!popup || !isOpen) return null;

  const goReserve = () => {
    setIsOpen(false);
    setTimeout(() => scrollToSection("reservation"), 50);
  };

  const shell = { onClose: closePopup, onHideToday: hideToday };

  if (popup.variant === "banner") {
    return (
      <PopupShell className="bnr" label={popup.title} {...shell}>
        {popup.place && <p className="popup__place">{popup.place}</p>}
        <BannerSlides banners={popup.banners} />
        <div className="bnr__foot">
          {popup.note && <p className="bnr__note">{popup.note}</p>}
          <div className="bnr__actions">
            <button type="button" className="bnr__reserve" onClick={goReserve}>
              방문예약 신청
            </button>
            <a href={contact.phoneHref} className="bnr__call">
              전화문의
            </a>
          </div>
        </div>
      </PopupShell>
    );
  }

  if (popup.variant === "brand") {
    return (
      <PopupShell className="brand" label={popup.headline} {...shell}>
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
        </div>
      </PopupShell>
    );
  }

  if (popup.variant === "event") {
    return (
      <PopupShell className="evt" label={popup.title} {...shell}>
        {popup.place && <p className="popup__place">{popup.place}</p>}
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
            {!popup.giftImage && popup.giftEmoji && (
              <div className="evt__gift" aria-hidden="true">{popup.giftEmoji}</div>
            )}
        </div>
        {popup.giftImage && <img className="evt__gift-img" src={popup.giftImage} alt={popup.giftAlt || ""} />}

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
            <button type="button" onClick={goReserve} className="popup-btn popup-big__reserve popup-reserve">
            방문예약 신청
          </button>
          </div>
          {popup.note && <p className="promo__note">{popup.note}</p>}
        </div>
      </PopupShell>
    );
  }

  if (popup.variant === "promo") {
    return (
      <PopupShell className="promo" label={popup.headline} {...shell}>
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
          <button type="button" onClick={goReserve} className="popup-btn promo__reserve popup-reserve">
            방문예약 신청
          </button>
          {popup.note && <p className="promo__note">{popup.note}</p>}
        </div>
      </PopupShell>
    );
  }

  if (popup.variant === "big") {
    return (
      <PopupShell className="popup--big" label={popup.amount} {...shell}>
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
          <button type="button" onClick={goReserve} className="popup-btn popup-big__reserve popup-reserve">
            방문예약 신청
          </button>
        </div>
      </PopupShell>
    );
  }

  return (
    <PopupShell label={popup.title} {...shell}>
      <h2>{popup.title}</h2>
      <p>
        방문예약 후 견본주택을 찾아 주시면
        <br />
        {popup.reward}
      </p>

      <button type="button" onClick={goReserve} className="popup-btn popup-reserve">
            방문예약 신청
          </button>
    </PopupShell>
  );
}
