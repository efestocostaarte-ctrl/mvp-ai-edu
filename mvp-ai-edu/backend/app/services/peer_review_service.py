"""
Servicio de peer review y colaboración
"""
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import firebase_admin
from firebase_admin import firestore
from app.models.peer_review import PeerReviewCreate, PeerReviewUpdate, PeerReviewResponse, ReviewStatus, ReviewAssignment
from app.models.user import UserProfile, UserLevel
import random

class PeerReviewService:
    def __init__(self):
        self.db = firestore.client()
        self.reviews_collection = self.db.collection('peer_reviews')
        self.projects_collection = self.db.collection('projects')
        self.assignments_collection = self.db.collection('review_assignments')

    async def create_peer_review(self, review_data: PeerReviewCreate) -> PeerReviewResponse:
        """Crear una nueva revisión de pares"""
        try:
            review_dict = review_data.dict()
            review_dict.update({
                'created_at': datetime.utcnow(),
                'updated_at': datetime.utcnow(),
                'status': ReviewStatus.PENDING.value
            })
            
            doc_ref = self.reviews_collection.add(review_dict)
            review_dict['id'] = doc_ref[1].id
            
            return PeerReviewResponse(**review_dict)
        except Exception as e:
            raise Exception(f"Error al crear peer review: {str(e)}")

    async def get_peer_reviews(self, project_id: Optional[str] = None, reviewer_id: Optional[str] = None) -> List[PeerReviewResponse]:
        """Obtener revisiones de pares con filtros"""
        try:
            query = self.reviews_collection
            
            if project_id:
                query = query.where('project_id', '==', project_id)
            if reviewer_id:
                query = query.where('reviewer_id', '==', reviewer_id)
            
            docs = query.get()
            reviews = []
            
            for doc in docs:
                data = doc.to_dict()
                data['id'] = doc.id
                reviews.append(PeerReviewResponse(**data))
            
            return reviews
        except Exception as e:
            raise Exception(f"Error al obtener peer reviews: {str(e)}")

    async def update_peer_review(self, review_id: str, review_update: PeerReviewUpdate, user_id: str) -> Optional[PeerReviewResponse]:
        """Actualizar una revisión de pares"""
        try:
            review_ref = self.reviews_collection.document(review_id)
            review_doc = review_ref.get()
            
            if not review_doc.exists:
                return None
            
            # Verificar que el usuario sea el revisor
            review_data = review_doc.to_dict()
            if review_data.get('reviewer_id') != user_id:
                raise Exception("No tienes permisos para editar esta revisión")
            
            update_data = review_update.dict(exclude_unset=True)
            update_data['updated_at'] = datetime.utcnow()
            
            if update_data.get('status') == ReviewStatus.COMPLETED.value:
                update_data['completed_at'] = datetime.utcnow()
            
            review_ref.update(update_data)
            
            # Obtener revisión actualizada
            updated_doc = review_ref.get()
            data = updated_doc.to_dict()
            data['id'] = review_id
            return PeerReviewResponse(**data)
        except Exception as e:
            raise Exception(f"Error al actualizar peer review: {str(e)}")

    async def assign_review(self, project_id: str, reviewee_id: str, criteria: List[Dict[str, Any]]) -> ReviewAssignment:
        """Asignar una revisión a un revisor"""
        try:
            # Buscar revisor apropiado basado en nivel y disponibilidad
            reviewer_id = await self._find_appropriate_reviewer(reviewee_id)
            
            if not reviewer_id:
                raise Exception("No se encontró un revisor apropiado")
            
            assignment = ReviewAssignment(
                project_id=project_id,
                reviewee_id=reviewee_id,
                reviewer_id=reviewer_id,
                criteria=criteria,
                due_date=datetime.utcnow() + timedelta(days=7),
                priority=1
            )
            
            # Guardar asignación
            assignment_dict = assignment.dict()
            doc_ref = self.assignments_collection.add(assignment_dict)
            assignment_dict['id'] = doc_ref[1].id
            
            return ReviewAssignment(**assignment_dict)
        except Exception as e:
            raise Exception(f"Error al asignar revisión: {str(e)}")

    async def get_review_assignments(self, reviewer_id: str) -> List[ReviewAssignment]:
        """Obtener asignaciones de revisión para un revisor"""
        try:
            query = self.assignments_collection.where('reviewer_id', '==', reviewer_id)
            docs = query.get()
            
            assignments = []
            for doc in docs:
                data = doc.to_dict()
                data['id'] = doc.id
                assignments.append(ReviewAssignment(**data))
            
            return assignments
        except Exception as e:
            raise Exception(f"Error al obtener asignaciones: {str(e)}")

    async def get_review_stats(self, user_id: str) -> Dict[str, Any]:
        """Obtener estadísticas de revisión de un usuario"""
        try:
            # Obtener revisiones como revisor
            reviews_query = self.reviews_collection.where('reviewer_id', '==', user_id)
            reviews = reviews_query.get()
            
            total_reviews = len(reviews)
            completed_reviews = len([r for r in reviews if r.to_dict().get('status') == ReviewStatus.COMPLETED.value])
            pending_reviews = len([r for r in reviews if r.to_dict().get('status') == ReviewStatus.PENDING.value])
            
            # Calcular score promedio
            scores = []
            for review in reviews:
                review_data = review.to_dict()
                if 'scores' in review_data:
                    for score in review_data['scores']:
                        scores.append(score.get('score', 0))
            
            average_score = sum(scores) / len(scores) if scores else 0
            
            return {
                'total_reviews': total_reviews,
                'completed_reviews': completed_reviews,
                'pending_reviews': pending_reviews,
                'average_score': average_score,
                'reviewer_rating': min(5.0, average_score / 2)  # Convertir a escala 1-5
            }
        except Exception as e:
            raise Exception(f"Error al obtener estadísticas: {str(e)}")

    async def _find_appropriate_reviewer(self, reviewee_id: str) -> Optional[str]:
        """Encontrar un revisor apropiado para un proyecto"""
        try:
            # Obtener perfil del autor del proyecto
            reviewee_doc = self.db.collection('users').document(reviewee_id).get()
            if not reviewee_doc.exists:
                return None
            
            reviewee_data = reviewee_doc.to_dict()
            reviewee_level = reviewee_data.get('level', 'beginner')
            
            # Buscar revisores de nivel igual o superior
            level_hierarchy = {
                'beginner': ['intermediate', 'advanced', 'expert'],
                'intermediate': ['advanced', 'expert'],
                'advanced': ['expert'],
                'expert': ['expert']
            }
            
            appropriate_levels = level_hierarchy.get(reviewee_level, ['intermediate', 'advanced', 'expert'])
            
            # Buscar usuarios con niveles apropiados
            users_query = self.db.collection('users').where('level', 'in', appropriate_levels)
            users = users_query.limit(10).get()
            
            if not users:
                return None
            
            # Seleccionar aleatoriamente de los candidatos
            candidates = [user.id for user in users if user.id != reviewee_id]
            return random.choice(candidates) if candidates else None
        except Exception as e:
            raise Exception(f"Error al buscar revisor: {str(e)}")

    async def get_project_for_review(self, reviewer_id: str) -> Optional[Dict[str, Any]]:
        """Obtener un proyecto asignado para revisión"""
        try:
            # Buscar asignaciones pendientes
            assignments_query = self.assignments_collection.where('reviewer_id', '==', reviewer_id)
            assignments = assignments_query.get()
            
            for assignment in assignments:
                assignment_data = assignment.to_dict()
                project_id = assignment_data.get('project_id')
                
                # Obtener datos del proyecto
                project_doc = self.projects_collection.document(project_id).get()
                if project_doc.exists:
                    project_data = project_doc.to_dict()
                    project_data['id'] = project_id
                    project_data['assignment_id'] = assignment.id
                    project_data['criteria'] = assignment_data.get('criteria', [])
                    project_data['due_date'] = assignment_data.get('due_date')
                    
                    return project_data
            
            return None
        except Exception as e:
            raise Exception(f"Error al obtener proyecto para revisión: {str(e)}")

    async def submit_review_feedback(self, assignment_id: str, feedback_data: Dict[str, Any], reviewer_id: str) -> bool:
        """Enviar feedback de revisión"""
        try:
            # Verificar que la asignación existe y pertenece al revisor
            assignment_doc = self.assignments_collection.document(assignment_id).get()
            if not assignment_doc.exists:
                return False
            
            assignment_data = assignment_doc.to_dict()
            if assignment_data.get('reviewer_id') != reviewer_id:
                raise Exception("No tienes permisos para enviar feedback para esta asignación")
            
            # Crear peer review
            project_id = assignment_data.get('project_id')
            reviewee_id = assignment_data.get('reviewee_id')
            
            review_data = PeerReviewCreate(
                project_id=project_id,
                reviewer_id=reviewer_id,
                reviewee_id=reviewee_id,
                scores=feedback_data.get('scores', []),
                overall_feedback=feedback_data.get('overall_feedback', ''),
                suggestions=feedback_data.get('suggestions', []),
                strengths=feedback_data.get('strengths', [])
            )
            
            await self.create_peer_review(review_data)
            
            # Marcar asignación como completada
            self.assignments_collection.document(assignment_id).update({
                'status': 'completed',
                'completed_at': datetime.utcnow()
            })
            
            return True
        except Exception as e:
            raise Exception(f"Error al enviar feedback: {str(e)}")

