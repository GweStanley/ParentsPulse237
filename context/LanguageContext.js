import React, { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    home: "Home",
    about: "About",
    lessons: "Lessons",
    contact: "Contact",
    admin: "Admin",

    brandTagline: "Positive Parenting",

    heroEyebrow: "Positive parenting for every family",
    heroTitle: "Helping parents raise confident, supported children.",
    heroText:
      "Practical parenting lessons, trusted guidance and accessible learning designed for families across Cameroon.",
    startLearning: "Start Learning",
    discover: "Discover ParentPulse237",
    accessibleLearning: "Accessible learning",
    languages: "English & French",
    practicalLessons: "Practical lessons",

    highlights: "Highlights",
    highlightTitle: "Support that fits real family life.",
    highlightText:
      "ParentPulse237 brings practical parenting support into a simple learning experience.",
    learning: "Learning",
    learningHighlight: "Learn at your own pace",
    learningHighlightText:
      "Short, practical lessons designed around everyday parenting situations.",
    accessibility: "Accessibility",
    accessibilityHighlight: "Learn in your language",
    accessibilityHighlightText:
      "Access learning materials in English or French.",
    impact: "Impact",
    impactHighlight: "Guidance you can use",
    impactHighlightText:
      "Turn learning into practical positive parenting activities at home.",

    whatsHappening: "What's happening",
    latestAnnouncements: "Latest announcements",
    announcementText:
      "Stay informed about new learning opportunities and platform updates.",
    welcomeTitle: "Welcome to ParentPulse237",
    welcomeText:
      "Explore practical learning resources designed to support positive parenting.",
    newLessons: "New lessons are coming",
    newLessonsText:
      "Facilitators will continue adding accessible video, audio and article-based lessons.",
    readMore: "Read more",

    voices: "Voices",
    communityBelieves: "What our community believes",
    communityText:
      "A supportive parenting community starts with shared knowledge and practical action.",

    footerDescription:
      "Positive parenting support designed to reach families wherever they are.",
    explore: "Explore",
    learningFooter: "Learning",
    video: "Video",
    audio: "Audio",
    articles: "Articles",
    footerBottom: "Built for families. Designed for impact."
  },

  fr: {
    home: "Accueil",
    about: "À propos",
    lessons: "Cours",
    contact: "Contact",
    admin: "Administration",

    brandTagline: "Parentalité positive",

    heroEyebrow: "La parentalité positive pour chaque famille",
    heroTitle:
      "Aider les parents à élever des enfants confiants et épanouis.",
    heroText:
      "Des cours pratiques, des conseils fiables et un apprentissage accessible conçus pour les familles du Cameroun.",
    startLearning: "Commencer à apprendre",
    discover: "Découvrir ParentPulse237",
    accessibleLearning: "Apprentissage accessible",
    languages: "Anglais & Français",
    practicalLessons: "Cours pratiques",

    highlights: "À la une",
    highlightTitle:
      "Un accompagnement adapté à la vie quotidienne des familles.",
    highlightText:
      "ParentPulse237 propose un accompagnement pratique à la parentalité dans une expérience d'apprentissage simple.",
    learning: "Apprentissage",
    learningHighlight: "Apprenez à votre rythme",
    learningHighlightText:
      "Des cours courts et pratiques conçus autour des situations quotidiennes de la parentalité.",
    accessibility: "Accessibilité",
    accessibilityHighlight: "Apprenez dans votre langue",
    accessibilityHighlightText:
      "Accédez aux ressources d'apprentissage en anglais ou en français.",
    impact: "Impact",
    impactHighlight: "Des conseils que vous pouvez appliquer",
    impactHighlightText:
      "Transformez vos apprentissages en actions concrètes pour une parentalité positive à la maison.",

    whatsHappening: "Actualités",
    latestAnnouncements: "Dernières annonces",
    announcementText:
      "Restez informé des nouvelles possibilités d'apprentissage et des mises à jour de la plateforme.",
    welcomeTitle: "Bienvenue sur ParentPulse237",
    welcomeText:
      "Découvrez des ressources pratiques conçues pour soutenir une parentalité positive.",
    newLessons: "De nouveaux cours arrivent",
    newLessonsText:
      "Les facilitateurs continueront d'ajouter des contenus accessibles en vidéo, audio et articles.",
    readMore: "Lire la suite",

    voices: "Témoignages",
    communityBelieves: "Ce que croit notre communauté",
    communityText:
      "Une communauté de parents solidaires commence par le partage des connaissances et l'action concrète.",

    footerDescription:
      "Un accompagnement à la parentalité positive conçu pour atteindre les familles où qu'elles se trouvent.",
    explore: "Explorer",
    learningFooter: "Apprentissage",
    video: "Vidéo",
    audio: "Audio",
    articles: "Articles",
    footerBottom: "Conçu pour les familles. Pensé pour l'impact."
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("parentpulse_language") || "en";
  });

  useEffect(() => {
    localStorage.setItem("parentpulse_language", language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const toggleLanguage = () => {
    setLanguage((current) => (current === "en" ? "fr" : "en"));
  };

  return React.createElement(
    LanguageContext.Provider,
    {
      value: {
        language,
        setLanguage,
        toggleLanguage,
        t
      }
    },
    children
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export default LanguageContext;