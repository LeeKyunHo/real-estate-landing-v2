/*
  현장 등록부. 화면, 현장 주소, 예약 메일이 모두 이 목록을 사용합니다.
  - 추가: sites/에 파일을 만들고 아래에 등록
  - 종료: 해당 파일의 status를 "closed"로 변경
  - 순서: 배열 순서 = 첫 화면 카드 순서
  서버(api)와 빌드에서도 읽으므로 JSX나 브라우저 전용 코드를 넣지 않습니다.
*/
import champions from "./sites/champions.js";
import hoban from "./sites/hoban.js";
import lotte from "./sites/lotte.js";
import pungkyungchae from "./sites/pungkyungchae.js";
import songam from "./sites/songam.js";

export const projects = [champions, pungkyungchae, hoban, lotte, songam];

export const openProjects = projects.filter((project) => project.status === "open");

export function findProject(id) {
  return projects.find((project) => project.id === id);
}
