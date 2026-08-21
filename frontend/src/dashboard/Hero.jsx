import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";

  return "Good evening";
}

export default function Hero({ documentCount }) {
  return (
    <section className="hero glass fade-up">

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
          <Sparkles size={18}/>
          Ask AI Tutor
        </Link>

      </div>

      <div className="hero-right">

        <div className="hero-stat">
          <h2>{documentCount}</h2>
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

    </section>
  );
}