import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  UploadCloud,
  Loader,
} from "lucide-react";
import Markdown from "react-markdown";


export default function Upload() {

  const inputRef = useRef(null);

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");


  function handleFiles(files) {

    const file = files?.[0];

    if (file) {
      setSelectedFile(file);
    }

  }



  async function processFile() {

    if (!selectedFile) return;


    setLoading(true);
    setAnalysis("");


    const formData = new FormData();

    formData.append(
      "file",
      selectedFile
    );


    try {

      const response = await fetch(
        "http://127.0.0.1:8000/upload",
        {
          method:"POST",
          body:formData,
        }
      );


      const data = await response.json();


      setAnalysis(
        data.analysis
      );


    } catch(error){

      console.error(error);

      setAnalysis(
        "❌ Something went wrong while analyzing your document."
      );

    }


    setLoading(false);

  }



  return (

    <div className="upload-page">


      <div className="page-title">

  <h1>
  Turn your documents into <span>knowledge</span> ✨
</h1>

  <p>
    Upload a PDF and let StudyMind AI transform it into an interactive learning experience.
  </p>

</div>



      <div
        className={`upload-box ${
          dragActive ? "drag-active" : ""
        }`}

        onDragOver={(e)=>{
          e.preventDefault();
          setDragActive(true);
        }}

        onDragLeave={()=>{
          setDragActive(false);
        }}

        onDrop={(e)=>{

          e.preventDefault();

          setDragActive(false);

          handleFiles(
            e.dataTransfer.files
          );

        }}

      >


        <div className="upload-icon-wrap">
  <UploadCloud size={34} />
</div>


        {selectedFile ? (

          <>

            <h2>
              {selectedFile.name}
            </h2>


            <p>
              Ready for AI analysis
            </p>



            <button
              className="primary-btn"
              onClick={processFile}
            >

              {
                loading ? (

                  <>
                    <Loader className="spin"/>
                    Analyzing...
                  </>

                ) : (

                  "Analyze with AI"

                )
              }


            </button>


          </>


        ):(


          <>

            <h2>
              Drag & Drop your PDF
            </h2>


            <p>
              Upload your course files
            </p>


            <button
              onClick={()=>
                inputRef.current?.click()
              }
            >

              Choose File

            </button>


          </>


        )}



        <input

          ref={inputRef}

          type="file"

          hidden

          accept=".pdf"

          onChange={(e)=>
            handleFiles(
              e.target.files
            )
          }

        />


      </div>





      {
        analysis && (

          <div className="card ai-report">


            <h2>
              🤖 StudyMind AI Analysis
            </h2>



            <div className="markdown-content">

              <Markdown>

                {analysis}

              </Markdown>


            </div>



          </div>

        )
      }





      <div className="upload-tip card">

        <h3>
          Tip 💡
        </h3>


        <p>

          After analysis, continue studying from your{" "}

          <Link
            to="/library"
            className="text-link"
          >
            Library
          </Link>

        </p>


      </div>


    </div>

  );

}