/*
  index.html 하나로 현장별 페이지를 만드는 Vite 플러그인
  - /            현장 목록
  - /<현장 id>/   현장 페이지 (종료된 현장은 종료 안내)
  - /privacy/    개인정보처리방침
  - /404.html    삭제되었거나 없는 주소
*/
import { SITE_NAME, SITE_URL } from "../src/projects/common.js";
import { missingPrivacyInfo } from "../src/privacyInfo.js";
import { findProject, openProjects, projects } from "../src/projects/index.js";
import { validateProjects } from "./validateProjects.js";

const escape = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function homePage() {
  const names = openProjects.map((project) => project.name).join(" · ");
  return {
    page: "home",
    url: "/",
    title: `전남광주통합특별시 분양 현장 안내 · 방문예약 | ${SITE_NAME}`,
    description: `전남광주통합특별시 분양 현장을 한곳에서 확인하세요. ${names}`.trim(),
    image: openProjects[0]?.meta.image,
  };
}

function projectPage(project) {
  const url = `/${project.id}/`;
  if (project.status === "open") return { page: project.id, url, ...project.meta };
  return {
    page: project.id,
    url,
    title: `${project.name} 분양 안내 종료 | ${SITE_NAME}`,
    description: "분양 안내가 종료된 현장입니다.",
    noindex: true,
  };
}

function privacyPage() {
  return {
    page: "privacy",
    url: "/privacy/",
    title: `개인정보처리방침 | ${SITE_NAME}`,
    description: `${SITE_NAME} 방문예약 개인정보처리방침`,
  };
}

function notFoundPage() {
  return {
    page: "not-found",
    title: `페이지를 찾을 수 없습니다 | ${SITE_NAME}`,
    description: "주소가 바뀌었거나 안내가 종료된 페이지입니다.",
    noindex: true,
  };
}

function render(html, { page, url, title, description, image, noindex }) {
  const meta = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    noindex && '<meta name="robots" content="noindex" />',
    url && !noindex && `<link rel="canonical" href="${SITE_URL}${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="ko_KR" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    url && `<meta property="og:url" content="${SITE_URL}${url}" />`,
    image && `<meta property="og:image" content="${SITE_URL}${escape(image)}" />`,
  ].filter(Boolean);

  return html
    .replace('data-page="home"', () => `data-page="${page}"`)
    .replace("<!-- page-meta -->", () => meta.join("\n    "));
}

export default function projectPages() {
  let isBuild = false;

  return {
    name: "project-pages",
    enforce: "post",

    configResolved(config) {
      isBuild = config.command === "build";
      validateProjects(projects, config.publicDir);
      // 확인되지 않은 값이 있는 개인정보처리방침이 공개되지 않게 Vercel 배포를 멈춥니다.
      if (isBuild && process.env.VERCEL && missingPrivacyInfo.length) {
        throw new Error(`src/privacyInfo.js에 빈 값이 있습니다: ${missingPrivacyInfo.join(", ")}`);
      }
    },

    // 개발 서버: 요청한 주소에 맞는 페이지를 보여줍니다.
    transformIndexHtml(html, { originalUrl = "/" }) {
      if (isBuild) return html;
      const id = originalUrl.split(/[?#]/)[0].split("/").filter(Boolean)[0];
      if (!id || id === "index.html") return render(html, homePage());
      if (id === "privacy") return render(html, privacyPage());
      const project = findProject(id);
      return render(html, project ? projectPage(project) : notFoundPage());
    },

    // 배포용 빌드: 모든 현장의 HTML 파일을 만듭니다.
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        const template = String(index.source);
        if (!template.includes("<!-- page-meta -->") || !template.includes('data-page="home"')) {
          this.error("index.html의 page-meta 주석 또는 data-page 속성이 없습니다.");
        }
        for (const project of projects) {
          this.emitFile({
            type: "asset",
            fileName: `${project.id}/index.html`,
            source: render(template, projectPage(project)),
          });
        }
        this.emitFile({ type: "asset", fileName: "privacy/index.html", source: render(template, privacyPage()) });
        this.emitFile({ type: "asset", fileName: "404.html", source: render(template, notFoundPage()) });
        index.source = render(template, homePage());
      },
    },
  };
}
