import React, { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, Building } from "lucide-react";
import { Badge } from "./ui/badge";

const ExperienceCard = ({ experience, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`mb-8 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } transition-all duration-700 ease-out`}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              {experience.title}
            </h3>
            <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-300 mb-2">
              <div className="flex items-center space-x-1">
                <Building size={16} />
                <span className="font-medium">{experience.company}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={14} />
                <span className="text-sm">{experience.location}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
              <Calendar size={14} />
              <span className="text-sm font-medium">{experience.duration}</span>
            </div>
          </div>
          
          {/* Experience Number */}
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {index + 1}
            </span>
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-4 mb-6">
          <h4 className="font-semibold text-slate-700 dark:text-slate-200 mb-3">
            Key Achievements:
          </h4>
          <div className="grid md:grid-cols-2 gap-3">
            {experience.achievements.map((achievement, achievementIndex) => (
              <div key={achievementIndex} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {achievement}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div>
          <h4 className="font-semibold text-slate-700 dark:text-slate-200 mb-3">
            Technologies Used:
          </h4>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, techIndex) => (
              <Badge
                key={techIndex}
                variant="secondary"
                className="bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700 text-xs"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = ({ data }) => {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">
            Work Experience
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            My professional journey in full-stack development, building scalable applications 
            and delivering impactful results.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {data.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-slate-700">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-8 text-center">
            Career Highlights
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">30+</div>
              <div className="text-slate-600 dark:text-slate-300 font-medium">React Components Built</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Reusable & Optimized</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">25%</div>
              <div className="text-slate-600 dark:text-slate-300 font-medium">UI Performance Boost</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Render Time Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">60+</div>
              <div className="text-slate-600 dark:text-slate-300 font-medium">Issues Resolved</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">UI/UX Improvements</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;