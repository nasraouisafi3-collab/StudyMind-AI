import "../styles/Dashboard.css";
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
    icon: <FileText size={26} />,
  },
  {
    title: "Quizzes completed",
    value: "24",
    icon: <Brain size={26} />,
  },
  {
    title: "Flashcards mastered",
    value: "214",
    icon: <Layers size={26} />,
  },
  {
    title: "Study streak",
    value: "6 days",
    icon: <TrendingUp size={26} />,
  },
];

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
}

export default function Dashboard() {
  const recentDocs = mockDocuments.slice(0, 3);

  return (
    <div className="dashboard">

      {/* HERO */}
      <div className="hero glass fade-up">

        <div className="hero-left">

          <span className="hero-badge">
            ✨ Powered by StudyMind AI
          </span>

          <h1>
            {getGreeting()}, Safi 👋
          </h1>

          <p>
            Continue mastering your courses with your personal AI tutor.
            Stay consistent and reach your study goals faster.
          </p>

          <Link
            to="/chat"
            className="primary-btn"
          >
            <Sparkles size={18} />
            Ask AI Tutor
          </Link>

        </div>

        <div className="hero-right">

          <div className="hero-stat">
            <h2>18</h2>
            <span>Documents</span>
          </div>

          <div className="hero-stat">
            <h2>214</h2>
            <span>Flashcards</span>
          </div>

          <div className="hero-stat">
            <h2>6🔥</h2>
            <span>Day Streak</span>
          </div>

        </div>

      </div>


      {/* CONTINUE LEARNING */}
      <div className="continue-card glass fade-up">

        <div className="continue-left">

          <span className="continue-badge">
            📚 Continue Learning
          </span>

          <h2>
            Computer Networks — OSPF Routing
          </h2>

          <p>
            You stopped at Chapter 4. You're almost done with this course.
          </p>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{ width: "72%" }}
            ></div>

          </div>

          <span className="progress-text">
            72% Completed
          </span>

        </div>

        <div className="continue-right">

          <div className="time-box">
            ⏱️
            <strong>10 min</strong>
            <span>Remaining</span>
          </div>

          <Link
            to="/flashcards/2"
            className="primary-btn"
          >
            Continue
          </Link>

        </div>

      </div>


      {/* STATS */}
      <div className="stats-grid">

        {stats.map((item) => (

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

        ))}

      </div>


      {/* DASHBOARD GRID */}
      <div className="dashboard-grid">


        {/* RECENT DOCUMENTS */}
        <div className="card fade-up">

          <div className="card-header">

            <h3>
              📚 Recent Documents
            </h3>

            <Link to="/library">
              View all →
            </Link>

          </div>

          <div className="recent-documents">

            {recentDocs.map((doc) => (

              <Link
                key={doc.id}
                to={`/document/${doc.id}`}
                className="recent-document"
              >

                <div className="recent-icon">
                  <FileText size={28} />
                </div>

                <div className="recent-content">

                  <h4>
                    {doc.title}
                  </h4>

                  <p>
                    {doc.pages} pages • {doc.status}
                  </p>

                  <div className="mini-progress">

                    <div
                      className="mini-progress-fill"
                      style={{ width: "70%" }}
                    ></div>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>


        {/* QUICK ACTIONS */}
        <div className="card quick-actions fade-up">

          <div className="card-header">

            <h3>
              ⚡ AI Quick Actions
            </h3>

            <span>
              Everything you need in one click
            </span>

          </div>

          <div className="actions-grid">

            <Link
              to="/upload"
              className="action-card"
            >

              <div className="action-icon">
                <Upload size={30} />
              </div>

              <h4>
                Upload PDF
              </h4>

              <p>
                Analyze a new study document
              </p>

            </Link>


            <Link
              to="/quiz"
              className="action-card"
            >

              <div className="action-icon">
                <Brain size={30} />
              </div>

              <h4>
                Generate Quiz
              </h4>

              <p>
                Create AI questions instantly
              </p>

            </Link>


            <Link
              to="/flashcards"
              className="action-card"
            >

              <div className="action-icon">
                <Layers size={30} />
              </div>

              <h4>
                Flashcards
              </h4>

              <p>
                Memorize faster with AI
              </p>

            </Link>


            <Link
              to="/chat"
              className="action-card featured-ai"
            >

              <div className="action-icon">
                <MessageSquare size={30} />
              </div>

              <h4>
                AI Tutor
              </h4>

              <p>
                Chat with your personal tutor
              </p>

            </Link>

          </div>

        </div>

      </div>


      {/* STUDY GOAL / AI RECOMMENDATION */}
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
            <Clock size={16} />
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