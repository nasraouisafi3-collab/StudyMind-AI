from fastapi import APIRouter
from services.flashcard_service import generate_flashcards
from services.pdf_reader import extract_text
import os


router = APIRouter()


@router.post("/generate-flashcards")
def create_flashcards(data: dict):

    file_path = data.get("file_path")


    if not file_path or not os.path.exists(file_path):

        return {
            "error":"PDF file not found"
        }



    text = extract_text(file_path)


    result = generate_flashcards(text)



    return {
        "cards": result
    }