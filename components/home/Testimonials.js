import React from "react";
import { Quote } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { useLanguage } from "../../context/LanguageContext";

function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      quote:
        t("communityText"),
      name: "ParentPulse237 Community",
      role: "Positive parenting"
    },
    {
      quote:
        "Learning should be accessible regardless of where a parent lives or what device they use.",
      name: "ParentPulse237",
      role: "Our learning vision"
    },
    {
      quote:
        "Small changes in everyday parenting can create meaningful differences for children.",
      name: "ParentPulse237",
      role: "Our mission"
    }
  ];

  return React.createElement(
    "section",
    {
      className: "section testimonials-section"
    },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        SectionTitle,
        {
          label: t("voices"),
          title: t("communityBelieves"),
          description: t("communityText"),
          centered: true
        }
      ),

      React.createElement(
        "div",
        { className: "testimonial-grid" },

        ...testimonials.map(
          (item, index) =>
            React.createElement(
              "article",
              {
                className: "testimonial-card",
                key: index
              },

              React.createElement(
                "div",
                {
                  className: "quote-icon"
                },
                React.createElement(
                  Quote,
                  { size: 20 }
                )
              ),

              React.createElement(
                "p",
                null,
                item.quote
              ),

              React.createElement(
                "strong",
                null,
                item.name
              ),

              React.createElement(
                "span",
                null,
                item.role
              )
            )
        )
      )
    )
  );
}

export default Testimonials;