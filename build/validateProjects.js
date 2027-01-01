/* 현장 자료 검사. 문제가 있으면 빌드를 멈춰 잘못된 페이지가 배포되지 않게 합니다. */
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const RESERVED_IDS = ["ads", "api", "assets", "images", "privacy", "videos"];
const SECTION_TYPES = ["overview", "images", "cards", "tabs", "video"];
const REQUIRED = {
  open: [
    "name", "meta.title", "meta.description", "meta.image",
    "card.location", "card.highlight", "card.facts", "card.imagePath",
    "contact.phone", "contact.phoneHref", "contact.kakaoHref", "contact.manager",
    "header.logoText", "hero.headlineAccent", "hero.headlineSub", "hero.ribbons",
    "hero.buttonText", "hero.imagePath",
    "sections", "reservation.surveyName", "reservation.messagePlaceholder", "footer.copyright", "footer.notices",
  ],
  closed: ["name"],
};
const LIST_FIELD = { overview: "specs", images: "items", cards: "items", tabs: "tabs", video: "items" };

const get = (object, keys) => keys.split(".").reduce((value, key) => value?.[key], object);

function collectFiles(value, found = []) {
  if (typeof value === "string") {
    if (/^\/(images|videos)\//.test(value)) found.push(value);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((child) => collectFiles(child, found));
  }
  return found;
}

/* Windows에서는 통과하고 배포 서버에서 깨지는 대소문자 차이까지 확인합니다. */
function existsExact(root, file) {
  let current = root;
  return file.split("/").filter(Boolean).every((part) => {
    if (!existsSync(current) || !readdirSync(current).includes(part)) return false;
    current = path.join(current, part);
    return true;
  });
}

export function validateProjects(projects, publicDir) {
  const errors = [];
  const ids = new Set();

  for (const project of projects) {
    const { id, status } = project;
    const fail = (message) => errors.push(`[${id}] ${message}`);

    if (!/^[a-z0-9-]+$/.test(id || "") || RESERVED_IDS.includes(id)) {
      fail("id는 영문 소문자, 숫자, -만 쓸 수 있고 ads/api/assets/images/privacy/videos는 쓸 수 없습니다.");
    }
    if (ids.has(id)) fail("id가 다른 현장과 겹칩니다.");
    ids.add(id);

    if (!Object.hasOwn(REQUIRED, status)) {
      fail('status는 "open" 또는 "closed"여야 합니다.');
      continue;
    }
    for (const field of REQUIRED[status]) {
      if (!get(project, field)) fail(`${field} 항목이 비어 있습니다.`);
    }
    if (status === "closed") continue;

    const sectionIds = new Set(["home", "reservation"]);
    for (const section of project.sections || []) {
      const { sectionId, type } = section;
      if (!SECTION_TYPES.includes(type)) fail(`알 수 없는 섹션 type: ${type}`);
      else if (!section[LIST_FIELD[type]]?.length) fail(`${sectionId} 섹션의 ${LIST_FIELD[type]}가 비어 있습니다.`);
      if (!sectionId || sectionIds.has(sectionId)) fail(`섹션 sectionId가 없거나 겹칩니다: ${sectionId}`);
      sectionIds.add(sectionId);
    }
    for (const file of new Set(collectFiles(project))) {
      if (!existsExact(publicDir, file)) fail(`public 폴더에 파일이 없습니다: ${file}`);
    }
  }

  if (errors.length) throw new Error(`현장 자료를 확인해 주세요.\n- ${errors.join("\n- ")}`);
}
