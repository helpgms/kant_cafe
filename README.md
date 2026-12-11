# ☕ KANT CAFE

React + TypeScript + Vite + Tailwind CSS 개발 환경 구축 실습

## 1. NVM 설치

NVM(Node Version Manager)은 Node.js의 여러 버전을 설치하고 관리할 수 있는 도구이다.

### Windows 환경에서 설치

```bash
winget search nvm
winget install CoreyButler.NVMforWindows
```

### 설치 확인

```bash
nvm -v
```

### Node.js 설치 및 버전 관리

```bash
# 최신 LTS 버전 설치
nvm install --lts

# 특정 버전 설치
nvm install 24

# Node.js 버전 전환
nvm use 24

# 설치된 Node.js 버전 목록 확인
nvm list

# 현재 Node.js 및 npm 버전 확인
node -v
npm -v
```

## 2. Vite 프로젝트 생성

Vite는 프론트엔드 개발 환경 구축 및 빌드를 지원하는 개발 도구이다.

```bash
npm create vite@latest kant-cafe -- --template react-ts
```

### 프로젝트 생성 옵션

| 항목              | 선택       |
| ----------------- | ---------- |
| Framework         | React      |
| Variant           | TypeScript |
| Linter            | Oxlint     |
| Vite DevTools     | No         |
| Install and Start | Yes        |

### 프로젝트 폴더 이동

```bash
cd kant-cafe
```

### 의존성 설치

```bash
npm install
```

## 3. Tailwind CSS 설치

Tailwind CSS는 유틸리티 클래스를 활용하여 UI를 구성할 수 있는 CSS 프레임워크이다.

```bash
npm install tailwindcss @tailwindcss/vite
```

## 4. Tailwind CSS 플러그인 설정

`vite.config.ts` 파일에 Tailwind CSS 플러그인을 불러오고 등록한다.

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

## 5. Tailwind CSS 적용

`src/index.css` 파일에 다음 코드를 추가한다.

```css
@import "tailwindcss";
```

### 적용 테스트

`src/App.tsx`에서 Tailwind CSS 클래스를 사용하여 정상적으로 적용되는지 확인한다.

```tsx
function App() {
  return <h1 className="text-3xl font-bold text-green-500">KANT CAFE</h1>;
}

export default App;
```

## 6. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 다음 주소로 접속한다.

```text
http://localhost:5173
```

## 🚀 Build & Deploy

### 빌드
```bash
npm run build
```

### 빌드 결과 확인
```bash
npm run preview
```

- 접속 주소: http://localhost:4173
- 생성된 `dist/` 폴더를 호스팅 서버에 배포
