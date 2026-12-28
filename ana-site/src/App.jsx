import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home/Home";
import Chapter from "./pages/Chapter";
import { chapters } from "./chapters";
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {chapters.map((c) => (
          <Route
            path={c.path}
            key={c.path}
            element={<Chapter key={c.path} chapter={c} />}
          />
        ))}
      </Routes>
    </>
  );
}
