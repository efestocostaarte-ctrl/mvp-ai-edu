from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import logging
from app.routers import auth, lab, peer_review, portfolio
from app.core.config import settings
from app.routers.gemini_lab import router as gemini_lab_router

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("🚀 Iniciando MVP AI Edu Backend")
    yield
    # Shutdown
    logger.info("🛑 Cerrando MVP AI Edu Backend")

app = FastAPI(
    title="MVP AI Edu API",
    description="API para plataforma educativa impulsada por IA",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Middleware de seguridad
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=settings.ALLOWED_HOSTS
)

# Incluir routers
app.include_router(auth.router, prefix="/api/v1")
app.include_router(lab.router, prefix="/api/v1")
app.include_router(peer_review.router, prefix="/api/v1")
app.include_router(portfolio.router, prefix="/api/v1")
app.include_router(gemini_lab_router)

# Manejo global de excepciones
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": exc.detail,
            "status_code": exc.status_code,
            "path": str(request.url)
        }
    )

@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    logger.error(f"Error no manejado: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "error": "Error interno del servidor",
            "status_code": 500,
            "path": str(request.url)
        }
    )

# Health check
@app.get("/ping")
async def ping():
    return {"message": "pong", "status": "healthy"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "version": "1.0.0",
        "service": "mvp-ai-edu-backend"
    }

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Bienvenido a MVP AI Edu API",
        "docs": "/docs",
        "health": "/health"
    }
