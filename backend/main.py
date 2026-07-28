from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.upload import router as upload_router
from routers.Library import router as library_router
from routers.flashcards import router as flashcards_router
from routers.quiz import router as quiz_router
from routers.chat import router as chat_router
from routers.pdf_chat import router as pdf_chat_router
from routers.progress import router as progress_router

app = FastAPI(
    title="StudyMind AI Backend"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register all routers
app.include_router(upload_router)
app.include_router(library_router)
app.include_router(flashcards_router)
app.include_router(quiz_router)
app.include_router(chat_router)
app.include_router(pdf_chat_router)
app.include_router(progress_router)


@app.get("/")
def home():
    return {
        "message": "StudyMind AI Backend Running 🚀"
    }