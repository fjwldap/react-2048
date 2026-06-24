# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev      # 개발 서버 시작 (http://localhost:5173)
npm run build    # 프로덕션 빌드 (dist/ 폴더 생성)
npm run preview  # 빌드 결과 로컬 미리보기
```

테스트 프레임워크 없음. 린터/포매터 없음.

## 아키텍처

관심사를 세 계층으로 분리한다.

```
game2048Logic.js   ← 순수 함수. React 의존성 없음.
useGame2048.js     ← 상태·입력 훅. 로직 계층을 조합.
Game2048.jsx       ← 렌더링만 담당. 훅에서 받은 값을 그린다.
```

### 게임 로직 (`game2048Logic.js`)

- 그리드는 `0` 또는 타일 객체 `{ id, value, isNew, isMerged }` 로 구성된 4×4 배열.
- `slideAndMerge(line)` 이 핵심: 한 줄(배열)을 받아 밀기·합치기를 수행하고 `{ line, gained, won }` 반환.
- 나머지 방향(`right`, `up`, `down`)은 줄을 뒤집거나 열로 전치한 뒤 `slideAndMerge`를 재사용.
- `nextId`는 모듈 전역 변수이므로 새 게임 후에도 계속 증가한다(의도된 동작).

### 상태 훅 (`useGame2048.js`)

- `grid`, `score`, `status`, `gameOver` 네 가지 상태를 관리.
- 키보드 이벤트(`ArrowUp/Down/Left/Right`)를 `window`에 직접 등록.
- 드래그/스와이프 처리는 `useBoardDrag`에 위임하고, 반환된 포인터 핸들러를 그대로 노출.

### 드래그 훅 (`useBoardDrag.js`)

- `THRESHOLD = 30px` 미만의 움직임은 무시.
- `handlePointerDown(x, y)` / `handlePointerUp(x, y)` 를 반환하며, 마우스·터치 이벤트 모두 이 두 함수로 통일.

### 렌더링 (`Game2048.jsx`)

- 타일 위치는 CSS `position: absolute` + `left/top` 백분율로 계산. `transition: left 0.1s, top 0.1s` 로 이동 애니메이션.
- `tile.isNew → tile-appear`, `tile.isMerged → tile-merge` 애니메이션(`index.css`에 `@keyframes` 정의).
- 스타일은 전부 인라인. Tailwind·CSS-in-JS 없음.
- `<Tile key={tile.id}>` — id 기반 key 덕분에 React가 동일 타일을 추적해 이동 transition이 작동한다.
