"""
Routers para interacción con Gemini API y papers
"""
from fastapi import APIRouter, HTTPException

router = APIRouter()

@router.post("/ai/hint")
def get_hint():
    """Solicitar hint o explicación a Gemini API."""
    # TODO: Integrar Gemini API
    pass

@router.get("/ai/paper")
def get_paper_summary():
    """Ingestar paper de arXiv y devolver resumen aplicado."""
    # TODO: Integrar arXiv API y LangChain
    pass
