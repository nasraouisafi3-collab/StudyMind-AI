import { useEffect, useState } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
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

      .then((res) => res.json())

      .then((data) => {

        console.log("Progress:", data);

        setProgress(data);

      })

      .catch((err) => {

        console.error(
          "Progress error:",
          err
        );

      });

  }, []);


  if (!progress) {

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


      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="page-header progress-animate delay-1">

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


      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="progress-stats">

        <div className="progress-animate delay-2">

          <StatCard

            icon={<Flame size={24} />}

            title="Study Streak"

            value={`${progress.streak} Days`}

          />

        </div>


        <div className="progress-animate delay-3">

          <StatCard

            icon={<BookOpen size={24} />}

            title="Documents"

            value={progress.documents}

          />

        </div>


        <div className="progress-animate delay-4">

          <StatCard

            icon={<ClipboardCheck size={24} />}

            title="Quizzes"

            value={progress.quizzes}

          />

        </div>


        <div className="progress-animate delay-5">

          <StatCard

            icon={<Brain size={24} />}

            title="Flashcards"

            value={progress.flashcards}

          />

        </div>

      </div>


      {/* =====================================================
          MAIN PROGRESS AREA
      ===================================================== */}

      <div className="progress-grid">


        {/* WEEKLY ACTIVITY */}

        <div className="card progress-animate delay-6">

          <h2>
            Weekly Study Activity
          </h2>


          <div
            style={{
              width: "100%",
              height: 320,
            }}
          >

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <AreaChart
                data={progress.weekly_activity}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 5,
                }}
              >

                <defs>

                  <linearGradient
                    id="studyMindOrange"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="0%"
                      stopColor="#f97316"
                      stopOpacity={0.28}
                    />

                    <stop
                      offset="100%"
                      stopColor="#f97316"
                      stopOpacity={0.02}
                    />

                  </linearGradient>

                </defs>


                <CartesianGrid
                  vertical={false}
                  stroke="#edf0f3"
                  strokeDasharray="4 4"
                />


                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#94a3b8",
                    fontSize: 12,
                  }}
                />


                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#94a3b8",
                    fontSize: 11,
                  }}
                  width={35}
                />


                <Tooltip

                  cursor={{
                    stroke: "#fed7aa",
                    strokeWidth: 1,
                  }}

                  contentStyle={{
                    border: "1px solid #fed7aa",
                    borderRadius: "14px",
                    background: "#ffffff",
                    boxShadow:
                      "0 10px 25px rgba(15,23,42,.10)",
                  }}

                  labelStyle={{
                    color: "#111827",
                    fontWeight: 700,
                    marginBottom: "4px",
                  }}

                  itemStyle={{
                    color: "#f97316",
                    fontWeight: 700,
                  }}

                  formatter={(value) => [
                    `${value} min`,
                    "Study time",
                  ]}

                />


                <Area
                  type="monotone"
                  dataKey="minutes"
                  stroke="#f97316"
                  strokeWidth={3}
                  fill="url(#studyMindOrange)"
                  fillOpacity={1}

                  dot={{
                    r: 4,
                    fill: "#ffffff",
                    stroke: "#f97316",
                    strokeWidth: 2,
                  }}

                  activeDot={{
                    r: 6,
                    fill: "#f97316",
                    stroke: "#ffffff",
                    strokeWidth: 3,
                  }}

                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* RIGHT COLUMN */}

        <div>


          {/* LEARNING GOAL */}

          <div className="card progress-animate delay-7">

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

              <Target size={18} />

              Daily Goal Completed

            </button>

          </div>


          {/* ACHIEVEMENTS */}

          <div className="card achievements progress-animate delay-8">

            <h2>
              Achievements
            </h2>


            <Achievement
              text="🏆 First Upload"
            />

            <Achievement
              text="⭐ Quiz Master"
            />

            <Achievement
              text="🔥 7 Day Streak"
            />

            <Achievement
              text="📚 Bookworm"
            />

          </div>


        </div>

      </div>


      {/* =====================================================
          RECENT ACTIVITY
      ===================================================== */}

      <div className="card recent-activity progress-animate delay-9">

        <h2>
          Recent Activity
        </h2>


        <ActivityItem

          icon={<BookOpen size={18} />}

          text="Uploaded and studied documents"

        />


        <ActivityItem

          icon={<ClipboardCheck size={18} />}

          text="Completed quizzes"

        />


        <ActivityItem

          icon={<Brain size={18} />}

          text="Reviewed flashcards"

        />


        <ActivityItem

          icon={<Calendar size={18} />}

          text="Daily learning activity"

        />

      </div>


    </div>

  );

}


/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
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


/* =========================================================
   ACHIEVEMENT
========================================================= */

function Achievement({
  text,
}) {

  return (

    <div className="achievement-item">

      {text}

    </div>

  );

}


/* =========================================================
   ACTIVITY ITEM
========================================================= */

function ActivityItem({
  icon,
  text,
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