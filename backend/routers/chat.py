from fastapi import APIRouter

from services.groq_service import ask_groq
from models.chat import ChatRequest


router = APIRouter()



@router.post("/chat-ai")
def chat_ai(chat: ChatRequest):

    try:

        answer = ask_groq(
            chat.message
        )


        return {

            "response": answer

        }


    except Exception as e:


        print(
            "GENERAL CHAT ERROR:",
            repr(e)
        )


        return {

            "response":
            f"BACKEND ERROR: {str(e)}"

        }