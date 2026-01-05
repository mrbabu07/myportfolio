import { useState, useEffect } from "react";
import { Code, Sparkles, Zap, Palette, Globe } from "lucide-react";

export default function LoadingScreen({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const loadingSteps = [
    { text: "Initializing Portfolio...", icon: Code, color: "text-blue-500" },
    { text: "Loading Components...", icon: Palette, color: "text-purple-500" },
    { text: "Setting up Animations...", icon: Zap, color: "text-yellow-500" },
    { text: "Preparing Experience...", icon: Globe, color: "text-green-500" },
    { text: "Almost Ready...", icon: Sparkles, color: "text-pink-500" },
    { text: "Welcome!", icon: Sparkles, color: "text-primary" },
  ];

  useEffect(() => {
    let progressTimer;
    let stepTimer;

    const startLoading = () => {
      // Progress animation
      progressTimer = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + Math.random() * 12 + 3;

          if (newProgress >= 100) {
            clearInterval(progressTimer);
            setIsComplete(true);
            setTimeout(() => {
              onLoadingComplete();
            }, 800);
            return 100;
          }

          return newProgress;
        });
      }, 150);

      // Step animation
      stepTimer = setInterval(() => {
        setCurrentStep((prev) => {
          const progressPercent = progress;
          const newStep = Math.min(
            Math.floor((progressPercent / 100) * loadingSteps.length),
            loadingSteps.length - 1
          );
          return newStep;
        });
      }, 100);
    };

    // Show content after initial delay
    setTimeout(() => {
      setShowContent(true);
      startLoading();
    }, 300);

    return () => {
      clearInterval(progressTimer);
      clearInterval(stepTimer);
    };
  }, [onLoadingComplete, progress]);

  const CurrentIcon = loadingSteps[currentStep]?.icon || Code;
  const currentColor = loadingSteps[currentStep]?.color || "text-primary";

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-background-light via-slate-50 to-background-light dark:from-background-dark dark:via-slate-900 dark:to-background-dark flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Primary gradient orb */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
        {/* Secondary gradient orb */}
        <div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent-purple/10 rounded-full blur-[100px] animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        {/* Tertiary gradient orb */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-primary/5 to-accent-purple/5 rounded-full blur-[80px] animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Floating Code Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-primary/20 dark:text-primary/10 font-mono text-sm animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          >
            {["<>", "{}", "[]", "/>", "()", "&&", "||", "=>"][i % 8]}
          </div>
        ))}
      </div>

      <div
        className={`text-center transition-all duration-1000 ${
          showContent
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-10 scale-95"
        }`}
      >
        {/* Main Logo */}
        <div className="relative mb-8">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 w-32 h-32 mx-auto">
            <div
              className="w-full h-full rounded-full border-2 border-primary/20 animate-spin"
              style={{ animationDuration: "3s" }}
            >
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-3 h-3 bg-primary rounded-full shadow-lg shadow-primary/50"></div>
            </div>
          </div>

          {/* Inner pulsing circle */}
          <div className="relative w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-primary via-primary to-accent-purple flex items-center justify-center shadow-2xl shadow-primary/30">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-accent-purple animate-pulse opacity-75"></div>
            <CurrentIcon
              className={`w-16 h-16 text-white relative z-10 transition-all duration-500`}
            />
          </div>

          {/* Glowing effect */}
          <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full bg-primary/20 blur-xl animate-pulse"></div>
        </div>

        {/* Brand Name */}
        <div className="mb-8">
          <h1 className="text-4xl lg:text-6xl font-bold font-display mb-3 tracking-tight">
            <span className="text-slate-900 dark:text-white">Md. Jahedul</span>{" "}
            <span className="gradient-text">Islam</span>
          </h1>
          <div className="flex items-center justify-center gap-2 text-xl text-slate-600 dark:text-slate-300 font-light">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span>Portfolio</span>
            <Sparkles
              className="w-5 h-5 text-accent-purple animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
          </div>
        </div>

        {/* Loading Step */}
        <div className="mb-8 h-8 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <div
              className={`w-6 h-6 ${currentColor} transition-colors duration-500`}
            >
              <CurrentIcon className="w-full h-full animate-pulse" />
            </div>
            <p
              className={`text-lg font-medium transition-all duration-500 ${currentColor}`}
            >
              {loadingSteps[currentStep]?.text || "Loading..."}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-96 max-w-sm mx-auto mb-8">
          <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400 mb-3">
            <span className="font-medium">Loading Portfolio</span>
            <span className="font-mono">{Math.round(progress)}%</span>
          </div>

          {/* Progress container */}
          <div className="relative w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden shadow-inner">
            {/* Progress bar */}
            <div
              className="h-full bg-gradient-to-r from-primary via-primary to-accent-purple rounded-full transition-all duration-300 ease-out relative shadow-lg"
              style={{ width: `${Math.min(progress, 100)}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent-purple blur-sm opacity-50"></div>
            </div>
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2 mb-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i <= currentStep
                  ? "bg-primary scale-125"
                  : "bg-slate-300 dark:bg-slate-600"
              }`}
              style={{
                animationDelay: `${i * 0.1}s`,
                animation: i <= currentStep ? "bounce 1s infinite" : "none",
              }}
            ></div>
          ))}
        </div>

        {/* Tagline */}
        <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
          <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary"></div>
          <span className="text-sm font-medium tracking-wide">
            Full Stack Developer
          </span>
          <div className="w-8 h-px bg-gradient-to-l from-transparent to-accent-purple"></div>
        </div>

        {/* Completion Animation */}
        {isComplete && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border-4 border-primary animate-ping opacity-20"></div>
          </div>
        )}
      </div>

      {/* Bottom Credits */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">
          Crafted with passion using React ⚛️ & Tailwind CSS
        </p>
        <div className="flex items-center justify-center gap-1 text-xs text-slate-400 dark:text-slate-500">
          <span>© 2026</span>
          <span>•</span>
          <span>Md. Jahedul Islam</span>
        </div>
      </div>
    </div>
  );
}
