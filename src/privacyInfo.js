/*
  개인정보처리방침에 들어가는 운영 정보.
  null은 아직 확인되지 않은 값입니다. 추측해서 채우지 말고 운영자에게 확인한 값만 넣습니다.
  null이 하나라도 있으면 화면에 "확인 필요"로 표시되고 Vercel 배포가 멈춥니다.
*/
import { defaultContact } from "./projects/common.js";

export const privacyInfo = {
  operator: defaultContact.manager, // 개인정보를 처리하는 운영자(상호 또는 성명)
  officer: defaultContact.manager, // 개인정보 보호책임자 성명(직책)
  // 예약 정보 보관 기간. 예약 폼의 "보유 기간"에도 같은 문구가 나옵니다.
  retention: "상담이 끝나거나 계약이 성사되지 않으면 담당자가 지체 없이 삭제합니다.",
  // 제3자 제공 여부. 제공하게 되면 받는 곳·항목·목적·보관 기간을 적습니다.
  thirdParty: "예약자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 따라 제출 의무가 있는 경우는 예외로 합니다.",
  effectiveDate: "2026년 12월 14일",
  phone: defaultContact.phone,
  phoneHref: defaultContact.phoneHref,
};

export const missingPrivacyInfo = Object.keys(privacyInfo).filter((key) => !privacyInfo[key]);
