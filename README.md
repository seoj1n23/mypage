# 프론트엔드 개발자 포트폴리오 — 기능 명세서

## 개요

- **형식**: Single Page Application (SPA), 세로 스크롤
- **대상**: 기업 채용 담당자 / 외주 발주처
- **언어**: 한국어
- **기술 스택**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Contact 방식**: 이메일 주소 및 외부 링크 노출

---

## 섹션 구성 (스크롤 순서)

```
Hero → About → Skills → Projects → Experience → Contact
```

---

## 1. 공통 (Global)

### 1-1. 네비게이션 바 (Sticky Header)
- 최상단 고정 (sticky), 스크롤 시 배경 반투명 blur 처리
- 로고(이니셜 또는 이름) + 섹션 앵커 링크 메뉴
- 현재 뷰포트에 해당하는 메뉴 항목 활성화 표시 (Intersection Observer)
- 모바일: 햄버거 메뉴 → 풀스크린 드로어

### 1-2. 스크롤 진행 표시바
- 화면 최상단에 얇은 진행 바 (scroll progress indicator)

### 1-3. 스크롤 애니메이션
- 각 섹션 진입 시 fade-in + slide-up 애니메이션 (Intersection Observer 기반)
- 라이브러리 없이 CSS transition + JS로 구현 (번들 최소화)

### 1-4. 다크모드
- 시스템 설정 자동 감지 (`prefers-color-scheme`)
- 수동 토글 버튼 제공, 선택값 `localStorage` 저장

---

## 2. Hero 섹션

| 항목 | 내용 |
|---|---|
| 타이틀 | 이름 + 직함 (e.g., "홍길동 — Frontend Developer") |
| 서브카피 | 한 줄 핵심 가치 문장 |
| CTA 버튼 | "프로젝트 보기" (Projects 앵커 이동), "이력서 다운로드" (PDF) |
| 배경 | 미니멀 그라디언트 또는 파티클/그리드 애니메이션 |
| 타이핑 효과 | 직함 텍스트 타이핑 애니메이션 |

---

## 3. About 섹션

| 항목 | 내용 |
|---|---|
| 프로필 이미지 | 원형 크롭, 호버 시 테두리 강조 |
| 자기소개 | 2~3문단 텍스트 |
| 핵심 수치 | 경력 N년, 프로젝트 N건, 기술 스택 N개 (카운트업 애니메이션) |

---

## 4. Skills 섹션

| 항목 | 내용 |
|---|---|
| 카테고리 분류 | Frontend / Backend / DevOps & Tools |
| 표현 방식 | 기술 아이콘 + 이름 + 숙련도 바 (%) |
| 숙련도 바 | 섹션 진입 시 0 → N% 애니메이션 |

---

## 5. Projects 섹션

| 항목 | 내용 |
|---|---|
| 카드 레이아웃 | 반응형 그리드 (PC 3열 / 태블릿 2열 / 모바일 1열) |
| 카드 구성 | 썸네일 이미지, 프로젝트명, 한 줄 설명, 사용 기술 태그, 링크 버튼 |
| 링크 버튼 | GitHub 링크, 라이브 데모 링크 (각각 선택적 노출) |
| 필터 탭 | 전체 / 웹 / 앱 / 기타 카테고리 필터 |
| 호버 효과 | 카드 오버레이로 상세 설명 노출 |

---

## 6. Experience 섹션

| 항목 | 내용 |
|---|---|
| 형식 | 세로 타임라인 |
| 항목 구성 | 회사명, 직책, 재직기간, 주요 업무 bullet |
| 좌우 교차 배치 | PC에서 홀짝 교차 레이아웃, 모바일 단일 열 |

---

## 7. Contact 섹션

| 항목 | 내용 |
|---|---|
| 이메일 | 클릭 시 `mailto:` 실행 + 클립보드 복사 버튼 |
| GitHub | 아이콘 + 링크 (새 탭) |
| LinkedIn | 아이콘 + 링크 (새 탭, 선택) |
| 기타 SNS | 선택적 추가 |

---

## 8. Footer

- 저작권 표기 (`© 2025 홍길동`)
- 상단으로 이동 버튼 (Scroll to Top)

---

## 9. 반응형 브레이크포인트

| 구간 | 너비 |
|---|---|
| Mobile | ~ 767px |
| Tablet | 768px ~ 1023px |
| Desktop | 1024px ~ |

---

## 10. 성능 / SEO

- Next.js `Image` 컴포넌트로 이미지 최적화 (WebP 자동 변환)
- `metadata` API로 OG 태그, Twitter Card 설정
- Lighthouse 목표: Performance 90+, Accessibility 95+
- 이력서 PDF는 `public/` 정적 파일로 제공

---

## 11. 파일 구조 (예시)

```
src/
  app/
    page.tsx          # 메인 페이지 (섹션 조합)
    layout.tsx        # 루트 레이아웃 + 메타데이터
  components/
    layout/           # Navbar, Footer
    sections/         # Hero, About, Skills, Projects, Experience, Contact
    ui/               # Button, Card, Badge, ProgressBar 등 공통 컴포넌트
  data/
    projects.ts       # 프로젝트 데이터
    skills.ts         # 기술 스택 데이터
    experience.ts     # 경력 데이터
  hooks/
    useScrollProgress.ts
    useIntersectionObserver.ts
  lib/
    utils.ts
public/
  resume.pdf
```
