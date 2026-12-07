import { createContext, useContext } from "react";

/* 현재 페이지의 현장 데이터(src/projects/*.js)를 모든 섹션에 전달합니다. */
export const SiteContext = createContext(null);

export function useSite() {
  return useContext(SiteContext);
}
