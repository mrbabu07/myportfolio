import { useState, useEffect } from "react";
import Layout from "./components/layout/Layout";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import LoadingScreen from "./components/ui/LoadingScreen";
import "./index.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Small delay to ensure smooth transition
    setTimeout(() => {
      setShowContent(true);
    }, 100);
  };

  // Preload critical resources
  useEffect(() => {
    const preloadImages = [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBvFR9kNBxWhFt-LnX9mpPgGCVpfzr0CKBVlU0XAwMY5SKaAJthgfSs0n6Ks1gzScVIRN7xQfn-F6AIO0FWEOzbpvm0-cb3Vl4hwtfas0e1W98b6Nd7ta4zJDH4azhgsu7SvzdmKm1xH301IoYUC8C5RodNelOipEI54fnXvD_Fr6axZVLvQeCD0BbrF1GM79vsBTPP22sL2-I-zLUJhzAHjut8-XYsmwW7xIDtTZvFeiv_EJcpM0ChOh5W0RZyfQHxvb7fPRN6W3w",
    ];

    // Preload images
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    // Minimum loading time for better UX
    const minLoadTime = setTimeout(() => {
      if (!isLoading) return;
    }, 2000);

    return () => clearTimeout(minLoadTime);
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
  }

  return (
    <div
      className={`transition-all duration-1000 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      <Layout>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </Layout>
    </div>
  );
}

export default App;
