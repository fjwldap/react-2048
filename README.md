# 2048 숫자 게임 (React + Vite)

마우스 드래그, 터치 스와이프, 방향키로 조작 가능한 2048 게임입니다.

## 실행 방법

터미널(명령 프롬프트)에서 이 폴더로 이동한 뒤:

```bash
npm install
npm run dev
```

설치가 끝나면 터미널에 나오는 주소(보통 `http://localhost:5173`)를 브라우저에서 열면 됩니다.

## 폴더 구조

```
react-2048/
├── index.html          진입 HTML
├── package.json        의존성 목록 (react, vite)
├── vite.config.js       vite 설정
└── src/
    ├── main.jsx         React 앱을 화면에 렌더링하는 시작점
    ├── App.jsx          최상위 컴포넌트 (게임을 화면 중앙에 배치)
    ├── Game2048.jsx     게임 로직과 화면이 모두 들어있는 핵심 컴포넌트
    └── index.css        전역 스타일
```

## 배포하고 싶다면

```bash
npm run build
```

`dist` 폴더가 생성되고, 이 폴더를 Netlify, Vercel, GitHub Pages 등 어디든 올리면 바로 동작합니다.

## 필요 환경

- Node.js 18 이상 (없다면 https://nodejs.org 에서 설치)
