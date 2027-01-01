import { useState, useEffect } from "react";
import { Navigation } from "./components/navigation";
import { Header } from "./components/header";
import { ArchitectureStage } from "./components/ArchitectureStage";
import { Features } from "./components/features";
import { About } from "./components/about";
import { ExperienceSkills } from "./components/ExperienceSkills";
import { Services } from "./components/services";
import { Gallery } from "./components/gallery";
import { Contact } from "./components/contact";
import { AiAssistant } from "./components/AiAssistant";
import { VerticalScrollNav } from "./components/VerticalScrollNav";
import JsonData from "./data/data.json";
import SmoothScroll from "smooth-scroll";
import "./App.css";
import "./styles/ai-theme.css";

export const scroll = new SmoothScroll('a[href*="#"]', {
  speed: 800,
  speedAsDuration: true,
});

const App = () => {
  const [landingPageData, setLandingPageData] = useState({});
  const [aiOpen, setAiOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setLandingPageData(JsonData);
  }, []);

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      const heroRatio = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      document.documentElement.style.setProperty("--hero-scroll", heroRatio.toFixed(3));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    const observeAll = () => {
      document.querySelectorAll(".ai-reveal:not(.is-visible)").forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();
    const mutationObserver = new MutationObserver(observeAll);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div>
      <div
        className="ai-scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />
      <VerticalScrollNav scrollProgress={scrollProgress} />
      <div
        className="ai-spotlight"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.09), transparent 65%)`,
        }}
      />
      <Navigation />
      <Header data={landingPageData.Header} onOpenAi={() => setAiOpen(true)} />
      <ArchitectureStage />
      <Features data={landingPageData.Features} />
      <About data={landingPageData.About} />
      <ExperienceSkills />
      <Services data={landingPageData.Services} />
      <Gallery />
      <Contact data={landingPageData.Contact} />
      <AiAssistant isOpen={aiOpen} setIsOpen={setAiOpen} />
    </div>
  );
};

export default App;
