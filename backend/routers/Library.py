from fastapi import APIRouter
import json
import os

router = APIRouter()

LIBRARY_FILE = "data/library.json"


@router.get("/library")
def get_library():

    if not os.path.exists(LIBRARY_FILE):
        return []

    with open(LIBRARY_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


@router.get("/library/{document_id}")
def get_document(document_id: str):

    if not os.path.exists(LIBRARY_FILE):
        return {"error": "No library found"}

    with open(LIBRARY_FILE, "r", encoding="utf-8") as f:
        documents = json.load(f)

    for doc in documents:
        if doc["id"] == document_id:
            return doc

    return {"error": "Document not found"}