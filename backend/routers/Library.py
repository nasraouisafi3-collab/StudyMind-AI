from fastapi import APIRouter, HTTPException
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
        if doc.get("id") == document_id:
            return doc

    return {"error": "Document not found"}


@router.delete("/library/{document_id}")
def delete_document(document_id: str):
    if not os.path.exists(LIBRARY_FILE):
        raise HTTPException(
            status_code=404,
            detail="Library not found",
        )

    with open(LIBRARY_FILE, "r", encoding="utf-8") as f:
        documents = json.load(f)

    original_count = len(documents)

    documents = [
        doc
        for doc in documents
        if doc.get("id") != document_id
    ]

    if len(documents) == original_count:
        raise HTTPException(
            status_code=404,
            detail="Document not found",
        )

    with open(LIBRARY_FILE, "w", encoding="utf-8") as f:
        json.dump(
            documents,
            f,
            ensure_ascii=False,
            indent=2,
        )

    return {
        "message": "Document deleted successfully",
        "id": document_id,
    }