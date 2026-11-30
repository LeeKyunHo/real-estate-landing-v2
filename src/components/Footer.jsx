/* 
  하단 푸터 (diling.kr/jeil-a6 벤치마킹)
  깔끔한 화이트 배경 + 중앙 정렬 브랜드 워드마크 및 안내 문구
*/

import { headerContent } from "../data/siteContent";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">
          <strong>{headerContent.logoText}</strong>{" "}
          <span className="footer__sub">{headerContent.logoSub}</span>
        </p>
        <p className="footer__copy">
          © 2026 호반써밋 첨단3지구 A7BL · A8BL. All rights reserved.
          <br />
          대표문의 {headerContent.phone} · 담당자 박정은 · 본 사이트의 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.
        </p>
      </div>
    </footer>
  );
}
