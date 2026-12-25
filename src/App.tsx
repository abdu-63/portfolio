import { MotionConfig } from "framer-motion";
import { I18nProvider, useLang, t } from "./i18n";
import { ThemeProvider } from "./theme";
import { profile } from "./data/projects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Contact from "./components/Contact";

function Footer() {
  const { lang } = useLang();
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} {profile.fullName} · {profile.role[lang]}</div>
      <div>{t("Conçu avec React, TypeScript et Framer Motion", "Built with React, TypeScript and Framer Motion", lang)}</div>
    </footer>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <I18nProvider>
          <Navbar />
          <main>
            <Hero />
            <Services />
            <Projects />
            <Experience />
            <About />
            <Contact />
          </main>
          <Footer />
        </I18nProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
