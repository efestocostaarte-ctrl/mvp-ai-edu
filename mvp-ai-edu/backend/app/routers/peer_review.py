"""
Routers para peer-review y feedback entre usuarios
"""
from fastapi import APIRouter, HTTPException, Depends, status, Query
from typing import List, Optional
from app.models.peer_review import PeerReviewCreate, PeerReviewUpdate, PeerReviewResponse, ReviewAssignment
from app.models.user import UserProfile
from app.services.peer_review_service import PeerReviewService
from app.services.ai_service import AIService
from app.routers.auth import get_current_user

router = APIRouter(prefix="/peer-reviews", tags=["peer-reviews"])
peer_review_service = PeerReviewService()
ai_service = AIService()

@router.post("/", response_model=PeerReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_peer_review(
    review_data: PeerReviewCreate,
    current_user: UserProfile = Depends(get_current_user)
):
    """Crear una nueva revisión de pares"""
    try:
        review = await peer_review_service.create_peer_review(review_data)
        return review
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al crear peer review: {str(e)}"
        )

@router.get("/", response_model=List[PeerReviewResponse])
async def get_peer_reviews(
    project_id: Optional[str] = Query(None, description="Filtrar por proyecto"),
    reviewer_id: Optional[str] = Query(None, description="Filtrar por revisor"),
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener revisiones de pares"""
    try:
        reviews = await peer_review_service.get_peer_reviews(project_id, reviewer_id)
        return reviews
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener peer reviews: {str(e)}"
        )

@router.put("/{review_id}", response_model=PeerReviewResponse)
async def update_peer_review(
    review_id: str,
    review_update: PeerReviewUpdate,
    current_user: UserProfile = Depends(get_current_user)
):
    """Actualizar una revisión de pares"""
    try:
        review = await peer_review_service.update_peer_review(review_id, review_update, current_user.uid)
        if not review:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Revisión no encontrada"
            )
        return review
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al actualizar peer review: {str(e)}"
        )

@router.post("/assign", response_model=ReviewAssignment)
async def assign_review(
    project_id: str,
    reviewee_id: str,
    criteria: List[dict],
    current_user: UserProfile = Depends(get_current_user)
):
    """Asignar una revisión a un revisor"""
    try:
        assignment = await peer_review_service.assign_review(project_id, reviewee_id, criteria)
        return assignment
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al asignar revisión: {str(e)}"
        )

@router.get("/assignments", response_model=List[ReviewAssignment])
async def get_review_assignments(
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener asignaciones de revisión del usuario actual"""
    try:
        assignments = await peer_review_service.get_review_assignments(current_user.uid)
        return assignments
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener asignaciones: {str(e)}"
        )

@router.get("/stats")
async def get_review_stats(
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener estadísticas de revisión del usuario"""
    try:
        stats = await peer_review_service.get_review_stats(current_user.uid)
        return stats
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener estadísticas: {str(e)}"
        )

@router.get("/project-for-review")
async def get_project_for_review(
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener un proyecto asignado para revisión"""
    try:
        project = await peer_review_service.get_project_for_review(current_user.uid)
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No hay proyectos asignados para revisión"
            )
        return project
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener proyecto: {str(e)}"
        )

@router.post("/submit-feedback/{assignment_id}")
async def submit_review_feedback(
    assignment_id: str,
    feedback_data: dict,
    current_user: UserProfile = Depends(get_current_user)
):
    """Enviar feedback de revisión"""
    try:
        success = await peer_review_service.submit_review_feedback(assignment_id, feedback_data, current_user.uid)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Asignación no encontrada"
            )
        return {"message": "Feedback enviado exitosamente"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error al enviar feedback: {str(e)}"
        )

@router.post("/guidance")
async def get_review_guidance(
    project_data: dict,
    current_user: UserProfile = Depends(get_current_user)
):
    """Obtener guía de peer review basada en el nivel del revisor"""
    try:
        guidance = await ai_service.generate_peer_review_guidance(project_data, current_user.level)
        return guidance
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al generar guía: {str(e)}"
        )