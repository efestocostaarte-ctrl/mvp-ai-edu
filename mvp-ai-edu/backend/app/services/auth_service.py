"""
Servicio de autenticación y gestión de usuarios
"""
from typing import Optional, List
from datetime import datetime
import firebase_admin
from firebase_admin import firestore
from app.models.user import UserProfile, UserCreate, UserUpdate, UserLevel

class AuthService:
    def __init__(self):
        self.db = firestore.client()
        self.users_collection = self.db.collection('users')

    async def create_user(self, user_data: UserCreate) -> UserProfile:
        """Crear nuevo usuario en Firestore"""
        try:
            # Verificar si el usuario ya existe
            existing_user = await self.get_user_by_email(user_data.email)
            if existing_user:
                raise ValueError("El usuario ya existe")

            # Crear perfil de usuario
            user_profile = UserProfile(
                uid="",  # Se asignará después
                email=user_data.email,
                display_name=user_data.display_name,
                level=user_data.level,
                skills=user_data.skills,
                created_at=datetime.utcnow(),
                updated_at=datetime.utcnow()
            )

            # Guardar en Firestore
            doc_ref = self.users_collection.add(user_profile.dict())
            user_profile.uid = doc_ref[1].id

            return user_profile
        except Exception as e:
            raise Exception(f"Error al crear usuario: {str(e)}")

    async def get_user_by_uid(self, uid: str) -> Optional[UserProfile]:
        """Obtener usuario por UID"""
        try:
            doc = self.users_collection.document(uid).get()
            if doc.exists:
                data = doc.to_dict()
                return UserProfile(**data)
            return None
        except Exception as e:
            raise Exception(f"Error al obtener usuario: {str(e)}")

    async def get_user_by_email(self, email: str) -> Optional[UserProfile]:
        """Obtener usuario por email"""
        try:
            query = self.users_collection.where('email', '==', email).limit(1)
            docs = query.get()
            
            if docs:
                data = docs[0].to_dict()
                return UserProfile(**data)
            return None
        except Exception as e:
            raise Exception(f"Error al obtener usuario por email: {str(e)}")

    async def update_user(self, uid: str, user_update: UserUpdate) -> UserProfile:
        """Actualizar usuario"""
        try:
            user_ref = self.users_collection.document(uid)
            user_doc = user_ref.get()
            
            if not user_doc.exists:
                raise ValueError("Usuario no encontrado")

            # Preparar datos de actualización
            update_data = user_update.dict(exclude_unset=True)
            update_data['updated_at'] = datetime.utcnow()

            # Actualizar en Firestore
            user_ref.update(update_data)

            # Obtener usuario actualizado
            updated_doc = user_ref.get()
            return UserProfile(**updated_doc.to_dict())
        except Exception as e:
            raise Exception(f"Error al actualizar usuario: {str(e)}")

    async def delete_user(self, uid: str) -> bool:
        """Eliminar usuario"""
        try:
            user_ref = self.users_collection.document(uid)
            user_doc = user_ref.get()
            
            if not user_doc.exists:
                raise ValueError("Usuario no encontrado")

            user_ref.delete()
            return True
        except Exception as e:
            raise Exception(f"Error al eliminar usuario: {str(e)}")

    async def get_users_by_level(self, level: UserLevel) -> List[UserProfile]:
        """Obtener usuarios por nivel"""
        try:
            query = self.users_collection.where('level', '==', level.value)
            docs = query.get()
            
            return [UserProfile(**doc.to_dict()) for doc in docs]
        except Exception as e:
            raise Exception(f"Error al obtener usuarios por nivel: {str(e)}")

    async def search_users(self, search_term: str) -> List[UserProfile]:
        """Buscar usuarios por nombre o habilidades"""
        try:
            # Búsqueda por nombre
            name_query = self.users_collection.where('display_name', '>=', search_term).where('display_name', '<=', search_term + '\uf8ff')
            name_docs = name_query.get()
            
            # Búsqueda por habilidades (Firestore no soporta búsqueda en arrays directamente)
            all_docs = self.users_collection.get()
            skill_docs = []
            
            for doc in all_docs:
                data = doc.to_dict()
                if 'skills' in data:
                    for skill in data['skills']:
                        if search_term.lower() in skill.lower():
                            skill_docs.append(doc)
                            break

            # Combinar resultados y eliminar duplicados
            all_results = list(name_docs) + skill_docs
            unique_results = list({doc.id: doc for doc in all_results}.values())
            
            return [UserProfile(**doc.to_dict()) for doc in unique_results]
        except Exception as e:
            raise Exception(f"Error al buscar usuarios: {str(e)}")

