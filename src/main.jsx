import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import("bootstrap/dist/js/bootstrap.bundle.min.js");
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles/react-fixes.css";
import "./styles/common.css";
import "./styles/home.css";
import "./styles/about.css";
import "./styles/practices.css";
import "./styles/contact.css";
import "./styles/responsive-production.css";
import "./styles/premium.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <SmoothScroll>
          <App />
        </SmoothScroll>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
