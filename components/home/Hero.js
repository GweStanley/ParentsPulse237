import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle, Heart, BookOpen, Users } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import heroImage from "../../assets/images/hero.png";

function Hero() {
  const { language } = useLanguage();

  const content =
    language === "fr"
      ? {
          eyebrow: "PARENTALITÉ POSITIVE",
          title: "Grandir ensemble. Élever avec confiance.",
          description:
            "Des ressources simples, accessibles et pratiques pour aider chaque parent à mieux accompagner son enfant.",
          primary: "Commencer à apprendre",
          secondary: "Découvrir les leçons",
          stat1: "Apprentissage pratique",
          stat2: "Ressources accessibles",
          stat3: "Pour chaque famille"
        }
      : {
          eyebrow: "POSITIVE PARENTING",
          title: "Growing together. Parenting with confidence.",
          description:
            "Simple, accessible and practical resources to help every parent better support their child's growth and development.",
          primary: "Start Learning",
          secondary: "Explore Lessons",
          stat1: "Practical learning",
          stat2: "Accessible resources",
          stat3: "For every family"
        };

  return React.createElement(
    "section",
    { className: "hero" },

    React.createElement(
      "div",
      { className: "container hero-grid" },

      React.createElement(
        "div",
        { className: "hero-content" },

        React.createElement(
          "div",
          { className: "hero-eyebrow" },

          React.createElement(Heart, {
            size: 16,
            strokeWidth: 2.5
          }),

          React.createElement(
            "span",
            null,
            content.eyebrow
          )
        ),

        React.createElement(
          "h1",
          null,
          content.title
        ),

        React.createElement(
          "p",
          { className: "hero-description" },
          content.description
        ),

        React.createElement(
          "div",
          { className: "hero-actions" },

          React.createElement(
            Link,
            {
              to: "/register",
              className: "btn btn-primary"
            },

            content.primary,

            React.createElement(ArrowRight, {
              size: 18
            })
          ),

          React.createElement(
            Link,
            {
              to: "/lessons",
              className: "btn btn-secondary"
            },

            React.createElement(PlayCircle, {
              size: 18
            }),

            content.secondary
          )
        ),

        React.createElement(
          "div",
          { className: "hero-features" },

          React.createElement(
            "div",
            { className: "hero-feature" },

            React.createElement(
              "span",
              { className: "hero-feature-icon" },
              React.createElement(BookOpen, {
                size: 18
              })
            ),

            React.createElement(
              "span",
              null,
              content.stat1
            )
          ),

          React.createElement(
            "div",
            { className: "hero-feature" },

            React.createElement(
              "span",
              { className: "hero-feature-icon" },
              React.createElement(Users, {
                size: 18
              })
            ),

            React.createElement(
              "span",
              null,
              content.stat2
            )
          ),

          React.createElement(
            "div",
            { className: "hero-feature" },

            React.createElement(
              "span",
              { className: "hero-feature-icon" },
              React.createElement(Heart, {
                size: 18
              })
            ),

            React.createElement(
              "span",
              null,
              content.stat3
            )
          )
        )
      ),

      React.createElement(
        "div",
        { className: "hero-visual" },

        React.createElement(
          "div",
          { className: "hero-image-wrap" },

          React.createElement("img", {
            src: heroImage,
            alt: "",
            className: "hero-image"
          }),

          React.createElement(
            "div",
            

            React.createElement(
              "span",
              { className: "hero-card-icon" },
              React.createElement(Heart, {
                size: 18
              })
            ),

            React.createElement(
              "div",
              null,

              React.createElement(
                "strong",
                null,
                language === "fr"
                  ? "Chaque étape compte"
                  : "Every step matters"
              ),

              React.createElement(
                "span",
                null,
                language === "fr"
                  ? "Apprendre en famille"
                  : "Learning together"
              )
            )
          ),

          React.createElement(
            "div",
            { className: "hero-floating-card hero-card-bottom" },

            

            React.createElement(
              "div",
              null,

              React.createElement(
                "strong",
                null,
                language === "fr"
                  ? "Apprentissage continu"
                  : "Continuous learning"
              ),

              React.createElement(
                "span",
                null,
                language === "fr"
                  ? "À votre rythme"
                  : "At your own pace"
              )
            )
          )
        )
      )
    )
  );
}

export default Hero;