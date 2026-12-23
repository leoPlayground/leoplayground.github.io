# Leo Park

[개인 홈페이지](https://leoplayground.github.io/) · Next.js 정적 사이트

- `npm ci`로 패키지를 설치하고 `npm run dev`로 개발 서버를 실행합니다.
- `npm run build`로 정적 HTML을 `out/`에 생성합니다.
- `npm run deploy`는 빌드 후 GitHub Pages의 `gh-pages` 브랜치에 배포합니다.

홈, 소개, 프로젝트 목록과 상세 페이지로 구성됩니다. 프로젝트 기본 정보는 `data.json`, 개별 업무는 `public/markdown/project/`, 사이트에 표시할 제목과 소개는 `src/portfolio/catalog.ts`에서 관리합니다.
