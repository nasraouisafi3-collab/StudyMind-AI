import { Link } from "react-router-dom";
import { Search, Bell, Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <header className="navbar">
      <button className="menu-btn" onClick={onMenuClick} aria-label="Open menu">
        <Menu size={22} />
      </button>

      <div className="search-box">
        <Search size={18} />
        <input placeholder="Search documents, courses..." />
      </div>

      <div className="nav-actions">
        <Link to="/ai-tutor" className="ai-button">
              ✨ AI Tutor
        </Link>
        
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <Link to="/profile" className="user-box">
          <div className="avatar">SB</div>
          <div>
            <strong>Safi</strong>
            <p>IT Student</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
