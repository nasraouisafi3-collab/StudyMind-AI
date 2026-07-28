import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const languages = [
  { code: "en", label: "🇬🇧 English" },
  { code: "fr", label: "🇫🇷 Français" },
  { code: "tn", label: "🇹🇳 تونسي" },
];

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  const current = languages.find((item) => item.code === language) || languages[0];

  return (
    <div className="language-selector">
      <button
        type="button"
        className="language-btn"
        onClick={() => setOpen(!open)}
      >
        🌐 {current.label}
      </button>

      {open && (
        <div className="language-menu">
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              className={language === item.code ? "active" : ""}
              onClick={() => {
                setLanguage(item.code);
                setOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
