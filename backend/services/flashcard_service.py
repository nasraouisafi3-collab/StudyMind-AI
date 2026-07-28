from services.groq_service import ask_groq
import json
import re


def generate_flashcards(text):

    prompt = f"""
You are an expert teacher.

Create 10 useful flashcards from this study material.

Rules:
- Return ONLY JSON.
- No markdown.
- No explanation.
- No ``` symbols.

Format exactly:

[
  {{
    "front": "Question",
    "back": "Answer"
  }}
]


Study material:

{text}
"""


    response = ask_groq(
        prompt,
        mode="flashcards"
    )


    try:

        # Remove markdown code blocks if AI adds them
        response = response.replace(
            "```json",
            ""
        ).replace(
            "```",
            ""
        ).strip()


        # Find JSON array
        match = re.search(
            r"\[.*\]",
            response,
            re.DOTALL
        )


        if match:

            response = match.group(0)


        cards = json.loads(response)


        if isinstance(cards, list):
            return cards


        return []


    except Exception as e:

        print(
            "Flashcard generation error:",
            e
        )

        print(
            "AI response:",
            response
        )

        return []