import React from "react";
import { CheckCircle } from "lucide-react";

const About = ({ data }) => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">
                {data.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                {data.description}
              </p>
            </div>

            <div className="space-y-4">
              {data.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" size={20} />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">25+</div>
                  <div className="text-slate-600 dark:text-slate-300 font-medium">Projects Built</div>
                </div>
                <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">40%</div>
                  <div className="text-slate-600 dark:text-slate-300 font-medium">Performance Boost</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-3xl p-8 border border-emerald-100 dark:border-emerald-800">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-emerald-600 dark:bg-emerald-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">AM</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-white">Ayush Mishra</h3>
                    <p className="text-slate-600 dark:text-slate-300">Full-Stack Developer</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white dark:bg-slate-700 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-600 dark:text-slate-300 text-sm">React Development</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm">Expert</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div className="bg-emerald-600 dark:bg-emerald-400 h-2 rounded-full w-11/12"></div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-700 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-600 dark:text-slate-300 text-sm">Backend APIs</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm">Advanced</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div className="bg-emerald-600 dark:bg-emerald-400 h-2 rounded-full w-5/6"></div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-700 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-600 dark:text-slate-300 text-sm">Database Design</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm">Proficient</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div className="bg-emerald-600 dark:bg-emerald-400 h-2 rounded-full w-4/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-teal-200 dark:bg-teal-600/20 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-emerald-200 dark:bg-emerald-600/20 rounded-full opacity-30 animate-pulse delay-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;