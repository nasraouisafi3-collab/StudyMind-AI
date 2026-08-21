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


    # =========================================================
    # LOAD EXISTING LIBRARY
    # =========================================================

    documents = []

    try:

        with open(LIBRARY_FILE, "r", encoding="utf-8") as f:
            documents = json.load(f)

    except (json.JSONDecodeError, FileNotFoundError):

        documents = []


    # =========================================================
    # DUPLICATE CHECK
    # =========================================================

    for doc in documents:

        if doc.get("file_hash") == file_hash:

            return {
                "success": False,
                "message": "This document already exists.",
                "existing": True,
                "document": doc
            }


    # =========================================================
    # EXTRACT PDF TEXT
    # =========================================================

    print("Extracting PDF text...")

    text = extract_text(file_path)


    # =========================================================
    # AI ANALYSIS + AI TITLE
    # =========================================================

    print("Generating analysis...")

    analysis_prompt = f"""
Analyze this study document.

First, return exactly one line in this format:

DOCUMENT_TITLE: <short, clear, human-friendly title>

Rules for the title:
- Describe the main subject of the document.
- Do not use the original filename.
- Keep it between 3 and 10 words.
- Make it natural and easy for a student to recognize.
- Do not add quotes around the title.

Then return a structured Markdown answer.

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


    # =========================================================
    # EXTRACT AI-GENERATED TITLE
    # =========================================================

    title = file.filename.rsplit(".", 1)[0]

    if analysis:

        for line in analysis.splitlines():

            if line.strip().startswith("DOCUMENT_TITLE:"):

                ai_title = line.split(":", 1)[1].strip()

                if ai_title:
                    title = ai_title

                break


        # Remove the technical title line
        # from the visible analysis.

        analysis = "\n".join(
            line
            for line in analysis.splitlines()
            if not line.strip().startswith("DOCUMENT_TITLE:")
        ).strip()


    # =========================================================
    # GENERATE FLASHCARDS
    # =========================================================

    print("Generating flashcards...")

    flashcards = generate_flashcards(
        text[:12000]
    )


    # =========================================================
    # GENERATE QUIZ
    # =========================================================

    print("Generating quiz...")

    quiz = generate_quiz(
        text[:12000]
    )


    # =========================================================
    # CREATE LIBRARY DOCUMENT
    # =========================================================

    new_document = {

        "id": str(uuid.uuid4()),

        "filename": file.filename,

        "title": title,

        "uploaded_at": datetime.now().strftime(
            "%Y-%m-%d %H:%M"
        ),

        "filepath": file_path,

        "file_hash": file_hash,

        "text": text,

        "analysis": analysis,

        "flashcards": flashcards,

        "quiz": quiz
    }


    # =========================================================
    # SAVE TO LIBRARY
    # =========================================================

    documents.append(new_document)


    with open(
        LIBRARY_FILE,
        "w",
        encoding="utf-8"
    ) as f:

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