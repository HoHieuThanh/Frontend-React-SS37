import "./index.css";
import { Provider } from "react-redux";
import App from "./App.tsx";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { store } from "./stores/store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
