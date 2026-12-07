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
