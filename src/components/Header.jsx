/* 
  상단 고정 헤더 (diling.kr/jeil-a6 벤치마킹)
  - 최상단: 투명 배경 + 화이트 로고/메뉴 + 포인트 필 버튼
  - 스크롤 시: 다크 네이비 블러 배경(.header--scrolled) 전환
  - 모바일: 좌측 로고 + 우측 전화/햄버거 메뉴로 슬림화
*/

import { useEffect, useState } from "react";
import { useSite } from "../projects/SiteContext";
import { scrollToSection } from "../utils/scroll";

export default function Header() {
  const { header, contact, sections } = useSite();
  const siteMenu = sections
    .filter((section) => section.menuLabel)
    .map((section) => ({ label: section.menuLabel, targetId: section.sectionId }));
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (targetId) => {
    setIsMobileMenuOpen(false);
    scrollToSection(targetId);
  };

  return (
    <header className={`header ${isScrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
        <button
          className="header__logo"
          onClick={() => handleNavClick("home")}
          type="button"
          aria-label="홈으로 이동"
        >
          <span className="header__logo-main">{header.logoText}</span>
          {header.logoSub && <span className="header__logo-sub">{header.logoSub}</span>}
        </button>

        {/* 데스크톱 네비게이션 */}
        <nav className="header__nav" aria-label="메인 메뉴">
          {siteMenu.map((menuItem) => (
            <button
              key={menuItem.targetId}
              className="header__nav-button"
              type="button"
              onClick={() => handleNavClick(menuItem.targetId)}
            >
              {menuItem.label}
            </button>
          ))}

          <a href="/" className="header__nav-button">
            다른 현장
          </a>

          <button
            type="button"
            className="header__pill header__pill--primary"
            onClick={() => handleNavClick("reservation")}
          >
            상담신청
          </button>

          <a
            href={contact.phoneHref}
            className="header__pill header__pill--white"
            aria-label={`대표번호 ${contact.phone} 전화걸기`}
          >
            {contact.phone}
          </a>
        </nav>

        {/* 모바일 우측 액션 (전화 + 햄버거) */}
        <div className="header__mobile-actions">
          <a
            href={contact.phoneHref}
            className="header__mobile-call"
            aria-label="전화상담"
          >
            {contact.phone}
          </a>
          <button
            type="button"
            className="header__hamburger"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          >
            {isMobileMenuOpen ? "✕" : "메뉴"}
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {isMobileMenuOpen && (
        <nav className="header__mobile-drawer" aria-label="모바일 메뉴">
          {siteMenu.map((menuItem) => (
            <button
              key={menuItem.targetId}
              type="button"
              className="header__mobile-link"
              onClick={() => handleNavClick(menuItem.targetId)}
            >
              {menuItem.label}
            </button>
          ))}
          <a href="/" className="header__mobile-link">
            다른 현장 보기
          </a>
          <button
            type="button"
            className="header__mobile-cta"
            onClick={() => handleNavClick("reservation")}
          >
            방문예약 상담신청
          </button>
        </nav>
      )}
    </header>
  );
}
