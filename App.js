import React from "react";
import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Router from "./router";

import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return React.createElement(
    LanguageProvider,
    null,

    React.createElement(
      AuthProvider,
      null,

      React.createElement(
        BrowserRouter,
        null,

        React.createElement(
          "div",
          { className: "app" },

          React.createElement(Navbar),

          React.createElement(
            "main",
            null,
            React.createElement(Router)
          ),

          React.createElement(Footer)
        )
      )
    )
  );
}

export default App;