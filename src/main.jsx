import React from "react";
import { createRoot } from "react-dom/client";
import { Store } from "./Context/Store";
import { Portal } from "./Context/Portal";
import App from "./App";
import "./Styles/global.css";
createRoot(document.getElementById("root")).render(
  <Portal>
    <Store>
      <App />
    </Store>
  </Portal>,
);
