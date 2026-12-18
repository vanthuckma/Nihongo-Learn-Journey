@echo off
rem ============================================================
rem  Nihongo Pro Journey - quay ve ban dung cu khi ban moi co loi
rem  Cach dung: nhap dup, chon so ban dung (vd 13), xac nhan.
rem  App duoc phat hanh lai thanh ban dung MOI voi noi dung cu.
rem  Du lieu hoc tren may nguoi dung khong bi xoa.
rem ============================================================
chcp 65001 >nul
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\rollback.ps1" %1
if errorlevel 1 ( echo. & echo [LOI] Chua quay ve duoc. Xem thong bao o tren. ) else ( echo. & echo [OK] Da phat hanh lai noi dung cu. )
echo.
pause
