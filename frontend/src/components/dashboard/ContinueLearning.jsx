import { Link } from "react-router-dom";

export default function ContinueLearning() {
  return (
    <section className="continue-card glass fade-up">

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
          />

        </div>

        <span className="progress-text">
          72% Completed
        </span>

      </div>

      <div className="continue-right">

        <div className="continue-stats">

          <div className="time-box">

            <span className="emoji">
              ⏱️
            </span>

            <strong>
              10 min
            </strong>

            <small>
              Remaining
            </small>

          </div>

          <div className="time-box">

            <span className="emoji">
              🔥
            </span>

            <strong>
              Daily Goal
            </strong>

            <small>
              On Track
            </small>

          </div>

        </div>

        <Link
          to="/flashcards/2"
          className="primary-btn continue-btn"
        >
          Continue →
        </Link>

      </div>

    </section>
  );
}