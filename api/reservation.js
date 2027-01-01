import { Resend } from "resend";
import { findProject } from "../src/projects/index.js";
import { findVisitTiming } from "../src/visitSurvey.js";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    // project가 없는 요청은 개편 전 페이지(호반써밋)에서 보낸 예약입니다.
    const { name, phone, visitTiming, visitDate, visitTime, message, project = "hoban" } = req.body || {};

    const timing = findVisitTiming(visitTiming);

    // 설문이 생기기 전에 열어 둔 페이지는 방문 시기 없이 날짜와 시간을 보냅니다.
    if (!name || !phone || (!timing && (!visitDate || !visitTime))) {
      return res.status(400).json({ message: "필수 입력값이 누락되었습니다." });
    }

    if (!/^010-\d{4}-\d{4}$/.test(phone)) {
      return res.status(400).json({ message: "전화번호 형식이 올바르지 않습니다." });
    }

    const site = findProject(project);

    if (site?.status !== "open") {
      return res.status(400).json({ message: "예약 접수가 종료된 현장입니다. 전화로 문의해 주세요." });
    }

    const projectName = site.name;

    const schedule = [visitDate, visitTime].filter(Boolean).join(" ");

    const html = `
      <h2>[${projectName}] 모델하우스 방문예약 접수</h2>

      <p><strong>현장</strong> : ${projectName}</p>
      <p><strong>방문 희망 시기</strong> : ${escapeHtml(timing?.label || "-")}</p>
      <p><strong>이름</strong> : ${escapeHtml(name)}</p>
      <p><strong>연락처</strong> : ${escapeHtml(phone)}</p>
      <p><strong>방문일</strong> : ${escapeHtml(visitDate || "-")}</p>
      <p><strong>방문시간</strong> : ${escapeHtml(visitTime || "-")}</p>
      <p><strong>문의사항</strong> : ${escapeHtml(message || "-")}</p>
    `;

    const result = await resend.emails.send({
      from: "모델하우스 예약 <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL || "yokhwa1250@naver.com",
      subject: `[${projectName} 방문예약] ${name} / ${schedule || timing.label}`,
      html,
    });

    if (result.error) {
      console.error("메일 발송 실패:", result.error);
      return res.status(500).json({ message: "메일 전송에 실패했습니다." });
    }

    return res.status(200).json({ message: "예약 접수 완료" });
  } catch (error) {
    console.error("API 내부 오류:", error);
    return res.status(500).json({ message: "서버 오류 발생" });
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
