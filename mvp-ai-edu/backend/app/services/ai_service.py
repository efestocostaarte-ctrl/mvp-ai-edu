"""
Servicio de IA para laboratorios y recomendaciones
"""
import os
import json
from typing import List, Dict, Any, Optional
import openai
from langchain.llms import OpenAI
from langchain.chains import LLMChain
from langchain.prompts import PromptTemplate
from app.core.config import settings

class AIService:
    def __init__(self):
        self.openai_client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
        self.llm = OpenAI(temperature=0.7, openai_api_key=settings.OPENAI_API_KEY)

    async def generate_lab_hint(self, lab_id: str, user_question: str, user_context: Dict[str, Any]) -> str:
        """Generar hint o ayuda para un laboratorio específico"""
        try:
            # Obtener contexto del laboratorio
            lab_context = await self._get_lab_context(lab_id)
            
            prompt = f"""
            Eres un asistente de IA especializado en educación tecnológica. 
            Un estudiante está trabajando en el laboratorio "{lab_context.get('title', 'Laboratorio')}" 
            y tiene la siguiente pregunta: "{user_question}"
            
            Contexto del laboratorio:
            - Descripción: {lab_context.get('description', '')}
            - Habilidades requeridas: {', '.join(lab_context.get('skills', []))}
            - Dificultad: {lab_context.get('difficulty', '')}
            
            Contexto del usuario:
            - Nivel: {user_context.get('level', 'beginner')}
            - Habilidades: {', '.join(user_context.get('skills', []))}
            
            Proporciona una respuesta útil y educativa que:
            1. No dé la respuesta directa, sino que guíe al estudiante
            2. Sugiera recursos o conceptos que revisar
            3. Haga preguntas que ayuden al estudiante a pensar
            4. Sea específica al contexto del laboratorio
            
            Respuesta (máximo 200 palabras):
            """
            
            response = self.openai_client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=300,
                temperature=0.7
            )
            
            return response.choices[0].message.content.strip()
        except Exception as e:
            return f"Lo siento, no pude generar una respuesta en este momento. Error: {str(e)}"

    async def generate_adaptive_content(self, user_profile: Dict[str, Any], lab_id: str) -> Dict[str, Any]:
        """Generar contenido adaptativo para un laboratorio basado en el perfil del usuario"""
        try:
            prompt = f"""
            Genera contenido personalizado para un laboratorio de programación basado en el perfil del usuario:
            
            Perfil del usuario:
            - Nivel: {user_profile.get('level', 'beginner')}
            - Habilidades: {', '.join(user_profile.get('skills', []))}
            - Experiencia previa: {user_profile.get('experience', '')}
            
            Laboratorio ID: {lab_id}
            
            Genera:
            1. Un resumen personalizado del laboratorio (2-3 oraciones)
            2. Prerrequisitos específicos para este usuario
            3. Objetivos de aprendizaje personalizados
            4. Sugerencias de recursos adicionales
            5. Estimación de tiempo basada en su nivel
            
            Responde en formato JSON:
            {{
                "personalized_summary": "...",
                "prerequisites": ["..."],
                "learning_objectives": ["..."],
                "additional_resources": ["..."],
                "estimated_time": "...",
                "difficulty_adjustment": "..."
            }}
            """
            
            response = self.openai_client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=500,
                temperature=0.7
            )
            
            content = response.choices[0].message.content.strip()
            return json.loads(content)
        except Exception as e:
            return {
                "personalized_summary": "Contenido personalizado no disponible en este momento.",
                "prerequisites": [],
                "learning_objectives": [],
                "additional_resources": [],
                "estimated_time": "2-3 horas",
                "difficulty_adjustment": "Estándar"
            }

    async def analyze_submission(self, submission_data: Dict[str, Any], lab_context: Dict[str, Any]) -> Dict[str, Any]:
        """Analizar una entrega de laboratorio y proporcionar feedback"""
        try:
            prompt = f"""
            Analiza la siguiente entrega de laboratorio y proporciona feedback constructivo:
            
            Contexto del laboratorio:
            - Título: {lab_context.get('title', '')}
            - Descripción: {lab_context.get('description', '')}
            - Objetivos: {', '.join(lab_context.get('learning_objectives', []))}
            
            Entrega del estudiante:
            {json.dumps(submission_data, indent=2)}
            
            Proporciona:
            1. Puntuación general (0-100)
            2. Fortalezas identificadas
            3. Áreas de mejora
            4. Sugerencias específicas
            5. Recursos para profundizar
            
            Responde en formato JSON:
            {{
                "score": 85,
                "strengths": ["..."],
                "improvements": ["..."],
                "suggestions": ["..."],
                "resources": ["..."],
                "overall_feedback": "..."
            }}
            """
            
            response = self.openai_client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=400,
                temperature=0.5
            )
            
            content = response.choices[0].message.content.strip()
            return json.loads(content)
        except Exception as e:
            return {
                "score": 0,
                "strengths": [],
                "improvements": ["Error en el análisis"],
                "suggestions": [],
                "resources": [],
                "overall_feedback": f"Error al analizar la entrega: {str(e)}"
            }

    async def generate_peer_review_guidance(self, project_data: Dict[str, Any], reviewer_level: str) -> Dict[str, Any]:
        """Generar guía para peer review basada en el nivel del revisor"""
        try:
            prompt = f"""
            Genera una guía de peer review para un revisor de nivel {reviewer_level}:
            
            Proyecto a revisar:
            - Título: {project_data.get('title', '')}
            - Descripción: {project_data.get('description', '')}
            - Tecnologías: {', '.join(project_data.get('technologies', []))}
            
            Genera criterios de evaluación apropiados para el nivel del revisor:
            
            Responde en formato JSON:
            {{
                "review_criteria": [
                    {{"name": "...", "description": "...", "weight": 0.3}},
                    ...
                ],
                "review_questions": ["..."],
                "focus_areas": ["..."],
                "sample_feedback": "..."
            }}
            """
            
            response = self.openai_client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=400,
                temperature=0.6
            )
            
            content = response.choices[0].message.content.strip()
            return json.loads(content)
        except Exception as e:
            return {
                "review_criteria": [],
                "review_questions": [],
                "focus_areas": [],
                "sample_feedback": f"Error al generar guía: {str(e)}"
            }

    async def _get_lab_context(self, lab_id: str) -> Dict[str, Any]:
        """Obtener contexto de un laboratorio"""
        # TODO: Implementar obtención real del laboratorio desde la base de datos
        return {
            "title": "Laboratorio de Programación",
            "description": "Aprende los fundamentos de programación",
            "skills": ["Python", "Algoritmos"],
            "difficulty": "intermediate"
        }

    async def generate_learning_path(self, user_profile: Dict[str, Any], goals: List[str]) -> List[Dict[str, Any]]:
        """Generar ruta de aprendizaje personalizada"""
        try:
            prompt = f"""
            Genera una ruta de aprendizaje personalizada para un desarrollador:
            
            Perfil actual:
            - Nivel: {user_profile.get('level', 'beginner')}
            - Habilidades: {', '.join(user_profile.get('skills', []))}
            - Experiencia: {user_profile.get('experience', '')}
            
            Objetivos:
            {', '.join(goals)}
            
            Genera una secuencia de 5-8 laboratorios que progresen lógicamente:
            
            Responde en formato JSON:
            {{
                "learning_path": [
                    {{
                        "order": 1,
                        "title": "...",
                        "description": "...",
                        "skills_covered": ["..."],
                        "estimated_time": "...",
                        "prerequisites": ["..."]
                    }},
                    ...
                ],
                "total_estimated_time": "...",
                "key_milestones": ["..."]
            }}
            """
            
            response = self.openai_client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=600,
                temperature=0.7
            )
            
            content = response.choices[0].message.content.strip()
            return json.loads(content)
        except Exception as e:
            return {
                "learning_path": [],
                "total_estimated_time": "No disponible",
                "key_milestones": []
            }

