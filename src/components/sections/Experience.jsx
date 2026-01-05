import { useState, useEffect } from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Heart,
  Shield,
  Users,
  Award,
} from "lucide-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function Experience() {
  const [experienceRef, isExperienceVisible] = useScrollAnimation();
  const [expandedItems, setExpandedItems] = useState({});
  const [visibleProfessional, setVisibleProfessional] = useState([]);
  const [visibleVoluntary, setVisibleVoluntary] = useState([]);

  const toggleExpanded = (index) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Stagger animation for professional experience
  useEffect(() => {
    if (isExperienceVisible) {
      professionalExperience.forEach((_, index) => {
        setTimeout(() => {
          setVisibleProfessional((prev) => [...prev, index]);
        }, index * 300);
      });
    }
  }, [isExperienceVisible]);

  // Stagger animation for voluntary experience
  useEffect(() => {
    if (isExperienceVisible) {
      setTimeout(() => {
        voluntaryExperience.forEach((_, index) => {
          setTimeout(() => {
            setVisibleVoluntary((prev) => [...prev, index]);
          }, index * 200);
        });
      }, 600);
    }
  }, [isExperienceVisible]);

  const professionalExperience = [
    {
      position: "MERN Stack Developer",
      company: "Programming Hero - Batch 12",
      duration: "2024 - Present",
      type: "Training & Development",
      achievements: [
        "Completed comprehensive MERN Stack training covering React.js, Node.js, Express.js, and MongoDB",
        "Built multiple full-stack projects including Pet Cozy, HomeNest, and BloodBridge with modern authentication and deployment",
        "Mastered frontend technologies: React.js, Tailwind CSS, DaisyUI, HTML5, and CSS3",
        "Implemented backend solutions using Node.js, Express.js with MongoDB database",
        "Integrated Firebase Authentication and JWT for secure user management",
        "Deployed projects on Vercel, Netlify, and Firebase platforms",
        "Utilized TanStack Query, Axios, and Fetch API for efficient data management",
      ],
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Firebase",
        "JWT",
        "Vercel",
      ],
    },
    {
      position: "Field Investigator & Enumerator",
      company: "Agricultural Survey & Vaccination Census",
      duration: "2023 - 2024",
      type: "Field Research",
      achievements: [
        "Conducted field-level research for Krishi Jorip (Agricultural Survey) collecting critical agricultural data",
        "Worked as enumerator for Tika Shumari (Vaccination Census) ensuring accurate data collection",
        "Demonstrated strong data collection and analysis skills in real-world scenarios",
        "Collaborated with teams to ensure timely and accurate survey completion",
        "Developed excellent communication skills while interacting with diverse communities",
      ],
      tech: ["Data Collection", "Field Research", "Survey Management", "Data Analysis"],
    },
  ];

  const voluntaryExperience = [
    {
      title: "Volunteer",
      organization: "Volunteer for Bangladesh (VBD)",
      location: "Chattogram District",
      duration: "2022 - Present",
      icon: Heart,
      description:
        "Active member of Bangladesh's largest youth platform, contributing to social awareness, education, and environmental initiatives.",
      achievements: [
        "Participated in social welfare and community development projects across Chattogram",
        "Contributed to environmental conservation and awareness programs",
        "Engaged in educational initiatives to support underprivileged communities",
        "Demonstrated leadership and teamwork in organizing community events",
        "Collaborated with diverse teams to implement impactful social programs",
      ],
      skills: ["Community Service", "Teamwork", "Leadership", "Social Awareness"],
    },
    {
      title: "Trained Member",
      organization: "Ansar & VDP",
      location: "Bangladesh",
      duration: "2023",
      icon: Shield,
      description:
        "Completed comprehensive training in community security, public service, and discipline.",
      achievements: [
        "Successfully completed basic training on community security protocols",
        "Gained expertise in public service and emergency response",
        "Developed strong discipline and organizational skills",
        "Trained in security awareness and community protection measures",
        "Enhanced leadership qualities through structured military-style training",
      ],
      skills: ["Discipline", "Security Awareness", "Public Service", "Leadership"],
    },
  ];

  const academicProjects = [
    {
      title: "Mobile Development Projects",
      institution: "Premier University",
      duration: "2023 - Present",
      description: "Android app development and chatbot creation using modern technologies",
      achievements: [
        "Developed Android chatbot application using Kotlin programming language",
        "Implemented various university projects using C, Python, and PHP",
        "Applied algorithm and data structure concepts in practical projects",
        "Gained hands-on experience in mobile app architecture and design",
      ],
      tech: ["Kotlin", "C", "Python", "PHP", "Android"],
    },
  ];

  const getCompanyLogo = (company) => {
    const logoMap = {
      "Programming Hero - Batch 12": "🚀",
      "Agricultural Survey & Vaccination Census": "📊",
    };
    return logoMap[company] || "🏢";
  };

  const getStatusColor = (index) => {
    return index === 0 ? "bg-green-500" : "bg-slate-400";
  };

  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={experienceRef}
          className={`transition-all duration-1000 ${
            isExperienceVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="h-px w-8 bg-primary transition-all duration-700 ease-out"></span>
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                Experience
              </span>
              <span className="h-px w-8 bg-primary transition-all duration-700 ease-out"></span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Professional Journey
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              My professional experience, academic projects, and community leadership initiatives.
            </p>
          </div>

          {/* Professional Experience Timeline */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Professional Experience
            </h3>
            <div className="relative max-w-4xl mx-auto">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>

              <div className="space-y-12">
                {professionalExperience.map((exp, index) => (
                  <div
                    key={index}
                    className={`relative flex items-start ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    } transition-all duration-700 ${
                      visibleProfessional.includes(index)
                        ? "opacity-100 translate-x-0"
                        : `opacity-0 ${
                            index % 2 === 0 ? "-translate-x-20" : "translate-x-20"
                          }`
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                      <div
                        className={`w-4 h-4 rounded-full border-4 border-white dark:border-slate-900 shadow-lg transition-all duration-300 hover:scale-150 ${getStatusColor(
                          index
                        )}`}
                      ></div>
                      {index === 0 && (
                        <div className="absolute -top-1 -left-1 w-6 h-6 rounded-full bg-green-500/20 animate-ping"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div
                      className={`w-full md:w-1/2 ${
                        index % 2 === 0
                          ? "md:pr-12 pl-16 md:pl-0"
                          : "md:pl-12 pl-16 md:pl-0"
                      }`}
                    >
                      <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className="text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                              {getCompanyLogo(exp.company)}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                                {exp.position}
                              </h3>
                              <p className="text-primary font-medium transition-all duration-300">
                                {exp.company}
                              </p>
                            </div>
                          </div>
                          {index === 0 && (
                            <Badge variant="success" size="sm" className="animate-pulse">
                              Current
                            </Badge>
                          )}
                        </div>

                        {/* Duration */}
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-4">
                          <Calendar className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                          <span className="text-sm">{exp.duration}</span>
                          <Badge variant="secondary" size="sm" className="ml-2 transition-transform duration-300 hover:scale-105">
                            {exp.type}
                          </Badge>
                        </div>

                        {/* Achievements Preview */}
                        <div className="space-y-2 mb-4">
                          {exp.achievements
                            .slice(
                              0,
                              expandedItems[`prof-${index}`]
                                ? exp.achievements.length
                                : 2
                            )
                            .map((achievement, achIndex) => (
                              <div key={achIndex} className="flex items-start gap-2 transition-all duration-300 hover:translate-x-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 transition-transform duration-300 hover:scale-150"></div>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                  {achievement}
                                </p>
                              </div>
                            ))}
                        </div>

                        {/* Expand/Collapse Button */}
                        {exp.achievements.length > 2 && (
                          <button
                            onClick={() => toggleExpanded(`prof-${index}`)}
                            className="flex items-center gap-1 text-primary hover:text-primary-hover text-sm font-medium mb-4 transition-all duration-300 hover:gap-2"
                          >
                            {expandedItems[`prof-${index}`] ? (
                              <>
                                Show Less <ChevronUp className="w-4 h-4 transition-transform duration-300" />
                              </>
                            ) : (
                              <>
                                Show More <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                              </>
                            )}
                          </button>
                        )}

                        {/* Technologies */}
                        <div className="space-y-3">
                          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            Technologies Used:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.tech.map((tech, techIndex) => (
                              <Badge 
                                key={tech} 
                                variant="default" 
                                size="sm"
                                className="transition-all duration-300 hover:scale-110 hover:shadow-md"
                                style={{
                                  animation: expandedItems[`prof-${index}`] || techIndex < 4
                                    ? `fadeInUp 0.4s ease-out ${techIndex * 0.05}s both`
                                    : "none",
                                }}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </Card>
                    </div>

                    {/* Empty space for alternating layout */}
                    <div className="hidden md:block w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Voluntary & Community Leadership */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Users className="w-8 h-8 text-primary transition-transform duration-300 hover:scale-110 hover:rotate-12" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Voluntary & Community Leadership
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Contributing to society through active volunteering and community service initiatives.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {voluntaryExperience.map((vol, index) => (
                <Card 
                  key={index} 
                  className={`p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group ${
                    visibleVoluntary.includes(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                      {vol.icon && <vol.icon className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                        {vol.title}
                      </h4>
                      <p className="text-primary font-medium">{vol.organization}</p>
                      <div className="flex items-center gap-2 mt-1 text-sm text-slate-500 dark:text-slate-400">
                        <MapPin className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                        <span>{vol.location}</span>
                        <span>•</span>
                        <span>{vol.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                    {vol.description}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2 mb-4">
                    {vol.achievements
                      .slice(
                        0,
                        expandedItems[`vol-${index}`]
                          ? vol.achievements.length
                          : 2
                      )
                      .map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-start gap-2 transition-all duration-300 hover:translate-x-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 transition-transform duration-300 hover:scale-150"></div>
                          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                            {achievement}
                          </p>
                        </div>
                      ))}
                  </div>

                  {/* Expand/Collapse Button */}
                  {vol.achievements.length > 2 && (
                    <button
                      onClick={() => toggleExpanded(`vol-${index}`)}
                      className="flex items-center gap-1 text-primary hover:text-primary-hover text-sm font-medium mb-4 transition-all duration-300 hover:gap-2"
                    >
                      {expandedItems[`vol-${index}`] ? (
                        <>
                          Show Less <ChevronUp className="w-4 h-4 transition-transform duration-300" />
                        </>
                      ) : (
                        <>
                          Show More <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                        </>
                      )}
                    </button>
                  )}

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {vol.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skill} 
                        variant="primary" 
                        size="sm"
                        className="transition-all duration-300 hover:scale-110 hover:shadow-md"
                        style={{
                          animation: visibleVoluntary.includes(index)
                            ? `fadeInUp 0.4s ease-out ${skillIndex * 0.05}s both`
                            : "none",
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Academic Projects */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Award className="w-8 h-8 text-primary transition-transform duration-300 hover:scale-110 hover:rotate-12" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Academic Projects & Development
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                University projects showcasing mobile development and programming skills.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              {academicProjects.map((project, index) => (
                <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">📱</div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h4>
                      <p className="text-primary font-medium">{project.institution}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1">
                        <Calendar className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                        <span>{project.duration}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    {project.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex items-start gap-2 transition-all duration-300 hover:translate-x-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 transition-transform duration-300 hover:scale-150"></div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge 
                        key={tech} 
                        variant="secondary" 
                        size="sm"
                        className="transition-all duration-300 hover:scale-110 hover:shadow-md"
                        style={{
                          animation: isExperienceVisible
                            ? `fadeInUp 0.4s ease-out ${techIndex * 0.05}s both`
                            : "none",
                        }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="p-8 max-w-2xl mx-auto hover:shadow-2xl transition-all duration-500 group">
              <Briefcase className="w-12 h-12 text-primary mx-auto mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Let's Work Together
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                I'm always open to discussing new opportunities and exciting projects. Let's create something amazing together!
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                {/* Contact Button */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:gap-3 shadow-lg shadow-primary/25"
                >
                  Get In Touch
                  <ExternalLink className="w-4 h-4 transition-transform duration-300" />
                </a>

                {/* Resume Download */}
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 border border-slate-300 dark:border-slate-700 hover:border-primary text-slate-700 dark:text-slate-300 hover:text-primary px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                >
                  Download Resume
                </a>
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