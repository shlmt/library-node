import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PrimeReactProvider } from "primereact/config";
import "@fontsource/suez-one/400.css";
import "@fontsource/assistant/400.css";
import "@fontsource/assistant/700.css";
import "primeicons/primeicons.css";
import "./styles.css";
import { App } from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PrimeReactProvider license={import.meta.env.VITE_PRIMEUI_LICENSE}>
      <App />
    </PrimeReactProvider>
  </StrictMode>,
);
