import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Menu } from "lucide-react";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatHeader from "../components/chat/ChatHeader";
import MessageBubble from "../components/chat/MessageBubble";
import ChatInput from "../components/chat/ChatInput";
import TypingIndicator from "../components/chat/TypingIndicator";

import {
  sendGeneralChat,
  sendDocumentChat
} from "../services/api.js";

import "../styles/chat.css";


export default function Chat() {


  const { documentId } = useParams();


  const [conversations, setConversations] = useState(() => {

    const saved = localStorage.getItem(
      "studymind_chats"
    );


    if(saved){
      return JSON.parse(saved);
    }


    return [
      {
        id: Date.now(),
        title:"New Chat",
        messages:[]
      }
    ];

  });



  const [activeChat,setActiveChat] = useState(
    conversations[0].id
  );


  const [message,setMessage] = useState("");



  const [mode,setMode] = useState(
    documentId ? "document" : "general"
  );


  const [thinking,setThinking] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(true);


  const bottomRef = useRef(null);




  useEffect(()=>{

    localStorage.setItem(
      "studymind_chats",
      JSON.stringify(conversations)
    );

  },[conversations]);




  useEffect(()=>{

    bottomRef.current?.scrollIntoView({
      behavior:"smooth"
    });

  },[conversations,thinking]);




  const currentChat =
    conversations.find(
      chat => chat.id === activeChat
    ) || conversations[0];





  function updateMessages(messages){


    setConversations(prev =>

      prev.map(chat =>

        chat.id === activeChat

        ?

        {
          ...chat,
          messages,

          title:
          messages.length > 0
          ?
          messages[0].content.slice(0,30)
          :
          "New Chat"
        }

        :

        chat

      )

    );

  }





  function newChat(){


    const chat = {

      id:Date.now(),

      title:"New Chat",

      messages:[]

    };


    setConversations(prev=>[
      ...prev,
      chat
    ]);


    setActiveChat(chat.id);

  }

  function deleteChat(chatId){

  if(conversations.length === 1){

    return;

  }

  const remaining = conversations.filter(
    chat => chat.id !== chatId
  );

  setConversations(remaining);

  if(activeChat === chatId){

    setActiveChat(
      remaining[0].id
    );

  }

}






  async function sendMessage(){


    if(!message.trim() || thinking) return;



    const userMessage = {

      role:"user",

      content:message

    };



    const updatedMessages = [

      ...currentChat.messages,

      userMessage

    ];



    updateMessages(updatedMessages);



    const prompt = message;


    setMessage("");

    setThinking(true);





    try{


      let answer;



      if(mode === "general"){


        answer = await sendGeneralChat(
          prompt
        );


      }

      else{


        if(!documentId){


          answer =
          "❌ No document selected. Please open AI Tutor from a PDF in your Library.";


        }

        else{


          answer = await sendDocumentChat(

            documentId,

            prompt,

            updatedMessages

          );


        }

      }





      updateMessages([

        ...updatedMessages,


        {

          role:"assistant",

          content:
          answer || "No response received."

        }


      ]);




    }

    catch(error){


      console.error(
        "CHAT ERROR:",
        error
      );



      updateMessages([

        ...updatedMessages,


        {

          role:"assistant",

          content:
          "❌ " + error.message

        }


      ]);

    }




    setThinking(false);


  }






  return (

    <div className="chat-page-modern">



      <ChatSidebar

  open={sidebarOpen}

  conversations={conversations}

  activeChat={activeChat}

  setActiveChat={setActiveChat}

  newChat={newChat}

  deleteChat={deleteChat}

/>

<div className="chat-main">

  <div className="chat-top">

    <button
      className="sidebar-toggle"
      onClick={() => setSidebarOpen(!sidebarOpen)}
    >
      <Menu size={22} />
    </button>

    <ChatHeader mode={mode} />

    <div className="mode-switch">


            <button

              type="button"

              onClick={()=>setMode("general")}

              className={
                mode==="general"
                ?
                "mode-active"
                :
                ""
              }

            >

              🌐 General AI

            </button>




            <button

              type="button"

              onClick={()=>setMode("document")}

              className={
                mode==="document"
                ?
                "mode-active"
                :
                ""
              }

            >

              📄 Document AI

            </button>



          </div>


        </div>







        <div className="messages">



          {
          currentChat.messages.length===0 &&

          <div className="welcome-chat">


            <h1>
              👋 Welcome to StudyMind AI
            </h1>


            <p>

              {
              mode==="general"

              ?

              "Ask anything, learn something new, or get help with whatever you're working on."

              :

              "Ask questions about your uploaded documents."

              }

            </p>


          </div>

          }







          {
          currentChat.messages.map(
            (msg,index)=>(

              <MessageBubble

                key={index}

                role={msg.role}

                content={msg.content}

              />

            )
          )
          }






          {
          thinking && <TypingIndicator />
          }




          <div ref={bottomRef}/>



        </div>







        <ChatInput
      message={message}
      setMessage={setMessage}
      sendMessage={sendMessage}
      thinking={thinking}
        />




      </div>



    </div>

  );


}