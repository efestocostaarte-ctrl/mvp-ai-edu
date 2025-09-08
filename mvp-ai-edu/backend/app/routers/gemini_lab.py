from fastapi import APIRouter, UploadFile, File, Form
from pydantic import BaseModel
from typing import List
from gemini_api import analyze_sentiment  # Suponiendo wrapper Gemini

router = APIRouter()

class SentimentResult(BaseModel):
    text: str
    sentiment: str
    summary: str
    keywords: List[str]

@router.post("/labs/gemini-sentiment", response_model=List[SentimentResult])
async def gemini_sentiment(file: UploadFile = File(...)):
    # Leer CSV y procesar con Gemini
    import pandas as pd
    df = pd.read_csv(file.file)
    results = []
    for text in df['review']:
        sentiment, summary, keywords = analyze_sentiment(text)
        results.append(SentimentResult(text=text, sentiment=sentiment, summary=summary, keywords=keywords))
    return results
