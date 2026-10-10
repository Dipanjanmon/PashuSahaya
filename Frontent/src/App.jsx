import Landing from "./pages/Landing.jsx";

// Single-page app: the full desktop + mobile UI lives inside Landing.jsx.
// Landing switches between the two views based on the viewport size.
export default function App() {
  return <Landing />;
}