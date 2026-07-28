import Markdown from "react-markdown";

export default function MessageBubble({ role, content }) {

  return (

    <div className={role === "user" ? "msg user" : "msg ai"}>

      <div className="avatar">

        {role === "user" ? "S" : "AI"}

      </div>

      <div className="bubble">

        <Markdown>

          {content}

        </Markdown>

      </div>

    </div>

  );

}