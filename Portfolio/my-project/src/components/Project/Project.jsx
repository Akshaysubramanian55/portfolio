import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Github, Code, Send } from "lucide-react";
import Navbar from "../Navbar/Navbar";

import pushup from "./images/pushup.png";
import pushup2 from "./images/push2.png";

function Projects() {
  const [expanded, setExpanded] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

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
      title: "Bargain Market",
      shortDescription: "Helps Seller to add product and buyer to buy product after bargain",
      description: "Designed and developed Full-stack platform for real-time agricultural price negotiation with AI pricing and multi role dashboards",
      tags: [ "Nodejs", "MongoDb", "React"],
      images: [],
      hasRepo: true,
      repoUrl: "https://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@github.com/Akshaysubramanian55/marketbargain.git",
      category: "Mern",
      featured: false
    },
    {
      id: 2,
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
      id: 3,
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
    <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 min-h-screen text-gray-900">
      <Navbar />

      <div className="absolute inset-0 overflow-hidden pointer-events-none mt-10 z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-cyan-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className={`container mx-auto pt-20 pb-12 px-6 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <div className="inline-block p-2 px-6 bg-teal-50 backdrop-blur-sm rounded-full mb-4 border border-teal-200">
            <span className="text-teal-700 font-medium tracking-wide">Portfolio Showcase</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600">
              My Projects
            </span>
          </h1>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-12 bg-teal-300"></div>
            <div className="w-2 h-2 rounded-full bg-teal-500"></div>
            <div className="h-px w-12 bg-teal-300"></div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            A curated collection of innovative solutions showcasing my expertise in software development, 
            problem-solving, and technical creativity.
          </p>
        </div>

        <div className="space-y-16 max-w-5xl mx-auto">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className={`bg-white backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              
              <div className="relative">
                {project.featured && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg z-10">
                    Featured
                  </div>
                )}
                <div 
                  className="p-8 flex justify-between items-center cursor-pointer relative group"
                  onClick={() => toggleExpand(project.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-full border border-teal-200">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-gray-600 mt-3 font-light max-w-3xl">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="ml-4 bg-teal-50 p-3 rounded-full border border-teal-200 hover:bg-teal-100 transition-all duration-300 group-hover:scale-110">
                    {expanded === project.id ? 
                      <ChevronUp size={20} className="text-teal-600" /> : 
                      <ChevronDown size={20} className="text-teal-600" />
                    }
                  </div>
                </div>
              </div>

              {/* Expanded Project Content */}
              {expanded === project.id && (
                <div className="px-8 pb-8 border-t border-gray-200 pt-6">
                  {/* Project Description */}
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Project Tags */}
                  <div className="mb-8">
                    <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="px-4 py-1.5 bg-gray-50 text-teal-700 text-sm rounded-md border border-gray-200 flex items-center hover:bg-teal-50 transition-colors"
                        >
                          <Code size={14} className="mr-2 text-teal-600" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Project Images */}
                  {project.images.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">Project Gallery</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {project.images.map((img, i) => (
                          <div key={i} className="overflow-hidden rounded-xl shadow-md border border-gray-200 group">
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
                  <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex gap-4">
                      {project.hasRepo && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                        >
                          <Github size={18} className="mr-2" />
                          View Repository
                        </a>
                      )}
                    </div>
                    
                    {/* Technologies badges in condensed form */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Built with:</span>
                      {project.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-700 border border-gray-200">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 2 && (
                        <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-700 border border-gray-200">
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
        <div className="mt-24 mb-8 max-w-3xl mx-auto bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-12 border border-teal-200 backdrop-blur-sm text-center shadow-lg">
          <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600">
            Interested in collaboration?
          </h3>
          <p className="text-gray-600 mb-8">
            I'm always open to discussing product design work or partnership opportunities.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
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