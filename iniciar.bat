@echo off
title App Ingles
cd /d "%~dp0"
node servidor.js
if errorlevel 1 pause
