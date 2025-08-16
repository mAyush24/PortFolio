import React, { useState } from "react";
import { ExternalLink, Github, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Project Image */}
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-emerald-600 text-white border-none">
              <Star size={12} className="mr-1" />
              Featured
            </Badge>
          </div>
        )}

        {/* Hover Links */}
        <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="sm"
            className="bg-white/90 text-slate-800 hover:bg-white"
            onClick={() => window.open(project.githubUrl, "_blank")}
          >
            <Github size={16} />
          </Button>
          <Button
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() => window.open(project.liveUrl, "_blank")}
          >
            <ExternalLink size={16} />
          </Button>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, techIndex) => (
            <Badge
              key={techIndex}
              variant="secondary"
              className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-900 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Highlights */}
        <div className="space-y-2">
          {project.highlights.slice(0, isHovered ? project.highlights.length : 2).map((highlight, highlightIndex) => (
            <div key={highlightIndex} className="flex items-start space-x-2 text-sm">
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-slate-600 dark:text-slate-300">{highlight}</span>
            </div>
          ))}
          
          {!isHovered && project.highlights.length > 2 && (
            <div className="text-sm text-slate-500 dark:text-slate-400 italic">
              +{project.highlights.length - 2} more features...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = ({ data }) => {
  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development,
            real-time applications, and modern web technologies.
          </p>
        </div>

        {/* Projects Grid - All uniform cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* More Projects CTA */}
        <div className="text-center mt-16">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white dark:border-emerald-400 dark:text-emerald-400 dark:hover:bg-emerald-600 dark:hover:text-white px-8 py-3"
            onClick={() => window.open("https://github.com/mAyush24", "_blank")}
          >
            View All Projects on GitHub
            <Github className="ml-2" size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;