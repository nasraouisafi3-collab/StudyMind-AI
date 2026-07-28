import { Link } from "react-router-dom";
import LanguageSelector from "../components/LanguageSelector";

export default function ForgotPassword() {
  function handleSubmit(event) {
    event.preventDefault();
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
          <h1>Forgot Password?</h1>
          <p>Enter your email and we'll help you recover your account.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" placeholder="you@email.com" required />
          </label>

          <button type="submit" className="primary-btn auth-submit">
            Send Reset Link
          </button>
        </form>

        <p className="auth-footer">
          <Link to="/login" className="auth-link">
            ← Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
