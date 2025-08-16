import React from "react";
import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Ayush Mishra</h3>
            <p className="text-slate-300 dark:text-slate-400 leading-relaxed">
              Full-stack developer passionate about creating exceptional digital experiences 
              with modern technologies.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/mAyush24"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 dark:text-slate-500 hover:text-white dark:hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/ayush-mishra-a97a93258/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 dark:text-slate-500 hover:text-white dark:hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:ayush2524mishra@gmail.com"
                className="text-slate-400 dark:text-slate-500 hover:text-white dark:hover:text-white transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Projects", "Skills", "Experience", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase());
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="text-slate-300 dark:text-slate-400 hover:text-emerald-400 dark:hover:text-emerald-400 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Get In Touch</h4>
            <div className="space-y-2 text-slate-300 dark:text-slate-400">
              <p>Delhi, India</p>
              <p>+91-9044858466</p>
              <p>ayush2524mishra@gmail.com</p>
              <p className="text-emerald-400 font-medium">Available for opportunities</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700 dark:border-slate-800 text-center">
          <p className="text-slate-400 dark:text-slate-500 flex items-center justify-center">
            Made with <Heart className="mx-2 text-red-400" size={16} /> by Ayush Mishra © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;