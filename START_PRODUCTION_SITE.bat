@echo off
title Grafit Local Recreation - Production Server
cd /d "D:\Grafit-Local-Recreation"
if not exist ".next\BUILD_ID" (
  echo Building production bundle...
  call npm.cmd run build
)
echo Starting local production server at http://localhost:3000 ...
start "" "http://localhost:3000"
npm.cmd run start:local
pause
