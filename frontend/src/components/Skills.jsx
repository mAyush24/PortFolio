import React, { useState, useEffect, useRef } from "react";
import { Badge } from "./ui/badge";

const AnimatedProgress = ({ skill, delay = 0 }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (progressRef.current) {
      observer.observe(progressRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= skill.level) {
              clearInterval(interval);
              return skill.level;
            }
            return prev + 2;
          });
        }, 20);

        return () => clearInterval(interval);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.level, delay]);

  return (
    <div ref={progressRef} className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-500 dark:to-teal-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

const SkillCategory = ({ title, skills, icon, delay = 0 }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-400 dark:to-teal-500 rounded-lg flex items-center justify-center text-white text-lg font-bold">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h3>
      </div>
      
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <AnimatedProgress
            key={skill.name}
            skill={skill}
            delay={delay + (index * 100)}
          />
        ))}
      </div>
    </div>
  );
};

const Skills = ({ data }) => {
  const skillCategories = [
    {
      title: "Languages",
      skills: data.languages,
      icon: "JS",
      delay: 0
    },
    {
      title: "Frontend",
      skills: data.frontend,
      icon: "FE",
      delay: 200
    },
    {
      title: "Backend",
      skills: data.backend,
      icon: "BE",
      delay: 400
    },
    {
      title: "Databases",
      skills: data.databases,
      icon: "DB",
      delay: 600
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">
            Skills & Technologies
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            I work with modern technologies and frameworks to build scalable, 
            efficient, and user-friendly applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.title}
              title={category.title}
              skills={category.skills}
              icon={category.icon}
              delay={category.delay}
            />
          ))}
        </div>

        {/* Tools & Technologies */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-gray-100 dark:border-slate-700">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center">
            Tools & Technologies I Use
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {data.tools.map((tool, index) => (
              <Badge
                key={tool.name}
                className="bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-gray-200 dark:border-slate-600 px-4 py-2 text-sm font-medium hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-200 dark:hover:border-emerald-600 transition-all duration-200 cursor-default"
              >
                {tool.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">12+</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium">Technologies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">25+</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">40%</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium">Performance Boost</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">2+</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;