@echo off
cd /d "%~dp0"
node tools\preview.mjs %1
if errorlevel 1 pause
