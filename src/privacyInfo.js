/*
  개인정보처리방침에 들어가는 운영 정보.
  null은 아직 확인되지 않은 값입니다. 추측해서 채우지 말고 운영자에게 확인한 값만 넣습니다.
  null이 하나라도 있으면 화면에 "확인 필요"로 표시되고 Vercel 배포가 멈춥니다.
*/
import { defaultContact } from "./projects/common.js";

export const privacyInfo = {
  operator: null, // 개인정보를 처리하는 운영자(상호 또는 성명)
  officer: null, // 개인정보 보호책임자 성명(직책)
  retention: null, // 예약 정보 보관 기간. 예약 폼의 "보유 기간" 문구와 같아야 합니다.
  thirdParty: null, // 제3자 제공 여부. 제공하면 받는 곳·항목·목적·보관 기간
  effectiveDate: null, // 시행일
  phone: defaultContact.phone,
  phoneHref: defaultContact.phoneHref,
};

export const missingPrivacyInfo = Object.keys(privacyInfo).filter((key) => !privacyInfo[key]);
