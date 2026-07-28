from services.groq_service import ask_groq


def generate_quiz(text):

    prompt = f"""

You are StudyMind AI, a university teacher.

You received a study document.

Create a quiz ONLY from this document.

IMPORTANT:

- Do NOT use previous examples.
- Do NOT create questions about VLAN unless VLAN exists in the document.
- Every question must come from the provided text.
- Create 5 multiple-choice questions.
- Each question has:
  - Question
  - A
  - B
  - C
  - D
  - Correct answer
  - Explanation


Format:

## Question 1

Question:

A)

B)

C)

D)

Correct answer:

Explanation:


Repeat until Question 5.


DOCUMENT:

{text}

"""

    return ask_groq(
        prompt,
        mode="quiz"
    )