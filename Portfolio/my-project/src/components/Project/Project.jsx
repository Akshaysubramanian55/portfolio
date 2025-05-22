import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Github, Code, ExternalLink, Send } from "lucide-react";
// Keep original image imports
import pushup from "./images/pushup.png";
import pushup2 from "./images/push2.png";
import Navbar from "../Navbar/Navbar";

function Projects() {
  const [expanded, setExpanded] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  // Animation effect when component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleExpand = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  const projectData = [
    {
      id: 0,
      title: "Smart Gym: AI-Powered Workout Assistant",
      shortDescription: "ML-powered application for workout form correction",
      description: "The Smart Gym application leverages MediaPipe to analyze and correct user posture during workout sessions. Real-time feedback ensures proper form, maximizing effectiveness and reducing injury risks. The application uses complex pose estimation algorithms to track key body points and provides actionable guidance to improve workout efficiency.",
      tags: ["React", "MediaPipe", "TensorFlow", "Machine Learning"],
      images: [pushup, pushup2],
      hasRepo: false,
      repoUrl: "",
      category: "AI",
      featured: true
    },
    {
      id: 1,
      title: "Solar Tracker",
      shortDescription: "IoT solution for optimizing solar panel efficiency",
      description: "Developed a solar tracker system to maximize energy production by optimizing solar panel alignment with the sun. Enhanced efficiency and energy output through innovative design and real-time tracking mechanisms. The system uses light sensors to determine the optimal angle for solar panels and adjusts their position automatically throughout the day.",
      tags: ["Arduino", "IoT", "Renewable Energy", "C++"],
      images: [],
      hasRepo: false,
      repoUrl: "",
      category: "IoT",
      featured: false
    },
    {
      id: 2,
      title: "E-Commerce Website",
      shortDescription: "Full-stack online shopping platform",
      description: "Built an E-Commerce website from scratch using technologies including React, Node.js, and MongoDB. This project demonstrates my ability to independently plan, execute, and deliver a complex web application while showcasing proficiency in both front-end and back-end development. Features include product browsing, adding items to the cart, placing orders, and allowing sellers to add new products.",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      images: [],
      hasRepo: true,
      repoUrl: "https://github.com/Akshaysubramanian55/ecommerceproject",
      category: "Web",
      featured: true
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projectData 
    : projectData.filter(project => project.category === activeFilter);

  const categories = ["all", ...new Set(projectData.map(project => project.category))];

  return (
    <div className="bg-gradient-to-b from-slate-900 via-indigo-950 to-black min-h-screen text-white">
      <Navbar />

      {/* Animated Background Element */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600 rounded-full opacity-10 blur-3xl"></div>
      </div>

      {/* Header Section */}
      <div className={`container mx-auto pt-20 pb-12 px-6 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <div className="inline-block p-2 px-6 bg-indigo-900/30 backdrop-blur-sm rounded-full mb-4 border border-indigo-500/20">
            <span className="text-indigo-300 font-medium tracking-wide">Portfolio Showcase</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
              My Projects
            </span>
          </h1>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-12 bg-indigo-500/50"></div>
            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
            <div className="h-px w-12 bg-indigo-500/50"></div>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            A curated collection of innovative solutions showcasing my expertise in software development, 
            problem-solving, and technical creativity.
          </p>
        </div>

       

        {/* Projects Grid */}
        <div className="space-y-16 max-w-5xl mx-auto">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className={`bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Project Header */}
              <div className="relative">
                {project.featured && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg z-10">
                    Featured
                  </div>
                )}
                <div 
                  className="p-8 flex justify-between items-center cursor-pointer relative group"
                  onClick={() => toggleExpand(project.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-indigo-900/40 text-indigo-300 text-xs font-medium rounded-full border border-indigo-500/20">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-slate-300 mt-3 font-light max-w-3xl">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="ml-4 bg-indigo-900/20 p-3 rounded-full border border-indigo-500/20 hover:bg-indigo-800/30 transition-all duration-300 group-hover:scale-110">
                    {expanded === project.id ? 
                      <ChevronUp size={20} className="text-indigo-300" /> : 
                      <ChevronDown size={20} className="text-indigo-300" />
                    }
                  </div>
                </div>
              </div>

              {/* Expanded Project Content */}
              {expanded === project.id && (
                <div className="px-8 pb-8 border-t border-indigo-900/20 pt-6">
                  {/* Project Description */}
                  <p className="text-slate-300 mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Project Tags */}
                  <div className="mb-8">
                    <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="px-4 py-1.5 bg-slate-800 text-indigo-300 text-sm rounded-md border border-slate-700 flex items-center"
                        >
                          <Code size={14} className="mr-2 text-indigo-400" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Project Images */}
                  {project.images.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">Project Gallery</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {project.images.map((img, i) => (
                          <div key={i} className="overflow-hidden rounded-xl shadow-lg border border-slate-700 group">
                            <img 
                              src={img} 
                              alt={`${project.title} screenshot ${i+1}`} 
                              className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Project Links */}
                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex gap-4">
                      {project.hasRepo && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-indigo-500/20 transform hover:-translate-y-1"
                        >
                          <Github size={18} className="mr-2" />
                          View Repository
                        </a>
                      )}
                    </div>
                    
                    {/* Technologies badges in condensed form */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Built with:</span>
                      {project.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 bg-slate-800/60 rounded text-slate-300">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 2 && (
                        <span className="text-xs px-2 py-0.5 bg-slate-800/60 rounded text-slate-300">
                          +{project.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Contact CTA */}
        <div className="mt-24 mb-8 max-w-3xl mx-auto bg-gradient-to-r from-indigo-900/30 to-purple-900/30 rounded-2xl p-12 border border-indigo-500/20 backdrop-blur-sm text-center">
          <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300">
            Interested in collaboration?
          </h3>
          <p className="text-slate-300 mb-8">
            I'm always open to discussing product design work or partnership opportunities.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-indigo-500/20 transform hover:-translate-y-1"
          >
            <Send size={18} className="mr-2" />
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
}

export default Projects;