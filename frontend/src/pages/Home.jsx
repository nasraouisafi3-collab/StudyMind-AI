import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  FileText,
  BookOpen,
  MessageSquare,
  Sparkles,
  Layers,
  TrendingUp,
} from "lucide-react";

export default function Home() {
  return (
    <div className="landing-page">
      <div className="landing-bg" />

      <header className="landing-nav">
        <Link to="/" className="landing-brand">
          <span className="landing-brand-icon">✦</span>
          <div>
            <strong>
              StudyMind<span className="brand-accent">AI</span>
            </strong>
            <small>Built in Tunisia 🇹🇳</small>
          </div>
        </Link>

        <nav className="landing-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/login" className="ghost-btn">
            Sign in
          </Link>
          <Link to="/register" className="primary-btn">
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-badge">🇹🇳 Built for Tunisian Students</span>

          <h1>
            Learn <span className="brand-accent">Smarter</span>
            <br />
            with your AI tutor
          </h1>

          <p>
            StudyMind-AI helps you summarize courses, create flashcards,
            generate quizzes, and chat with an intelligent tutor — all in one
            beautiful learning workspace.
          </p>

          <div className="landing-hero-actions">
            <Link to="/register" className="primary-btn">
              Start learning free
              <ArrowRight size={18} />
            </Link>
            <Link to="/dashboard" className="secondary-btn">
              View demo dashboard
            </Link>
          </div>

          <div className="landing-trust">
            <span>✓ PDF summaries</span>
            <span>✓ AI tutor chat</span>
            <span>✓ Quizzes & flashcards</span>
          </div>
        </div>

        <div className="landing-hero-card">
          <div className="landing-card-top">
            <div>
              <p>AI Workspace</p>
              <h3>Ready to study?</h3>
            </div>
            <div className="landing-card-icon">
              <Sparkles size={22} />
            </div>
          </div>

          <div className="landing-feature-list">
            <div className="landing-feature-item">
              <FileText size={20} />
              <div>
                <strong>AI Summaries</strong>
                <p>Upload your PDF and get key concepts instantly</p>
              </div>
            </div>
            <div className="landing-feature-item">
              <BrainCircuit size={20} />
              <div>
                <strong>AI Tutor</strong>
                <p>Ask questions about any lesson</p>
              </div>
            </div>
            <div className="landing-feature-item">
              <BookOpen size={20} />
              <div>
                <strong>Quizzes & Flashcards</strong>
                <p>Practice and memorize faster</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="section-head">
          <h2>Everything you need to study better</h2>
          <p>One platform for understanding, memorizing, and practicing your courses.</p>
        </div>

        <div className="features-grid">
          <FeatureCard
            icon={<FileText size={24} />}
            title="Smart Summaries"
            text="Turn long PDFs into clear, structured summaries with key concepts highlighted."
          />
          <FeatureCard
            icon={<MessageSquare size={24} />}
            title="AI Tutor Chat"
            text="Explain difficult topics, ask follow-up questions, and learn at your own pace."
          />
          <FeatureCard
            icon={<BrainCircuit size={24} />}
            title="Auto Quizzes"
            text="Generate quizzes from your documents and track your mastery over time."
          />
          <FeatureCard
            icon={<Layers size={24} />}
            title="Flashcards"
            text="Memorize faster with AI-generated flashcards and spaced repetition."
          />
          <FeatureCard
            icon={<TrendingUp size={24} />}
            title="Progress Tracking"
            text="Streaks, goals, and achievements keep you motivated every day."
          />
          <FeatureCard
            icon={<Sparkles size={24} />}
            title="Modern Experience"
            text="Clean, calm, premium UI designed for focused learning sessions."
          />
        </div>
      </section>

      <section id="how-it-works" className="landing-section landing-section-alt">
        <div className="section-head">
          <h2>How StudyMind works</h2>
          <p>Three simple steps to transform how you study.</p>
        </div>

        <div className="steps-grid">
          <StepCard number="1" title="Upload" text="Add your course PDFs, notes, or presentations." />
          <StepCard number="2" title="Learn with AI" text="Get summaries, chat with your tutor, and explore topics." />
          <StepCard number="3" title="Practice" text="Use quizzes and flashcards to master the material." />
        </div>
      </section>

      <section id="about" className="landing-cta">
        <div className="landing-cta-card">
          <h2>Ready to continue your learning journey?</h2>
          <p>
            Join StudyMind-AI and experience a modern AI tutor built with Tunisian
            students in mind.
          </p>
          <Link to="/register" className="primary-btn">
            Create free account
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <p>© 2026 StudyMind-AI · Made with care in Tunisia 🇹🇳</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function StepCard({ number, title, text }) {
  return (
    <div className="step-card">
      <span className="step-number">{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
