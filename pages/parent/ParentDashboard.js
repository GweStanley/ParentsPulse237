import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  LogOut,
  ArrowRight,
  UserRound
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

function ParentDashboard() {
  const { profile, logout } = useAuth();
  const { language } = useLanguage();

  const translations = {
    en: {
      welcome: "Welcome back",
      subtitle:
        "Continue building positive parenting skills.",
      continueLearning: "Continue Learning",
      completed: "Completed lessons",
      progress: "Learning progress",
      learningTime: "Learning time",
      browse: "Browse lessons",
      start: "Start learning",
      empty:
        "Your learning journey starts here. Explore our lessons and choose a topic that matters to your family.",
      profile: "Parent profile",
      phone: "Mobile number",
      logout: "Sign out"
    },

    fr: {
      welcome: "Bon retour",
      subtitle:
        "Continuez à développer vos compétences en parentalité positive.",
      continueLearning: "Continuer l'apprentissage",
      completed: "Leçons terminées",
      progress: "Progression",
      learningTime: "Temps d'apprentissage",
      browse: "Parcourir les leçons",
      start: "Commencer",
      empty:
        "Votre parcours d'apprentissage commence ici. Explorez nos leçons et choisissez un sujet important pour votre famille.",
      profile: "Profil du parent",
      phone: "Numéro de téléphone",
      logout: "Se déconnecter"
    }
  };

  const t = translations[language];

  const name = profile?.full_name || "Parent";
  const phone = profile?.phone_number || "—";

  async function handleLogout() {
    await logout();
  }

  return React.createElement(
    "section",
    { className: "dashboard-page section" },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        "div",
        { className: "dashboard-header" },

        React.createElement(
          "div",
          null,

          React.createElement(
            "span",
            { className: "section-label" },
            "ParentPulse237"
          ),

          React.createElement(
            "h1",
            null,
            t.welcome + ", " + name
          ),

          React.createElement(
            "p",
            null,
            t.subtitle
          )
        ),

        React.createElement(
          "button",
          {
            className: "btn btn-secondary",
            type: "button",
            onClick: handleLogout
          },

          React.createElement(
            LogOut,
            { size: 17 }
          ),

          t.logout
        )
      ),

      React.createElement(
        "div",
        { className: "dashboard-profile card" },

        React.createElement(
          "div",
          { className: "dashboard-profile-icon" },
          React.createElement(UserRound, { size: 22 })
        ),

        React.createElement(
          "div",
          null,

          React.createElement(
            "strong",
            null,
            name
          ),

          React.createElement(
            "span",
            null,
            phone
          )
        )
      ),

      React.createElement(
        "div",
        { className: "dashboard-stats" },

        React.createElement(
          "div",
          { className: "dashboard-stat card" },

          React.createElement(
            BookOpen,
            { size: 24 }
          ),

          React.createElement(
            "div",
            null,

            React.createElement(
              "strong",
              null,
              "0"
            ),

            React.createElement(
              "span",
              null,
              t.completed
            )
          )
        ),

        React.createElement(
          "div",
          { className: "dashboard-stat card" },

          React.createElement(
            CheckCircle2,
            { size: 24 }
          ),

          React.createElement(
            "div",
            null,

            React.createElement(
              "strong",
              null,
              "0%"
            ),

            React.createElement(
              "span",
              null,
              t.progress
            )
          )
        ),

        React.createElement(
          "div",
          { className: "dashboard-stat card" },

          React.createElement(
            Clock3,
            { size: 24 }
          ),

          React.createElement(
            "div",
            null,

            React.createElement(
              "strong",
              null,
              "0 min"
            ),

            React.createElement(
              "span",
              null,
              t.learningTime
            )
          )
        )
      ),

      React.createElement(
        "div",
        { className: "dashboard-section" },

        React.createElement(
          "div",
          { className: "dashboard-section-heading" },

          React.createElement(
            "div",
            null,

            React.createElement(
              "h2",
              null,
              t.continueLearning
            ),

            React.createElement(
              "p",
              null,
              t.empty
            )
          ),

          React.createElement(
            Link,
            {
              to: "/lessons",
              className: "btn btn-primary"
            },

            t.browse,

            React.createElement(
              ArrowRight,
              { size: 17 }
            )
          )
        ),

        React.createElement(
          "div",
          { className: "empty-learning card" },

          React.createElement(
            BookOpen,
            { size: 42 }
          ),

          React.createElement(
            "h3",
            null,
            t.start
          ),

          React.createElement(
            "p",
            null,
            t.empty
          ),

          React.createElement(
            Link,
            {
              to: "/lessons",
              className: "btn btn-primary"
            },
            t.browse
          )
        )
      )
    )
  );
}

export default ParentDashboard;