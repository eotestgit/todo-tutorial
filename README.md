# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 1. 준비물

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org) (LTS 버전 권장)
- [bun](https://bun.sh) 1.3 이상 (이 프로젝트의 패키지 매니저입니다)

설치 확인:

```bash
git --version
node -v
bun -v
```

bun이 없으면 [bun.sh](https://bun.sh)의 안내에 따라 설치하세요.

### 2. 저장소 받기

```bash
git clone <저장소 주소>
cd todo-tutorial
```

### 3. 패키지 설치

```bash
bun install
```

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Ready`가 보이면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. 서버를 멈추려면 터미널에서 `Ctrl + C`를 누르세요.

이 앱은 Google Fonts에서 글꼴을 받아 오므로 인터넷에 연결되어 있어야 합니다. 연결이 막혀 있으면 페이지가 `404`로 보일 수 있습니다.

3000번 포트를 이미 쓰고 있으면 Next.js가 다른 포트(예: 3001)를 골라 줍니다. 터미널에 나온 주소를 확인하세요.

### 5. 잘 동작하는지 확인

새 터미널에서 실행합니다. 모두 오류 없이 끝나야 합니다.

```bash
bun run test       # 테스트 (Vitest)
bun run lint       # ESLint
bun run typecheck  # 타입 검사
```

### 자주 쓰는 스크립트

```bash
bun dev            # 개발 서버
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (먼저 build가 필요합니다)
bun run test       # 테스트 한 번 실행
bun run test:watch # 테스트 감시 모드
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run format     # Prettier 포맷팅
```

환경 변수(`.env`)는 필요 없습니다.

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
