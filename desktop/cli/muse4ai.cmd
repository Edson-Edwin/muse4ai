@echo off
rem muse4ai for Windows: runs muse4ai.mjs (beside this file) with the app's own runtime when this file sits inside an
rem installed Muse4AI (<app>\resources\cli), else with Node.js from PATH. Arguments and the exit code pass through.
setlocal
set "M4_CLI=%~dp0muse4ai.mjs"
set "M4_APP=%~dp0..\..\Muse4AI.exe"
if exist "%M4_APP%" goto app
where node >nul 2>nul
if errorlevel 1 goto nonode
node "%M4_CLI%" %*
exit /b %ERRORLEVEL%

:app
set ELECTRON_RUN_AS_NODE=1
"%M4_APP%" "%M4_CLI%" %*
exit /b %ERRORLEVEL%

:nonode
echo muse4ai: Node.js 20 or newer is needed ^(https://nodejs.org^) - or use the muse4ai that comes with the Muse4AI app. 1>&2
exit /b 1
