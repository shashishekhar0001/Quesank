from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database.config import engine, Base
import backend.database.models  # For triggering model registration
from backend.routers import questions, analytics, upload

app = FastAPI(title="Smart Quiz API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(questions.router)
app.include_router(analytics.router)
app.include_router(upload.router)

@app.on_event("startup")
async def startup():
    # initialize database tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
def read_root():
    return {"message": "Smart Quiz API is running"}
