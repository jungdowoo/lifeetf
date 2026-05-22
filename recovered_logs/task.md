# 프리미엄 모바일 앱/웹 전환 및 애드센스 수익화 UI/UX 구현 태스크 리스트

- `[/]` 1단계: 스타일링 및 애드센스 공용 컴포넌트 개발
  - `[ ]` [global.css](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/styles/global.css) 모바일 안전 영역(Safe Area) 및 앱 터치 스타일 지원
  - `[ ]` [AdSenseSlot.tsx](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/components/AdSenseSlot.tsx) 프리미엄 스폰서십 컨테이너 컴포넌트 제작
- `[ ]` 2단계: 앱 지향적 레이아웃 개편
  - `[ ]` [BaseLayout.astro](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/layouts/BaseLayout.astro) 모바일 하단 탭 네비게이션바 및 앱 메타 태그 통합
- `[ ]` 3단계: 각 서비스 페이지 내 애드센스 및 프리미엄 터치 리팩토링
  - `[ ]` [index.astro](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/pages/index.astro) (메인 피드 중간 광고 슬롯 배치)
  - `[ ]` [LumpSumCalculator.tsx](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/components/LumpSumCalculator.tsx) (계산 결과 인접 광고 슬롯 추가)
  - `[ ]` [AssetSpecificCalculator.tsx](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/components/AssetSpecificCalculator.tsx) (상세 계산기 광고 슬롯 추가)
  - `[ ]` [compare.astro](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/pages/compare.astro) (종목 비교 결과 광고 슬롯 배치)
  - `[ ]` [[symbol].astro](file:///c:/Users/adsf3/Desktop/lifeetf/apps/web/src/pages/assets/[symbol].astro) (상세 페이지 광고 슬롯 배치)
- `[ ]` 4단계: 시스템 빌드 검증 및 모바일 반응형 최종 QA
  - `[ ]` `pnpm typecheck` 및 `pnpm build`를 통한 빌드 무결성 확인
  - `[ ]` 최종 구현 내용 검증 및 walkthrough.md 작성
