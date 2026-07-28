from fastapi import APIRouter
import json
import os


router = APIRouter()


LIBRARY_FILE = "data/library.json"



@router.get("/progress")
def get_progress():


    documents = 0
    quizzes = 0
    flashcards = 0



    if os.path.exists(LIBRARY_FILE):

        with open(
            LIBRARY_FILE,
            "r",
            encoding="utf-8"
        ) as f:


            data = json.load(f)



            documents = len(data)



            for doc in data:


                if "quiz" in doc:

                    quizzes += 1



                if "flashcards" in doc:

                    flashcards += len(
                        doc["flashcards"]
                    )





    return {


        "documents": documents,


        "quizzes": quizzes,


        "flashcards": flashcards,


        "average_score": 0,


        "streak": 1,



        "weekly_activity":[


            {
                "day":"Mon",
                "minutes":20
            },


            {
                "day":"Tue",
                "minutes":45
            },


            {
                "day":"Wed",
                "minutes":30
            },


            {
                "day":"Thu",
                "minutes":60
            },


            {
                "day":"Fri",
                "minutes":25
            },


            {
                "day":"Sat",
                "minutes":50
            },


            {
                "day":"Sun",
                "minutes":15
            }


        ]


    }