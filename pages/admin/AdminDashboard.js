import React, { useState } from "react";
import {
  Users,
  BookOpen,
  UserCog,
  BarChart3,
  Settings,
  Megaphone,
  MessageSquare,
  Images,
  Building2,
  ArrowRight,
  ArrowLeft,
  SlidersHorizontal,
  Globe2,
  ShieldCheck
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import "../../styles/global.css";

function AdminDashboard() {
  const { language } = useLanguage();
  const [activeView, setActiveView] = useState("dashboard");

  const text = {
    en: {
      label: "ADMINISTRATION",
      title: "Super Admin Dashboard",
      description:
        "Manage facilitators, learning content, users and the ParentPulse237 platform.",

      parents: "Parents",
      facilitators: "Facilitators",
      lessons: "Lessons",
      analytics: "Analytics",

      management: "Platform Management",
      managementDescription:
        "Configure and manage the public-facing platform, communications and core platform settings.",

      managePlatform: "Manage Platform",
      managePlatformDescription:
        "Control platform settings, communities, announcements, highlights and testimonials.",

      open: "Open",
      backDashboard: "Back to Dashboard",

      siteSettings: "Site Settings",
      siteSettingsDescription:
        "Manage platform identity, contact information, language defaults and general settings.",

      communities: "Communities",
      communitiesDescription:
        "Create and manage parenting communities, groups and community information.",

      announcements: "Announcements",
      announcementsDescription:
        "Publish important notices, updates and messages for parents and facilitators.",

      highlights: "Highlights",
      highlightsDescription:
        "Manage featured content, campaigns, important resources and homepage highlights.",

      testimonials: "Testimonials",
      testimonialsDescription:
        "Manage parent stories, testimonials and social proof displayed on the platform.",

      platformConfiguration: "Platform Configuration",
      platformConfigurationDescription:
        "Core settings that control how ParentPulse237 operates across the platform.",

      generalSettings: "General Settings",
      languageSettings: "Language & Localization",
      platformAccess: "Platform Access",
      moderation: "Content & Moderation",

      generalSettingsDescription:
        "Platform name, description, contact details and public information.",
      languageSettingsDescription:
        "Configure English/French defaults and language presentation.",
      platformAccessDescription:
        "Manage access policies and platform-wide administrative controls.",
      moderationDescription:
        "Review and control content publishing and moderation workflows.",

      status: "Status",
      active: "Active",
      configured: "Configured",

      comingSoon: "Management interface",
      comingSoonDescription:
        "This module is ready to be connected to its corresponding Supabase management functions."
    },

    fr: {
      label: "ADMINISTRATION",
      title: "Tableau de bord Super Admin",
      description:
        "Gérez les facilitateurs, les contenus, les utilisateurs et la plateforme ParentPulse237.",

      parents: "Parents",
      facilitators: "Facilitateurs",
      lessons: "Leçons",
      analytics: "Analytique",

      management: "Gestion de la plateforme",
      managementDescription:
        "Configurez et gérez la plateforme publique, les communications et les paramètres principaux.",

      managePlatform: "Gérer la plateforme",
      managePlatformDescription:
        "Gérez les paramètres, communautés, annonces, éléments mis en avant et témoignages.",

      open: "Ouvrir",
      backDashboard: "Retour au tableau de bord",

      siteSettings: "Paramètres du site",
      siteSettingsDescription:
        "Gérez l'identité de la plateforme, les coordonnées, la langue et les paramètres généraux.",

      communities: "Communautés",
      communitiesDescription:
        "Créez et gérez les communautés, groupes et informations destinés aux parents.",

      announcements: "Annonces",
      announcementsDescription:
        "Publiez les avis importants, actualités et messages destinés aux parents et facilitateurs.",

      highlights: "Éléments mis en avant",
      highlightsDescription:
        "Gérez les contenus, campagnes, ressources et éléments importants affichés sur la plateforme.",

      testimonials: "Témoignages",
      testimonialsDescription:
        "Gérez les témoignages et expériences des parents affichés sur la plateforme.",

      platformConfiguration: "Configuration de la plateforme",
      platformConfigurationDescription:
        "Paramètres principaux qui contrôlent le fonctionnement de ParentPulse237.",

      generalSettings: "Paramètres généraux",
      languageSettings: "Langue et localisation",
      platformAccess: "Accès à la plateforme",
      moderation: "Contenu et modération",

      generalSettingsDescription:
        "Nom de la plateforme, description, coordonnées et informations publiques.",
      languageSettingsDescription:
        "Configurez les paramètres anglais/français et l'affichage des langues.",
      platformAccessDescription:
        "Gérez les politiques d'accès et les contrôles administratifs globaux.",
      moderationDescription:
        "Contrôlez la publication et la modération des contenus.",

      status: "Statut",
      active: "Actif",
      configured: "Configuré",

      comingSoon: "Interface de gestion",
      comingSoonDescription:
        "Ce module est prêt à être connecté à ses fonctions de gestion Supabase correspondantes."
    }
  };

  const t = text[language] || text.en;

  const platformModules = [
    {
      id: "settings",
      icon: Settings,
      title: t.siteSettings,
      description: t.siteSettingsDescription
    },
    {
      id: "communities",
      icon: Building2,
      title: t.communities,
      description: t.communitiesDescription
    },
    {
      id: "announcements",
      icon: Megaphone,
      title: t.announcements,
      description: t.announcementsDescription
    },
    {
      id: "highlights",
      icon: Images,
      title: t.highlights,
      description: t.highlightsDescription
    },
    {
      id: "testimonials",
      icon: MessageSquare,
      title: t.testimonials,
      description: t.testimonialsDescription
    }
  ];

  const configurationModules = [
    {
      icon: SlidersHorizontal,
      title: t.generalSettings,
      description: t.generalSettingsDescription
    },
    {
      icon: Globe2,
      title: t.languageSettings,
      description: t.languageSettingsDescription
    },
    {
      icon: ShieldCheck,
      title: t.platformAccess,
      description: t.platformAccessDescription
    },
    {
      icon: Settings,
      title: t.moderation,
      description: t.moderationDescription
    }
  ];

  if (activeView === "platform") {
    return React.createElement(
      "section",
      { className: "section dashboard-page admin-platform-page" },

      React.createElement(
        "div",
        { className: "container" },

        React.createElement(
          "div",
          { className: "admin-platform-header" },

          React.createElement(
            "button",
            {
              type: "button",
              className: "admin-platform-back",
              onClick: function () {
                setActiveView("dashboard");
              }
            },
            React.createElement(ArrowLeft, { size: 17 }),
            t.backDashboard
          ),

          React.createElement(
            "div",
            { className: "admin-platform-heading" },

            React.createElement(
              "span",
              { className: "section-label" },
              t.label
            ),

            React.createElement(
              "h1",
              null,
              t.management
            ),

            React.createElement(
              "p",
              null,
              t.managementDescription
            )
          )
        ),

        React.createElement(
          "div",
          { className: "admin-platform-section" },

          React.createElement(
            "div",
            { className: "admin-platform-section-header" },

            React.createElement(
              "div",
              null,

              React.createElement(
                "span",
                { className: "admin-platform-kicker" },
                "CONTENT & OPERATIONS"
              ),

              React.createElement(
                "h2",
                null,
                t.management
              )
            )
          ),

          React.createElement(
            "div",
            { className: "admin-platform-grid" },

            platformModules.map(function (module) {
              const Icon = module.icon;

              return React.createElement(
                "div",
                {
                  className: "admin-platform-card",
                  key: module.id
                },

                React.createElement(
                  "div",
                  { className: "admin-platform-card-icon" },
                  React.createElement(Icon, { size: 23 })
                ),

                React.createElement(
                  "div",
                  { className: "admin-platform-card-body" },

                  React.createElement(
                    "h3",
                    null,
                    module.title
                  ),

                  React.createElement(
                    "p",
                    null,
                    module.description
                  ),

                  React.createElement(
                    "button",
                    {
                      type: "button",
                      className: "admin-platform-card-action"
                    },
                    t.open,
                    React.createElement(ArrowRight, { size: 16 })
                  )
                )
              );
            })
          )
        ),

        React.createElement(
          "div",
          { className: "admin-platform-section" },

          React.createElement(
            "div",
            { className: "admin-platform-section-header" },

            React.createElement(
              "div",
              null,

              React.createElement(
                "span",
                { className: "admin-platform-kicker" },
                "SYSTEM"
              ),

              React.createElement(
                "h2",
                null,
                t.platformConfiguration
              ),

              React.createElement(
                "p",
                null,
                t.platformConfigurationDescription
              )
            )
          ),

          React.createElement(
            "div",
            { className: "admin-platform-config-grid" },

            configurationModules.map(function (module, index) {
              const Icon = module.icon;

              return React.createElement(
                "div",
                {
                  className: "admin-platform-config-card",
                  key: index
                },

                React.createElement(
                  "div",
                  { className: "admin-platform-config-icon" },
                  React.createElement(Icon, { size: 20 })
                ),

                React.createElement(
                  "div",
                  { className: "admin-platform-config-content" },

                  React.createElement(
                    "h3",
                    null,
                    module.title
                  ),

                  React.createElement(
                    "p",
                    null,
                    module.description
                  )
                ),

                React.createElement(
                  "span",
                  { className: "admin-platform-status" },
                  React.createElement("span", {
                    className: "admin-platform-status-dot"
                  }),
                  t.configured
                )
              );
            })
          )
        )
      )
    );
  }

  return React.createElement(
    "section",
    { className: "section dashboard-page admin-platform-page" },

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
        { className: "admin-platform-management-card" },

        React.createElement(
          "div",
          { className: "admin-platform-management-icon" },
          React.createElement(Settings, { size: 28 })
        ),

        React.createElement(
          "div",
          { className: "admin-platform-management-content" },

          React.createElement(
            "span",
            { className: "admin-platform-kicker" },
            "PLATFORM"
          ),

          React.createElement(
            "h2",
            null,
            t.management
          ),

          React.createElement(
            "p",
            null,
            t.managePlatformDescription
          )
        ),

        React.createElement(
          "button",
          {
            type: "button",
            className: "admin-platform-management-button",
            onClick: function () {
              setActiveView("platform");
            }
          },
          t.managePlatform,
          React.createElement(ArrowRight, { size: 18 })
        )
      )
    )
  );
}

export default AdminDashboard;