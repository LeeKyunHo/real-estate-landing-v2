/* 
  타입·블록안내 섹션 (#floor_plan) - diling.kr/jeil-a6 세그먼트 탭 바 벤치마킹
  7BL(84㎡) / 8BL(117·135㎡) 탭 전환 시 요약 스펙 바 및 블록 개요 이미지 즉시 전환
*/

import { useState } from "react";
import { blockTabContent } from "../data/siteContent";

export default function BlockTabSection() {
  const [activeTabId, setActiveTabId] = useState(blockTabContent.tabs[0].id);
  const currentTab =
    blockTabContent.tabs.find((tab) => tab.id === activeTabId) ||
    blockTabContent.tabs[0];

  return (
    <section id={blockTabContent.sectionId} className="landing-section">
      <div className="landing-frame">
        <div className="section-heading">
          <p className="section-heading__eng">{blockTabContent.engTitle}</p>
          <h2 className="section-heading__title">{blockTabContent.sectionTitle}</h2>
          <span className="section-heading__divider" />
          <p className="section-heading__desc">{blockTabContent.sectionDescription}</p>
        </div>

        {/* 세그먼트 탭 바 */}
        <div className="segment-tabs" role="tablist" aria-label="블록 및 타입 선택">
          {blockTabContent.tabs.map((tab) => {
            const isActive = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`segment-tabs__btn ${isActive ? "segment-tabs__btn--active" : ""}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                <span className="segment-tabs__label-pc">{tab.label}</span>
                <span className="segment-tabs__label-mobile">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* 선택된 블록 상세 패널 */}
        <div className="block-panel" role="tabpanel">
          <div
            className="block-panel__header"
            style={{ backgroundColor: currentTab.accentColor }}
          >
            <h3 className="block-panel__title">{currentTab.label}</h3>
            <span className="block-panel__pill">{currentTab.badge}</span>
          </div>

          <div className="block-panel__summary">
            {currentTab.summary.map((row, idx) => (
              <div className="block-panel__summary-item" key={idx}>
                <span className="block-panel__summary-label">{row.title}</span>
                <strong className="block-panel__summary-value">{row.value}</strong>
              </div>
            ))}
          </div>

          <div className="block-panel__image-wrap">
            <img
              src={currentTab.imagePath}
              alt={currentTab.imageAlt}
              className="block-panel__image"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
