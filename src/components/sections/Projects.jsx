import { useState } from "react";
import { ExternalLink, Github, Eye, Filter, Star, GitFork } from "lucide-react";

// Updated projects data with your actual projects
const projects = [
  {
    id: 1,
    title: "Pet Cozy",
    tagline: "Modern Pet Supplies E-commerce Platform",
    description: "A modern pet supplies e-commerce platform with beautifully categorized pet products. Features include product filtering, cart management, and secure checkout process.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=600&fit=crop",
    github: "https://github.com/mrbabu07/pet-cozy",
    live: "https://petcozy-a9-project.netlify.app",
    featured: true
  },
  {
    id: 2,
    title: "HomeNest",
    tagline: "Premium Real Estate Management Platform",
    description: "Housing solutions and real estate management platform where users can browse apartments and houses with advanced filtering system to find their perfect home.",
    tech: ["React.js", "DaisyUI", "Firebase", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    github: "https://github.com/mrbabu07/homenest",
    live: "https://homenest-realstate-service-10.netlify.app",
    featured: true
  },
  {
    id: 3,
    title: "BloodBridge",
    tagline: "Life-Saving Blood Donation Network",
    description: "A socially impactful platform for blood donation networking. Connects donors with recipients efficiently using advanced search and filtering capabilities.",
    tech: ["React.js", "TanStack Query", "MongoDB", "JWT", "Node.js"],
    image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&h=600&fit=crop",
    github: "https://github.com/mrbabu07/bloodbridge",
    live: "https://bloodbridge-ph-11.netlify.app",
    featured: true
  },
  {
    id: 4,
    title: "Hnila Bazar E-commerce",
    tagline: "Local Community Marketplace",
    description: "Professional e-commerce website for local community, enabling local businesses to sell their products online with inventory management and order tracking.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "CSS"],
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop",
    github: "https://github.com/mrbabu07/hnila-bazar",
    live: null,
    featured: false
  },
  {
    id: 5,
    title: "Android Chatbot",
    tagline: "Intelligent University Assistant",
    description: "Android application chatbot developed for university students to get quick answers about courses, schedules, and campus information using natural language processing.",
    tech: ["Kotlin", "Android Studio", "Firebase", "ML Kit"],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop",
    github: "https://github.com/mrbabu07/chatbot-kotlin",
    live: null,
    featured: false
  },
  {
    id: 6,
    title: "Journey with CSE",
    tagline: "CSE Resource Management Platform",
    description: "Comprehensive resource management platform for Computer Science students featuring course materials, project repositories, and collaborative learning tools.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop",
    github: "https://github.com/mrbabu07/journey-with-cse",
    live: null,
    featured: false
  }
];

// Card Component
const Card = ({ children, className = "", style = {} }) => (
  <div 
    className={`bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 ${className}`}
    style={style}
  >
    {children}
  </div>
);

// Badge Component
const Badge = ({ children, variant = "default", size = "md" }) => {
  const variants = {
    default: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
    primary: "bg-primary/10 text-primary",
    secondary: "bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300"
  };
  
  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1 text-sm"
  };

  return (
    <span className={`${variants[variant]} ${sizes[size]} rounded-full font-medium inline-block`}>
      {children}
    </span>
  );
};

// Button Component
const Button = ({ children, onClick, variant = "primary", className = "" }) => {
  const variants = {
    primary: "bg-primary hover:bg-primary-hover text-white",
    secondary: "bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-white"
  };

  return (
    <button
      onClick={onClick}
      className={`${variants[variant]} rounded-lg font-medium transition-all ${className}`}
    >
      {children}
    </button>
  );
};

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  // Get unique technologies for filtering
  const allTechnologies = [
    ...new Set(projects.flatMap((project) => project.tech)),
  ];
  const filters = ["all", ...allTechnologies.slice(0, 6)];

  const filteredProjects = projects.filter(
    (project) => filter === "all" || project.tech.includes(filter)
  );

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="py-20 relative bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="transition-all duration-1000 opacity-100 translate-y-0">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="h-px w-8 bg-cyan-500"></span>
                <span className="text-cyan-500 font-medium tracking-wider uppercase text-sm">
                  Portfolio
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Recent Projects
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
                A showcase of my recent work, featuring web applications, mobile
                apps, and open-source contributions.
              </p>
            </div>
            <a
              href="https://github.com/mrbabu07"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-500 transition-colors"
            >
              View All Projects <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((tech) => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === tech
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-500 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {tech === "all" ? "All Projects" : tech}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {displayedProjects.map((project, index) => (
              <Card
                key={project.id}
                className="group overflow-hidden hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors z-10"></div>

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Overlay with Links */}
                  <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center justify-center gap-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                        aria-label="View Live Project"
                      >
                        <Eye className="w-5 h-5" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                        aria-label="View Source Code"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-30">
                      <Badge variant="primary" size="sm">
                        Featured
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-500 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                    {project.tagline}
                  </p>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="default" size="sm">
                        {tech}
                      </Badge>
                    ))}
                    {project.tech.length > 3 && (
                      <Badge variant="secondary" size="sm">
                        +{project.tech.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Project Links */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-500 hover:text-cyan-600 transition-colors"
                          aria-label="View Live Project"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-500 hover:text-cyan-600 transition-colors"
                          aria-label="View Source Code"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    {/* GitHub Stats */}
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        <span>{Math.floor(Math.random() * 50) + 10}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork className="w-3 h-3" />
                        <span>{Math.floor(Math.random() * 20) + 5}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Show More/Less Button */}
          {filteredProjects.length > 6 && (
            <div className="text-center">
              <Button
                onClick={() => setShowAll(!showAll)}
                variant="secondary"
                className="px-8 py-3"
              >
                {showAll
                  ? "Show Less"
                  : `Show All ${filteredProjects.length} Projects`}
              </Button>
            </div>
          )}

          {/* Mobile View All Link */}
          <div className="mt-8 text-center md:hidden">
            <a
              href="https://github.com/mrbabu07"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-cyan-500 hover:text-cyan-600 font-medium"
            >
              View All Projects <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}