from services.groq_service import ask_groq


def validate_quiz(quiz_text):
    """
    Validate the basic structure of an AI-generated quiz.

    A valid quiz must contain:
    - 5 questions
    - a non-empty Question line for every question
    - A, B, C and D options
    - a Correct answer
    """

    if not isinstance(quiz_text, str) or not quiz_text.strip():
        return False

    blocks = quiz_text.split("## Question")[1:]

    if len(blocks) < 5:
        return False

    for block in blocks[:5]:

        lines = [
            line.strip()
            for line in block.splitlines()
            if line.strip()
        ]

        question = next(
            (
                line.replace("Question:", "", 1).strip()
                for line in lines
                if line.startswith("Question:")
            ),
            ""
        )

        options = [
            line
            for line in lines
            if line.startswith("A)")
            or line.startswith("B)")
            or line.startswith("C)")
            or line.startswith("D)")
        ]

        correct_answer = next(
            (
                line.replace("Correct answer:", "", 1).strip()
                for line in lines
                if line.startswith("Correct answer:")
            ),
            ""
        )

        if not question:
            return False

        if len(options) != 4:
            return False

        if not correct_answer:
            return False

    return True


def generate_quiz(text):

    prompt = f"""
You are StudyMind AI, an expert teacher.

Create a multiple-choice quiz using ONLY the information contained in the study document below.

STRICT RULES:

1. Create exactly 5 questions.
2. EVERY question MUST contain a real, meaningful question.
3. NEVER leave "Question:" empty.
4. Every question must have exactly four options:
   A)
   B)
   C)
   D)
5. Exactly one option must be correct.
6. "Correct answer:" MUST contain exactly one of A, B, C or D.
7. Every question must be directly supported by the document.
8. Do NOT invent information.
9. Do NOT use subjects that do not appear in the document.
10. Do NOT mention VLAN, networking, AWS, programming, or any other topic unless it actually appears in the document.
11. Every question should test understanding, not just copy a sentence.
12. "Explanation:" must explain why the correct answer is correct.
13. Before returning the final answer, internally verify that ALL 5 questions have:
    - a non-empty question
    - four non-empty options
    - one correct answer
    - an explanation.

OUTPUT EXACTLY THIS FORMAT:

## Question 1

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: <A, B, C or D>

Explanation: <explanation>


## Question 2

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: <A, B, C or D>

Explanation: <explanation>


## Question 3

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: <A, B, C or D>

Explanation: <explanation>


## Question 4

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: <A, B, C or D>

Explanation: <explanation>


## Question 5

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: <A, B, C or D>

Explanation: <explanation>


DOCUMENT:

{text}
"""

    quiz = ask_groq(
        prompt,
        mode="quiz"
    )

    # ---------------------------------------------------------
    # Validate the first AI response
    # ---------------------------------------------------------

    if validate_quiz(quiz):
        return quiz

    print("Quiz validation failed. Regenerating...")

    # ---------------------------------------------------------
    # One corrective retry only when the first response
    # is malformed.
    # ---------------------------------------------------------

    retry_prompt = f"""
You are StudyMind AI.

The previous quiz generation was malformed.

Create a NEW quiz from the document below.

You MUST return exactly 5 valid questions.

EVERY question MUST have:
- a non-empty Question:
- A)
- B)
- C)
- D)
- Correct answer:
- Explanation:

The Question field MUST NEVER be empty.

Correct answer must be exactly one of:
A
B
C
D

Do not return anything except the quiz.

FORMAT:

## Question 1

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: A

Explanation: <explanation>


## Question 2

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: B

Explanation: <explanation>


## Question 3

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: C

Explanation: <explanation>


## Question 4

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: D

Explanation: <explanation>


## Question 5

Question: <real question>

A) <option>
B) <option>
C) <option>
D) <option>

Correct answer: A

Explanation: <explanation>


DOCUMENT:

{text}
"""

    retry_quiz = ask_groq(
        retry_prompt,
        mode="quiz"
    )

    if validate_quiz(retry_quiz):
        return retry_quiz

    print("Quiz validation failed again.")

    # Return an empty result instead of saving a broken quiz.
    return ""