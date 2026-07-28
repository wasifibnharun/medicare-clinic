import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ErrorBoundary } from "./components/error/ErrorBoundary";
import { logError } from "./utils/logger";

// [REQ-12] Global error handling + logger utils/logger.js + main.jsx
window.onerror = (message, source, lineno, colno, error) => {
  logError("global.onerror", {
    message: error instanceof Error ? error.message : String(message),
    source,
    line: lineno,
    column: colno,
  });

  return false;
};

window.addEventListener("unhandledrejection", (event) => {
  logError("global.unhandledrejection", {
    message: event.reason instanceof Error ? event.reason.message : String(event.reason),
  });
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
