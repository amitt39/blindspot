import { Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import PublicLayout from "./layouts/PublicLayout";
import Analyse from "./pages/Analyse";
import AnalyseLayout from "./layouts/AnalyseLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>

      <Route element={<AnalyseLayout />}>
        <Route path="/analyse" element={<Analyse />} />
      </Route>

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
