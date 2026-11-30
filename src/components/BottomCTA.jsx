/* 
  반응형 플로팅 / 하단 고정 CTA (diling.kr/jeil-a6 벤치마킹)
  - PC (>768px): 우측 하단 수직 원형 플로팅 버튼 (전화 문의 · 카톡 상담 · 방문 예약)
  - 모바일 (<=768px): 뷰포트 최하단 고정 3분할 액션 바
*/

import { headerContent } from "../data/siteContent";
import { scrollToSection } from "../utils/scroll";

export default function BottomCTA() {
  const handleReserveClick = (e) => {
    e.preventDefault();
    scrollToSection("reservation");
  };

  return (
    <>
      {/* PC 우측 하단 원형 플로팅 버튼 */}
      <aside className="cta-floating" aria-label="빠른 상담 메뉴">
        <a
          href={headerContent.phoneHref}
          className="cta-floating__circle cta-floating__circle--dark"
          aria-label={`전화 문의 ${headerContent.phone}`}
        >
          <span className="cta-floating__icon">📞</span>
          <span className="cta-floating__label">전화 문의</span>
        </a>

        <a
          href={headerContent.kakaoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-floating__circle cta-floating__circle--kakao"
          aria-label="카카오톡 상담"
        >
          <span className="cta-floating__icon">💬</span>
          <span className="cta-floating__label">카톡 상담</span>
        </a>

        <button
          type="button"
          className="cta-floating__circle cta-floating__circle--primary"
          onClick={() => scrollToSection("reservation")}
          aria-label="방문예약 이동"
        >
          <span className="cta-floating__icon">📅</span>
          <span className="cta-floating__label">상담 신청</span>
        </button>
      </aside>

      {/* 모바일 하단 고정 3분할 바 */}
      <aside className="bottom-cta" aria-label="모바일 빠른 문의 및 예약">
        <div className="bottom-cta__inner">
          <a
            href={headerContent.phoneHref}
            className="cta-btn call"
            aria-label={`전화상담 ${headerContent.phone}`}
          >
            {headerContent.phone}
          </a>

          <a
            href={headerContent.kakaoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn kakao"
            aria-label="카카오톡 상담 열기"
          >
            카카오톡 상담
          </a>

          <a
            href="#reservation"
            className="cta-btn reserve"
            onClick={handleReserveClick}
            aria-label="방문예약 섹션으로 이동"
          >
            방문예약
          </a>
        </div>
      </aside>
    </>
  );
}
