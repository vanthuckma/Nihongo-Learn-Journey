@echo off
rem ============================================================
rem  Nihongo Pro Journey - cap nhat phien ban va dua len GitHub Pages
rem  Cach dung: nhap dup vao tep nay, go noi dung cap nhat, Enter.
rem    update.bat            -> giu phien ban 1.0.0, tang so ban dung (build)
rem                             nguoi dung van duoc bao "Co ban cap nhat moi"
rem    update.bat patch      -> 1.0.0 -> 1.0.1 (khi phat hanh chinh thuc)
rem    update.bat minor      -> 1.0.x -> 1.1.0
rem    update.bat major      -> 1.x.x -> 2.0.0
rem ============================================================
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "BUMP=%~1"
if "%BUMP%"=="" set "BUMP=build"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\release.ps1" -Bump %BUMP%
if errorlevel 1 (
  echo.
  echo [LOI] Cap nhat KHONG thanh cong. Xem thong bao o tren.
) else (
  echo.
  echo [OK] Da dua ban moi len. Sau 1-2 phut, nguoi dung mo app se thay thong bao "Co ban cap nhat moi".
)
echo.
pause
