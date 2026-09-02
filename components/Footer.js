import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return React.createElement(
    "footer",
    { className: "footer" },

    React.createElement(
      "div",
      { className: "container footer-grid" },

      React.createElement(
        "div",
        null,

        React.createElement(
          "h3",
          null,
          "ParentPulse237"
        ),

        React.createElement(
          "p",
          null,
          t("footerDescription")
        )
      ),

      React.createElement(
        "div",
        null,

        React.createElement(
          "h4",
          null,
          t("explore")
        ),

        React.createElement(
          Link,
          { to: "/about" },
          t("about")
        ),

        React.createElement(
          Link,
          { to: "/lessons" },
          t("lessons")
        ),

        React.createElement(
          Link,
          { to: "/contact" },
          t("contact")
        )
      ),

      React.createElement(
        "div",
        null,

        React.createElement(
          "h4",
          null,
          t("learningFooter")
        ),

        React.createElement(
          "p",
          null,
          t("video")
        ),

        React.createElement(
          "p",
          null,
          t("audio")
        ),

        React.createElement(
          "p",
          null,
          t("articles")
        )
      )
    ),

    React.createElement(
      "div",
      {
        className: "container footer-bottom"
      },

      React.createElement(
        "span",
        null,
        "© 2026 ParentPulse237. All rights reserved."
      ),

      React.createElement(
        "span",
        null,
        t("footerBottom")
      )
    )
  );
}

export default Footer;