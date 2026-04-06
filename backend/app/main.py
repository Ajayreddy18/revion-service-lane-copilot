from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import IntakeRequest
from .services import generate_work_order_from_llm

app = FastAPI(title="Revion Service Lane Copilot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/intake")
def intake(data: IntakeRequest):
    return generate_work_order_from_llm(data.complaint)