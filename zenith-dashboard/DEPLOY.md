# Zenith Dashboard – 배포 가이드

광고 분석 관리 Zenith 프로토타입을 배포하는 방법입니다.

---

## 1. 프로젝트 정보

| 항목 | 값 |
|------|-----|
| **프레임워크** | Vite + React + TypeScript |
| **패키지 매니저** | npm |
| **Node.js** | 18.x 이상 권장 |

---

## 2. 로컬에서 실행하기

### 의존성 설치

```bash
cd zenith-dashboard
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 으로 접속합니다.

### 프로덕션 빌드 미리보기

```bash
npm run build
npm run preview
```

`http://localhost:4173` 에서 빌드 결과를 확인할 수 있습니다.

---

## 3. 프로덕션 빌드

```bash
npm run build
```

- **빌드 명령어**: `npm run build` (또는 `tsc -b && vite build`)
- **출력 폴더**: `dist/`
- **환경 변수**: 없음 (설정 불필요)

---

## 4. SPA 라우팅

이 앱은 단일 페이지(SPA)이며 클라이언트 라우팅을 사용하지 않습니다.  
따라서 **SPA rewrite 설정이 필요하지 않습니다**.

---

## 5. 배포 플랫폼 추천

| 플랫폼 | 추천도 | 비고 |
|--------|--------|------|
| **Vercel** | ⭐ 추천 | 설정 간단, 무료 티어 |
| **Netlify** | ⭐ 추천 | 설정 간단, 무료 티어 |

---

## 6. Vercel 배포 (단계별)

### 사전 준비

- [Vercel](https://vercel.com) 계정
- GitHub / GitLab / Bitbucket에 프로젝트가 올라가 있어야 함

### 배포 단계

1. **Vercel 로그인**  
   https://vercel.com 에 접속 후 로그인

2. **새 프로젝트 추가**  
   - "Add New..." → "Project" 클릭  
   - 저장소에서 `zenith-dashboard` 폴더가 있는 저장소 선택

3. **프로젝트 설정**  
   - **Root Directory**: `zenith-dashboard` 로 설정 (저장소 루트가 아닌 경우)  
   - **Framework Preset**: Vite (자동 감지됨)  
   - **Build Command**: `npm run build` (기본값)  
   - **Output Directory**: `dist` (기본값)  
   - **Install Command**: `npm install` (기본값)

4. **배포 실행**  
   - "Deploy" 클릭  
   - 빌드가 끝나면 배포 URL이 생성됩니다.

5. **배포 확인**  
   - 제공된 URL로 접속해 화면이 정상적으로 보이는지 확인합니다.

---

## 7. Netlify 배포 (단계별)

### 사전 준비

- [Netlify](https://netlify.com) 계정
- GitHub / GitLab / Bitbucket에 프로젝트가 올라가 있어야 함

### 배포 단계

1. **Netlify 로그인**  
   https://app.netlify.com 에 접속 후 로그인

2. **새 사이트 추가**  
   - "Add new site" → "Import an existing project"  
   - GitHub/GitLab/Bitbucket 연결 후 저장소 선택

3. **빌드 설정**  
   - **Base directory**: `zenith-dashboard` (저장소 루트가 아닌 경우)  
   - **Build command**: `npm run build`  
   - **Publish directory**: `zenith-dashboard/dist` (Base directory가 `zenith-dashboard`인 경우)  
     - Base directory를 비워두었다면: `dist`

4. **배포 실행**  
   - "Deploy site" 클릭  
   - 빌드가 끝나면 사이트 URL이 생성됩니다.

5. **배포 확인**  
   - 제공된 URL로 접속해 화면이 정상적으로 보이는지 확인합니다.

---

## 8. 환경 변수

**이 프로젝트는 환경 변수가 필요하지 않습니다.**

모든 데이터는 정적 JSON 파일에서 로드되며, 외부 API를 사용하지 않습니다.

---

## 9. 트러블슈팅

### 빌드 실패 시

1. Node.js 버전 확인: `node -v` (18.x 이상)
2. `node_modules` 삭제 후 재설치:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

### 404 에러가 나올 때

이 앱은 단일 페이지이므로 404는 보통 발생하지 않습니다.  
다만 나중에 클라이언트 라우팅을 추가했다면, Vercel/Netlify에서 SPA fallback을 설정해야 합니다.

---

## 10. 요약

| 항목 | 값 |
|------|-----|
| Framework | Vite + React |
| Package manager | npm |
| Build command | `npm run build` |
| Output folder | `dist` |
| Env vars | 없음 |
| SPA rewrite | 불필요 |
