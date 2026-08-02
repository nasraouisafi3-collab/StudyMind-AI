import {
  Plus,
  MessageSquare,
  Trash2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { useState } from "react";


export default function ChatSidebar({

  open,

  conversations,

  activeChat,

  setActiveChat,

  newChat,

  deleteChat,

}) {


  const [historyOpen, setHistoryOpen] = useState(true);



  return (

    <aside

      className={
        open
        ?
        "chat-sidebar"
        :
        "chat-sidebar collapsed"
      }

    >



      {/* New Chat */}

      <button

        className="new-chat-btn"

        onClick={newChat}

      >

        <Plus size={18}/>

        {
          open &&
          <span>
            New Chat
          </span>
        }


      </button>




      {
        open &&


        <>

        {/* History header */}

        <button

  className="history-btn"

  onClick={()=>
    setHistoryOpen(!historyOpen)
  }

>

          {
            historyOpen

            ?

            <ChevronDown size={16}/>

            :

            <ChevronRight size={16}/>

          }


          <span>
            History
          </span>


        </button>




        {
          historyOpen &&


          <div className="conversation-list">


          {
            conversations.map(chat=>(


              <div


                key={chat.id}


                className={

                  activeChat===chat.id

                  ?

                  "conversation active"

                  :

                  "conversation"

                }


              >



                <button


                  className="conversation-btn"


                  onClick={()=>
                    setActiveChat(chat.id)
                  }


                >


                  <MessageSquare size={16}/>


                  <span>

                    {chat.title}

                  </span>


                </button>





                <button


                  className="delete-chat-btn"


                  onClick={(e)=>{


                    e.stopPropagation();


                    deleteChat(chat.id);


                  }}


                >

                  <Trash2 size={15}/>


                </button>



              </div>



            ))

          }


          </div>


        }


        </>

      }



    </aside>


  );

}