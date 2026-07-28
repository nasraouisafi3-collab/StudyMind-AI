import { Link, useNavigate } from "react-router-dom";
import LanguageSelector from "../components/LanguageSelector";

export default function Register() {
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
          <h1>Create Account</h1>
          <p>Start your AI learning journey today</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input type="text" placeholder="Safi Ben Salah" required />
          </label>

          <label>
            Email
            <input type="email" placeholder="you@email.com" required />
          </label>

          <label>
            Password
            <input type="password" placeholder="••••••••" required />
          </label>

          <label>
            Confirm password
            <input type="password" placeholder="••••••••" required />
          </label>

          <button type="submit" className="primary-btn auth-submit">
            Create account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login" className="auth-link">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
