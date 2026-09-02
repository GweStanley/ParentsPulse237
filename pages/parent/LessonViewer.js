import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function LessonViewer() {
  const { language } = useLanguage();

  const text = {
    en: {
      back: "Back to lessons",
      title: "Lesson",
      description:
        "The lesson content will appear here once lessons are connected to Supabase.",
      materials: "Learning materials",
      video: "Video",
      article: "Article",
      audio: "Audio",
      quiz: "Quiz"
    },
    fr: {
      back: "Retour aux leçons",
      title: "Leçon",
      description:
        "Le contenu de la leçon apparaîtra ici lorsque les leçons seront connectées à Supabase.",
      materials: "Ressources d'apprentissage",
      video: "Vidéo",
      article: "Article",
      audio: "Audio",
      quiz: "Quiz"
    }
  };

  const t = text[language];

  return React.createElement(
    "section",
    { className: "section lesson-viewer-page" },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        Link,
        {
          to: "/lessons",
          className: "back-link"
        },
        React.createElement(ArrowLeft, { size: 17 }),
        t.back
      ),

      React.createElement(
        "div",
        { className: "lesson-viewer-header" },

        React.createElement(
          "div",
          { className: "lesson-viewer-icon" },
          React.createElement(BookOpen, { size: 30 })
        ),

        React.createElement(
          "h1",
          null,
          t.title
        ),

        React.createElement(
          "p",
          null,
          t.description
        )
      ),

      React.createElement(
        "div",
        { className: "lesson-materials" },

        [t.video, t.article, t.audio, t.quiz].map(function (item) {
          return React.createElement(
            "div",
            {
              className: "card lesson-material-placeholder",
              key: item
            },

            React.createElement(
              "h3",
              null,
              item
            )
          );
        })
      )
    )
  );
}

export default LessonViewer;