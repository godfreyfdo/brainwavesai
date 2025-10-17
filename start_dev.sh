#!/bin/bash

echo "Starting NeuroScreen AI Development Environment..."
echo

echo "Starting Backend API Server..."
cd backend && python app.py &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 3

echo "Starting Frontend Development Server..."
cd .. && npm run dev &
FRONTEND_PID=$!

echo
echo "Development environment started!"
echo "Backend API: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo
echo "Press Ctrl+C to stop both servers"

# Wait for user to stop
wait


