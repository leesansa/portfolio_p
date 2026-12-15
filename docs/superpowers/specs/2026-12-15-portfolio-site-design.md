# 포트폴리오 사이트 설계

## 목적

이력서 · 지원서에 링크로 넣어, 보는 사람이 한 화면에서 "어떤 사람이고 무엇을 만들었는지" 바로 알 수 있게 한다.

## 목표 · 비목표

- 목표: 한 페이지, 최대한 단순하게, 휴대폰에서도 읽기 좋게
- 비목표: 프로젝트 상세 페이지, 그림 · 3D 갤러리, 다크 모드, JavaScript, 빌드 도구
- 실패로 볼 것: 내용보다 장식이 앞서거나, 고치기 번거로운 구조

## 제약

- GitHub Pages, 저장소 `leesansa/leesansa.github.io` → `https://leesansa.github.io`
- PR 없이 main에 바로 push

## 방법 (고른 것: 1)

1. **HTML + CSS 파일 하나씩 (선택)** — 빌드 없음, push하면 바로 반영, 디자인을 직접 짤 수 있음. 프로젝트 추가는 카드 복사로.
2. Jekyll 기본 테마 — 마크다운으로 쉽게 고치지만 테마 모양에 묶임.
3. Next.js + GitHub Actions — 한 페이지에 비해 설정 · 빌드가 과함.

## 구성

파일: `index.html`, `style.css`, `images/`

1. 소개: 이름, 한 줄 소개, 이메일 · GitHub 링크
2. 강점: 프로필 README의 네 줄
3. 프로젝트 카드 5개 (순서대로) — 화면 이미지, 한 줄 소개, 팀/개인, 사용 기술, 사이트 · GitHub 링크
   - MyCar Note, 명조 리디자인(game_servise2), fridgeO, Re:Rail, game_servise
   - game_moa, game_servise3는 넣지 않음
4. 기술 스택: 글자 태그 (배지 이미지 안 씀)
5. 맨 아래 연락처 한 줄

## 제작자 판단으로 정한 것

- 흰 배경, 검정 글씨, 포인트 색 하나, Pretendard 글꼴
- 휴대폰에서는 카드 한 줄에 하나
- 프로젝트 화면 이미지는 배포된 사이트를 직접 캡처
