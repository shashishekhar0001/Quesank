from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func
from typing import List

from backend.database.config import get_db
from backend.database import models, schemas

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.post("/record-quiz", response_model=schemas.QuizHistoryResponse)
async def record_quiz(
    history: schemas.QuizHistoryCreate, 
    performance_records: List[schemas.PerformanceRecordCreate], 
    db: AsyncSession = Depends(get_db)
):
    # Save the quiz history
    db_history = models.QuizHistory(**history.model_dump())
    db.add(db_history)
    
    # Save performance records
    for pr in performance_records:
        db_pr = models.PerformanceRecord(**pr.model_dump())
        db.add(db_pr)
        
    await db.commit()
    await db.refresh(db_history)
    return db_history

@router.get("/summary")
async def get_analytics_summary(db: AsyncSession = Depends(get_db)):
    # Total quizzes taken
    result_history = await db.execute(select(models.QuizHistory))
    histories = result_history.scalars().all()
    total_quizzes = len(histories)
    
    total_questions_attempted = sum(h.total_questions for h in histories)
    total_correct = sum(h.correct_answers for h in histories)
    accuracy = (total_correct / total_questions_attempted * 100) if total_questions_attempted > 0 else 0
    
    # Topic performance
    query = select(
        models.Question.topic,
        func.count(models.PerformanceRecord.id).label('total'),
        func.sum(func.cast(models.PerformanceRecord.is_correct, func.Integer)).label('correct')
    ).join(models.Question).group_by(models.Question.topic)
    
    topic_result = await db.execute(query)
    topic_stats = []
    for row in topic_result:
        topic, total, correct = row
        topic_stats.append({
            "topic": topic or "Uncategorized",
            "total_attempts": total,
            "correct_attempts": correct,
            "accuracy": (correct / total * 100) if total > 0 else 0
        })
        
    return {
        "total_quizzes": total_quizzes,
        "total_questions_attempted": total_questions_attempted,
        "overall_accuracy": accuracy,
        "history": [{"timestamp": h.timestamp, "accuracy": (h.correct_answers/h.total_questions*100) if h.total_questions > 0 else 0} for h in histories],
        "topic_performance": topic_stats
    }
