import { useRef, useState } from "react";
import { useSite } from "../projects/SiteContext";
import { privacyInfo } from "../privacyInfo";
import { findVisitTiming, surveyQuestion, visitTimings } from "../visitSurvey";

/*
  방문예약 / 상담신청 섹션 (diling.kr/jeil-a6 벤치마킹)
  - 쿨그레이 배경 + 화이트 라운드 카드
  - 첫 질문은 Meta 광고 양식과 같은 방문 시기 설문 (src/visitSurvey.js)
  - 오전/오후 30분 단위 시간 선택 버튼 그리드
  - 개인정보 수집·이용 동의 약관 아코디언 토글
  - 중복 제출 방지(isSubmitting) 및 완료 모달
*/

const MORNING_TIMES = ["10:00", "10:30", "11:00", "11:30"];
const AFTERNOON_TIMES = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
];

export default function ContactSection() {
  const { id: projectId, name: projectName, contact, reservation } = useSite();

  function validatePhone(phone) {
    return /^010-\d{4}-\d{4}$/.test(phone);
  }

  const todayString = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    visitTiming: "",
    visitDate: "",
    visitTime: "",
    message: "",
    agree: false,
  });

  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);
  const dateInputRef = useRef(null);
  const timing = findVisitTiming(formData.visitTiming);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;

    if (name === "phone") {
      const numbers = value.replace(/\D/g, "").slice(0, 11);
      if (numbers.length <= 3) {
        newValue = numbers;
      } else if (numbers.length <= 7) {
        newValue = `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
      } else {
        newValue = `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : newValue,
    }));
  };

  // 날짜를 묻지 않는 답변으로 바꾸면 먼저 고른 날짜와 시간을 비웁니다.
  const handleTimingSelect = ({ id, askDate }) => {
    setFormData((prev) => ({
      ...prev,
      visitTiming: id,
      visitDate: askDate ? prev.visitDate : "",
      visitTime: askDate ? prev.visitTime : "",
    }));
  };

  const handleTimeSelect = (time) => {
    setFormData((prev) => ({
      ...prev,
      visitTime: prev.visitTime === time ? "" : time,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!timing) {
      alert("언제 방문하면 좋을지 골라주세요.");
      return;
    }

    if (!validatePhone(formData.phone)) {
      alert("전화번호 형식이 올바르지 않습니다. (예: 010-1234-5678)");
      return;
    }

    if (!formData.agree) {
      alert("개인정보 수집 및 이용에 동의해주세요.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, project: projectId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "예약 전송에 실패했습니다.");
      }

      setIsCompleteOpen(true);

      // 메타 픽셀: 예약 전송이 성공했을 때만 Lead를 보냅니다. (광고 차단 등으로 fbq가 없으면 건너뜀)
      if (typeof window.fbq === "function") window.fbq("track", "Lead");
    } catch (error) {
      console.error("예약 전송 오류:", error);
      alert(error.message || "예약 전송에 실패했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setIsCompleteOpen(false);
    setFormData({
      name: "",
      phone: "",
      visitTiming: "",
      visitDate: "",
      visitTime: "",
      message: "",
      agree: false,
    });
  };

  return (
    <>
      <section id="reservation" className="contact-section">
        <div className="contact-section__inner">
          <div className="section-heading">
            <p className="section-heading__eng">CONTACT</p>
            <h2 className="section-heading__title">상담신청 · 방문예약</h2>
            <span className="section-heading__divider section-heading__divider--gold" />
            <p className="section-heading__desc">
              방문예약을 남겨주시면 담당자가 순차적으로 안내 연락을 드립니다.
            </p>
          </div>

          {reservation.hours && (
            <div className="contact-badge">
              모델하우스 운영시간 : <strong>{reservation.hours}</strong>
            </div>
          )}

          <form className="contact-card" onSubmit={handleSubmit}>
            {/* 방문 시기 설문 */}
            <div className="form-group" role="radiogroup" aria-labelledby="res-timing-label">
              <span id="res-timing-label" className="form-label form-label--question">
                {surveyQuestion(reservation.surveyName)}
              </span>
              <div className="timing-list">
                {visitTimings.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={formData.visitTiming === option.id}
                    className={`timing-option ${formData.visitTiming === option.id ? "timing-option--active" : ""}`}
                    onClick={() => handleTimingSelect(option)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 성함 */}
            <div className="form-group">
              <label htmlFor="res-name" className="form-label">
                이름 <span className="form-label__required">*</span>
              </label>
              <input
                id="res-name"
                type="text"
                name="name"
                placeholder="성함을 입력해주세요"
                required
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </div>

            {/* 연락처 */}
            <div className="form-group">
              <label htmlFor="res-phone" className="form-label">
                연락처 <span className="form-label__required">*</span>
              </label>
              <input
                id="res-phone"
                type="tel"
                name="phone"
                placeholder="010-1234-5678"
                required
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                maxLength={13}
              />
            </div>

            {timing?.askDate && (
              <>
                {/* 방문 예정일 */}
                <div className="form-group">
                  <label htmlFor="res-date" className="form-label">
                    방문예정일 <span className="form-label__optional">(선택)</span>
                  </label>
                  <input
                    id="res-date"
                    ref={dateInputRef}
                    type="date"
                    name="visitDate"
                    min={todayString}
                    value={formData.visitDate}
                    onChange={handleChange}
                    className="contact-card__date-input"
                  />
                </div>

                {/* 방문 예정시간 버튼 그리드 */}
                <div className="form-group">
                  <span className="form-label">
                    방문예정시간 <span className="form-label__optional">(선택)</span>
                    {formData.visitTime && (
                      <strong className="form-label__selected">{formData.visitTime} 선택됨</strong>
                    )}
                  </span>

                  <div className="time-grid-box">
                    <p className="time-grid-box__group-label">오전</p>
                    <div className="time-grid">
                      {MORNING_TIMES.map((time) => (
                        <button
                          key={time}
                          type="button"
                          className={`time-pill ${formData.visitTime === time ? "time-pill--active" : ""}`}
                          onClick={() => handleTimeSelect(time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>

                    <p className="time-grid-box__group-label">오후</p>
                    <div className="time-grid">
                      {AFTERNOON_TIMES.map((time) => (
                        <button
                          key={time}
                          type="button"
                          className={`time-pill ${formData.visitTime === time ? "time-pill--active" : ""}`}
                          onClick={() => handleTimeSelect(time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* 문의사항 */}
            <div className="form-group">
              <label htmlFor="res-message" className="form-label">
                문의사항 <span className="form-label__optional">(선택)</span>
              </label>
              <textarea
                id="res-message"
                name="message"
                placeholder={reservation.messagePlaceholder}
                rows="3"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            {/* 개인정보 동의 + 내용보기 아코디언 */}
            <div className="privacy-box">
              <div className="privacy-box__row">
                <label className="privacy-box__agree" htmlFor="res-agree">
                  <input
                    id="res-agree"
                    type="checkbox"
                    name="agree"
                    required
                    checked={formData.agree}
                    onChange={handleChange}
                  />
                  <span>개인정보 수집·이용에 동의합니다.</span>
                </label>

                <button
                  type="button"
                  className="privacy-box__toggle"
                  onClick={() => setIsPrivacyOpen((prev) => !prev)}
                  aria-expanded={isPrivacyOpen}
                >
                  {isPrivacyOpen ? "닫기 ▲" : "내용보기 ▼"}
                </button>
              </div>

              {isPrivacyOpen && (
                <div className="privacy-box__detail">
                  <p>
                    <strong>1. 수집 항목:</strong> 성함, 연락처, 방문 희망 시기(설문 답변), 방문 희망일시(선택), 문의사항(선택)
                  </p>
                  <p>
                    <strong>2. 수집 목적:</strong> {projectName} 모델하우스 방문예약 접수 및 분양 상담 안내
                  </p>
                  <p>
                    <strong>3. 보유 기간:</strong> {privacyInfo.retention}
                  </p>
                </div>
              )}

              {/* 입력 중인 내용이 사라지지 않도록 새 탭에서 엽니다. */}
              <a href="/privacy/" target="_blank" rel="noopener noreferrer" className="privacy-link">
                개인정보처리방침 전체 보기
              </a>
            </div>

            {/* 제출 버튼 */}
            <button
              type="submit"
              className="contact-card__submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="submit-loading">
                  <span className="submit-spinner" />
                  접수 처리 중...
                </span>
              ) : (
                "상담 신청하기"
              )}
            </button>
          </form>

          <p className="contact-section__notice">
            모델하우스 방문 시 담당자 <strong>{contact.manager}</strong> 을(를) 반드시 확인해 주세요.
          </p>
        </div>
      </section>

      {/* 예약 완료 모달 */}
      {isCompleteOpen && (
        <div
          className="reservation-modal"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="reservation-modal__content"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="reservation-modal__small-text">예약 접수 완료</p>

            <h3 className="reservation-modal__title">
              신청해 주셔서 감사해요
            </h3>

            <div className="reservation-modal__info">
              <p>
                <strong>성함</strong> : {formData.name}
              </p>
              <p>
                <strong>연락처</strong> : {formData.phone}
              </p>
              <p>
                <strong>방문 시기</strong> : {timing?.label}
              </p>
              {formData.visitDate && (
                <p>
                  <strong>방문일</strong> : {formData.visitDate}
                </p>
              )}
              {formData.visitTime && (
                <p>
                  <strong>시간</strong> : {formData.visitTime}
                </p>
              )}
            </div>

            <p className="reservation-modal__description">
              담당자가 남겨 주신 번호로 방문 일정을 안내해 드릴게요. 급하시면 {contact.phone}로 전화 주세요.
              <br />
              모델하우스 방문 시 담당자 <strong>{contact.manager}</strong> 을(를) 반드시 확인해 주세요.
            </p>

            <button
              type="button"
              className="reservation-modal__button"
              onClick={handleCloseModal}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </>
  );
}
