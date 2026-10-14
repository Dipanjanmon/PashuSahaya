import Landing from "./pages/Landing.jsx";

// Single-page app shell lives inside Landing.jsx:
// landing fills the page (desktop/mobile by viewport) with the login shell
// in a centered inner container — same page, no separate route.
export default function App() {
  return <Landing />;
}