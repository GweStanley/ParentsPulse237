import React from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function Contact() {
  const { language } = useLanguage();

  const text = {
    en: {
      label: "CONTACT",
      title: "We're here to help",
      description:
        "Have a question about ParentPulse237, the learning programme or becoming a facilitator? Get in touch with us.",
      phone: "Phone",
      phoneValue: "+237 6XX XXX XXX",
      email: "Email",
      emailValue: "info@parentpulse237.org",
      location: "Location",
      locationValue: "Cameroon",
      whatsapp: "WhatsApp",
      whatsappText: "Contact us through WhatsApp",
      messageTitle: "Send us a message",
      name: "Your name",
      message: "Your message",
      namePlaceholder: "Enter your name",
      messagePlaceholder: "How can we help you?",
      send: "Send message"
    },
    fr: {
      label: "CONTACT",
      title: "Nous sommes là pour vous aider",
      description:
        "Vous avez une question sur ParentPulse237, le programme d'apprentissage ou le rôle de facilitateur ? Contactez-nous.",
      phone: "Téléphone",
      phoneValue: "+237 6XX XXX XXX",
      email: "Email",
      emailValue: "info@parentpulse237.org",
      location: "Localisation",
      locationValue: "Cameroun",
      whatsapp: "WhatsApp",
      whatsappText: "Contactez-nous sur WhatsApp",
      messageTitle: "Envoyez-nous un message",
      name: "Votre nom",
      message: "Votre message",
      namePlaceholder: "Entrez votre nom",
      messagePlaceholder: "Comment pouvons-nous vous aider ?",
      send: "Envoyer le message"
    }
  };

  const t = text[language];

  return React.createElement(
    "section",
    { className: "section contact-page" },

    React.createElement(
      "div",
      { className: "container" },

      React.createElement(
        "div",
        { className: "section-header" },

        React.createElement(
          "span",
          { className: "section-label" },
          t.label
        ),

        React.createElement(
          "h1",
          { className: "section-title" },
          t.title
        ),

        React.createElement(
          "p",
          { className: "section-description" },
          t.description
        )
      ),

      React.createElement(
        "div",
        { className: "contact-grid" },

        React.createElement(
          "div",
          { className: "contact-information" },

          React.createElement(
            "div",
            { className: "card contact-item" },
            React.createElement(Phone, { size: 23 }),
            React.createElement(
              "div",
              null,
              React.createElement("strong", null, t.phone),
              React.createElement("span", null, t.phoneValue)
            )
          ),

          React.createElement(
            "div",
            { className: "card contact-item" },
            React.createElement(Mail, { size: 23 }),
            React.createElement(
              "div",
              null,
              React.createElement("strong", null, t.email),
              React.createElement("span", null, t.emailValue)
            )
          ),

          React.createElement(
            "div",
            { className: "card contact-item" },
            React.createElement(MapPin, { size: 23 }),
            React.createElement(
              "div",
              null,
              React.createElement("strong", null, t.location),
              React.createElement("span", null, t.locationValue)
            )
          ),

          React.createElement(
            "div",
            { className: "card contact-item" },
            React.createElement(MessageCircle, { size: 23 }),
            React.createElement(
              "div",
              null,
              React.createElement("strong", null, t.whatsapp),
              React.createElement("span", null, t.whatsappText)
            )
          )
        ),

        React.createElement(
          "form",
          {
            className: "card contact-form",
            onSubmit: function (event) {
              event.preventDefault();
            }
          },

          React.createElement(
            "h2",
            null,
            t.messageTitle
          ),

          React.createElement(
            "label",
            { className: "form-label" },
            t.name
          ),

          React.createElement("input", {
            className: "form-input",
            type: "text",
            placeholder: t.namePlaceholder
          }),

          React.createElement(
            "label",
            { className: "form-label" },
            t.message
          ),

          React.createElement("textarea", {
            className: "form-textarea",
            placeholder: t.messagePlaceholder,
            rows: 6
          }),

          React.createElement(
            "button",
            {
              className: "btn btn-primary",
              type: "submit"
            },
            t.send
          )
        )
      )
    )
  );
}

export default Contact;