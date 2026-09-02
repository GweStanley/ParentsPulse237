import React from "react";

function SectionTitle({
  label,
  title,
  description,
  centered = false
}) {
  return React.createElement(
    "div",
    {
      className: `section-header${centered ? " centered" : ""}`
    },
    label &&
      React.createElement(
        "span",
        { className: "section-label" },
        label
      ),
    React.createElement(
      "h2",
      { className: "section-title" },
      title
    ),
    description &&
      React.createElement(
        "p",
        { className: "section-description" },
        description
      )
  );
}

export default SectionTitle;