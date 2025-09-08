from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum

class LabDifficulty(str, Enum):
    BASIC = "basic"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"
    ALL_LEVELS = "all_levels"

class LabStatus(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"

class LabResource(BaseModel):
    title: str = Field(..., description="Título del recurso")
    url: str = Field(..., description="URL del recurso")
    type: str = Field(..., description="Tipo de recurso (documentation, video, dataset, etc.)")

class LabStep(BaseModel):
    title: str = Field(..., description="Título del paso")
    description: str = Field(..., description="Descripción detallada del paso")
    order: int = Field(..., description="Orden del paso")
    resources: List[LabResource] = Field(default_factory=list)

class LabCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    difficulty: LabDifficulty = Field(..., description="Nivel de dificultad")
    duration: str = Field(..., description="Duración estimada")
    skills: List[str] = Field(default_factory=list, description="Habilidades requeridas")
    steps: List[LabStep] = Field(default_factory=list)
    resources: List[LabResource] = Field(default_factory=list)
    prerequisites: List[str] = Field(default_factory=list, description="Prerrequisitos")
    learning_objectives: List[str] = Field(default_factory=list, description="Objetivos de aprendizaje")

class LabUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, min_length=10, max_length=1000)
    difficulty: Optional[LabDifficulty] = None
    duration: Optional[str] = None
    skills: Optional[List[str]] = None
    steps: Optional[List[LabStep]] = None
    resources: Optional[List[LabResource]] = None
    prerequisites: Optional[List[str]] = None
    learning_objectives: Optional[List[str]] = None
    status: Optional[LabStatus] = None

class LabResponse(BaseModel):
    id: str
    title: str
    description: str
    difficulty: LabDifficulty
    duration: str
    skills: List[str]
    steps: List[LabStep]
    resources: List[LabResource]
    prerequisites: List[str]
    learning_objectives: List[str]
    status: LabStatus
    created_at: datetime
    updated_at: datetime
    created_by: str

class LabSubmission(BaseModel):
    lab_id: str = Field(..., description="ID del laboratorio")
    user_id: str = Field(..., description="ID del usuario")
    submission_data: Dict[str, Any] = Field(..., description="Datos de la entrega")
    files: List[str] = Field(default_factory=list, description="URLs de archivos subidos")
    notes: Optional[str] = Field(None, description="Notas adicionales del usuario")

class LabSubmissionResponse(BaseModel):
    id: str
    lab_id: str
    user_id: str
    submission_data: Dict[str, Any]
    files: List[str]
    notes: Optional[str]
    status: str
    score: Optional[float] = None
    feedback: Optional[str] = None
    submitted_at: datetime
    reviewed_at: Optional[datetime] = None

