from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

class UserLevel(str, Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"
    EXPERT = "expert"

class UserProfile(BaseModel):
    uid: str = Field(..., description="Firebase UID del usuario")
    email: EmailStr = Field(..., description="Email del usuario")
    display_name: Optional[str] = Field(None, description="Nombre para mostrar")
    level: UserLevel = Field(UserLevel.BEGINNER, description="Nivel de experiencia")
    skills: List[str] = Field(default_factory=list, description="Habilidades del usuario")
    bio: Optional[str] = Field(None, description="Biografía del usuario")
    avatar_url: Optional[str] = Field(None, description="URL del avatar")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    email: EmailStr
    display_name: Optional[str] = None
    level: UserLevel = UserLevel.BEGINNER
    skills: List[str] = Field(default_factory=list)

class UserUpdate(BaseModel):
    display_name: Optional[str] = None
    level: Optional[UserLevel] = None
    skills: Optional[List[str]] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None

class UserResponse(BaseModel):
    uid: str
    email: str
    display_name: Optional[str]
    level: UserLevel
    skills: List[str]
    bio: Optional[str]
    avatar_url: Optional[str]
    created_at: datetime
    updated_at: datetime

