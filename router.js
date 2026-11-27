
import React from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Lessons from "./pages/public/Lessons";
import LessonCategory from "./pages/public/LessonCategory";
import LessonQuizzes from "./pages/public/LessonQuizzes";
import Contact from "./pages/public/Contact";
import Register from "./pages/public/Register";

import ParentDashboard from "./pages/parent/ParentDashboard";
import LessonViewer from "./pages/parent/LessonViewer";

import FacilitatorDashboard from "./pages/facilitator/FacilitatorDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import { useAuth } from "./context/AuthContext";

function ProtectedRoute({
  children,
  roles = []
}) {
  const {
    loading,
    isAuthenticated,
    role
  } = useAuth();

  if (loading) {
    return React.createElement(
      "div",
      { className: "page-loading" },
      "Loading..."
    );
  }

  if (!isAuthenticated) {
    return React.createElement(
      Navigate,
      {
        to: "/register",
        replace: true
      }
    );
  }

  if (
    roles.length > 0 &&
    !roles.includes(role)
  ) {
    if (role === "super_admin") {
      return React.createElement(
        Navigate,
        {
          to: "/admin",
          replace: true
        }
      );
    }

    if (role === "facilitator") {
      return React.createElement(
        Navigate,
        {
          to: "/facilitator",
          replace: true
        }
      );
    }

    return React.createElement(
      Navigate,
      {
        to: "/parent",
        replace: true
      }
    );
  }

  return children;
}

function Router() {
  return React.createElement(
    Routes,
    null,

    // PUBLIC ROUTES

    React.createElement(Route, {
      path: "/",
      element: React.createElement(Home)
    }),

    React.createElement(Route, {
      path: "/about",
      element: React.createElement(About)
    }),

    React.createElement(Route, {
      path: "/lessons",
      element: React.createElement(Lessons)
    }),

    React.createElement(Route, {
      path: "/lessons/category/:category",
      element: React.createElement(LessonCategory)
    }),

    React.createElement(Route, {
      path: "/lessons/quizzes",
      element: React.createElement(LessonQuizzes)
    }),

    React.createElement(Route, {
      path: "/contact",
      element: React.createElement(Contact)
    }),

    React.createElement(Route, {
      path: "/register",
      element: React.createElement(Register)
    }),

    // PARENT ROUTES

    React.createElement(Route, {
      path: "/parent",
      element: React.createElement(
        ProtectedRoute,
        {
          roles: ["parent"]
        },
        React.createElement(ParentDashboard)
      )
    }),

    React.createElement(Route, {
      path: "/parent/lesson/:id",
      element: React.createElement(
        ProtectedRoute,
        {
          roles: ["parent"]
        },
        React.createElement(LessonViewer)
      )
    }),

    // FACILITATOR ROUTE

    React.createElement(Route, {
      path: "/facilitator",
      element: React.createElement(
        FacilitatorDashboard
      )
    }),

    // ADMIN ROUTE

    React.createElement(Route, {
      path: "/admin",
      element: React.createElement(
        AdminDashboard
      )
    }),

    // FALLBACK ROUTE

    React.createElement(Route, {
      path: "*",
      element: React.createElement(
        Navigate,
        {
          to: "/",
          replace: true
        }
      )
    })
  );
}

export default Router;
