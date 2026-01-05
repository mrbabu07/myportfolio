import { useState, useEffect } from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ChevronDown,
  Layers,
  GitBranch,
  HandHeart,
  CheckCircle,
} from "lucide-react";
import { personalInfo } from "../../data/personal";

export default function Hero() {
  const [currentDesignation, setCurrentDesignation] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false); // ✅ Moved inside component

  // ✅ Responsive detection
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    if (typeof window !== "undefined") {
      checkScreenSize();
      window.addEventListener("resize", checkScreenSize);
      return () => window.removeEventListener("resize", checkScreenSize);
    }
  }, []);

  const orbitRadius = isDesktop ? 260 : 180; // ✅ Desktop: 260px, Mobile: 180px

  const designations = [
    "Full Stack Developer",
    "Problem Solver",
    "Tech Enthusiast",
    "Code Architect",
  ];

  useEffect(() => {
    const currentWord = designations[currentDesignation];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentDesignation((prev) => (prev + 1) % designations.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentDesignation, designations]);

  const socialLinks = [
    { icon: Github, href: personalInfo.social.github, label: "GitHub" },
    { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: personalInfo.social.twitter, label: "Twitter" },
    { icon: Mail, href: `mailto:${personalInfo.social.email}`, label: "Email" },
  ];

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const orbitingBadges = [
    {
      id: "experience",
      icon: <CheckCircle className="w-5 h-5" />,
      title: "Experience",
      value: "1+ Years",
      color: "green",
      delay: "0s",
      duration: "20s",
    },
    {
      id: "stack",
      icon: <Layers className="w-5 h-5" />,
      title: "Tech Stack",
      value: "MERN",
      color: "blue",
      delay: "-5s",
      duration: "25s",
    },
    {
      id: "oss",
      icon: <GitBranch className="w-5 h-5" />,
      title: "Open Source",
      value: "Contributor",
      color: "purple",
      delay: "-10s",
      duration: "30s",
    },
    {
      id: "volunteer",
      icon: <HandHeart className="w-5 h-5" />,
      title: "Community",
      value: "Volunteer",
      color: "rose",
      delay: "-15s",
      duration: "35s",
    },
  ];

  const colorMap = {
    green: {
      bg: "bg-green-100 dark:bg-green-900/30",
      text: "text-green-600 dark:text-green-400",
    },
    blue: {
      bg: "bg-blue-100 dark:bg-blue-900/30",
      text: "text-blue-600 dark:text-blue-400",
    },
    purple: {
      bg: "bg-purple-100 dark:bg-purple-900/30",
      text: "text-purple-600 dark:text-purple-400",
    },
    rose: {
      bg: "bg-rose-100 dark:bg-rose-900/30",
      text: "text-rose-600 dark:text-rose-400",
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none animate-pulse-slow"></div>
      <div
        className="absolute bottom-0 left-0 w-72 h-72 bg-accent-purple/20 rounded-full blur-[100px] pointer-events-none animate-pulse-slow"
        style={{ animationDelay: "1s" }}
      ></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left z-10">
            <div className="animate-fade-in-up">
              <p className="text-primary font-medium mb-4 text-lg">Hi, I'm</p>
              <h1 className="text-5xl lg:text-7xl font-bold font-display text-slate-900 dark:text-white mb-6 leading-tight">
                {personalInfo.name.split(" ").slice(0, 2).join(" ")} <br />
                <span className="gradient-text">
                  {personalInfo.name.split(" ").slice(2).join(" ")}
                </span>
              </h1>

              <div className="h-16 mb-8">
                <h2 className="text-2xl text-slate-600 dark:text-slate-300 font-light">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </h2>
              </div>

              <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                {personalInfo.about.intro}
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-12">
                <button
                  onClick={scrollToProjects}
                  className="group bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-full font-medium transition-all transform hover:-translate-y-1 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 flex items-center gap-2"
                >
                  View My Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="/resume.pdf"
                  download
                  className="group border border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary px-8 py-3.5 rounded-full font-medium transition-all bg-transparent flex items-center gap-2 hover:-translate-y-1"
                >
                  Download Resume
                  <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </a>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all hover:scale-110 hover:shadow-lg hover:shadow-primary/25"
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image with Orbiting Badges */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end z-10 relative">
            <div
              className="relative w-72 h-72 lg:w-96 lg:h-96 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-accent-purple animate-spin-slow opacity-70 blur-md"></div>
              <div className="absolute inset-1 rounded-full bg-background-light dark:bg-background-dark z-10"></div>

              {/* Profile Image */}
              <div className="absolute inset-2 rounded-full overflow-hidden z-20 border-4 border-slate-100 dark:border-slate-800">
                <img
                  src="git dp.jpeg"
                  alt={`${personalInfo.name} Profile`}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Orbiting Badges Container — ONLY ONCE */}
              <div className="absolute inset-0">
                {orbitingBadges.map((badge, index) => {
                  const colors = colorMap[badge.color];
                  const angle = index * 90; // 0°, 90°, 180°, 270°

                  return (
                    <div
                      key={badge.id}
                      className="absolute inset-0"
                      style={{
                        animation: `orbit ${badge.duration} linear ${badge.delay} infinite`,
                      }}
                    >
                      <div
                        className="absolute top-1/2 left-1/2 origin-center"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(${orbitRadius}px) rotate(-${angle}deg)`,
                        }}
                      >
                        <div className="flex flex-col items-center">
                          <div
                            className={`p-2 rounded-full ${colors.bg} ${colors.text} shadow-lg hover:scale-110 transition-transform`}
                          >
                            {badge.icon}
                          </div>
                          <div className="mt-2 bg-surface-light dark:bg-surface-dark rounded-xl px-3 py-1.5 border border-slate-200 dark:border-slate-700 shadow-md w-24 flex flex-col items-center">
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center leading-tight">
                              {badge.title}
                            </p>
                            <p className="font-bold text-slate-800 dark:text-white text-xs text-center leading-tight mt-0.5">
                              {badge.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={scrollToAbout}
            className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-primary transition-colors"
            aria-label="Scroll to about section"
          >
            <span className="text-sm font-medium">Scroll Down</span>
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Orbit Animation CSS */}
      <style jsx>{`
        @keyframes orbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}