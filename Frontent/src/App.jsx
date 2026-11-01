import { useEffect, useState } from "react";
import Landing from "./pages/Landing.jsx";
import Citizen from "./pages/dashboard/Citizen.jsx";
import Veterinary from "./pages/dashboard/Veterinary.jsx";
import Engions from "./pages/dashboard/Engions.jsx";
import Government from "./pages/dashboard/Government.jsx";

// Single-page app shell lives inside Landing.jsx:
// landing fills the page (desktop/mobile by viewport) with the login shell
// in a centered inner container — same page, no separate route.
//
// Hash routes for the merged, responsive dashboards:
//   http://localhost:5173/#citizen    -> Citizen dashboard (mobile/desktop by viewport)
//   http://localhost:5173/#veterinary -> Veterinary dashboard (mobile/desktop by viewport)
//   http://localhost:5173/#engions    -> Rescue operations dashboard (mobile/desktop by viewport)
//   http://localhost:5173/#government -> Government operations dashboard (mobile/desktop by viewport)
//   otherwise                         -> Landing
function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHashRoute();
  if (hash === "#citizen") return <Citizen />;
  if (hash === "#veterinary") return <Veterinary />;
  if (hash === "#engions") return <Engions />;
  if (hash === "#government") return <Government />;
  return <Landing />;
}
