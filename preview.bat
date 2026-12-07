@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 机速研究所 (jichangjiasu.homes) 本地预览服务器...
echo 启动后将在浏览器中打开 http://127.0.0.1:4325/
start "" "http://127.0.0.1:4325/"
npx.cmd astro preview --port 4325 --host 127.0.0.1
pause
