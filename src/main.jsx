import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// HashRouter (URLs look like /#/projects) instead of BrowserRouter:
// GitHub Pages is static hosting and can't rewrite unknown paths back to
// index.html, so a direct link or refresh on /projects would 404 with
// BrowserRouter. HashRouter avoids that entirely — works on any static host
// with zero server config. Switch to BrowserRouter only if you deploy
// somewhere that supports SPA rewrites (Vercel/Netlify do this automatically).
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
