# Quesank - Smart Interactive Question Practice App

A premium, local-first web application that turns raw question text into interactive quizzes and tracks your study performance. 

## Features
- **Direct Text Parsing**: Automatically extracts questions, options, answers, and explanations from pasted text.
- **Interactive Quiz Interface**: Clean, Apple-like UI with immediate feedback and explanation reveals.
- **Analytics & Tracking**: Visualizes your performance using Chart.js to help identify weak topics.
- **Dark Mode Support**: Beautifully styled for both Day and Night usage.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Chart.js, Lucide Icons
- **Backend**: FastAPI, SQLModel/SQLAlchemy, SQLite
- **Database**: Local SQLite database for rapid iteration and privacy.

## Getting Started

1. Run the application using the startup script:

```bash
chmod +x start.sh
./start.sh
```

2. Open your browser to [http://localhost:3000](http://localhost:3000).

## Note on Question Formatting
The local text processor uses heuristic text-based parsing. 
Ensure your pasted text has recognizable patterns like:
```text
Question 1: What is the capital of France?
A) Berlin
B) Madrid
C) Paris
D) Rome
Answer: C
Explanation: Paris is the capital and most populous city of France.
```
