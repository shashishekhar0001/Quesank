from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from pydantic import BaseModel

from backend.database.config import get_db
from backend.database import models
from backend.pdf_processor.extractor import parse_text_into_questions

router = APIRouter(prefix="/upload", tags=["Upload"])

class TextInput(BaseModel):
    topic: str
    text: str

@router.post("/text")
async def upload_text(input_data: TextInput, db: AsyncSession = Depends(get_db)):
    try:
        parsed_questions = parse_text_into_questions(input_data.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process text: {str(e)}")
        
    saved_count = 0
    for q_data in parsed_questions:
        q_data["topic"] = input_data.topic
        db_question = models.Question(**q_data)
        db.add(db_question)
        saved_count += 1
        
    if saved_count == 0:
        raise HTTPException(status_code=400, detail="Could not extract any questions from the provided text. Please ensure it follows a standard format (Q.. A) B) C) D) Answer: ).")
        
    if saved_count > 0:
        await db.commit()
        
    return {"message": f"Successfully parsed and saved {saved_count} questions.", "count": saved_count}
