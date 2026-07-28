import os
import json
import uuid
import shutil
import hashlib

from datetime import datetime
from fastapi import APIRouter, UploadFile, File

from services.pdf_reader import extract_text
from services.groq_service import ask_groq
from services.quiz_service import generate_quiz
from services.flashcard_service import generate_flashcards


router = APIRouter()

UPLOAD_FOLDER = "uploads"
DATA_FOLDER = "data"
LIBRARY_FILE = os.path.join(DATA_FOLDER, "library.json")

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(DATA_FOLDER, exist_ok=True)

if not os.path.exists(LIBRARY_FILE):
    with open(LIBRARY_FILE, "w", encoding="utf-8") as f:
        json.dump([], f)


def calculate_file_hash(file_path):
    sha256 = hashlib.sha256()

    with open(file_path, "rb") as f:
        for chunk in iter(lambda: f.read(4096), b""):
            sha256.update(chunk)

    return sha256.hexdigest()


@router.post("/upload")
def upload_pdf(file: UploadFile = File(...)):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

        file_hash = calculate_file_hash(file_path)

    documents = []

    try:
        with open(LIBRARY_FILE, "r", encoding="utf-8") as f:
            documents = json.load(f)
    except (json.JSONDecodeError, FileNotFoundError):
        documents = []

    for doc in documents:
        if doc.get("file_hash") == file_hash:
            return {
                "success": False,
                "message": "This document already exists.",
                "existing": True,
                "document": doc
            }

    print("Extracting PDF text...")

    text = extract_text(file_path)

    print("Generating analysis...")

    analysis_prompt = f"""
Analyze this study document.

Return a structured Markdown answer.

Include:

# 📄 PDF Analysis

## Document Information

- Language
- Difficulty
- Estimated Reading Time

## 📚 Lessons Found

## 💡 Important Definitions

## 📝 Exercises Found

## 🧠 Algorithms / Methods

## 📌 Important Topics

## 📖 Summary

Document:

{text[:12000]}
"""

    analysis = ask_groq(
        analysis_prompt,
        mode="summary"
    )

    print("Generating flashcards...")

    flashcards = generate_flashcards(
        text[:12000]
    )

    print("Generating quiz...")

    quiz = generate_quiz(
        text[:12000]
    )

    new_document = {
        "id": str(uuid.uuid4()),
        "filename": file.filename,
        "uploaded_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "filepath": file_path,
        "file_hash": file_hash,
        "text": text,
        "analysis": analysis,
        "flashcards": flashcards,
        "quiz": quiz
    }

    documents.append(new_document)

    with open(LIBRARY_FILE, "w", encoding="utf-8") as f:
        json.dump(
            documents,
            f,
            indent=4,
            ensure_ascii=False
        )

    print("Finished!")

    return {
        "success": True,
        "message": "File processed successfully!",
        "document": new_document
    }