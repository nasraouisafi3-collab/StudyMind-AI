import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";


function AITutor() {

  const { id } = useParams();


  const [mode, setMode] = useState(
    id ? "document" : "general"
  );


  const [documents, setDocuments] = useState([]);

  const [selectedDocument, setSelectedDocument] = useState(
    id || ""
  );


  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role:"ai",
      content:
      id
      ?
      "📄 I am ready to answer questions about this document."
      :
      "👋 Hello! I am StudyMind AI Tutor.\nAsk me anything."
    }
  ]);


  const [loading,setLoading] = useState(false);


  const chatEnd = useRef(null);



  useEffect(()=>{

    chatEnd.current?.scrollIntoView({
      behavior:"smooth"
    });

  },[messages]);




  useEffect(()=>{

    async function loadDocuments(){

      try{

        const res = await fetch(
          "http://127.0.0.1:8000/library"
        );

        const data = await res.json();

        setDocuments(data);

      }

      catch(err){

        console.log(err);

      }

    }


    loadDocuments();

  },[]);





  async function sendMessage(){


    if(!message.trim())
      return;



    const userText = message;


    setMessages(prev=>[
      ...prev,
      {
        role:"user",
        content:userText
      }
    ]);


    setMessage("");

    setLoading(true);



    try{


      let url;

      let body;



      if(mode==="general"){


        url="http://127.0.0.1:8000/chat-ai";


        body={

          message:userText

        };


      }

      else{


        url="http://127.0.0.1:8000/chat-document";


        body={

          document_id:selectedDocument,

          message:userText,

          history:messages

        };


      }





      const response = await fetch(

        url,

        {

          method:"POST",

          headers:{

            "Content-Type":"application/json"

          },

          body:JSON.stringify(body)

        }

      );



      const data = await response.json();



      setMessages(prev=>[

        ...prev,

        {

          role:"ai",

          content:data.response

        }

      ]);



    }


    catch(error){


      setMessages(prev=>[

        ...prev,

        {

          role:"ai",

          content:"❌ Connection error."

        }

      ]);

    }



    finally{

      setLoading(false);

    }


  }




return (

<div className="min-h-screen bg-[#F6F2EB] p-8">


<h1 className="
text-4xl
font-bold
text-[#1E293B]
">

🤖 AI Tutor

</h1>


<p className="mt-2 text-gray-500">

Your personal AI learning assistant.

</p>




<div className="
mt-6
flex
gap-3
">


<button

onClick={()=>setMode("general")}

className={`
px-5
py-3
rounded-xl
font-semibold
${mode==="general"
?
"bg-[#D97732] text-white"
:
"bg-white"}
`}

>

🌎 Learn Anything

</button>




<button

onClick={()=>setMode("document")}

className={`
px-5
py-3
rounded-xl
font-semibold
${mode==="document"
?
"bg-[#D97732] text-white"
:
"bg-white"}
`}

>

📄 Study My Course

</button>


</div>




{
mode==="document" &&

<select

value={selectedDocument}

onChange={(e)=>setSelectedDocument(e.target.value)}

className="
mt-5
p-3
rounded-xl
border
bg-white
"

>

<option value="">

Choose a PDF

</option>


{
documents.map(doc=>(

<option

key={doc.id}

value={doc.id}

>

{doc.filename}

</option>

))

}


</select>

}





<motion.div

initial={{opacity:0,y:30}}

animate={{opacity:1,y:0}}

className="
mt-8
max-w-5xl
bg-white
rounded-3xl
shadow-xl
p-8
"

>


<div className="
h-[450px]
overflow-y-auto
bg-gray-50
rounded-2xl
border
p-6
space-y-4
">


{
messages.map((msg,index)=>(


<div

key={index}

className={

msg.role==="user"

?

"ml-auto bg-[#D97732] text-white p-4 rounded-2xl max-w-lg"

:

"bg-white shadow p-4 rounded-2xl max-w-lg"

}

>

{msg.content}

</div>


))

}



{
loading &&

<div className="
bg-white
p-4
rounded-xl
shadow
">

🤖 Thinking...

</div>

}


<div ref={chatEnd}/>


</div>




<div className="
flex
gap-3
mt-5
">


<input

value={message}

onChange={(e)=>setMessage(e.target.value)}

onKeyDown={(e)=>{

if(e.key==="Enter")
sendMessage();

}}

placeholder="Ask your question..."

className="
flex-1
h-14
rounded-xl
border
px-5
"

/>



<button

onClick={sendMessage}

className="
bg-[#D97732]
text-white
px-8
rounded-xl
font-semibold
"

>

Send

</button>


</div>


</motion.div>


</div>

);


}


export default AITutor;