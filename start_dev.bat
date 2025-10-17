@echo off
echo Starting NeuroScreen AI Development Environment...
echo.

echo Starting Backend API Server...
start "Backend API" cmd /k "cd backend && python app.py"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Development Server...
start "Frontend" cmd /k "npm run dev"

echo.
echo Development environment started!
echo Backend API: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause


