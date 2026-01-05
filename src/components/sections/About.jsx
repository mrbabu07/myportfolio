import { useState, useEffect } from "react";
import {
  User,
  Award,
  Calendar,
  MapPin,
  Code,
  GraduationCap,
} from "lucide-react";
import { personalInfo } from "../../data/personal";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import Card from "../ui/Card";

export default function About() {
  const [aboutRef, isAboutVisible] = useScrollAnimation();
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    technologies: 0,
  });
  const [visibleTimeline, setVisibleTimeline] = useState([]);

  // Animated counters
  useEffect(() => {
    if (isAboutVisible) {
      const targets = { experience: 1, projects: 18, technologies: 16 };
      const duration = 2000;
      const steps = 60;
      const stepTime = duration / steps;

      Object.keys(targets).forEach((key) => {
        let current = 0;
        const increment = targets[key] / steps;

        const timer = setInterval(() => {
          current += increment;
          if (current >= targets[key]) {
            current = targets[key];
            clearInterval(timer);
          }
          setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }, stepTime);
      });
    }
  }, [isAboutVisible]);

  // Timeline stagger animation
  useEffect(() => {
    if (isAboutVisible) {
      timeline.forEach((_, index) => {
        setTimeout(() => {
          setVisibleTimeline((prev) => [...prev, index]);
        }, index * 200);
      });
    }
  }, [isAboutVisible]);

  const stats = [
    {
      label: "Years Experience",
      value: counters.experience,
      suffix: "+",
      icon: Calendar,
    },
    {
      label: "Projects Completed",
      value: counters.projects,
      suffix: "+",
      icon: Code,
    },
    {
      label: "Technologies",
      value: counters.technologies,
      suffix: "+",
      icon: Award,
    },
  ];

  const timeline = [
    {
      year: "2021",
      title: "HSC Completed",
      description:
        "Graduated from Cox's Bazar Govt. College, laying the foundation for my academic journey.",
      icon: "🎓",
    },
    {
      year: "2023",
      title: "B.Sc in CSE & Web Foundations",
      description:
        "Started B.Sc in Computer Science & Engineering at Premier University and began exploring web development fundamentals.",
      icon: "🚀",
    },
    {
      year: "2024",
      title: "MERN Stack Mastery",
      description:
        "Completed Programming Hero Batch 12, mastering MongoDB, Express.js, React, and Node.js to build full-stack applications.",
      icon: "💻",
    },
    {
      year: "2025",
      title: "Field Research & Volunteering",
      description:
        "Conducted Tika Shumari field research and actively volunteered with VBD and Ansar-VDP, contributing to community development.",
      icon: "🌟",
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={aboutRef}
          className={`transition-all duration-1000 ${
            isAboutVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="h-px w-8 bg-primary transition-all duration-700 ease-out"></span>
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                About Me
              </span>
              <span className="h-px w-8 bg-primary transition-all duration-700 ease-out"></span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Passionate about creating purposeful web applications
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              {personalInfo.about.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
            {/* Left Column - Image and Stats */}
            <div className="space-y-8">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-full max-w-md mx-auto relative">
                  <div className="aspect-square rounded-3xl overflow-hidden border-4 border-slate-200 dark:border-slate-700 shadow-2xl transform transition-transform duration-500 hover:scale-105">
                    <img
                      src="git dp.jpeg"
                      alt={personalInfo.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 bg-primary text-white p-3 rounded-2xl shadow-lg animate-float">
                    <Code className="w-6 h-6" />
                  </div>
                  <div
                    className="absolute -bottom-4 -left-4 bg-accent-purple text-white p-3 rounded-2xl shadow-lg animate-float"
                    style={{ animationDelay: "1s" }}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Animated Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map(({ label, value, suffix, icon: Icon }, index) => (
                  <Card
                    key={label}
                    className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 transform"
                    style={{
                      animation: isAboutVisible
                        ? `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                        : "none",
                    }}
                  >
                    <Icon className="w-8 h-8 text-primary mx-auto mb-3 transition-transform duration-300 hover:scale-110 hover:rotate-12" />
                    <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                      {value}
                      {suffix}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {label}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              {/* About Text */}
              <div>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed transition-all duration-500">
                  {personalInfo.about.journey}
                </p>

                {/* Interests */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary transition-transform duration-300 hover:scale-110" />
                    Interests & Hobbies
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {personalInfo.about.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 transition-all duration-300 hover:bg-primary hover:text-white hover:scale-105 hover:shadow-md cursor-default"
                        style={{
                          animation: isAboutVisible
                            ? `fadeInUp 0.5s ease-out ${index * 0.05}s both`
                            : "none",
                        }}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <Card className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary transition-transform duration-300 hover:scale-110 hover:rotate-12" />
                    Education
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-semibold text-slate-900 dark:text-white">
                        {personalInfo.education.degree}
                      </h5>
                      <p className="text-primary text-sm">
                        {personalInfo.education.institution}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mt-1">
                        <span>{personalInfo.education.year}</span>
                        <span>•</span>
                        <span>CGPA: {personalInfo.education.cgpa}</span>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Location */}
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 transition-all duration-300 hover:text-primary">
                  <MapPin className="w-5 h-5 text-primary transition-transform duration-300 hover:scale-110" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Journey Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              My Journey
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>

              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center ${
                      index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                    } transition-all duration-700 ${
                      visibleTimeline.includes(index)
                        ? "opacity-100 translate-x-0"
                        : `opacity-0 ${
                            index % 2 === 0 ? "-translate-x-20" : "translate-x-20"
                          }`
                    }`}
                  >
                    <div
                      className={`w-1/2 ${
                        index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                      }`}
                    >
                      <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group">
                        <div className="text-2xl mb-2 transition-transform duration-300 group-hover:scale-125">
                          {item.icon}
                        </div>
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                          {item.title}
                        </h4>
                        <p className="text-primary font-medium mb-2">
                          {item.year}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                          {item.description}
                        </p>
                      </Card>
                    </div>

                    {/* Timeline Dot */}
                    <div className="relative z-10 w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-slate-900 shadow-lg transition-all duration-300 hover:scale-150 hover:shadow-xl"></div>

                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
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