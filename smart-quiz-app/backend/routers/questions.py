from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func
from typing import List, Dict, Any, Optional

from backend.database.config import get_db
from backend.database import models, schemas

router = APIRouter(prefix="/questions", tags=["Questions"])

@router.get("/", response_model=List[schemas.QuestionResponse])
async def get_questions(skip: int = 0, limit: int = 100, topic: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(models.Question)
    if topic:
        query = query.filter(models.Question.topic == topic)
    result = await db.execute(query.offset(skip).limit(limit))
    return result.scalars().all()

@router.post("/", response_model=schemas.QuestionResponse)
async def create_question(question: schemas.QuestionCreate, db: AsyncSession = Depends(get_db)):
    db_question = models.Question(**question.model_dump())
    db.add(db_question)
    await db.commit()
    await db.refresh(db_question)
    return db_question

# Endpoints to toggle bookmark, change difficulty, update notes
@router.patch("/{question_id}", response_model=schemas.QuestionResponse)
async def update_question(question_id: int, updates: Dict[str, Any], db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(models.Question).filter(models.Question.id == question_id))
    db_question = result.scalars().first()
    if not db_question:
        raise HTTPException(status_code=404, detail="Question not found")
    
    for key, value in updates.items():
        if hasattr(db_question, key):
            setattr(db_question, key, value)
            
    await db.commit()
    await db.refresh(db_question)
    return db_question
