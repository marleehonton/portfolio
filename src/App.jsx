import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ResumePage from "./pages/ResumePage";
import SpinWinCaseStudy from "./pages/SpinWinCaseStudy";
import PointsRecoveryCaseStudy from "./pages/PointsRecoveryCaseStudy";
import DigitalMenuCaseStudy from "./pages/DigitalMenuCaseStudy";
import NarrativeBoxCaseStudy from "./pages/NarrativeBoxCaseStudy";
import LeadershipPage from "./pages/LeadershipPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="leadership" element={<LeadershipPage />} />
          <Route path="resume" element={<ResumePage />} />
          <Route path="work/spin-win" element={<SpinWinCaseStudy />} />
          <Route path="work/points-recovery" element={<PointsRecoveryCaseStudy />} />
          <Route path="work/digital-menu" element={<DigitalMenuCaseStudy />} />
          <Route path="work/narrative-box" element={<NarrativeBoxCaseStudy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
