import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Brain, Layers } from "lucide-react";


export default function Library() {

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    fetch("http://127.0.0.1:8000/library")

      .then(res => res.json())

      .then(data => {

        console.log("Library:", data);

        setDocuments(data);

      })

      .catch(err => {

        console.error(err);

      })

      .finally(() => {

        setLoading(false);

      });


  }, []);




  if(loading){

    return (

      <div className="empty-state">

        <h2>
          Loading Library...
        </h2>

      </div>

    );

  }




  if(documents.length === 0){

    return (

      <div className="empty-state">

        <h2>
          Your library is empty 📚
        </h2>

        <p>
          Upload a PDF to start learning.
        </p>

      </div>

    );

  }




  return (

    <div>


      <div className="page-title">

        <div>

          <h1>
            My Library 📚
          </h1>

          <p>
            Your AI generated study materials
          </p>

        </div>

      </div>





      <div className="library-grid">


        {documents.map((doc)=>(


          <div 
            className="card"
            key={doc.id}
          >


            <FileText size={40}/>



            <h2>
              {doc.filename}
            </h2>



            <p className="muted">

              Uploaded:
              {" "}
              {doc.uploaded_at}

            </p>




            <div className="library-actions">


              <Link

                to={`/document/${doc.id}`}

                className="secondary-btn"

              >

                View Document

              </Link>





              <Link

                to={`/flashcards/${doc.id}`}

                className="primary-btn"

              >

                <Layers size={18}/>

                Flashcards

              </Link>





              <Link

                to={`/quiz/${doc.id}`}

                className="primary-btn"

              >

                <Brain size={18}/>

                Quiz

              </Link>



            </div>



          </div>


        ))}



      </div>


    </div>

  );

}