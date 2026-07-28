import { Link } from "react-router-dom";
import {
  FileText,
  Brain,
  Layers,
  MessageSquare,
  Upload,
  Sparkles,
  TrendingUp,
  Clock,
} from "lucide-react";

import { mockDocuments } from "../data/mockDocuments";


const stats = [
  {
    title: "Documents studied",
    value: "18",
    icon: <FileText size={26} />
  },

  {
    title: "Quizzes completed",
    value: "24",
    icon: <Brain size={26} />
  },

  {
    title: "Flashcards mastered",
    value: "214",
    icon: <Layers size={26} />
  },

  {
    title: "Study streak",
    value: "6 days",
    icon: <TrendingUp size={26} />
  },
];




function getGreeting(){

  const hour = new Date().getHours();

  if(hour < 12)
    return "Good morning";

  if(hour < 18)
    return "Good afternoon";

  return "Good evening";

}





export default function Dashboard(){


  const recentDocs =
    mockDocuments.slice(0,3);





return (

<div className="dashboard">





{/* HERO */}


<div className="welcome">


<div>


<h1>

{getGreeting()}, Safi 👋

</h1>


<p>

Your AI tutor is ready.
Continue your learning journey.

</p>


</div>




<Link

to="/chat"

className="primary-btn"

>

<Sparkles size={18}/>

Ask AI Tutor

</Link>


</div>








{/* CONTINUE LEARNING */}



<div className="card next-step">


<div>


<span className="next-label">

Continue learning

</span>


<h3>

Computer Networks - OSPF Routing

</h3>


<p>

You stopped at chapter 4.
10 minutes left to complete today's goal.

</p>


</div>




<Link

to="/flashcards/2"

className="secondary-btn"

>

Continue

</Link>



</div>









{/* STATS */}



<div className="stats-grid">


{

stats.map(item=>(


<div

className="stat-card"

key={item.title}

>


<div className="stat-icon">

{item.icon}

</div>



<div>


<h2>

{item.value}

</h2>


<p>

{item.title}

</p>


</div>



</div>



))

}



</div>









<div className="dashboard-grid">





{/* DOCUMENTS */}



<div className="card">


<div className="card-header">


<h3>

Recent documents

</h3>



<Link to="/library">

View all

</Link>



</div>






{

recentDocs.map(doc=>(


<Link

to={`/document/${doc.id}`}

className="document"

key={doc.id}

>


<div className="pdf">

PDF

</div>



<div>


<strong>

{doc.title}

</strong>


<p>

{doc.status} • {doc.pages} pages

</p>


</div>



</Link>



))


}




</div>









{/* QUICK ACTIONS */}



<div className="card">


<h3>

AI Quick Actions

</h3>




<Link

to="/upload"

className="action"

>

<Upload size={18}/>

Upload new course

</Link>




<Link

to="/quiz"

className="action"

>

<Brain size={18}/>

Generate quiz

</Link>





<Link

to="/flashcards"

className="action"

>

<Layers size={18}/>

Create flashcards

</Link>





<Link

to="/chat"

className="action"

>

<MessageSquare size={18}/>

Ask AI anything

</Link>





</div>







</div>









{/* STUDY GOAL */}



<div className="card recommendation">


<h3>

🤖 AI Recommendation

</h3>



<p>

Based on your activity, review VLAN and OSPF concepts today.
Your networking progress is improving.

</p>



<div className="study-info">


<span>

<Clock size={16}/>

10 min daily goal

</span>


<span>

🔥 6 day streak

</span>


</div>





<Link

to="/flashcards/1"

className="text-link"

>

Open flashcards →

</Link>




</div>






</div>


);


}