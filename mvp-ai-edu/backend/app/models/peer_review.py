from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum

class ReviewStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class ReviewCriteria(BaseModel):
    name: str = Field(..., description="Nombre del criterio")
    weight: float = Field(..., ge=0, le=1, description="Peso del criterio (0-1)")
    description: str = Field(..., description="Descripción del criterio")

class ReviewScore(BaseModel):
    criteria: str = Field(..., description="Nombre del criterio")
    score: float = Field(..., ge=0, le=10, description="Puntuación (0-10)")
    feedback: str = Field(..., description="Comentarios sobre el criterio")

class PeerReviewCreate(BaseModel):
    project_id: str = Field(..., description="ID del proyecto a revisar")
    reviewer_id: str = Field(..., description="ID del revisor")
    reviewee_id: str = Field(..., description="ID del autor del proyecto")
    scores: List[ReviewScore] = Field(..., description="Puntuaciones por criterio")
    overall_feedback: str = Field(..., min_length=10, description="Feedback general")
    suggestions: List[str] = Field(default_factory=list, description="Sugerencias de mejora")
    strengths: List[str] = Field(default_factory=list, description="Fortalezas identificadas")

class PeerReviewUpdate(BaseModel):
    scores: Optional[List[ReviewScore]] = None
    overall_feedback: Optional[str] = Field(None, min_length=10)
    suggestions: Optional[List[str]] = None
    strengths: Optional[List[str]] = None
    status: Optional[ReviewStatus] = None

class PeerReviewResponse(BaseModel):
    id: str
    project_id: str
    reviewer_id: str
    reviewee_id: str
    scores: List[ReviewScore]
    overall_feedback: str
    suggestions: List[str]
    strengths: List[str]
    status: ReviewStatus
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime] = None

class ReviewAssignment(BaseModel):
    project_id: str
    reviewee_id: str
    reviewer_id: str
    criteria: List[ReviewCriteria]
    due_date: datetime
    priority: int = Field(default=1, ge=1, le=5, description="Prioridad (1-5)")

class ReviewStats(BaseModel):
    total_reviews: int
    completed_reviews: int
    pending_reviews: int
    average_score: float
    reviewer_rating: float

