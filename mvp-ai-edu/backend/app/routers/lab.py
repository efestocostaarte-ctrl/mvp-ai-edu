"""
Endpoints para gestión de laboratorios
"""
from fastapi import APIRouter, HTTPException, Depends, status, Query
from typing import List, Optional
from app.models.lab import LabCreate, LabUpdate, LabResponse, LabSubmission, LabSubmissionResponse
from app.models.user import UserProfile
from app.services.lab_service import LabService
from app.services.ai_service import AIService
from app.routers.auth import get_current_user

router = APIRouter(prefix="/labs", tags=["laboratories"])
lab_service = LabService()
ai_service = AIService()

@router.get("/", response_model=List[LabResponse])
async def get_labs(
    difficulty: Optional[str] = Query(None, description="Filtrar por dificultad"),
    skills: Optional[str] = Query(None, description="Filtrar por habilidades (separadas por coma)"),
    limit: int = Query(20, ge=1, le=100, description="Número máximo de laboratorios"),
    offset: int = Query(0, ge=0, description="Número de laboratorios a omitir")
):
    """Obtener lista de laboratorios con filtros opcionales"""
    try:
        filters = {}
        if difficulty:
            filters['difficulty'] = difficulty
        if skills:
            filters['skills'] = skills.split(',')
        
        labs = await lab_service.get_labs(filters=filters, limit=limit, offset=offset)
        return labs
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener laboratorios: {str(e)}"
        )

@router.get("/{lab_id}", response_model=LabResponse)
async def get_lab(lab_id: str):
    """Obtener laboratorio por ID"""
    try:
        lab = await lab_service.get_lab_by_id(lab_id)
        if not lab:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Laboratorio no encontrado"
            )
        return lab
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener laboratorio: {str(e)}"
        )

@router.post("/", response_model=LabResponse, status_code=status.HTTP_201_CREATED)
async def create_lab(
    lab_data: LabCreate,
    current_user: UserProfile = Depends(get_current_user)
):
    """Crear nuevo laboratorio"""
    try:
        lab = await lab_service.create_lab(lab_data, current_user.uid)
        return lab
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al crear laboratorio: {str(e)}"
        )

@router.put("/{lab_id}", response_model=LabResponse)
async def update_lab(
    lab_id: str,
    lab_update: LabUpdate,
    current_user: UserProfile = Depends(get_current_user)
):
    """Actualizar laboratorio"""
    try:
        lab = await lab_service.update_lab(lab_id, lab_update, current_user.uid)
        if not lab:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Laboratorio no encontrado"
            )
        return lab
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al actualizar laboratorio: {str(e)}"
        )

@router.delete("/{lab_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_lab(
    lab_id: str,
    current_user: UserProfile = Depends(get_current_user)
):
    """Eliminar laboratorio"""
    try:
        success = await lab_service.delete_lab(lab_id, current_user.uid)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Laboratorio no encontrado"
            )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al eliminar laboratorio: {str(e)}"
        )

@router.post("/{lab_id}/submit", response_model=LabSubmissionResponse, status_code=status.HTTP_201_CREATED)
async def submit_lab(
    lab_id: str,
    submission: LabSubmission,
    current_user: UserProfile = Depends(get_current_user)
):
    """Enviar entrega de laboratorio"""
    try:
        submission.user_id = current_user.uid
        submission.lab_id = lab_id
        
        result = await lab_service.submit_lab(submission)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al enviar laboratorio: {str(e)}"
        )

@router.get("/{lab_id}/submissions", response_model=List[LabSubmissionResponse])
async def get_lab_submissions(
    lab_id: str,
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener entregas de un laboratorio"""
    try:
        submissions = await lab_service.get_lab_submissions(lab_id, current_user.uid)
        return submissions
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener entregas: {str(e)}"
        )

@router.get("/adaptive/recommendations", response_model=List[LabResponse])
async def get_adaptive_labs(
    current_user: UserProfile = Depends(get_current_user),
    limit: int = Query(10, ge=1, le=50)
):
    """Obtener laboratorios recomendados por IA basados en el perfil del usuario"""
    try:
        labs = await lab_service.get_adaptive_recommendations(current_user, limit)
        return labs
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener recomendaciones: {str(e)}"
        )

@router.post("/{lab_id}/hint")
async def get_lab_hint(
    lab_id: str,
    question: str,
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener hint o ayuda de IA para un laboratorio"""
    try:
        user_context = {
            'level': current_user.level,
            'skills': current_user.skills,
            'uid': current_user.uid
        }
        
        hint = await ai_service.generate_lab_hint(lab_id, question, user_context)
        return {"hint": hint}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al generar hint: {str(e)}"
        )

@router.get("/{lab_id}/adaptive-content")
async def get_adaptive_content(
    lab_id: str,
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener contenido adaptativo para un laboratorio"""
    try:
        user_profile = {
            'level': current_user.level,
            'skills': current_user.skills,
            'experience': getattr(current_user, 'bio', '')
        }
        
        content = await ai_service.generate_adaptive_content(user_profile, lab_id)
        return content
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al generar contenido adaptativo: {str(e)}"
        )

@router.post("/{lab_id}/analyze-submission")
async def analyze_submission(
    lab_id: str,
    submission_data: dict,
    current_user: UserProfile = Depends(get_current_user)
):
    """Analizar una entrega de laboratorio con IA"""
    try:
        lab = await lab_service.get_lab_by_id(lab_id)
        if not lab:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Laboratorio no encontrado"
            )
        
        lab_context = {
            'title': lab.title,
            'description': lab.description,
            'learning_objectives': lab.learning_objectives
        }
        
        analysis = await ai_service.analyze_submission(submission_data, lab_context)
        return analysis
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al analizar entrega: {str(e)}"
        )

@router.get("/{lab_id}/analytics")
async def get_lab_analytics(
    lab_id: str,
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener analytics de un laboratorio"""
    try:
        analytics = await lab_service.get_lab_analytics(lab_id)
        return analytics
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener analytics: {str(e)}"
        )
