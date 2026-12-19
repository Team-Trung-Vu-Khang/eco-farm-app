import { QueryClientProvider } from "@tanstack/react-query";
import L from "leaflet";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { queryClient } from "./shared/config/query-client";

// Tắt mặc định thanh copyright/attribution của Leaflet trên toàn bộ bản đồ.
L.Map.mergeOptions({ attributionControl: false });

window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
