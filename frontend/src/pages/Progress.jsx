import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import {
  Flame,
  BookOpen,
  Brain,
  ClipboardCheck,
  Target,
  Calendar,
} from "lucide-react";


export default function Progress() {


  const [progress, setProgress] = useState(null);



  useEffect(() => {


    fetch("http://127.0.0.1:8000/progress")

      .then(res => res.json())

      .then(data => {

        console.log("Progress:", data);

        setProgress(data);

      })

      .catch(err => {

        console.error(
          "Progress error:",
          err
        );

      });


  }, []);




  if(!progress){

    return (

      <div className="empty-state">

        <h2>
          Loading Progress 📈
        </h2>

      </div>

    );

  }





  return (

    <div className="progress-page">


      <div className="page-header">

        <div>

          <h1>
            Learning Progress 📈
          </h1>

          <p>
            Track your AI learning journey.
          </p>

        </div>


        <button className="primary-btn">

          Export Report

        </button>


      </div>





      <div className="progress-stats">


        <StatCard

          icon={<Flame size={24}/>}

          title="Study Streak"

          value={`${progress.streak} Days`}

        />



        <StatCard

          icon={<BookOpen size={24}/>}

          title="Documents"

          value={progress.documents}

        />



        <StatCard

          icon={<ClipboardCheck size={24}/>}

          title="Quizzes"

          value={progress.quizzes}

        />



        <StatCard

          icon={<Brain size={24}/>}

          title="Flashcards"

          value={progress.flashcards}

        />


      </div>







      <div className="progress-grid">



        <div className="card">


          <h2>
            Weekly Study Activity
          </h2>




          <div
            style={{
              width:"100%",
              height:300
            }}
          >


            <ResponsiveContainer>


              <BarChart

                data={
                  progress.weekly_activity
                }

              >


                <XAxis

                  dataKey="day"

                />


                <YAxis />


                <Tooltip />



                <Bar

                  dataKey="minutes"

                />


              </BarChart>



            </ResponsiveContainer>



          </div>



        </div>









        <div>


          <div className="card">


            <h2>
              Learning Goal
            </h2>



            <div className="goal-progress">


              <div className="goal-bar">

                <div></div>

              </div>



              <p>
                80% completed
              </p>



            </div>





            <button className="goal-btn">

              <Target size={18}/>

              Daily Goal Completed

            </button>



          </div>








          <div className="card achievements">


            <h2>
              Achievements
            </h2>



            <Achievement text="🏆 First Upload"/>

            <Achievement text="⭐ Quiz Master"/>

            <Achievement text="🔥 7 Day Streak"/>

            <Achievement text="📚 Bookworm"/>



          </div>



        </div>



      </div>









      <div className="card recent-activity">


        <h2>
          Recent Activity
        </h2>



        <ActivityItem

          icon={<BookOpen size={18}/>}

          text="Uploaded and studied documents"

        />



        <ActivityItem

          icon={<ClipboardCheck size={18}/>}

          text="Completed quizzes"

        />



        <ActivityItem

          icon={<Brain size={18}/>}

          text="Reviewed flashcards"

        />



        <ActivityItem

          icon={<Calendar size={18}/>}

          text="Daily learning activity"

        />



      </div>





    </div>

  );

}








function StatCard({

  icon,

  title,

  value

}) {


  return (

    <div className="stat-card">


      <div className="stat-icon">

        {icon}

      </div>



      <div>

        <h2>
          {value}
        </h2>


        <p>
          {title}
        </p>


      </div>


    </div>

  );


}









function Achievement({

  text

}) {


  return (

    <div className="achievement-item">

      {text}

    </div>

  );

}









function ActivityItem({

  icon,

  text

}) {


  return (

    <div className="activity-item">


      <div className="activity-icon">

        {icon}

      </div>



      <span>

        {text}

      </span>



    </div>

  );

}