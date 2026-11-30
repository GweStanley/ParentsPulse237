
import React, { useState } from "react";
import {
  BookOpen,
  ArrowRight,
  MessageCircle,
  Brain,
  Heart,
  Baby,
  Search,
  Sparkles,
  ShieldCheck,
  X,
  ChevronRight,
  Users
} from "lucide-react";

import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import "./Lessons.css";

const h = React.createElement;

const CHATBOT_URL =
  "https://gwe1virtually247.com/agent?site=parentpulse237";

function Lessons() {
  const { language } = useLanguage();

  const [search, setSearch] = useState("");
  const [showChat, setShowChat] = useState(false);

  const isFrench = language === "fr";

  // English and French translations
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
        categoriesText:
          "Choisissez un domaine pour découvrir les ressources disponibles.",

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

        chatTitle: "Votre assistant ParentPulse237",
        chatText:
          "Posez vos questions et découvrez des conseils pratiques sur la parentalité positive.",
        chatButton: "Discuter avec l'assistant",
        closeChat: "Fermer l'assistant",
        externalNote:
          "Notre assistant est fourni par un service externe et s'affiche ici dans ParentPulse237.",
        openExternal:
          "Ouvrir l'assistant dans un nouvel onglet",

        register: "Créer mon compte",
        registerTitle: "Accédez à votre parcours d'apprentissage",
        registerText:
          "Inscrivez-vous pour accéder aux leçons, activités et ressources proposées par ParentPulse237.",

        support: "Un espace d'apprentissage pour toute la famille",
        noResults:
          "Aucune catégorie ne correspond à votre recherche."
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
        categoriesText:
          "Choose a topic to discover the available learning resources.",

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

        chatTitle: "Your ParentPulse237 Assistant",
        chatText:
          "Ask questions and discover practical guidance on positive parenting.",
        chatButton: "Chat with the assistant",
        closeChat: "Close assistant",
        externalNote:
          "Our assistant is provided by an external service and is displayed here within ParentPulse237.",
        openExternal:
          "Open assistant in a new tab",

        register: "Create your account",
        registerTitle: "Start your learning journey",
        registerText:
          "Register to access lessons, activities and learning resources on ParentPulse237.",

        support: "A learning space for every family",
        noResults: "No categories match your search."
      };

  // Learning categories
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

  const filteredCategories = categories.filter((category) => {
    const term = search.trim().toLowerCase();

    if (!term) return true;

    return (
      category.title.toLowerCase().includes(term) ||
      category.description.toLowerCase().includes(term) ||
      category.id.toLowerCase().includes(term)
    );
  });

  // Toggle chatbot visibility
  const toggleChat = () => {
    setShowChat((previous) => !previous);
  };

  return h(
    "main",
    { className: "pp-learning-page" },

    h(
      "div",
      { className: "pp-learning-container" },

      // HERO SECTION
      h(
        "section",
        { className: "pp-learning-hero" },

        h(
          "div",
          { className: "pp-learning-hero-content" },

          h("span", { className: "pp-eyebrow" }, t.label),

          h("h1", null, t.title),

          h("p", null, t.description),

          h(
            "div",
            { className: "pp-hero-actions" },

            h(
              "a",
              {
                href: "#learning-categories",
                className: "pp-primary-btn"
              },
              h(BookOpen, { size: 18 }),
              t.categories,
              h(ArrowRight, { size: 17 })
            ),

            h(
              "button",
              {
                type: "button",
                className: "pp-secondary-btn",
                onClick: toggleChat,
                "aria-expanded": showChat,
                "aria-controls": "pp-chat-panel"
              },
              h(MessageCircle, { size: 18 }),
              showChat ? t.closeChat : t.chatButton
            )
          )
        ),

        h(
          "div",
          { className: "pp-learning-hero-art" },

          h(
            "div",
            { className: "pp-hero-art-circle" },
            h(Heart, {
              size: 65,
              strokeWidth: 1.4
            })
          ),

          h(
            "div",
            { className: "pp-hero-art-note" },
            h(Sparkles, { size: 17 }),
            t.support
          )
        )
      ),

      // CHATBOT PANEL
      showChat
        ? h(
            "section",
            {
              className: "pp-chat-section",
              id: "pp-chat-panel",
              "aria-label": t.chatTitle
            },

            h(
              "div",
              { className: "pp-chat-heading" },

              h(
                "div",
                null,
                h("h2", null, t.chatTitle),
                h("p", null, t.externalNote)
              ),

              h(
                "button",
                {
                  type: "button",
                  onClick: () => setShowChat(false),
                  className: "pp-chat-close",
                  "aria-label": t.closeChat
                },
                h(X, { size: 21 })
              )
            ),

            h("iframe", {
              src: CHATBOT_URL,
              title: "ParentPulse237 Parenting Assistant",
              className: "pp-chat-frame",
              loading: "lazy",
              allow: "clipboard-write",
              referrerPolicy: "strict-origin-when-cross-origin"
            }),

            h(
              "div",
              { className: "pp-chat-footer" },

              h(
                "a",
                {
                  href: CHATBOT_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "pp-chat-open-link"
                },
                t.openExternal,
                h(ArrowRight, { size: 16 })
              )
            )
          )
        : null,

      // WELCOME SECTION
      h(
        "section",
        { className: "pp-welcome-panel" },

        h(
          "div",
          { className: "pp-welcome-icon" },
          h(BookOpen, { size: 25 })
        ),

        h(
          "div",
          null,
          h("h2", null, t.welcome),
          h("p", null, t.welcomeText)
        )
      ),

      // CATEGORY SECTION
      h(
        "section",
        {
          className: "pp-category-section",
          id: "learning-categories"
        },

        h(
          "div",
          { className: "pp-section-heading" },

          h(
            "div",
            null,
            h("span", { className: "pp-eyebrow" }, t.label),
            h("h2", null, t.categories),
            h("p", null, t.categoriesText)
          ),

          h(
            "div",
            { className: "pp-search-box" },

            h(Search, { size: 19 }),

            h("input", {
              type: "search",
              value: search,
              onChange: (event) => setSearch(event.target.value),
              placeholder: t.search,
              "aria-label": t.search
            })
          )
        ),

        h(
          "div",
          { className: "pp-category-grid" },

          ...filteredCategories.map((category) => {
            const Icon = category.icon;

            return h(
              Link,
              {
                key: category.id,
                to: `/lessons/category/${category.id}`,
                className: "pp-category-card"
              },

              h(
                "div",
                { className: "pp-category-icon" },
                h(Icon, { size: 27 })
              ),

              h(
                "div",
                { className: "pp-category-card-content" },
                h("h3", null, category.title),
                h("p", null, category.description)
              ),

              h(
                "div",
                { className: "pp-category-link" },
                t.explore,
                h(ChevronRight, { size: 18 })
              )
            );
          })
        ),

        filteredCategories.length === 0
          ? h(
              "p",
              { className: "pp-no-results" },
              t.noResults
            )
          : null
      ),

      // FACILITATOR CONTENT NOTICE
      h(
        "section",
        { className: "pp-facilitator-notice" },

        h(
          "div",
          { className: "pp-notice-icon" },
          h(ShieldCheck, { size: 25 })
        ),

        h(
          "div",
          { className: "pp-notice-content" },
          h("h3", null, t.facilitator),
          h("p", null, t.facilitatorText)
        )
      ),

      // QUIZ SECTION
      h(
        "section",
        { className: "pp-quiz-banner" },

        h(
          "div",
          { className: "pp-quiz-icon" },
          h(Brain, { size: 32 })
        ),

        h(
          "div",
          { className: "pp-quiz-content" },
          h("h2", null, t.quizTitle),
          h("p", null, t.quizText)
        ),

        h(
          Link,
          {
            to: "/lessons/quizzes",
            className: "pp-quiz-btn"
          },
          t.quizzes,
          h(ArrowRight, { size: 17 })
        )
      ),

      // REGISTRATION SECTION
      h(
        "section",
        { className: "pp-registration-banner" },

        h(
          "div",
          null,
          h("h2", null, t.registerTitle),
          h("p", null, t.registerText)
        ),

        h(
          Link,
          {
            to: "/register",
            className: "pp-primary-btn"
          },
          t.register,
          h(ArrowRight, { size: 18 })
        )
      )
    ),

    // FLOATING CHAT BUTTON
    !showChat
      ? h(
          "button",
          {
            type: "button",
            className: "pp-floating-chat",
            onClick: toggleChat,
            "aria-label": t.chatButton
          },
          h(MessageCircle, { size: 21 }),
          t.chatButton
        )
      : null
  );
}

export default Lessons;
