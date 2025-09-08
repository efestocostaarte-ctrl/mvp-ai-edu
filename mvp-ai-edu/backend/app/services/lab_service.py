"""
Servicio de laboratorios con integración de IA
"""
from typing import List, Optional, Dict, Any
from datetime import datetime
import firebase_admin
from firebase_admin import firestore
from app.models.lab import LabCreate, LabUpdate, LabResponse, LabSubmission, LabSubmissionResponse, LabDifficulty, LabStatus
from app.models.user import UserProfile, UserLevel
import random

class LabService:
    def __init__(self):
        self.db = firestore.client()
        self.labs_collection = self.db.collection('labs')
        self.submissions_collection = self.db.collection('lab_submissions')

    async def get_labs(self, filters: Dict[str, Any] = None, limit: int = 20, offset: int = 0) -> List[LabResponse]:
        """Obtener laboratorios con filtros"""
        try:
            query = self.labs_collection.where('status', '==', LabStatus.PUBLISHED.value)
            
            if filters:
                if 'difficulty' in filters:
                    query = query.where('difficulty', '==', filters['difficulty'])
                if 'skills' in filters:
                    # Firestore no soporta consultas complejas en arrays, filtrar en memoria
                    pass
            
            docs = query.limit(limit).offset(offset).get()
            labs = []
            
            for doc in docs:
                data = doc.to_dict()
                data['id'] = doc.id
                lab = LabResponse(**data)
                
                # Filtrar por habilidades si se especifica
                if filters and 'skills' in filters:
                    if any(skill in lab.skills for skill in filters['skills']):
                        labs.append(lab)
                else:
                    labs.append(lab)
            
            return labs
        except Exception as e:
            raise Exception(f"Error al obtener laboratorios: {str(e)}")

    async def get_lab_by_id(self, lab_id: str) -> Optional[LabResponse]:
        """Obtener laboratorio por ID"""
        try:
            doc = self.labs_collection.document(lab_id).get()
            if doc.exists:
                data = doc.to_dict()
                data['id'] = doc.id
                return LabResponse(**data)
            return None
        except Exception as e:
            raise Exception(f"Error al obtener laboratorio: {str(e)}")

    async def create_lab(self, lab_data: LabCreate, creator_uid: str) -> LabResponse:
        """Crear nuevo laboratorio"""
        try:
            lab_dict = lab_data.dict()
            lab_dict.update({
                'created_by': creator_uid,
                'created_at': datetime.utcnow(),
                'updated_at': datetime.utcnow(),
                'status': LabStatus.DRAFT.value
            })
            
            doc_ref = self.labs_collection.add(lab_dict)
            lab_dict['id'] = doc_ref[1].id
            
            return LabResponse(**lab_dict)
        except Exception as e:
            raise Exception(f"Error al crear laboratorio: {str(e)}")

    async def update_lab(self, lab_id: str, lab_update: LabUpdate, user_uid: str) -> Optional[LabResponse]:
        """Actualizar laboratorio"""
        try:
            lab_ref = self.labs_collection.document(lab_id)
            lab_doc = lab_ref.get()
            
            if not lab_doc.exists:
                return None
            
            # Verificar que el usuario sea el creador
            lab_data = lab_doc.to_dict()
            if lab_data.get('created_by') != user_uid:
                raise Exception("No tienes permisos para editar este laboratorio")
            
            update_data = lab_update.dict(exclude_unset=True)
            update_data['updated_at'] = datetime.utcnow()
            
            lab_ref.update(update_data)
            
            # Obtener laboratorio actualizado
            updated_doc = lab_ref.get()
            data = updated_doc.to_dict()
            data['id'] = lab_id
            return LabResponse(**data)
        except Exception as e:
            raise Exception(f"Error al actualizar laboratorio: {str(e)}")

    async def delete_lab(self, lab_id: str, user_uid: str) -> bool:
        """Eliminar laboratorio"""
        try:
            lab_ref = self.labs_collection.document(lab_id)
            lab_doc = lab_ref.get()
            
            if not lab_doc.exists:
                return False
            
            # Verificar que el usuario sea el creador
            lab_data = lab_doc.to_dict()
            if lab_data.get('created_by') != user_uid:
                raise Exception("No tienes permisos para eliminar este laboratorio")
            
            lab_ref.delete()
            return True
        except Exception as e:
            raise Exception(f"Error al eliminar laboratorio: {str(e)}")

    async def submit_lab(self, submission: LabSubmission) -> LabSubmissionResponse:
        """Enviar entrega de laboratorio"""
        try:
            submission_dict = submission.dict()
            submission_dict.update({
                'submitted_at': datetime.utcnow(),
                'status': 'submitted'
            })
            
            doc_ref = self.submissions_collection.add(submission_dict)
            submission_dict['id'] = doc_ref[1].id
            
            return LabSubmissionResponse(**submission_dict)
        except Exception as e:
            raise Exception(f"Error al enviar laboratorio: {str(e)}")

    async def get_lab_submissions(self, lab_id: str, user_uid: str) -> List[LabSubmissionResponse]:
        """Obtener entregas de un laboratorio"""
        try:
            query = self.submissions_collection.where('lab_id', '==', lab_id).where('user_id', '==', user_uid)
            docs = query.get()
            
            submissions = []
            for doc in docs:
                data = doc.to_dict()
                data['id'] = doc.id
                submissions.append(LabSubmissionResponse(**data))
            
            return submissions
        except Exception as e:
            raise Exception(f"Error al obtener entregas: {str(e)}")

    async def get_adaptive_recommendations(self, user: UserProfile, limit: int = 10) -> List[LabResponse]:
        """Obtener recomendaciones adaptativas basadas en el perfil del usuario"""
        try:
            # Algoritmo simple de recomendación basado en nivel y habilidades
            difficulty_mapping = {
                UserLevel.BEGINNER: [LabDifficulty.BASIC.value],
                UserLevel.INTERMEDIATE: [LabDifficulty.BASIC.value, LabDifficulty.INTERMEDIATE.value],
                UserLevel.ADVANCED: [LabDifficulty.INTERMEDIATE.value, LabDifficulty.ADVANCED.value],
                UserLevel.EXPERT: [LabDifficulty.ADVANCED.value]
            }
            
            recommended_difficulties = difficulty_mapping.get(user.level, [LabDifficulty.BASIC.value])
            
            # Obtener laboratorios que coincidan con el nivel del usuario
            query = self.labs_collection.where('status', '==', LabStatus.PUBLISHED.value)
            docs = query.get()
            
            labs = []
            for doc in docs:
                data = doc.to_dict()
                data['id'] = doc.id
                lab = LabResponse(**data)
                
                # Filtrar por dificultad recomendada
                if lab.difficulty in recommended_difficulties:
                    # Calcular score de relevancia basado en habilidades
                    relevance_score = 0
                    for skill in user.skills:
                        if skill in lab.skills:
                            relevance_score += 1
                    
                    # Agregar score al objeto lab para ordenamiento
                    lab_dict = lab.dict()
                    lab_dict['relevance_score'] = relevance_score
                    labs.append(lab_dict)
            
            # Ordenar por relevancia y tomar los primeros
            labs.sort(key=lambda x: x['relevance_score'], reverse=True)
            recommended_labs = labs[:limit]
            
            # Convertir de vuelta a LabResponse
            return [LabResponse(**lab) for lab in recommended_labs]
        except Exception as e:
            raise Exception(f"Error al obtener recomendaciones: {str(e)}")

    async def get_lab_analytics(self, lab_id: str) -> Dict[str, Any]:
        """Obtener analytics de un laboratorio"""
        try:
            # Obtener todas las entregas del laboratorio
            submissions_query = self.submissions_collection.where('lab_id', '==', lab_id)
            submissions = submissions_query.get()
            
            total_submissions = len(submissions)
            completed_submissions = len([s for s in submissions if s.to_dict().get('status') == 'completed'])
            
            # Calcular métricas
            completion_rate = (completed_submissions / total_submissions * 100) if total_submissions > 0 else 0
            
            return {
                'total_submissions': total_submissions,
                'completed_submissions': completed_submissions,
                'completion_rate': completion_rate,
                'average_score': 0,  # TODO: Implementar cálculo de score promedio
            }
        except Exception as e:
            raise Exception(f"Error al obtener analytics: {str(e)}")

