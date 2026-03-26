from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class QuestionBase(BaseModel):
    text: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_option: str
    explanation: Optional[str] = None
    topic: Optional[str] = None
    difficulty: Optional[str] = "normal"
    notes: Optional[str] = None

class QuestionCreate(QuestionBase):
    pass

class QuestionResponse(QuestionBase):
    id: int
    is_bookmarked: bool

    class Config:
        from_attributes = True

class QuizHistoryBase(BaseModel):
    total_questions: int
    correct_answers: int

class QuizHistoryCreate(QuizHistoryBase):
    pass

class QuizHistoryResponse(QuizHistoryBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True

class PerformanceRecordCreate(BaseModel):
    question_id: int
    is_correct: bool
