@echo off
title Grafit Local Recreation - Development Server
cd /d "D:\Grafit-Local-Recreation"
echo Starting local development server at http://localhost:3000 ...
start "" "http://localhost:3000"
npm.cmd run dev:local
pause
