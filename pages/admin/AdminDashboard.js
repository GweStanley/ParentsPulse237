import React from "react";
import {
  Users,
  BookOpen,
  UserCog,
  BarChart3
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function AdminDashboard() {
  const { language } = useLanguage();

  const text = {
    en: {
      label: "ADMINISTRATION",
      title: "Super Admin Dashboard",
      description:
        "Manage facilitators, learning content, users and platform activity.",
      parents: "Parents",
      facilitators: "Facilitators",
      lessons: "Lessons",
      analytics: "Analytics",
      management: "Platform management",
      empty:
        "Administration modules will be connected to Supabase in the next development stage."
    },
    fr: {
      label: "ADMINISTRATION",
      title: "Tableau de bord Super Admin",
      description:
        "Gérez les facilitateurs, les contenus, les utilisateurs et l'activité de la plateforme.",
      parents: "Parents",
      facilitators: "Facilitateurs",
      lessons: "Leçons",
      analytics: "Analytique",
      management: "Gestion de la plateforme",
      empty:
        "Les modules d'administration seront connectés à Supabase lors de la prochaine étape."
    }
  };

  const t = text[language];

  return React.createElement(
    "section",
    { className: "section dashboard-page" },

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
            t.label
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
        )
      ),

      React.createElement(
        "div",
        { className: "dashboard-stats" },

        React.createElement(
          "div",
          { className: "dashboard-stat card" },
          React.createElement(Users, { size: 24 }),
          React.createElement(
            "div",
            null,
            React.createElement("strong", null, "0"),
            React.createElement("span", null, t.parents)
          )
        ),

        React.createElement(
          "div",
          { className: "dashboard-stat card" },
          React.createElement(UserCog, { size: 24 }),
          React.createElement(
            "div",
            null,
            React.createElement("strong", null, "0"),
            React.createElement("span", null, t.facilitators)
          )
        ),

        React.createElement(
          "div",
          { className: "dashboard-stat card" },
          React.createElement(BookOpen, { size: 24 }),
          React.createElement(
            "div",
            null,
            React.createElement("strong", null, "0"),
            React.createElement("span", null, t.lessons)
          )
        ),

        React.createElement(
          "div",
          { className: "dashboard-stat card" },
          React.createElement(BarChart3, { size: 24 }),
          React.createElement(
            "div",
            null,
            React.createElement("strong", null, "0"),
            React.createElement("span", null, t.analytics)
          )
        )
      ),

      React.createElement(
        "div",
        { className: "card empty-learning" },

        React.createElement(
          "h2",
          null,
          t.management
        ),

        React.createElement(
          "p",
          null,
          t.empty
        )
      )
    )
  );
}

export default AdminDashboard;