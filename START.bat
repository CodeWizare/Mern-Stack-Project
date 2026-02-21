@echo off
REM MERN Stack Startup Script for Windows
echo.
echo ================================
echo  Mens Avenue - MERN Stack
echo ================================
echo.
echo Choose what to run:
echo 1 - Backend (Express)
echo 2 - Frontend (React)
echo 3 - Backend in New Terminal
echo 4 - Frontend in New Terminal
echo.

set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" (
    echo Starting Backend...
    cd /d C:\mern\project-bolt-sb1-vuqcntfp\project\backend
    npm run dev
) else if "%choice%"=="2" (
    echo Starting Frontend...
    cd /d C:\mern\project-bolt-sb1-vuqcntfp\project
    npm run dev
) else if "%choice%"=="3" (
    echo Opening new terminal for Backend...
    start cmd /k "cd C:\mern\project-bolt-sb1-vuqcntfp\project\backend && npm run dev"
) else if "%choice%"=="4" (
    echo Opening new terminal for Frontend...
    start cmd /k "cd C:\mern\project-bolt-sb1-vuqcntfp\project && npm run dev"
) else (
    echo Invalid choice!
)
