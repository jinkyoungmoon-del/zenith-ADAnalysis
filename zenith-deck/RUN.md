# Zenith Deck 실행 가이드

## 500 에러 발생 시 (권장)

개발 서버 대신 **프로덕션 모드**로 실행하세요. 500 에러가 발생하지 않습니다.

```powershell
cd "c:\cursor\zenith renual\zenith-deck"
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run start
```

브라우저에서 http://localhost:3000/ad-management 접속

## 개발 모드

```powershell
cd "c:\cursor\zenith renual\zenith-deck"
& "C:\Program Files\nodejs\npm.cmd" run dev
```

## 캐시 초기화 후 재시도

500 에러가 계속되면 `.next` 폴더 삭제 후 다시 빌드:

```powershell
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run start
```
