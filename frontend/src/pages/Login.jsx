import { Link, useNavigate } from "react-router-dom";
import LanguageSelector from "../components/LanguageSelector";

export default function Login() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <div className="auth-bg" />

      <div className="auth-top-right">
        <LanguageSelector />
      </div>

      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">✦</span>
          <h1>StudyMind AI</h1>
          <p>Welcome back to your learning journey</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" placeholder="you@email.com" required />
          </label>

          <label>
            Password
            <input type="password" placeholder="••••••••" required />
          </label>

          <div className="auth-row">
            <Link to="/forgot-password" className="auth-link">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="primary-btn auth-submit">
            Sign In
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register" className="auth-link">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
