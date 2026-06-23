"""
Main FastAPI application for Patient-Sovereign Prescription Intelligence Network.
Module 2 - Part A: Patient Healthcare Vault Backend.
"""

from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from contextlib import asynccontextmanager
import logging
from typing import Callable

from app.config import settings
from app.routes import include_healthcare_routes
from app.dependencies import DatabaseManager
from app.utils.exceptions import (
    HealthcareException, exception_to_http_exception,
    PatientNotFound, MedicalRecordNotFound, UnauthorizedAccess
)


# ============================================================================
# LOGGING SETUP
# ============================================================================

logger = logging.getLogger(__name__)

logging.basicConfig(
    level=settings.LOG_LEVEL,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)


# ============================================================================
# LIFESPAN MANAGEMENT
# ============================================================================

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifecycle."""
    # Startup
    logger.info("Starting application...")
    DatabaseManager.initialize()
    logger.info(f"Database connected to: {settings.DATABASE_URL}")
    logger.info(f"Environment: {settings.ENVIRONMENT}")
    
    yield
    
    # Shutdown
    logger.info("Shutting down application...")
    await DatabaseManager.close()
    logger.info("Database connection closed")


# ============================================================================
# FASTAPI APP CREATION
# ============================================================================

app = FastAPI(
    title=settings.API_TITLE,
    description=settings.API_DESCRIPTION,
    version=settings.API_VERSION,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
    lifespan=lifespan
)


# ============================================================================
# MIDDLEWARE
# ============================================================================

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Trusted Host Middleware
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=settings.CORS_ORIGINS
)


# ============================================================================
# EXCEPTION HANDLERS
# ============================================================================

@app.exception_handler(HealthcareException)
async def healthcare_exception_handler(
    request: Request,
    exc: HealthcareException
):
    """Handle healthcare-specific exceptions."""
    http_exception = exception_to_http_exception(exc)
    logger.warning(f"Healthcare exception: {exc}")
    
    return JSONResponse(
        status_code=http_exception.status_code,
        content={
            "success": False,
            "message": http_exception.detail,
            "error_code": type(exc).__name__
        }
    )


@app.exception_handler(Exception)
async def general_exception_handler(
    request: Request,
    exc: Exception
):
    """Handle unexpected exceptions."""
    logger.error(f"Unexpected error: {exc}", exc_info=True)
    
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "Internal server error",
            "error_code": "INTERNAL_SERVER_ERROR"
        }
    )


# ============================================================================
# MIDDLEWARE FUNCTIONS
# ============================================================================

@app.middleware("http")
async def log_requests(request: Request, call_next: Callable):
    """Log incoming requests and responses."""
    # Log request
    logger.info(f"{request.method} {request.url.path}")
    
    # Process request
    response = await call_next(request)
    
    # Log response
    logger.info(f"Response status: {response.status_code}")
    
    return response


@app.middleware("http")
async def add_security_headers(request: Request, call_next: Callable):
    """Add security headers to responses."""
    response = await call_next(request)
    
    # Security headers
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    response.headers["Content-Security-Policy"] = "default-src 'self'"
    
    return response


# ============================================================================
# ROUTES REGISTRATION
# ============================================================================

include_healthcare_routes(app)


# ============================================================================
# HEALTH CHECK ENDPOINTS
# ============================================================================

@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT
    }


@app.get("/ready", tags=["Health"])
async def readiness_check():
    """Readiness check endpoint for Kubernetes."""
    try:
        from app.dependencies import DatabaseManager
        # Try to get a session to verify DB connection
        async for _ in DatabaseManager.get_session():
            pass
        
        return {
            "status": "ready",
            "database": "connected"
        }
    except Exception as e:
        logger.error(f"Readiness check failed: {e}")
        return {
            "status": "not_ready",
            "database": "disconnected",
            "error": str(e)
        }, 503


# ============================================================================
# API INFO
# ============================================================================

@app.get("/api/v1", tags=["Info"])
async def api_info():
    """Get API information."""
    return {
        "name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "description": settings.API_DESCRIPTION,
        "documentation": "/docs",
        "modules": {
            "module_1": "Authentication & Authorization (JWT)",
            "module_2_a": "Patient Healthcare Vault (This module)",
            "module_2_b": "Document Processing (OCR, AI)",
            "module_3": "Healthcare Provider Portal",
            "module_4": "Analytics & Insights"
        },
        "endpoints": {
            "patients": "/api/v1/patients",
            "dashboard": "/api/v1/dashboard",
            "medical_records": "/api/v1/patients/{patient_id}/medical-records",
            "appointments": "/api/v1/patients/{patient_id}/appointments",
            "timeline": "/api/v1/patients/{patient_id}/timeline",
            "family": "/api/v1/patients/{patient_id}/family",
            "vault": "/api/v1/patients/{patient_id}/vault",
            "wearable": "/api/v1/patients/{patient_id}/wearable"
        }
    }


# ============================================================================
# ENTRY POINT
# ============================================================================

if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
        log_level=settings.LOG_LEVEL.lower()
    )
