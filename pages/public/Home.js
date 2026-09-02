import React from "react";

import Hero from "../../components/home/Hero";
import Highlights from "../../components/home/Highlights";
import Announcements from "../../components/home/Announcements";
import Testimonials from "../../components/home/Testimonials";
import SectionTitle from "../../components/SectionTitle";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function Home() {
  const { language } = useLanguage();

  return React.createElement(
    React.Fragment,
    null,

    React.createElement(Hero),

    React.createElement(Highlights),

    React.createElement(Announcements),

    React.createElement(
      "section",
      { className: "home-about section" },

      React.createElement(
        "div",
        { className: "container home-about-grid" },

        React.createElement(
          "div",
          { className: "home-about-content" },

          React.createElement(SectionTitle, {
            eyebrow:
              language === "fr"
                ? "NOTRE APPROCHE"
                : "OUR APPROACH",
            title:
              language === "fr"
                ? "Des outils simples pour une parentalité plus confiante."
                : "Simple tools for more confident parenting."
          }),

          React.createElement(
            "p",
            null,
            language === "fr"
              ? "ParentPulse237 rend les connaissances et les ressources de parentalité positive plus accessibles aux familles, quel que soit leur niveau de connexion ou leur expérience numérique."
              : "ParentPulse237 makes positive parenting knowledge and resources more accessible to families, regardless of their level of connectivity or digital experience."
          ),

          React.createElement(
            Link,
            {
              to: "/about",
              className: "text-link"
            },

            language === "fr"
              ? "En savoir plus"
              : "Learn more",

            React.createElement(ArrowRight, {
              size: 17
            })
          )
        )
      )
    ),

    React.createElement(Testimonials)
  );
}

export default Home;