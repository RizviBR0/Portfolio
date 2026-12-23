import { useEffect } from "react";
import { HeroSection } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AboutSection } from "./components/AboutSection";
import { DesignArchive } from "./components/DesignArchive";
import { WritingSection } from "./components/WritingSection";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ProjectCaseStudy } from "./components/ProjectCaseStudy";
import { projects } from "./data/projectsData";

const path = window.location.pathname.replace(/(?:\/index\.html)?\/*$/, "") || "/";

function Content() {
  if (path === "/") {
    return (
      <>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <DesignArchive />
        <WritingSection />
      </>
    );
  }

  const project = projects.find(({ slug }) => path === `/projects/${slug}`);
  if (project) return <ProjectCaseStudy project={project} />;

  return (
    <>
      <Navbar />
      <section className="not-found">
        <h1>Page <em>not found.</em></h1>
        <a href="/" className="ink-button">Back home</a>
      </section>
    </>
  );
}

export default function App() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="page" id="top">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <main id="main-content" tabIndex={-1}>
        <Content />
      </main>
      <Footer />
    </div>
  );
}
