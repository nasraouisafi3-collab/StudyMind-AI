const API_URL = "http://127.0.0.1:8000";



/**
 * Get all uploaded documents
 */
export async function getLibrary() {

  const response = await fetch(
    `${API_URL}/library`
  );


  const data = await response.json();


  if (!response.ok) {

    throw new Error(
      data.detail || "Failed to load library"
    );

  }


  return data;

}





/**
 * Get one document
 */
export async function getDocument(documentId) {

  const response = await fetch(
    `${API_URL}/library/${documentId}`
  );


  const data = await response.json();


  if (!response.ok) {

    throw new Error(
      data.detail || "Failed to load document"
    );

  }


  return data;

}





/**
 * General AI Chat
 */
export async function sendGeneralChat(message) {


  try {


    const response = await fetch(

      `${API_URL}/chat-ai`,

      {

        method:"POST",

        headers:{

          "Content-Type":"application/json"

        },


        body:JSON.stringify({

          message:message

        })

      }

    );



    const data = await response.json();



    console.log(
      "GENERAL AI RESPONSE:",
      data
    );



    if(!response.ok){

      throw new Error(
        data.detail || "General AI failed"
      );

    }



    return data.response;



  }

  catch(error){


    console.error(
      "GENERAL CHAT ERROR:",
      error
    );


    throw error;


  }


}







/**
 * Document AI Chat
 */
export async function sendDocumentChat(
  documentId,
  message,
  history=[]
){


  try{


    const response = await fetch(

      `${API_URL}/chat-document`,

      {

        method:"POST",

        headers:{

          "Content-Type":"application/json"

        },


        body:JSON.stringify({

          document_id:String(documentId),

          message:message,

          history:history

        })

      }

    );



    const data = await response.json();



    console.log(
      "DOCUMENT AI RESPONSE:",
      data
    );



    if(!response.ok){

      throw new Error(
        data.detail || "Document AI failed"
      );

    }



    return data.response;



  }


  catch(error){


    console.error(
      "DOCUMENT CHAT ERROR:",
      error
    );


    throw error;


  }


}