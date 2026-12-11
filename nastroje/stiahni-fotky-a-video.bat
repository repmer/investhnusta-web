@echo off
chcp 65001 >nul
REM Stiahne fotky a video zo starej stránky investhnusta.sk do priečinkov img\ a video\.
REM Spustite dvojklikom. Potrebuje Windows 10/11 (obsahuje curl).
cd /d "%~dp0"
if not exist img mkdir img
if not exist video mkdir video
for %%F in (erb.gif foto_areal_01.jpg foto_areal_941.jpg foto_areal_943.jpg foto_areal_938.jpg foto_areal_937.jpg foto_areal_CHUV.jpg foto_areal_UDHM.jpg foto_areal_VP.jpg foto_nakres.jpg foto_orto.jpg foto_orto_air.jpg uvod_01_new.jpg uvod_02_IG.jpg uvod_03_IG.jpg) do (
  echo Stahujem %%F
  curl -s -f -o "img\%%F" "https://www.investhnusta.sk/img/%%F"
)
echo Stahujem video (moze trvat dlhsie)...
curl -f -o "video\priemyselny_park_2020.mp4" "https://www.investhnusta.sk/video/priemyselny_park_2020.mp4"
echo.
echo Hotovo. Otvorte index.html v prehliadaci.
pause
