import React, { useState, useEffect } from "react";
import { LiveStatsProvider } from "./context/LiveStatsContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import { usePortfolioRouting } from "./hooks/usePortfolioRouting";
import { useAnalyticsTracker } from "./hooks/useAnalyticsTracker";
import MinimalNavbar from "./components/Minimal/MinimalNavbar";
import MinimalHero from "./components/Minimal/MinimalHero";
import MinimalAbout from "./components/Minimal/MinimalAbout";
import MinimalServices from "./components/Minimal/MinimalServices";
import MinimalProjects from "./components/Minimal/MinimalProjects";
import MinimalExperience from "./components/Minimal/MinimalExperience";
import MinimalCertifications from "./components/Minimal/MinimalCertifications";
import MinimalWorkflow from "./components/Minimal/MinimalWorkflow";
import MinimalFaq from "./components/Minimal/MinimalFaq";
import MinimalContact from "./components/Minimal/MinimalContact";
import MinimalFooter from "./components/Minimal/MinimalFooter";
import CertificationsPage from "./pages/CertificationsPage";
import AdminDashboard from "./pages/AdminDashboard";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  const [bgTheme, setBgTheme] = useState(() => {
    const saved = localStorage.getItem("portfolio-bg-theme");
    return saved === "light" ? "light" : "dark";
  });
  const { isCertificatesPage, isAdminPage, isNotFound, navigateToHome } = usePortfolioRouting();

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
        {isAdminPage ? (
          <>
            <AdminDashboard onBackToHome={navigateToHome} bgTheme={bgTheme} onToggleTheme={toggleTheme} />
            <MinimalFooter />
          </>
        ) : isCertificatesPage ? (
          <>
            <CertificationsPage
              theme={bgTheme === "light" ? "light" : "dark"}
              toggleTheme={toggleTheme}
              onBackToHome={navigateToHome}
            />
            <MinimalFooter />
          </>
        ) : isNotFound ? (
          <>
            <NotFoundPage onBackToHome={navigateToHome} />
            <MinimalFooter />
          </>
        ) : (
          <>
            <MinimalNavbar bgTheme={bgTheme} onCycleTheme={toggleTheme} />
            <main>
              <MinimalHero />
              <MinimalAbout />
              <MinimalServices />
              <MinimalProjects />
              <MinimalExperience />
              <MinimalCertifications />
              <MinimalWorkflow />
              <MinimalFaq />
              <MinimalContact />
            </main>
            <MinimalFooter />
          </>
        )}
      </div>
    </LiveStatsProvider>
    </PortfolioProvider>
  );
};

export { App };
export default App;
