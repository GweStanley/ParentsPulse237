import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { useLanguage } from "../../context/LanguageContext";

function Highlights() {
  const [index, setIndex] = useState(0);
  const { t } = useLanguage();

  const highlights = [
    {
      title: t("learningHighlight"),
      text: t("learningHighlightText"),
      label: t("learning")
    },
    {
      title: t("accessibilityHighlight"),
      text: t("accessibilityHighlightText"),
      label: t("accessibility")
    },
    {
      title: t("impactHighlight"),
      text: t("impactHighlightText"),
      label: t("impact")
    }
  ];

  const previous = () => {
    setIndex(
      (index - 1 + highlights.length) % highlights.length
    );
  };

  const next = () => {
    setIndex(
      (index + 1) % highlights.length
    );
  };

  const item = highlights[index];

  return React.createElement(
    "section",
    {
      className: "section highlights-section"
    },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        SectionTitle,
        {
          label: t("highlights"),
          title: t("highlightTitle"),
          description: t("highlightText")
        }
      ),

      React.createElement(
        "div",
        { className: "highlight-carousel" },

        React.createElement(
          "div",
          { className: "highlight-content" },

          React.createElement(
            "span",
            { className: "highlight-label" },
            item.label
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
          )
        ),

        React.createElement(
          "div",
          { className: "carousel-controls" },

          React.createElement(
            "button",
            {
              onClick: previous,
              "aria-label": "Previous highlight"
            },
            React.createElement(
              ChevronLeft,
              { size: 20 }
            )
          ),

          React.createElement(
            "span",
            null,
            `${index + 1} / ${highlights.length}`
          ),

          React.createElement(
            "button",
            {
              onClick: next,
              "aria-label": "Next highlight"
            },
            React.createElement(
              ChevronRight,
              { size: 20 }
            )
          )
        )
      )
    )
  );
}

export default Highlights;