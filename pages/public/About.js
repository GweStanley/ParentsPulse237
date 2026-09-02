import React from "react";
import { Heart, Users, BookOpen, Accessibility } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { language } = useLanguage();

  const text = {
    en: {
      label: "ABOUT PARENTPULSE237",
      title: "Supporting parents. Strengthening families.",
      intro:
        "ParentPulse237 is a digital positive parenting platform designed to make practical parenting knowledge accessible to families through simple, inclusive and flexible learning.",
      missionTitle: "Our mission",
      mission:
        "We want every parent and caregiver to have access to practical knowledge that can help children grow in safe, supportive and positive environments.",
      accessibility: "Accessible learning",
      accessibilityText:
        "Learning resources are designed for different literacy levels, languages and access conditions.",
      community: "Community support",
      communityText:
        "Facilitators help parents access learning, receive support and provide feedback.",
      practical: "Practical lessons",
      practicalText:
        "Short lessons, audio, video, articles and activities make learning easier to apply at home.",
      inclusive: "Designed for everyone",
      inclusiveText:
        "The platform considers different communities, connectivity conditions and learning needs."
    },
    fr: {
      label: "À PROPOS DE PARENTPULSE237",
      title: "Accompagner les parents. Renforcer les familles.",
      intro:
        "ParentPulse237 est une plateforme numérique de parentalité positive conçue pour rendre les connaissances pratiques accessibles aux familles grâce à un apprentissage simple, inclusif et flexible.",
      missionTitle: "Notre mission",
      mission:
        "Nous voulons que chaque parent et chaque personne responsable d'un enfant puisse accéder à des connaissances pratiques favorisant un environnement sûr, bienveillant et positif.",
      accessibility: "Apprentissage accessible",
      accessibilityText:
        "Les ressources sont conçues pour différents niveaux d'alphabétisation, langues et conditions d'accès.",
      community: "Soutien communautaire",
      communityText:
        "Les facilitateurs aident les parents à accéder aux apprentissages, recevoir du soutien et donner leur avis.",
      practical: "Leçons pratiques",
      practicalText:
        "Les leçons courtes, l'audio, la vidéo, les articles et les activités facilitent l'application à la maison.",
      inclusive: "Conçu pour tous",
      inclusiveText:
        "La plateforme tient compte des différentes communautés, conditions de connectivité et besoins d'apprentissage."
    }
  };

  const t = text[language];

  return React.createElement(
    "section",
    { className: "section about-page" },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        "div",
        { className: "section-header about-header" },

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
          t.intro
        )
      ),

      React.createElement(
        "div",
        { className: "about-mission card" },

        React.createElement(
          "div",
          { className: "about-mission-icon" },
          React.createElement(Heart, { size: 28 })
        ),

        React.createElement(
          "div",
          null,

          React.createElement(
            "h2",
            null,
            t.missionTitle
          ),

          React.createElement(
            "p",
            null,
            t.mission
          )
        )
      ),

      React.createElement(
        "div",
        { className: "about-grid" },

        React.createElement(
          "div",
          { className: "card about-feature" },

          React.createElement(
            "div",
            { className: "about-feature-icon" },
            React.createElement(Accessibility, { size: 25 })
          ),

          React.createElement(
            "h3",
            null,
            t.accessibility
          ),

          React.createElement(
            "p",
            null,
            t.accessibilityText
          )
        ),

        React.createElement(
          "div",
          { className: "card about-feature" },

          React.createElement(
            "div",
            { className: "about-feature-icon" },
            React.createElement(Users, { size: 25 })
          ),

          React.createElement(
            "h3",
            null,
            t.community
          ),

          React.createElement(
            "p",
            null,
            t.communityText
          )
        ),

        React.createElement(
          "div",
          { className: "card about-feature" },

          React.createElement(
            "div",
            { className: "about-feature-icon" },
            React.createElement(BookOpen, { size: 25 })
          ),

          React.createElement(
            "h3",
            null,
            t.practical
          ),

          React.createElement(
            "p",
            null,
            t.practicalText
          )
        ),

        React.createElement(
          "div",
          { className: "card about-feature" },

          React.createElement(
            "div",
            { className: "about-feature-icon" },
            React.createElement(Heart, { size: 25 })
          ),

          React.createElement(
            "h3",
            null,
            t.inclusive
          ),

          React.createElement(
            "p",
            null,
            t.inclusiveText
          )
        )
      )
    )
  );
}

export default About;