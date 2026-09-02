import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

function Register() {
  const navigate = useNavigate();
  const { registerParent } = useAuth();
  const { language } = useLanguage();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const translations = {
    en: {
      title: "Start your parenting journey",
      description:
        "Create your ParentPulse237 account with your name and mobile number.",
      name: "Full name",
      phone: "Mobile number",
      namePlaceholder: "Enter your full name",
      phonePlaceholder: "+237 6XX XXX XXX",
      phoneHint:
        "Your mobile number helps us maintain your learning profile.",
      continue: "Create my account",
      creating: "Creating account...",
      secure: "No password required. Your account is securely managed.",
      required: "Please enter your name and mobile number."
    },

    fr: {
      title: "Commencez votre parcours parental",
      description:
        "Créez votre compte ParentPulse237 avec votre nom et votre numéro de téléphone.",
      name: "Nom complet",
      phone: "Numéro de téléphone",
      namePlaceholder: "Entrez votre nom complet",
      phonePlaceholder: "+237 6XX XXX XXX",
      phoneHint:
        "Votre numéro de téléphone nous aide à conserver votre profil d'apprentissage.",
      continue: "Créer mon compte",
      creating: "Création du compte...",
      secure:
        "Aucun mot de passe requis. Votre compte est géré de manière sécurisée.",
      required: "Veuillez entrer votre nom et votre numéro de téléphone."
    }
  };

  const t = translations[language];

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!fullName.trim() || !phone.trim()) {
      setError(t.required);
      return;
    }

    setLoading(true);

    const result = await registerParent(
      fullName,
      phone,
      language
    );

    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    navigate("/parent");
  }

  return React.createElement(
    "section",
    { className: "auth-page section" },

    React.createElement(
      "div",
      { className: "container auth-container" },

      React.createElement(
        "div",
        { className: "auth-card card" },

        React.createElement(
          "div",
          { className: "auth-header" },

          React.createElement(
            "div",
            { className: "auth-icon" },
            React.createElement(ShieldCheck, { size: 27 })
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
        ),

        React.createElement(
          "form",
          { onSubmit: handleSubmit },

          React.createElement(
            "label",
            { className: "form-label" },
            t.name
          ),

          React.createElement("input", {
            className: "form-input",
            type: "text",
            value: fullName,
            onChange: function (event) {
              setFullName(event.target.value);
            },
            placeholder: t.namePlaceholder,
            autoComplete: "name"
          }),

          React.createElement(
            "label",
            { className: "form-label" },
            t.phone
          ),

          React.createElement("input", {
            className: "form-input",
            type: "tel",
            value: phone,
            onChange: function (event) {
              setPhone(event.target.value);
            },
            placeholder: t.phonePlaceholder,
            autoComplete: "tel"
          }),

          React.createElement(
            "small",
            { className: "form-hint" },
            t.phoneHint
          ),

          error
            ? React.createElement(
                "div",
                {
                  className: "form-message error"
                },
                error
              )
            : null,

          React.createElement(
            "button",
            {
              className: "btn btn-primary auth-submit",
              type: "submit",
              disabled: loading
            },

            loading
              ? t.creating
              : t.continue,

            !loading
              ? React.createElement(ArrowRight, { size: 17 })
              : null
          )
        ),

        React.createElement(
          "div",
          { className: "auth-security" },

          React.createElement(
            ShieldCheck,
            { size: 17 }
          ),

          React.createElement(
            "span",
            null,
            t.secure
          )
        )
      )
    )
  );
}

export default Register;