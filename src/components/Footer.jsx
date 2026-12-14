/* 
  하단 푸터 (diling.kr/jeil-a6 벤치마킹)
  깔끔한 화이트 배경 + 중앙 정렬 브랜드 워드마크 및 안내 문구
*/

import { useSite } from "../projects/SiteContext";

export default function Footer() {
  const { header, contact, footer } = useSite();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">
          <strong>{header.logoText}</strong>{" "}
          <span className="footer__sub">{header.logoSub}</span>
        </p>
        <p className="footer__copy">
          {footer.copyright}
          <br />
          대표문의 {contact.phone} · 담당자 {contact.manager}
          {footer.notices.map((notice) => (
            <span className="footer__notice" key={notice}>
              {notice}
            </span>
          ))}
        </p>
        <a href="/privacy/" className="privacy-link">
          개인정보처리방침
        </a>
      </div>
    </footer>
  );
}
