@echo off
cd /d "%~dp0"

for /f "tokens=2 delims=:" %%A in ('ipconfig ^| findstr /R /C:"IPv4.*:[ ]*[0-9]"') do (
  set "LAN_IP=%%A"
)
set "LAN_IP=%LAN_IP: =%"

echo ==========================================
echo   SHIRIN CAFE - Wi-Fi server
echo ==========================================
echo.
echo Telefon yoki kompyuterdan ushbu havolani oching:
echo http://%LAN_IP%:5500
echo.

start "" "http://127.0.0.1:5500"
python -m http.server 5500 --bind 0.0.0.0
