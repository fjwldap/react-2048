# 랭킹 기능 추가 변경 로그

날짜: 2026-06-24

---

## 신규 생성 파일

### 1. `src/useRanking.js`
localStorage 기반 랭킹 훅.

| 항목 | 내용 |
|------|------|
| `STORAGE_KEY` | `"ranking_2048"` — localStorage 키 |
| `MAX_ENTRIES` | `10` — 최대 저장 항목 수 |
| `loadRanking()` | 앱 시작 시 localStorage에서 파싱해 초기값으로 사용 |
| `addScore(name, score)` | **TODO(human)** — 새 점수 추가·정렬·저장 로직 (미완성) |
| `clearRanking()` | localStorage 삭제 + 상태 초기화 |

---

### 2. `src/RankingBoard.jsx`
랭킹 목록 UI 컴포넌트 (순수 표시 전용).

| props | 타입 | 설명 |
|-------|------|------|
| `ranking` | `Array<{name, score, date}>` | 표시할 랭킹 배열 |
| `onClear` | `() => void` | 초기화 버튼 클릭 핸들러 |

표시 내용: 순위 / 이름 / 점수(toLocaleString) / 날짜(ko-KR)
상위 3위는 다른 색으로 강조.

---

## 수정된 파일

### 3. `src/useGame2048.js`

**추가된 import**
```js
import { useRanking } from "./useRanking.js";
```

**추가된 상태**
```js
const [pendingRank, setPendingRank] = useState(null);
const { ranking, addScore, clearRanking } = useRanking();
```
`pendingRank`: 게임 오버 시 점수를 임시 보관. `null`이면 입력 UI 숨김.

**추가된 useEffect** (line 48-50)
```js
useEffect(() => {
  if (gameOver) setPendingRank(score);
}, [gameOver]);
```
`gameOver`가 true로 바뀌는 순간 현재 점수를 `pendingRank`에 저장.

**추가된 함수**
```js
submitRank(name)   // addScore 호출 후 pendingRank 초기화
dismissRank()      // pendingRank만 null로 (랭킹 등록 건너뛰기)
```

**resetGame 수정**
`setPendingRank(null)` 추가 — 새 게임 시작 시 이름 입력 폼 제거.

**반환값 확장**
```
기존: { grid, score, status, gameOver, resetGame, handlePointerDown, handlePointerUp }
추가: ranking, pendingRank, submitRank, dismissRank, clearRanking
```

---

### 4. `src/Game2048.jsx`

**추가된 import**
```js
import { useState } from "react";
import RankingBoard from "./RankingBoard.jsx";
```

**추가된 로컬 상태**
```js
const [nameInput, setNameInput] = useState("");        // 이름 입력 필드 값
const [showRanking, setShowRanking] = useState(false); // 랭킹 패널 토글
```

**헤더 버튼 변경**
- "새 게임" 버튼 옆에 "랭킹" 토글 버튼 추가
- 두 버튼을 flex gap:8 컨테이너로 묶음

**이름 입력 폼 추가** (게임 오버 직후 표시)
- `pendingRank !== null` 조건부 렌더링
- 입력 → 등록 버튼 → `submitRank(name)` + `setShowRanking(true)`
- 건너뛰기 버튼 → `dismissRank()`

**랭킹 패널 추가** (최하단)
```jsx
{showRanking && <RankingBoard ranking={ranking} onClear={clearRanking} />}
```

---

## 데이터 흐름 요약

```
게임 오버
  └─► useEffect: setPendingRank(score)
        └─► Game2048: 이름 입력 폼 표시
              ├─► 등록: submitRank(name) → addScore(name, score) → localStorage 저장
              └─► 건너뛰기: dismissRank() → pendingRank = null
```

---

## 미완성 항목

- `src/useRanking.js` > `addScore()` 내부 로직 → **TODO(human)** (사용자 직접 구현 예정)
