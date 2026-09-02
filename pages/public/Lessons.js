import React from "react";
import { BookOpen, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function Lessons() {
  const { language } = useLanguage();

  const text = {
    en: {
      label: "LEARNING LIBRARY",
      title: "Practical lessons for everyday parenting",
      description:
        "Explore practical parenting topics designed to help families build stronger, healthier relationships.",
      locked: "Register to access lessons",
      lockedText:
        "Create your free ParentPulse237 account to access the full learning library.",
      register: "Start learning",
      categories: "Learning categories",
      positive: "Positive communication",
      positiveText:
        "Build healthy communication and stronger connections with children.",
      child: "Child development",
      childText:
        "Understand children's needs, behaviour and stages of development.",
      wellbeing: "Family wellbeing",
      wellbeingText:
        "Practical approaches for creating supportive and healthy family environments."
    },
    fr: {
      label: "BIBLIOTHÈQUE D'APPRENTISSAGE",
      title: "Des leçons pratiques pour la parentalité quotidienne",
      description:
        "Découvrez des sujets pratiques pour aider les familles à construire des relations plus fortes et plus saines.",
      locked: "Inscrivez-vous pour accéder aux leçons",
      lockedText:
        "Créez votre compte ParentPulse237 gratuitement pour accéder à la bibliothèque complète.",
      register: "Commencer l'apprentissage",
      categories: "Catégories d'apprentissage",
      positive: "Communication positive",
      positiveText:
        "Développez une communication saine et des liens plus forts avec les enfants.",
      child: "Développement de l'enfant",
      childText:
        "Comprenez les besoins, le comportement et les étapes du développement des enfants.",
      wellbeing: "Bien-être familial",
      wellbeingText:
        "Des approches pratiques pour créer un environnement familial sain et bienveillant."
    }
  };

  const t = text[language];

  return React.createElement(
    "section",
    { className: "section lessons-page" },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        "div",
        { className: "section-header" },

        React.createElement(
          "span",
          { className: "section-label" },
          t.label
        ),

        React.createElement(
          "h1",
          { className: "section-title" },
          t.title
        ),

        React.createElement(
          "p",
          { className: "section-description" },
          t.description
        )
      ),

      React.createElement(
        "div",
        { className: "lesson-access-card card" },

        React.createElement(
          "div",
          { className: "lesson-access-icon" },
          React.createElement(Lock, { size: 28 })
        ),

        React.createElement(
          "div",
          null,

          React.createElement(
            "h2",
            null,
            t.locked
          ),

          React.createElement(
            "p",
            null,
            t.lockedText
          ),

          React.createElement(
            Link,
            {
              to: "/register",
              className: "btn btn-primary"
            },
            t.register,
            React.createElement(ArrowRight, { size: 17 })
          )
        )
      ),

      React.createElement(
        "div",
        { className: "section-header lesson-category-heading" },

        React.createElement(
          "h2",
          null,
          t.categories
        )
      ),

      React.createElement(
        "div",
        { className: "lesson-category-grid" },

        React.createElement(
          "div",
          { className: "card lesson-category-card" },

          React.createElement(
            "div",
            { className: "lesson-category-icon" },
            React.createElement(BookOpen, { size: 24 })
          ),

          React.createElement(
            "h3",
            null,
            t.positive
          ),

          React.createElement(
            "p",
            null,
            t.positiveText
          )
        ),

        React.createElement(
          "div",
          { className: "card lesson-category-card" },

          React.createElement(
            "div",
            { className: "lesson-category-icon" },
            React.createElement(BookOpen, { size: 24 })
          ),

          React.createElement(
            "h3",
            null,
            t.child
          ),

          React.createElement(
            "p",
            null,
            t.childText
          )
        ),

        React.createElement(
          "div",
          { className: "card lesson-category-card" },

          React.createElement(
            "div",
            { className: "lesson-category-icon" },
            React.createElement(BookOpen, { size: 24 })
          ),

          React.createElement(
            "h3",
            null,
            t.wellbeing
          ),

          React.createElement(
            "p",
            null,
            t.wellbeingText
          )
        )
      )
    )
  );
}

export default Lessons;