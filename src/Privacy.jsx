/* 개인정보처리방침 (/privacy/). 운영 정보는 privacyInfo.js에서 고칩니다. */
import { SITE_NAME } from "./projects/common.js";
import { privacyInfo as info } from "./privacyInfo.js";
import "./App.css";

function Value({ children }) {
  return children || <mark className="privacy-page__missing">확인 필요</mark>;
}

export default function Privacy() {
  return (
    <div className="home">
      <header className="home__header">
        <a href="/" className="home__brand">
          {SITE_NAME}
        </a>
        <a href={info.phoneHref} className="home__call">
          {info.phone}
        </a>
      </header>

      <main className="home__main privacy-page">
        <h1 className="home__title">개인정보처리방침</h1>
        <p>
          <Value>{info.operator}</Value>(이하 &ldquo;운영자&rdquo;)은(는) {SITE_NAME} 사이트의 방문예약과 Meta 광고 양식
          상담 신청을 받으면서 수집하는 개인정보를 아래와 같이 처리합니다.
        </p>

        <h2>1. 수집하는 항목</h2>
        <ul>
          <li>필수: 이름, 연락처, 방문 희망 시기(설문 답변)</li>
          <li>선택: 방문 예정일, 방문 예정시간, 문의사항</li>
          <li>예약한 현장 이름이 함께 전달됩니다.</li>
          <li>
            Meta(페이스북·인스타그램) 광고 안의 양식으로 신청하는 경우: 이름, 전화번호, 방문 희망 시기(설문 답변), 신청한
            현장 이름
          </li>
          <li>사이트 이용 중 자동으로 생성되는 정보: 접속 기록(IP 주소, 브라우저 정보 등), 쿠키</li>
        </ul>

        <h2>2. 이용 목적</h2>
        <ul>
          <li>모델하우스 방문예약 접수와 확인 연락, 분양 상담 안내</li>
          <li>광고 성과 측정(자동으로 생성되는 정보)</li>
        </ul>

        <h2>3. 보관 기간과 파기</h2>
        <p>
          예약 정보는 사이트에 따로 저장하지 않고 담당자 메일로 바로 전달됩니다. <Value>{info.retention}</Value>
        </p>
        <p>
          Meta 광고 양식으로 신청한 정보는 Meta 시스템에 접수되며, 담당자가 확인하거나 내려받아 상담에 사용합니다. 상담이
          끝나거나 계약이 성사되지 않으면 담당자가 내려받은 정보를 지체 없이 삭제합니다. Meta 시스템에 남는 정보는 Meta의
          정책에 따라 처리됩니다.
        </p>
        <p>
          다른 법령에서 보관하도록 정한 경우에는 그 기간을 따릅니다. 메일 발송과 사이트 운영 과정에서 생기는 기록은 아래
          위탁 업체의 정책에 따라 일정 기간 남을 수 있습니다.
        </p>

        <h2>4. 제3자 제공</h2>
        <p>
          <Value>{info.thirdParty}</Value>
        </p>

        <h2>5. 처리 위탁과 국외 이전</h2>
        <p>사이트 운영을 위해 아래와 같이 업무를 맡기고 있으며, 예약을 전송하거나 사이트를 이용할 때 정보가 전달됩니다.</p>
        <ul>
          <li>이균호(홈페이지·광고 운영): 사이트 제작과 유지 관리, Meta 광고 운영과 양식 접수 내역 확인</li>
          <li>Resend(미국): 예약 접수 메일 발송 · 예약 폼에 입력한 항목</li>
          <li>Vercel(미국): 사이트 운영과 예약 전송 처리 · 접속 기록, 예약 폼에 입력한 항목</li>
          <li>
            Meta Platforms, Inc.(미국): Meta 광고 양식 접수와 보관 · 이름, 전화번호, 설문 답변 · 양식을 제출할 때 온라인으로
            전송 · 원하지 않으면 양식 대신 전화나 사이트 예약을 이용할 수 있습니다.
          </li>
        </ul>

        <h2>6. 쿠키와 광고 측정 도구</h2>
        <p>
          이 사이트는 Meta(페이스북·인스타그램) 픽셀을 사용합니다. 페이지 방문과 예약 완료 사실이 쿠키, 접속 정보와 함께
          Meta로 전송되어 광고 성과 측정에 쓰입니다. 예약 폼에 입력한 이름과 연락처를 픽셀로 보내도록 설정하지
          않았습니다.
        </p>
        <p>Meta 광고 양식에 입력한 정보는 픽셀과 별개로, 이용자가 양식을 제출할 때 접수됩니다.</p>
        <p>
          방문 통계에는 Vercel Web Analytics를 사용합니다. 방문한 페이지, 유입 경로, 기기·브라우저 종류 같은 정보를 쿠키
          없이 집계합니다.
        </p>
        <p>브라우저 설정에서 쿠키를 차단하거나 삭제할 수 있으며, 차단해도 방문예약을 할 수 있습니다.</p>

        <h2>7. 이용자의 권리</h2>
        <p>
          본인의 개인정보를 열람, 정정, 삭제하거나 처리 정지를 요청할 수 있고 동의를 철회할 수 있습니다. 아래 문의처로
          요청하시면 지체 없이 처리합니다. 동의를 거부할 수 있으나, 이 경우 온라인 방문예약과 Meta 광고
          양식 상담 신청은 이용할 수 없습니다.
        </p>

        <h2>8. 안전 조치</h2>
        <p>예약 정보는 암호화된 통신(HTTPS)으로 전송됩니다.</p>

        <h2>9. 개인정보 보호책임자와 문의처</h2>
        <ul>
          <li>
            개인정보 보호책임자: <Value>{info.officer}</Value>
          </li>
          <li>
            전화: <a href={info.phoneHref}>{info.phone}</a>
          </li>
        </ul>
        <p>이 방침에 관해 더 자세한 내용은 위 문의처로 문의해 주세요.</p>
        <p>개인정보 침해 상담: 개인정보침해신고센터(국번 없이 118, privacy.kisa.or.kr)</p>

        <h2>10. 시행일</h2>
        <p>
          <Value>{info.effectiveDate}</Value>
        </p>
      </main>
    </div>
  );
}
