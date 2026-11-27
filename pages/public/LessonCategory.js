
import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  ArrowLeft,
  Video,
  Headphones,
  FileText,
  Clock,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import "./Lessons.css";

function LessonCategory() {
  const { category } = useParams();
  const { language } = useLanguage();
  const [search, setSearch] = useState("");
  const [format, setFormat] = useState("all");

  const fr = language === "fr";

  const categoryData = {
    communication: {
      en: {
        title: "Positive communication",
        description:
          "Build stronger relationships through listening, understanding, encouragement and respectful communication.",
        topics: [
          "Listening to children",
          "Expressing feelings positively",
          "Building trust and connection"
        ]
      },
      fr: {
        title: "Communication positive",
        description:
          "Renforcez les relations grâce à l'écoute, la compréhension, l'encouragement et une communication respectueuse.",
        topics: [
          "Écouter les enfants",
          "Exprimer ses émotions positivement",
          "Construire la confiance et les liens"
        ]
      }
    },
    "child-development": {
      en: {
        title: "Child development",
        description:
          "Explore children's emotional, social, physical and cognitive development at different stages.",
        topics: [
          "Understanding child development",
          "Recognising children's emotions",
          "Supporting learning through play"
        ]
      },
      fr: {
        title: "Développement de l'enfant",
        description:
          "Découvrez le développement émotionnel, social, physique et cognitif des enfants à chaque étape.",
        topics: [
          "Comprendre le développement de l'enfant",
          "Reconnaître les émotions des enfants",
          "Soutenir l'apprentissage par le jeu"
        ]
      }
    },
    "family-wellbeing": {
      en: {
        title: "Family wellbeing",
        description:
          "Discover ways to build a safe, healthy and supportive family environment.",
        topics: [
          "Creating a supportive home",
          "Family relationships",
          "Healthy family routines"
        ]
      },
      fr: {
        title: "Bien-être familial",
        description:
          "Découvrez des moyens de créer un environnement familial sûr, sain et bienveillant.",
        topics: [
          "Créer un foyer bienveillant",
          "Les relations familiales",
          "Les habitudes familiales saines"
        ]
      }
    },
    "positive-discipline": {
      en: {
        title: "Positive discipline",
        description:
          "Learn respectful ways to guide behaviour, establish boundaries and encourage positive choices.",
        topics: [
          "Setting consistent boundaries",
          "Responding to challenging behaviour",
          "Encouraging positive choices"
        ]
      },
      fr: {
        title: "Discipline positive",
        description:
          "Apprenez à guider les comportements avec respect, à établir des limites et à encourager les bons choix.",
        topics: [
          "Établir des limites cohérentes",
          "Réagir aux comportements difficiles",
          "Encourager les choix positifs"
        ]
      }
    }
  };

  const copy = {
    en: {
      back: "Back to learning library",
      noticeTitle: "Learning resources are being prepared",
      notice:
        "Learning materials in this category will be uploaded and published by authorised ParentPulse237 facilitators. Once approved and published, they will appear here.",
      resources: "Learning resources",
      resourcesText: "Explore available materials in this category.",
      search: "Search learning materials...",
      all: "All formats",
      video: "Video",
      audio: "Audio",
      article: "Articles",
      emptyTitle: "Your learning resources will appear here",
      emptyText:
        "There are no published materials in this category yet. Please check back later as facilitators add new resources.",
      duration: "Learning time",
      coming: "Coming soon",
      quality: "Facilitator-reviewed learning",
      qualityText:
        "Published learning materials are managed through the platform's content review process.",
      noResults: "No resources match your search.",
      quiz: "Explore learning quizzes"
    },
    fr: {
      back: "Retour à la bibliothèque",
      noticeTitle: "Les ressources d'apprentissage sont en préparation",
      notice:
        "Les supports de cette catégorie seront ajoutés et publiés par les facilitateurs autorisés de ParentPulse237. Après validation et publication, ils apparaîtront ici.",
      resources: "Ressources d'apprentissage",
      resourcesText: "Découvrez les supports disponibles dans cette catégorie.",
      search: "Rechercher des ressources...",
      all: "Tous les formats",
      video: "Vidéo",
      audio: "Audio",
      article: "Articles",
      emptyTitle: "Vos ressources apparaîtront ici",
      emptyText:
        "Aucun contenu n'a encore été publié dans cette catégorie. Revenez plus tard pour découvrir les nouvelles ressources ajoutées par les facilitateurs.",
      duration: "Temps d'apprentissage",
      coming: "Bientôt disponible",
      quality: "Contenus validés par les facilitateurs",
      qualityText:
        "Les ressources publiées sont gérées à travers le processus de validation des contenus de la plateforme.",
      noResults: "Aucune ressource ne correspond à votre recherche.",
      quiz: "Découvrir les quiz"
    }
  };

  const t = copy[language] || copy.en;
  const selected = categoryData[category];
  const details = selected ? selected[fr ? "fr" : "en"] : null;

  const formats = [
    { id: "video", label: t.video, icon: Video },
    { id: "audio", label: t.audio, icon: Headphones },
    { id: "article", label: t.article, icon: FileText }
  ];

  // Future published resources can be loaded from Supabase here.
  const resources = [];

  const filteredResources = useMemo(() => {
    return resources.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFormat =
        format === "all" || item.content_type === format;

      return matchesSearch && matchesFormat;
    });
  }, [search, format]);

  if (!details) {
    return React.createElement(
      "main",
      { className: "pp-learning-page" },
      React.createElement(
        "div",
        { className: "pp-learning-container pp-not-found" },
        React.createElement("h1", null, "Category not found"),
        React.createElement(
          Link,
          { to: "/lessons", className: "pp-primary-btn" },
          t.back
        )
      )
    );
  }

  return React.createElement(
    "main",
    { className: "pp-learning-page" },

    React.createElement(
      "div",
      { className: "pp-learning-container" },

      React.createElement(
        Link,
        { to: "/lessons", className: "pp-back-link" },
        React.createElement(ArrowLeft, { size: 18 }),
        t.back
      ),

      React.createElement(
        "section",
        { className: "pp-category-hero" },
        React.createElement(
          "div",
          { className: "pp-category-hero-icon" },
          React.createElement(BookOpen, { size: 38 })
        ),
        React.createElement(
          "div",
          null,
          React.createElement("span", { className: "pp-eyebrow" }, "PARENTPULSE237"),
          React.createElement("h1", null, details.title),
          React.createElement("p", null, details.description)
        )
      ),

      React.createElement(
        "section",
        { className: "pp-facilitator-notice pp-category-notice" },
        React.createElement(
          "div",
          { className: "pp-notice-icon" },
          React.createElement(ShieldCheck, { size: 25 })
        ),
        React.createElement(
          "div",
          { className: "pp-notice-content" },
          React.createElement("h3", null, t.noticeTitle),
          React.createElement("p", null, t.notice)
        )
      ),

      React.createElement(
        "section",
        { className: "pp-resources-section" },

        React.createElement(
          "div",
          { className: "pp-section-heading" },
          React.createElement(
            "div",
            null,
            React.createElement("h2", null, t.resources),
            React.createElement("p", null, t.resourcesText)
          )
        ),

        React.createElement(
          "div",
          { className: "pp-resource-controls" },

          React.createElement(
            "div",
            { className: "pp-search-box" },
            React.createElement(Search, { size: 18 }),
            React.createElement("input", {
              type: "search",
              value: search,
              onChange: (event) => setSearch(event.target.value),
              placeholder: t.search
            })
          ),

          React.createElement(
            "select",
            {
              className: "pp-format-select",
              value: format,
              onChange: (event) => setFormat(event.target.value),
              "aria-label": t.all
            },
            React.createElement("option", { value: "all" }, t.all),
            ...formats.map((item) =>
              React.createElement(
                "option",
                { key: item.id, value: item.id },
                item.label
              )
            )
          )
        ),

        filteredResources.length > 0
          ? React.createElement(
              "div",
              { className: "pp-resource-grid" },
              ...filteredResources.map((item) =>
                React.createElement(
                  "article",
                  { className: "pp-resource-card", key: item.id },
                  React.createElement("h3", null, item.title),
                  React.createElement("p", null, item.description)
                )
              )
            )
          : React.createElement(
              "div",
              { className: "pp-empty-resources" },

              React.createElement(
                "div",
                { className: "pp-empty-icon" },
                React.createElement(Sparkles, { size: 32 })
              ),

              React.createElement("h3", null, t.emptyTitle),
              React.createElement("p", null, t.emptyText),

              React.createElement(
                "div",
                { className: "pp-upcoming-topics" },
                ...details.topics.map((topic, index) =>
                  React.createElement(
                    "div",
                    { className: "pp-topic-placeholder", key: index },
                    React.createElement(BookOpen, { size: 17 }),
                    React.createElement("span", null, topic)
                  )
                )
              )
            )
      ),

      React.createElement(
        "section",
        { className: "pp-category-footer" },
        React.createElement(
          "div",
          null,
          React.createElement("h3", null, t.quality),
          React.createElement("p", null, t.qualityText)
        ),
        React.createElement(
          Link,
          { to: "/lessons/quizzes", className: "pp-secondary-btn" },
          t.quiz
        )
      )
    )
  );
}

export default LessonCategory;
