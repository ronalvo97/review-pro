import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const preloadRecoveryKey = "kunstrike-vite-preload-recovery";

window.addEventListener("vite:preloadError", (event) => {
  try {
    const lastRecovery = Number(sessionStorage.getItem(preloadRecoveryKey));
    if (!lastRecovery || Date.now() - lastRecovery > 30_000) {
      sessionStorage.setItem(preloadRecoveryKey, String(Date.now()));
      event.preventDefault();
      window.location.reload();
    }
  } catch {
    // Let the import error reach the scene fallback when session storage is unavailable.
  }
});

createRoot(document.getElementById("root")!).render(<App />);
