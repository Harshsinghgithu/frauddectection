from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import upload_api

app = FastAPI(title="FraudGuard AI")

# Enable CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000", "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_api.router)

@app.get("/status")
def status():
    """Simple health check"""
    return {"status": "ok", "service": "FraudGuard AI"}

@app.get("/")
def read_root():
    return {"message": "Welcome to FraudGuard AI"}