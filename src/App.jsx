import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

/* CORE */
import Home from "./pages/Home";
import Wrestlers from "./pages/Wrestlers";
import WrestlerProfile from "./pages/WrestlerProfile";
import Compare from "./pages/Compare";
import VsArena from "./pages/VsArena";

/* GM MODE */
import GMSetup from "./gm/GMSetup";
import GMDraft from "./gm/GMDraft";
import GMWeek from "./gm/GMWeek"; // 🔥 THIS WAS MISSING

export default function App() {
  return (
    <div className="bg-bgMain min-h-screen text-white">
      <Navbar />

      <Routes>
        {/* CORE */}
        <Route path="/" element={<Home />} />
        <Route path="/wrestlers" element={<Wrestlers />} />
        <Route path="/wrestler/:slug" element={<WrestlerProfile />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/vs/:a/:b" element={<VsArena />} />

        {/* GM MODE */}
        <Route path="/gm/setup" element={<GMSetup />} />
        <Route path="/gm/draft" element={<GMDraft />} />
        <Route path="/gm/week" element={<GMWeek />} />
      </Routes>
    </div>
  );
}
  