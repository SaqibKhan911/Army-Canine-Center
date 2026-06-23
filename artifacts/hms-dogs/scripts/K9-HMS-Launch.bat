@echo off
setlocal

set "HTML_FILE=%~dp0index.html"

rem --- Try Google Chrome (all common paths) ---
set "CHROME1=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "CHROME2=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
set "CHROME3=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if exist "%CHROME1%" ( start "" "%CHROME1%" --app="file:///%HTML_FILE:\=/%" & goto :done )
if exist "%CHROME2%" ( start "" "%CHROME2%" --app="file:///%HTML_FILE:\=/%" & goto :done )
if exist "%CHROME3%" ( start "" "%CHROME3%" --app="file:///%HTML_FILE:\=/%" & goto :done )

rem --- Try Microsoft Edge (Chromium) - multiple paths ---
set "EDGE1=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "EDGE2=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
set "EDGE3=%LocalAppData%\Microsoft\Edge\Application\msedge.exe"

if exist "%EDGE1%" ( start "" "%EDGE1%" --app="file:///%HTML_FILE:\=/%" & goto :done )
if exist "%EDGE2%" ( start "" "%EDGE2%" --app="file:///%HTML_FILE:\=/%" & goto :done )
if exist "%EDGE3%" ( start "" "%EDGE3%" --app="file:///%HTML_FILE:\=/%" & goto :done )

rem --- Try Mozilla Firefox ---
set "FF1=%ProgramFiles%\Mozilla Firefox\firefox.exe"
set "FF2=%ProgramFiles(x86)%\Mozilla Firefox\firefox.exe"

if exist "%FF1%" ( start "" "%FF1%" "%HTML_FILE%" & goto :done )
if exist "%FF2%" ( start "" "%FF2%" "%HTML_FILE%" & goto :done )

rem --- Last resort: warn user ---
echo.
echo ============================================================
echo  BROWSER NAHI MILA!
echo  Please Chrome ya Edge install karein:
echo  https://www.google.com/chrome
echo ============================================================
echo.
pause
start "" "https://www.google.com/chrome"

:done
endlocal
