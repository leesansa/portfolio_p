# 포트폴리오 사이트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `https://leesansa.github.io`에 한 페이지짜리 포트폴리오 사이트를 올린다.

**Architecture:** 정적 파일 `index.html` + `style.css` + `images/`. 빌드 · JavaScript 없음. GitHub Pages가 main 브랜치 루트를 그대로 서비스한다.

**Tech Stack:** HTML, CSS, Pretendard 웹폰트(CDN)

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-site-design.md`

## Global Constraints

- 저장소 `leesansa/leesansa.github.io`, 브랜치 `main`, PR 없이 바로 push
- 파일은 `index.html`, `style.css`, `images/` 만 (docs/ 제외)
- 한국어, 흰 배경 · 검정 글씨 · 포인트 색 하나, Pretendard
- 프로젝트 5개만, 이 순서로: MyCar Note, 명조 리디자인(game_servise2), fridgeO, Re:Rail, game_servise
- 강점 문구는 `leesansa/README.md`의 네 줄을 그대로 쓴다

## Review Focus

- 이미지 경로 대소문자: Windows에선 열려도 GitHub Pages에선 깨진다 → 파일명은 전부 소문자, HTML 경로와 정확히 일치
- 375px 휴대폰 폭: 긴 한국어 문장 · URL · 기술 태그가 가로 스크롤을 만들면 안 된다
- 바깥 링크: 모든 사이트 · GitHub 링크가 200으로 열리고 새 탭으로 열린다
- 웹폰트가 못 불러와지면 시스템 글꼴로 자연스럽게 대체된다 (`font-family` 대체 목록)
- 화면 이미지 용량: 한 장에 300KB 이하, `loading="lazy"`와 `width`/`height`로 레이아웃 밀림 방지

---

### Task 1: 프로젝트 화면 이미지

**Files:**
- Create: `images/mycar-note.png`, `images/wuwa.png`, `images/fridgeo.png`, `images/re-rail.png`, `images/game-servise.png`

**Interfaces:**
- Produces: 위 5개 파일, 모두 같은 비율(16:10, 1280×800 캡처)

- [ ] **Step 1:** 내장 브라우저를 1280×800으로 맞추고 각 배포 사이트 첫 화면을 캡처해 위 이름으로 저장
  - https://mycar-note.vercel.app, https://wuwa-portfolio.fridgeo.workers.dev, https://fridgeo.pages.dev, https://leesansa.github.io/re_rail/, https://leesansa.github.io/game_servise/
- [ ] **Step 2:** 확인 — 5개 파일이 있고, 각 300KB 이하이며, 열어 봤을 때 로딩 화면이 아닌 실제 첫 화면이다

### Task 2: index.html + style.css

**Files:**
- Create: `index.html`, `style.css`

**Interfaces:**
- Consumes: Task 1의 `images/*.png`

- [ ] **Step 1:** 각 프로젝트 저장소 README에서 한 줄 소개 · 팀/개인 · 사용 기술을 확인 (fridgeO, re_rail, game_servise는 아직 안 봄)
- [ ] **Step 2:** `index.html` 작성 — `<header>`(이름, 한 줄 소개, 이메일 · GitHub), `<section id="strengths">`, `<section id="projects">`(카드 `<article class="project">` 5개: 이미지, 제목, 소개, 팀/개인, 기술 태그 `<ul class="tags">`, 링크 2개 `target="_blank" rel="noopener"`), `<section id="skills">`(README 기술 스택 구분별 태그), `<footer>`(연락처)
- [ ] **Step 3:** `style.css` 작성 — 최대 폭 960px 가운데 정렬, 카드 그리드 2열 → 640px 이하 1열, 태그는 줄바꿈(`flex-wrap`)
- [ ] **Step 4:** 확인 — 로컬 서버로 열어 데스크톱(1280)과 휴대폰(375) 화면을 캡처해 본다. 콘솔 오류 0, 이미지 5개 모두 로드, `document.documentElement.scrollWidth <= innerWidth`(가로 스크롤 없음)
- [ ] **Step 5:** 확인 — 페이지 안 모든 `href`(mailto 제외)에 요청해 200 응답
- [ ] **Step 6:** Commit — `git add index.html style.css images docs && git commit`

### Task 3: 저장소 만들고 배포

- [ ] **Step 1:** `https://github.com/leesansa/leesansa.github.io`가 있는지 확인. 없으면 사용자에게 GitHub에서 빈 공개 저장소를 만들어 달라고 요청
- [ ] **Step 2:** `git remote add origin https://github.com/leesansa/leesansa.github.io.git && git push -u origin main`
- [ ] **Step 3:** 확인 — 몇 분 뒤 `https://leesansa.github.io`가 200, 이미지 5개 로드, 휴대폰 폭 가로 스크롤 없음
