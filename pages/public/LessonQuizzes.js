
import React from "react";
import {
  Brain,
  ClipboardCheck,
  ShieldCheck,
  ArrowLeft,
  BookOpen
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import "./Lessons.css";

function LessonQuizzes() {
  const { language } = useLanguage();
  const fr = language === "fr";

  const t = fr
    ? {
        title: "Quiz et activités",
        description:
          "Renforcez vos connaissances grâce à de courtes activités liées aux leçons de parentalité positive.",
        back: "Retour à la bibliothèque",
        noticeTitle: "Les quiz seront disponibles avec les leçons",
        notice:
          "Les facilitateurs ajouteront des quiz et des activités aux leçons publiées. Vous pourrez répondre aux questions, recevoir un retour et suivre votre progression.",
        emptyTitle: "Votre espace d'évaluation",
        emptyText:
          "Les quiz apparaîtront ici dès que les premières activités auront été publiées par les facilitateurs.",
        features: [
          "Questions à choix multiples",
          "Retour sur les réponses",
          "Activités liées aux leçons",
          "Suivi de la progression"
        ],
        library: "Parcourir les leçons"
      }
    : {
        title: "Quizzes and activities",
        description:
          "Strengthen your knowledge through short activities connected to positive parenting lessons.",
        back: "Back to learning library",
        noticeTitle: "Quizzes will be available with lessons",
        notice:
          "Facilitators will add quizzes and activities to published lessons. You will be able to answer questions, receive feedback and track your learning progress.",
        emptyTitle: "Your assessment space",
        emptyText:
          "Quizzes will appear here as soon as facilitators publish the first learning activities.",
        features: [
          "Multiple-choice questions",
          "Feedback on answers",
          "Activities linked to lessons",
          "Learning progress tracking"
        ],
        library: "Browse lessons"
      };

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
        { className: "pp-category-hero pp-quiz-page-hero" },
        React.createElement(
          "div",
          { className: "pp-category-hero-icon" },
          React.createElement(Brain, { size: 38 })
        ),
        React.createElement(
          "div",
          null,
          React.createElement("span", { className: "pp-eyebrow" }, "PARENTPULSE237"),
          React.createElement("h1", null, t.title),
          React.createElement("p", null, t.description)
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
        { className: "pp-empty-resources pp-quiz-empty" },

        React.createElement(
          "div",
          { className: "pp-empty-icon" },
          React.createElement(ClipboardCheck, { size: 34 })
        ),

        React.createElement("h2", null, t.emptyTitle),
        React.createElement("p", null, t.emptyText),

        React.createElement(
          "div",
          { className: "pp-quiz-features" },
          ...t.features.map((feature, index) =>
            React.createElement(
              "div",
              { className: "pp-quiz-feature", key: index },
              React.createElement(BookOpen, { size: 18 }),
              feature
            )
          )
        ),

        React.createElement(
          Link,
          { to: "/lessons", className: "pp-primary-btn" },
          t.library
        )
      )
    )
  );
}

export default LessonQuizzes;
