
import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Lock,
  ArrowRight,
  MessageCircle,
  Brain,
  Heart,
  Users,
  Baby,
  Search,
  Sparkles,
  PlayCircle,
  ShieldCheck,
  X,
  Headphones,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import "./Lessons.css";

// Replace this with your actual external chatbot URL.
const CHATBOT_URL = "https://gwe1virtually247.com/agent?site=parentpulse237";
function Lessons() {
  const { language } = useLanguage();
  const [search, setSearch] = useState("");
  const [showChat, setShowChat] = useState(false);

  const isFrench = language === "fr";

  const t = isFrench
    ? {
        label: "ESPACE D'APPRENTISSAGE",
        title: "Grandir ensemble, apprendre à mieux accompagner",
        description:
          "Des ressources pratiques pour accompagner le développement de vos enfants, renforcer les liens familiaux et construire un environnement bienveillant.",
        welcome: "Bienvenue dans votre espace d'apprentissage",
        welcomeText:
          "Découvrez des conseils, des activités et des ressources conçus pour accompagner votre parcours parental.",
        search: "Rechercher un sujet...",
        categories: "Explorer les catégories",
        categoriesText: "Choisissez un domaine pour découvrir les ressources disponibles.",
        positive: "Communication positive",
        positiveText:
          "Écouter, dialoguer et construire des relations de confiance avec les enfants.",
        child: "Développement de l'enfant",
        childText:
          "Mieux comprendre les besoins, les émotions et les étapes de développement.",
        wellbeing: "Bien-être familial",
        wellbeingText:
          "Créer un environnement familial sûr, équilibré et bienveillant.",
        discipline: "Discipline positive",
        disciplineText:
          "Accompagner les comportements avec respect, limites et encouragement.",
        explore: "Explorer les ressources",
        facilitator: "Contenus accompagnés par nos facilitateurs",
        facilitatorText:
          "Les leçons, vidéos, audios et autres ressources seront ajoutés et actualisés par les facilitateurs ParentPulse237. Revenez régulièrement pour découvrir les nouveaux contenus.",
        quizTitle: "Testez ce que vous avez appris",
        quizText:
          "Les quiz et activités vous aideront à renforcer vos connaissances après chaque leçon.",
        quizzes: "Découvrir les quiz",
        chatTitle: "Besoin d'un conseil parental ?",
        chatText:
          "Accédez à notre assistant conversationnel pour poser vos questions et explorer des conseils pratiques.",
        chatButton: "Discuter avec l'assistant",
        closeChat: "Fermer l'assistant",
        register: "Créer mon compte gratuit",
        registerTitle: "Accédez à votre parcours d'apprentissage",
        registerText:
          "Inscrivez-vous pour accéder aux leçons, activités et ressources proposées par ParentPulse237.",
        support: "Un espace d'apprentissage pour toute la famille",
        supportText:
          "Apprenez à votre rythme. Les ressources sont organisées pour faciliter votre progression.",
        noResults: "Aucune catégorie ne correspond à votre recherche.",
        externalNote:
          "L'assistant est fourni par un service externe et s'affiche ici dans ParentPulse237."
      }
    : {
        label: "LEARNING HUB",
        title: "Growing together through positive parenting",
        description:
          "Explore practical resources to support your child's development, strengthen family relationships and build a caring home environment.",
        welcome: "Welcome to your learning space",
        welcomeText:
          "Discover practical guidance, activities and resources designed to support your parenting journey.",
        search: "Search for a topic...",
        categories: "Explore learning categories",
        categoriesText: "Choose a topic to discover the available learning resources.",
        positive: "Positive communication",
        positiveText:
          "Listen, communicate and build trusting relationships with children.",
        child: "Child development",
        childText:
          "Understand children's needs, emotions and developmental stages.",
        wellbeing: "Family wellbeing",
        wellbeingText:
          "Create a safe, balanced and supportive family environment.",
        discipline: "Positive discipline",
        disciplineText:
          "Guide behaviour through respect, boundaries and encouragement.",
        explore: "Explore resources",
        facilitator: "Learning content supported by facilitators",
        facilitatorText:
          "Lessons, videos, audio materials and other resources will be uploaded and updated by ParentPulse237 facilitators. Check back regularly for new learning materials.",
        quizTitle: "Check what you have learned",
        quizText:
          "Quizzes and activities will help reinforce your knowledge after each lesson.",
        quizzes: "Explore quizzes",
        chatTitle: "Need parenting guidance?",
        chatText:
          "Use our conversational assistant to ask questions and explore practical parenting guidance.",
        chatButton: "Chat with the assistant",
        closeChat: "Close assistant",
        register: "Create your free account",
        registerTitle: "Start your learning journey",
        registerText:
          "Register to access lessons, activities and learning resources on ParentPulse237.",
        support: "A learning space for every family",
        supportText:
          "Learn at your own pace. Resources are organised to support your progress.",
        noResults: "No categories match your search.",
        externalNote:
          "The assistant is provided by an external service and is displayed here within ParentPulse237."
      };

  const categories = [
    {
      id: "communication",
      icon: MessageCircle,
      title: t.positive,
      description: t.positiveText
    },
    {
      id: "child-development",
      icon: Baby,
      title: t.child,
      description: t.childText
    },
    {
      id: "family-wellbeing",
      icon: Heart,
      title: t.wellbeing,
      description: t.wellbeingText
    },
    {
      id: "positive-discipline",
      icon: Users,
      title: t.discipline,
      description: t.disciplineText
    }
  ];

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return categories;

    return categories.filter((category) =>
      `${category.title} ${category.description}`
        .toLowerCase()
        .includes(term)
    );
  }, [search, language]);

  return React.createElement(
    "main",
    { className: "pp-learning-page" },

    React.createElement(
      "div",
      { className: "pp-learning-container" },

      // Hero section
      React.createElement(
        "section",
        { className: "pp-learning-hero" },

        React.createElement(
          "div",
          { className: "pp-learning-hero-content" },

          React.createElement("span", { className: "pp-eyebrow" }, t.label),

          React.createElement("h1", null, t.title),

          React.createElement("p", null, t.description),

          React.createElement(
            "div",
            { className: "pp-hero-actions" },

            React.createElement(
              "a",
              { href: "#learning-categories", className: "pp-primary-btn" },
              React.createElement(BookOpen, { size: 18 }),
              t.categories,
              React.createElement(ArrowRight, { size: 17 })
            ),

            React.createElement(
              "button",
              {
                type: "button",
                className: "pp-secondary-btn",
                onClick: () => setShowChat(!showChat)
              },
              React.createElement(MessageCircle, { size: 18 }),
              t.chatButton
            )
          )
        ),

        React.createElement(
          "div",
          { className: "pp-learning-hero-art" },
          React.createElement(
            "div",
            { className: "pp-hero-art-circle" },
            React.createElement(Heart, { size: 65, strokeWidth: 1.4 })
          ),
          React.createElement(
            "div",
            { className: "pp-hero-art-note" },
            React.createElement(Sparkles, { size: 17 }),
            t.support
          )
        )
      ),

      // Welcome message
      React.createElement(
        "section",
        { className: "pp-welcome-panel" },
        React.createElement(
          "div",
          { className: "pp-welcome-icon" },
          React.createElement(BookOpen, { size: 25 })
        ),
        React.createElement(
          "div",
          null,
          React.createElement("h2", null, t.welcome),
          React.createElement("p", null, t.welcomeText)
        )
      ),

      // Category section
      React.createElement(
        "section",
        {
          className: "pp-category-section",
          id: "learning-categories"
        },

        React.createElement(
          "div",
          { className: "pp-section-heading" },
          React.createElement(
            "div",
            null,
            React.createElement("span", { className: "pp-eyebrow" }, t.label),
            React.createElement("h2", null, t.categories),
            React.createElement("p", null, t.categoriesText)
          ),

          React.createElement(
            "div",
            { className: "pp-search-box" },
            React.createElement(Search, { size: 19 }),
            React.createElement("input", {
              type: "search",
              value: search,
              onChange: (event) => setSearch(event.target.value),
              placeholder: t.search,
              "aria-label": t.search
            })
          )
        ),

        React.createElement(
          "div",
          { className: "pp-category-grid" },

          ...filteredCategories.map((category) => {
            const Icon = category.icon;

            return React.createElement(
              Link,
              {
                key: category.id,
                to: `/lessons/category/${category.id}`,
                className: "pp-category-card"
              },

              React.createElement(
                "div",
                { className: "pp-category-icon" },
                React.createElement(Icon, { size: 27 })
              ),

              React.createElement(
                "div",
                { className: "pp-category-card-content" },
                React.createElement("h3", null, category.title),
                React.createElement("p", null, category.description)
              ),

              React.createElement(
                "div",
                { className: "pp-category-link" },
                t.explore,
                React.createElement(ChevronRight, { size: 18 })
              )
            );
          })
        ),

        filteredCategories.length === 0
          ? React.createElement(
              "p",
              { className: "pp-no-results" },
              t.noResults
            )
          : null
      ),

      // Facilitator content notice
      React.createElement(
        "section",
        { className: "pp-facilitator-notice" },

        React.createElement(
          "div",
          { className: "pp-notice-icon" },
          React.createElement(ShieldCheck, { size: 25 })
        ),

        React.createElement(
          "div",
          { className: "pp-notice-content" },
          React.createElement("h3", null, t.facilitator),
          React.createElement("p", null, t.facilitatorText)
        )
      ),

      // Quiz section
      React.createElement(
        "section",
        { className: "pp-quiz-banner" },

        React.createElement(
          "div",
          { className: "pp-quiz-icon" },
          React.createElement(Brain, { size: 32 })
        ),

        React.createElement(
          "div",
          { className: "pp-quiz-content" },
          React.createElement("h2", null, t.quizTitle),
          React.createElement("p", null, t.quizText)
        ),

        React.createElement(
          Link,
          { to: "/lessons/quizzes", className: "pp-quiz-btn" },
          t.quizzes,
          React.createElement(ArrowRight, { size: 17 })
        )
      ),

      // Chatbot section
      showChat
        ? React.createElement(
            "section",
            { className: "pp-chat-section" },

            React.createElement(
              "div",
              { className: "pp-chat-heading" },
              React.createElement(
                "div",
                null,
                React.createElement("h2", null, t.chatTitle),
                React.createElement("p", null, t.externalNote)
              ),

              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => setShowChat(false),
                  className: "pp-chat-close",
                  "aria-label": t.closeChat
                },
                React.createElement(X, { size: 21 })
              )
            ),

            React.createElement("iframe", {
              src: CHATBOT_URL,
              title: "ParentPulse237 Parenting Assistant",
              className: "pp-chat-frame",
              loading: "lazy",
              allow: "clipboard-write"
            })
          )
        : React.createElement(
            "button",
            {
              type: "button",
              className: "pp-floating-chat",
              onClick: () => setShowChat(true)
            },
            React.createElement(MessageCircle, { size: 21 }),
            t.chatButton
          ),

      // Registration call to action
      React.createElement(
        "section",
        { className: "pp-registration-banner" },

        React.createElement(
          "div",
          null,
          React.createElement("h2", null, t.registerTitle),
          React.createElement("p", null, t.registerText)
        ),

        React.createElement(
          Link,
          { to: "/register", className: "pp-primary-btn" },
          t.register,
          React.createElement(ArrowRight, { size: 18 })
        )
      )
    )
  );
}

export default Lessons;
