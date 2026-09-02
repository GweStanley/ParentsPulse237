import React from "react";
import { Bell, ArrowRight } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { useLanguage } from "../../context/LanguageContext";

function Announcements() {
  const { t } = useLanguage();

  const announcements = [
    {
      date: "September 2026",
      title: t("welcomeTitle"),
      text: t("welcomeText")
    },
    {
      date: t("learning"),
      title: t("newLessons"),
      text: t("newLessonsText")
    }
  ];

  return React.createElement(
    "section",
    {
      className: "section announcements-section"
    },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        SectionTitle,
        {
          label: t("whatsHappening"),
          title: t("latestAnnouncements"),
          description: t("announcementText")
        }
      ),

      React.createElement(
        "div",
        { className: "announcement-list" },

        ...announcements.map(
          (item, index) =>
            React.createElement(
              "article",
              {
                className: "announcement-card",
                key: index
              },

              React.createElement(
                "div",
                {
                  className: "announcement-icon"
                },
                React.createElement(
                  Bell,
                  { size: 21 }
                )
              ),

              React.createElement(
                "div",
                null,

                React.createElement(
                  "span",
                  {
                    className: "announcement-date"
                  },
                  item.date
                ),

                React.createElement(
                  "h3",
                  null,
                  item.title
                ),

                React.createElement(
                  "p",
                  null,
                  item.text
                ),

                React.createElement(
                  "a",
                  { href: "/announcements" },

                  t("readMore"),

                  React.createElement(
                    ArrowRight,
                    { size: 16 }
                  )
                )
              )
            )
        )
      )
    )
  );
}

export default Announcements;