#!/bin/bash

echo "🚀 Starting Quesank - Smart Interactive Question Practice App..."

# Start Backend
echo "📦 Starting FastAPI backend on port 8000..."
source backend/venv/bin/activate
PYTHONPATH=. uvicorn backend.main:app --reload --port 8000 &
BACKEND_PID=$!

# Start Frontend
echo "💻 Starting Next.js frontend on port 3000..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "✅ Quesank is running!"
echo "👉 Frontend: http://localhost:3000"
echo "👉 Backend API: http://localhost:8000"
echo "Press Ctrl+C to stop both servers."

# Wait for process termination
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM
wait
