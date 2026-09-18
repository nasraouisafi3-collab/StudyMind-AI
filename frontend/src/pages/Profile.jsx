import {
  User,
  BookOpen,
  Flame,
  Clock,
  Award,
} from "lucide-react";

export default function Profile() {
  return (
    <div className="profile-page">
      {/* PROFILE HEADER */}
      <div className="profile-header card profile-animate profile-delay-1">
        <div className="profile-avatar">
          SB
        </div>

        <div className="profile-info">
          <h1>Safi Ben Salah</h1>

          <span className="profile-plan">
            Free Plan
          </span>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="stats-grid profile-stats profile-animate profile-delay-2">
        <div className="stat-card">
          <Flame />

          <div>
            <h2>6</h2>
            <p>Day streak</p>
          </div>
        </div>

        <div className="stat-card">
          <BookOpen />

          <div>
            <h2>18</h2>
            <p>Documents</p>
          </div>
        </div>

        <div className="stat-card">
          <Clock />

          <div>
            <h2>42h</h2>
            <p>Study time</p>
          </div>
        </div>

        <div className="stat-card">
          <Award />

          <div>
            <h2>86%</h2>
            <p>Mastery</p>
          </div>
        </div>
      </div>

      {/* PERSONAL INFORMATION */}
      <div className="profile-grid profile-animate profile-delay-3">
        <div className="card">
          <h2>Personal Information</h2>

          <div className="info-row">
            <User />

            <span>Full name</span>

            <strong>Safi Ben Salah</strong>
          </div>

          <div className="info-row">
            <span>Email</span>

            <strong>safi@email.com</strong>
          </div>

          <div className="info-row">
            <span>Level</span>

            <strong>Intermediate</strong>
          </div>
        </div>
      </div>
    </div>
  );
}