import React, { useState, useEffect } from "react";
import { Code, Database, Settings, Palette, BookOpen, Users } from "lucide-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function Skills() {
  const [skillsRef, isSkillsVisible] = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState("all");
  const [animatedSkills, setAnimatedSkills] = useState({});
  const [visibleCards, setVisibleCards] = useState([]);

  const skillCategories = {
    frontend: { name: "Frontend", icon: Code, color: "text-blue-500" },
    backend: { name: "Backend", icon: Database, color: "text-green-500" },
    database: { name: "Database", icon: Database, color: "text-purple-500" },
    tools: { name: "Tools & Others", icon: Settings, color: "text-orange-500" },
    programming: { name: "Programming Languages", icon: Code, color: "text-cyan-500" },
    professional: { name: "Professional Skills", icon: Users, color: "text-rose-500" },
  };

  const filters = [
    { key: "all", name: "All Skills", icon: Palette },
    { key: "frontend", name: "Frontend", icon: Code },
    { key: "backend", name: "Backend", icon: Database },
    { key: "database", name: "Database", icon: Database },
    { key: "programming", name: "Programming", icon: Code },
    { key: "tools", name: "Tools", icon: Settings },
    { key: "professional", name: "Soft Skills", icon: Users },
  ];

  const skills = {
    frontend: [
      { name: "React.js", level: 85, years: "1" },
      { name: "Tailwind CSS", level: 90, years: "1" },
      { name: "DaisyUI", level: 80, years: "1" },
      { name: "HTML5", level: 95, years: "1+" },
      { name: "CSS3", level: 90, years: "1+" },
    ],
    backend: [
      { name: "Node.js", level: 80, years: "1" },
      { name: "Express.js", level: 85, years: "1" },
      { name: "PHP", level: 70, years: "0-1" },
    ],
    database: [
      { name: "MongoDB", level: 85, years: "1" },
      { name: "MySQL", level: 75, years: "1" },
    ],
    programming: [
      { name: "JavaScript", level: 88, years: "1" },
      { name: "Python", level: 75, years: "1" },
      { name: "C", level: 70, years: "1" },
    ],
    tools: [
      { name: "Git", level: 85, years: "1" },
      { name: "GitHub", level: 85, years: "1" },
      { name: "Firebase", level: 80, years: "1" },
      { name: "Vercel", level: 85, years: "1" },
      { name: "Netlify", level: 80, years: "1" },
      { name: "Axios", level: 85, years: "1" },
      { name: "TanStack Query", level: 75, years: "0-1" },
      { name: "JWT", level: 80, years: "1" },
      { name: "Fetch API", level: 85, years: "1" },
    ],
    professional: [
      { name: "Problem Solving", level: 85, years: "1+" },
      { name: "Teamwork", level: 90, years: "1+" },
      { name: "Leadership", level: 80, years: "1+" },
      { name: "Adaptability", level: 88, years: "1+" },
      { name: "Communication", level: 85, years: "1+" },
      { name: "Time Management", level: 87, years: "1+" },
    ],
  };

  // Animate skill bars when visible
  useEffect(() => {
    if (isSkillsVisible) {
      const timer = setTimeout(() => {
        const allSkills = Object.values(skills).flat();
        const skillsObj = {};
        allSkills.forEach((skill) => {
          skillsObj[skill.name] = skill.level;
        });
        setAnimatedSkills(skillsObj);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isSkillsVisible]);

  // Stagger card animations
  useEffect(() => {
    if (isSkillsVisible) {
      const filteredSkills = getFilteredSkills();
      const allCards = filteredSkills.flatMap(([_, categorySkills]) => 
        categorySkills.map(skill => skill.name)
      );
      
      setVisibleCards([]);
      allCards.forEach((cardName, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, cardName]);
        }, index * 80);
      });
    }
  }, [isSkillsVisible, activeFilter]);

  const getFilteredSkills = () => {
    if (activeFilter === "all") {
      return Object.entries(skills);
    }
    return [[activeFilter, skills[activeFilter]]];
  };

  const getSkillIcon = (skillName) => {
    const iconMap = {
      "React.js": "⚛️",
      JavaScript: "🟨",
      "Tailwind CSS": "🎨",
      DaisyUI: "🌼",
      HTML5: "🔶",
      CSS3: "🎨",
      "Node.js": "🟢",
      "Express.js": "🚂",
      Python: "🐍",
      PHP: "🐘",
      C: "⚙️",
      MongoDB: "🍃",
      MySQL: "🐬",
      Git: "📚",
      GitHub: "🐙",
      Firebase: "🔥",
      Vercel: "▲",
      Netlify: "💠",
      Axios: "📡",
      "TanStack Query": "🔄",
      JWT: "🔐",
      "Fetch API": "🌐",
      "Problem Solving": "🧩",
      Teamwork: "🤝",
      Leadership: "👑",
      Adaptability: "🔄",
      Communication: "💬",
      "Time Management": "⏰",
    };
    return iconMap[skillName] || "💻";
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={skillsRef}
          className={`transition-all duration-1000 ${
            isSkillsVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="h-px w-8 bg-primary transition-all duration-700 ease-out"></span>
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                My Stack
              </span>
              <span className="h-px w-8 bg-primary transition-all duration-700 ease-out"></span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Technologies I Work With
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Junior MERN Stack Developer with comprehensive skills in modern web development and strong academic foundation in Computer Science.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map(({ key, name, icon: Icon }, index) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                  activeFilter === key
                    ? "bg-primary text-white shadow-lg shadow-primary/25 scale-105"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary/10 hover:text-primary border border-slate-200 dark:border-slate-700"
                }`}
                style={{
                  animation: isSkillsVisible
                    ? `fadeInUp 0.5s ease-out ${index * 0.05}s both`
                    : "none",
                }}
              >
                <Icon className={`w-4 h-4 transition-transform duration-300 ${activeFilter === key ? 'rotate-12 scale-110' : ''}`} />
                {name}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="space-y-12">
            {getFilteredSkills().map(([category, categorySkills]) => (
              <div key={category} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  {React.createElement(skillCategories[category].icon, {
                    className: `w-6 h-6 ${skillCategories[category].color} transition-transform duration-300 hover:scale-110 hover:rotate-12`,
                  })}
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {skillCategories[category].name}
                  </h3>
                </div>

                {/* Skills Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categorySkills.map((skill) => (
                    <Card
                      key={skill.name}
                      className={`p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group ${
                        visibleCards.includes(skill.name)
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"
                      }`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                          {getSkillIcon(skill.name)}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                            {skill.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="primary" size="sm" className="transition-transform duration-300 hover:scale-105">
                              {skill.years} {skill.years.includes('+') || skill.years.includes('-') ? '' : 'year'}
                            </Badge>
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                              {skill.level}% proficiency
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">
                            Proficiency
                          </span>
                          <span className="font-medium text-slate-900 dark:text-white">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-accent-purple rounded-full transition-all duration-1000 ease-out relative"
                            style={{
                              width: isSkillsVisible
                                ? `${animatedSkills[skill.name] || 0}%`
                                : "0%",
                            }}
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                          </div>
                        </div>
                      </div>

                      {/* Skill Level Badge */}
                      <div className="mt-4 flex justify-end">
                        <Badge
                          variant={
                            skill.level >= 90
                              ? "success"
                              : skill.level >= 70
                              ? "primary"
                              : "secondary"
                          }
                          size="sm"
                          className="transition-all duration-300 hover:scale-110 hover:shadow-md"
                        >
                          {skill.level >= 90
                            ? "Expert"
                            : skill.level >= 70
                            ? "Advanced"
                            : "Intermediate"}
                        </Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Academic & Professional Background */}
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                  Academic Background
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Currently pursuing Bachelor's in Computer Science & Engineering at Premier University, with strong fundamentals in algorithms, data structures, and database management.
              </p>
              <div className="flex flex-wrap gap-2">
                {["CSE Student", "Algorithm", "Database Management"].map((badge, index) => (
                  <Badge 
                    key={badge} 
                    variant="secondary"
                    className="transition-all duration-300 hover:scale-105 hover:shadow-md"
                    style={{
                      animation: isSkillsVisible
                        ? `fadeInUp 0.4s ease-out ${index * 0.1}s both`
                        : "none",
                    }}
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-3 mb-4">
                <Code className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                  Professional Training
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Completed comprehensive MERN Stack & Modern Web Development training from Programming Hero (Batch 12), specializing in full-stack JavaScript development.
              </p>
              <div className="flex flex-wrap gap-2">
                {["MERN Stack", "Programming Hero", "Batch 12"].map((badge, index) => (
                  <Badge 
                    key={badge} 
                    variant="primary"
                    className="transition-all duration-300 hover:scale-105 hover:shadow-md"
                    style={{
                      animation: isSkillsVisible
                        ? `fadeInUp 0.4s ease-out ${index * 0.1}s both`
                        : "none",
                    }}
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Skills Summary */}
          <div className="mt-16 text-center">
            <Card className="p-8 max-w-4xl mx-auto hover:shadow-2xl transition-all duration-500 group">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors duration-300">
                Continuous Learning & Growth
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                I'm always exploring new technologies and improving my skills. Currently learning and experimenting with:
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "GraphQL",
                  "TypeScript",
                  "Next.js",
                  "Docker",
                  "WebSockets",
                ].map((tech, index) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="animate-pulse transition-all duration-300 hover:scale-110 hover:animate-none hover:shadow-md"
                    style={{
                      animationDelay: `${index * 0.2}s`,
                    }}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}