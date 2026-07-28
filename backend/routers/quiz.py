from fastapi import APIRouter
from services.quiz_service import generate_quiz


router = APIRouter()


@router.post("/generate-quiz")
def create_quiz(data: dict):

    text = data.get("text")

    if not text:
        return {
            "error": "No text provided"
        }


    quiz = generate_quiz(text)


    return {
        "quiz": quiz
    }