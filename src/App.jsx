import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectGrid from "./components/ProjectGrid";
import Footer from "./components/Footer";
import SpinWinCaseStudy from "./pages/SpinWinCaseStudy";
import PointsRecoveryCaseStudy from "./pages/PointsRecoveryCaseStudy";
import DigitalMenuCaseStudy from "./pages/DigitalMenuCaseStudy";
import NarrativeBoxCaseStudy from "./pages/NarrativeBoxCaseStudy";
import AboutPage from "./pages/AboutPage";
import ResumePage from "./pages/ResumePage";

function App() {
  const path = window.location.pathname;
  const page =
    path === "/work/spin-win"
      ? "spin-win"
      : path === "/work/points-recovery"
        ? "points-recovery"
        : path === "/work/digital-menu"
          ? "digital-menu"
          : path === "/work/narrative-box"
            ? "narrative-box"
            : path === "/about"
              ? "about"
              : path === "/resume"
                ? "resume"
                : "home";

  return (
    <div className="relative bg-[#f6f2eb] text-[#1d1d1f] antialiased">
      <Navbar />
      <main id="top" className="relative mx-auto w-full max-w-6xl px-6 md:px-10">
        {page === "spin-win" ? (
          <SpinWinCaseStudy />
        ) : page === "points-recovery" ? (
          <PointsRecoveryCaseStudy />
        ) : page === "digital-menu" ? (
          <DigitalMenuCaseStudy />
        ) : page === "narrative-box" ? (
          <NarrativeBoxCaseStudy />
        ) : page === "about" ? (
          <AboutPage />
        ) : page === "resume" ? (
          <ResumePage />
        ) : (
          <>
            <Hero />
            <ProjectGrid />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
