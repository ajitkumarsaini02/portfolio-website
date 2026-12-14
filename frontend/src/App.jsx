import React, { useState, useEffect } from "react";
import { LiveStatsProvider } from "./context/LiveStatsContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import { usePortfolioRouting } from "./hooks/usePortfolioRouting";
import { useAnalyticsTracker } from "./hooks/useAnalyticsTracker";
import Navbar from "./components/Portfolio/Navbar";
import Hero from "./components/Portfolio/Hero";
import About from "./components/Portfolio/About";
import Services from "./components/Portfolio/Services";
import Projects from "./components/Portfolio/Projects";
import Experience from "./components/Portfolio/Experience";
import Education from "./components/Portfolio/Education";
import Certifications from "./components/Portfolio/Certifications";
import Workflow from "./components/Portfolio/Workflow";
import Faq from "./components/Portfolio/Faq";
import Contact from "./components/Portfolio/Contact";
import Footer from "./components/Portfolio/Footer";
import Background3D from "./components/Portfolio/Background3D";
import CertificationsPage from "./pages/CertificationsPage";
import AdminDashboard from "./pages/AdminDashboard";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  const [bgTheme, setBgTheme] = useState(() => {
    const saved = localStorage.getItem("portfolio-bg-theme");
    return saved === "light" ? "light" : "dark";
  });
  const { isCertificatesPage, isAdminPage, isNotFound, navigateToHome } =
    usePortfolioRouting();

  useAnalyticsTracker();

  useEffect(() => {
    document.documentElement.setAttribute("data-bg-theme", bgTheme);
    document.documentElement.setAttribute("data-theme", bgTheme);
    localStorage.setItem("portfolio-bg-theme", bgTheme);
  }, [bgTheme]);

  const toggleTheme = () => {
    setBgTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <PortfolioProvider>
      <LiveStatsProvider>
        <div className="mp-app">
          <Background3D bgTheme={bgTheme} />
          {isAdminPage ? (
            <>
              <AdminDashboard
                onBackToHome={navigateToHome}
                bgTheme={bgTheme}
                onToggleTheme={toggleTheme}
              />
              <Footer />
            </>
          ) : isCertificatesPage ? (
            <>
              <CertificationsPage
                theme={bgTheme === "light" ? "light" : "dark"}
                toggleTheme={toggleTheme}
                onBackToHome={navigateToHome}
              />
              <Footer />
            </>
          ) : isNotFound ? (
            <>
              <NotFoundPage onBackToHome={navigateToHome} />
              <Footer />
            </>
          ) : (
            <>
              <Navbar bgTheme={bgTheme} onCycleTheme={toggleTheme} />
              <main>
                <Hero />
                <About />
                <Services />
                <Projects />
                <Experience />
                <Education />
                <Certifications />
                <Workflow />
                <Faq />
                <Contact />
              </main>
              <Footer />
            </>
          )}
        </div>
      </LiveStatsProvider>
    </PortfolioProvider>
  );
};

export { App };
export default App;
