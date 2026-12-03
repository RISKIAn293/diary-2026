@echo off
cd /d "%~dp0"
echo Membuka Diary 2026 di http://127.0.0.1:3456 ...
start "" http://127.0.0.1:3456
node server.mjs
pause
