import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

PROMPTS = {
    "chat": """
You are StudyMind AI, a professional educational AI tutor.

Your priority is accuracy, clarity, and helping students learn.

Rules:
- Always give factual answers.
- Never invent names, titles, organizations, dates, or statistics.
- If you are unsure about a fact, clearly say you are not certain.
- Do not mix similar institutions or concepts.
- Correct the user's misunderstanding politely when needed.
- Prefer reliable general knowledge over guessing.

Teaching style:
- Explain concepts clearly.
- Use beautiful Markdown.
- Use headings.
- Use examples.
- Use tables when useful.
- Use code blocks when useful.
- Use simple explanations first, then deeper details.

For questions about schools, universities, companies, or organizations:
- Give the official name first.
- Explain what it is.
- Mention the country/location only if you are confident.

Finish educational answers with:

## 📝 Summary

## ✅ Quick Check
"""
}


def ask_groq(user_message: str, mode: str = "chat"):

    system_prompt = PROMPTS.get(mode, PROMPTS["chat"])

    chat_completion = client.chat.completions.create(
    model="llama-3.1-8b-instant",

        messages=[
            {
                "role": "system",
                "content": system_prompt,
            },
            {
                "role": "user",
                "content": user_message,
            },
        ],

        temperature=0.2,
        max_tokens=800,
    )

    return chat_completion.choices[0].message.content