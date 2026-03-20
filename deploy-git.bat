@echo off
chcp 65001 >nul
echo ========================================
echo Zenith - Git 초기화 및 첫 커밋
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Git 저장소 초기화...
git init
if errorlevel 1 goto error

echo [2/5] 파일 추가...
git add .
if errorlevel 1 goto error

echo [3/5] 첫 커밋...
git commit -m "first deploy"
if errorlevel 1 goto error

echo [4/5] main 브랜치로 설정...
git branch -M main
if errorlevel 1 goto error

echo.
echo ========================================
echo 완료! 이제 GitHub에 푸시하세요.
echo ========================================
echo.
echo 1. GitHub에서 새 저장소 생성 (예: zenith-dashboard)
echo 2. 아래 명령어 실행 (저장소 주소를 본인 것으로 변경):
echo.
echo    git remote add origin https://github.com/사용자명/저장소명.git
echo    git push -u origin main
echo.
pause
goto end

:error
echo.
echo 오류 발생! Git이 설치되어 있는지 확인하세요.
echo https://git-scm.com/download/win
echo.
pause

:end
