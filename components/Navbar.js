import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  GraduationCap,
  ShieldCheck
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  const {
    language,
    setLanguage,
    t
  } = useLanguage();

  const closeMenu = () => {
    setOpen(false);
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  return React.createElement(
    "header",
    { className: "navbar" },

    React.createElement(
      "div",
      { className: "container navbar-inner" },

      /* BRAND */
      React.createElement(
        Link,
        {
          to: "/",
          className: "brand",
          onClick: closeMenu
        },

        React.createElement("img", {
          src: logo,
          alt: "ParentPulse237",
          className: "brand-logo"
        }),

        React.createElement(
          "div",
          { className: "brand-copy" },

          React.createElement(
            "strong",
            null,
            "ParentPulse",
            React.createElement(
              "span",
              {
                className:
                  "brand-number"
              },

              React.createElement(
                "span",
                null,
                "2"
              ),

              React.createElement(
                "span",
                null,
                "3"
              ),

              React.createElement(
                "span",
                null,
                "7"
              )
            )
          ),

          React.createElement(
            "span",
            {
              className:
                "brand-tagline"
            },
            t(
              "Positive parenting for every family"
            ) ||
              "Positive parenting for every family"
          )
        )
      ),

      /* MOBILE MENU BUTTON */
      React.createElement(
        "button",
        {
          className:
            "mobile-menu-button",
          onClick: () =>
            setOpen(!open),
          "aria-label":
            "Toggle navigation",
          "aria-expanded":
            open,
          type: "button"
        },

        open
          ? React.createElement(
              X,
              { size: 24 }
            )
          : React.createElement(
              Menu,
              { size: 24 }
            )
      ),

      /* NAVIGATION */
      React.createElement(
        "nav",
        {
          className:
            `nav-links${open ? " open" : ""}`
        },

        /* PUBLIC LINKS */

        React.createElement(
          Link,
          {
            to: "/",
            onClick: closeMenu
          },
          t("home")
        ),

        React.createElement(
          Link,
          {
            to: "/about",
            onClick: closeMenu
          },
          t("about")
        ),

        React.createElement(
          Link,
          {
            to: "/lessons",
            onClick: closeMenu
          },
          t("lessons")
        ),

        React.createElement(
          Link,
          {
            to: "/contact",
            onClick: closeMenu
          },
          t("contact")
        ),

        /* LANGUAGE */

        React.createElement(
          "div",
          {
            className:
              "language-switcher"
          },

          React.createElement(
            "button",
            {
              className:
                language === "en"
                  ? "language-active"
                  : "",
              onClick: () =>
                changeLanguage(
                  "en"
                ),
              type: "button"
            },
            "EN"
          ),

          React.createElement(
            "span",
            null,
            "/"
          ),

          React.createElement(
            "button",
            {
              className:
                language === "fr"
                  ? "language-active"
                  : "",
              onClick: () =>
                changeLanguage(
                  "fr"
                ),
              type: "button"
            },
            "FR"
          )
        ),

        /* STAFF ACCESS */

        React.createElement(
          "div",
          {
            className:
              "staff-nav-group"
          },

          React.createElement(
            "span",
            {
              className:
                "staff-nav-label"
            },
            "STAFF"
          ),

          React.createElement(
            Link,
            {
              to: "/facilitator",
              className:
                "staff-nav-link facilitator-nav-link",
              onClick:
                closeMenu
            },

            React.createElement(
              GraduationCap,
              {
                size: 16
              }
            ),

            React.createElement(
              "span",
              null,
              "Facilitator Password later"
            )
          ),

          React.createElement(
            Link,
            {
              to: "/admin",
              className:
                "staff-nav-link admin-link",
              onClick:
                closeMenu
            },

            React.createElement(
              ShieldCheck,
              {
                size: 16
              }
            ),

            React.createElement(
              "span",
              null,
              t("Super Admin Password Later")
            ),

            React.createElement(
              ArrowRight,
              {
                size: 15
              }
            )
          )
        )
      )
    )
  );
}

export default Navbar;