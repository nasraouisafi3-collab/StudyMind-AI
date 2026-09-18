export default function Settings() {
  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <p className="settings-subtitle">
        Customize your StudyMind-AI experience
      </p>

      <div className="settings-card">
        <h2>Language</h2>

        <div className="setting-row">
          <div>
            <h3>Interface Language</h3>
            <p>English is currently the default language</p>
          </div>

          <select value="en" disabled>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      <div className="settings-card danger">
        <h2>Danger Zone</h2>

        <div className="setting-row">
          <div>
            <h3>Delete Account</h3>
            <p>Remove your StudyMind data permanently</p>
          </div>

          <button className="delete-btn">Delete</button>
        </div>
      </div>
    </div>
  );
}