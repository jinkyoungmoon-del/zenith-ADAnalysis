# Zenith 리뉴얼 전략 덱 (shadcn/ui)

한글 기반의 **SaaS 스타일 전략 발표 덱**을 `shadcn/ui + Tailwind + Mermaid`로 구성했습니다.  
특히 **시스템 아키텍처 시각화**(구조/워크플로/권한/자동화/로드맵)에 초점을 맞췄습니다.

## 실행

PowerShell에서 아래처럼 실행하세요.

```powershell
cd "c:\cursor\zenith renual\zenith-deck"

# (처음 1회) 의존성 설치
"C:\Program Files\nodejs\npm.cmd" install

# 개발 서버 실행
powershell -NoProfile -Command "[System.Environment]::SetEnvironmentVariable('Path','C:\\Program Files\\nodejs;'+([System.Environment]::GetEnvironmentVariable('Path','Process')),'Process'); npm run dev"
```

브라우저에서 `http://localhost:3000` 로 접속하면 됩니다.

## PPTX(보고용) 내보내기

PPT로 바로 공유/보고하려면 아래 명령으로 `.pptx`를 생성하세요.

```powershell
cd "c:\cursor\zenith renual\zenith-deck"

powershell -NoProfile -Command "[System.Environment]::SetEnvironmentVariable('Path','C:\Program Files\nodejs;'+([System.Environment]::GetEnvironmentVariable('Path','Process')),'Process'); npm run export:deck-json; npm run export:pptx"
```

생성 파일:

- `exports/Zenith_System_Renewal_Strategy.pptx`

## 구성

- `src/app/page.tsx`: shadcn 기반 “슬라이드 탭” UI (한글)
- `src/lib/deck.ts`: 슬라이드 데이터(텍스트 + Mermaid 코드)
- `src/components/MermaidDiagram.tsx`: Mermaid 렌더링 컴포넌트
- `scripts/export-pptx.mjs`: PPTX 생성 스크립트

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
