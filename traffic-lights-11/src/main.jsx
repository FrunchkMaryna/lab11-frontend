import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import { TrafficLightsProvider } from "./context/TrafficLightsContext.jsx";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <TrafficLightsProvider>
        <App />
      </TrafficLightsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
