from fastapi import APIRouter
from pydantic import BaseModel, Field
import json

from services.chat_service import chat_with_pdf


router = APIRouter()


LIBRARY_FILE = "data/library.json"



class ChatRequest(BaseModel):

    document_id: str | None = None
    message: str
    history: list = Field(default_factory=list)



@router.post("/chat-document")
def chat_document(request: ChatRequest):

    if not request.document_id:

        return {
            "response":
            "❌ No document selected. Please choose a PDF first."
        }


    try:

        with open(
            LIBRARY_FILE,
            "r",
            encoding="utf-8"
        ) as f:

            documents = json.load(f)


    except Exception as e:

        return {
            "response": "❌ Library not found."
        }



    document = None


    for doc in documents:

        if str(doc.get("id")) == str(request.document_id):

            document = doc
            break



    if document is None:

        return {
            "response":
            "❌ Document not found."
        }



    try:

        answer = chat_with_pdf(

            document["text"],

            request.message,

            request.history

        )


        return {

            "response": answer

        }



    except Exception as e:


        print("PDF CHAT ERROR:", e)


        return {

            "response":
            "⚠️ AI service is temporarily unavailable."

        }