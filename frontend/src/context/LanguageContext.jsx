import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    settings: {
      title: "Settings",
      subtitle: "Customize your StudyMind-AI experience",
      language: "Language",
      interfaceLanguage: "Interface Language",
      chooseLanguage: "Choose your preferred language",
      dangerZone: "Danger Zone",
      deleteAccount: "Delete Account",
      deleteDescription: "Remove your StudyMind data permanently",
      delete: "Delete",
    },

    dashboard: {
      // Add Dashboard translations here
    },

    library: {
      // Add Library translations here
    },

    aiTutor: {
      // Add AI Tutor translations here
    },

    flashcards: {
      // Add Flashcards translations here
    },

    quiz: {
      // Add Quiz translations here
    },
  },

  fr: {
    settings: {
      title: "Paramètres",
      subtitle: "Personnalisez votre expérience StudyMind-AI",
      language: "Langue",
      interfaceLanguage: "Langue de l'interface",
      chooseLanguage: "Choisissez votre langue préférée",
      dangerZone: "Zone dangereuse",
      deleteAccount: "Supprimer le compte",
      deleteDescription:
        "Supprimez définitivement vos données StudyMind",
      delete: "Supprimer",
    },

    dashboard: {
      // Traductions du Dashboard
    },

    library: {
      // Traductions de la Bibliothèque
    },

    aiTutor: {
      // Traductions du AI Tutor
    },

    flashcards: {
      // Traductions des Flashcards
    },

    quiz: {
      // Traductions du Quiz
    },
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem("studymind-language") || "en"
  );

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("studymind-language", newLanguage);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}