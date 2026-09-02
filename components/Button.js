import React from "react";

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  href,
  disabled = false
}) {
  const className = `btn btn-${variant}`;

  if (href) {
    return React.createElement(
      "a",
      {
        href,
        className
      },
      children
    );
  }

  return React.createElement(
    "button",
    {
      type,
      className,
      onClick,
      disabled
    },
    children
  );
}

export default Button;