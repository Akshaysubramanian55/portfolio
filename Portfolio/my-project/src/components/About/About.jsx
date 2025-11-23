import React, { useState, useEffect } from "react";
import Navbar from "../Navbar/Navbar";
import Akshay from "./Images/akshay.jpg";
import {
  FaLinkedin,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";
import { SiTailwindcss, SiExpress } from "react-icons/si";
import Resumepdf from "./Images/AkshaySubramanianresume.pdf";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const linkedinUsername = "akshay-subramanian";
  const githubUsername = "Akshaysubramanian55";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const downloadResume = () => {
    window.open(Resumepdf, "_blank");
  };

  const skills = [
    { icon: <FaHtml5 className="text-orange-500" />, name: "HTML", level: "Advanced" },
    { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS", level: "Advanced" },
    { icon: <SiTailwindcss className="text-cyan-500" />, name: "Tailwind CSS", level: "Intermediate" },
    { icon: <FaJs className="text-yellow-500" />, name: "JavaScript", level: "Advanced" },
    { icon: <FaReact className="text-sky-500" />, name: "React", level: "Advanced" },
    { icon: <FaNodeJs className="text-emerald-500" />, name: "Node.js", level: "Intermediate" },
    { icon: <SiExpress className="text-gray-700" />, name: "Express", level: "Intermediate" },
    { icon: <FaDatabase className="text-green-500" />, name: "MongoDB", level: "Intermediate" },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Profile Image */}
            <div className="flex-shrink-0 flex justify-center lg:justify-start">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <img
                  src={Akshay}
                  alt="Akshay Subramanian"
                  className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full object-cover border-4 border-white shadow-xl"
                />
              </div>
            </div>

            {/* Intro Content */}
            <div className="text-center lg:text-left max-w-2xl">
              <div className="inline-block px-4 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 rounded-full mb-4 border border-blue-100">
                Full Stack Developer
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-gray-900">
                Akshay Subramanian
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                Full Stack Developer specializing in building responsive, scalable web applications using modern JavaScript frameworks and cloud-native architectures.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
                <button
                  onClick={downloadResume}
                  className="px-8 py-3.5 bg-blue-600 text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 hover:shadow-md transition-all duration-200 flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Resume
                </button>
                <a
                  href="/contact"
                  className="px-8 py-3.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
                >
                  Get in Touch
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-5">
                <a
                  href={`https://www.linkedin.com/in/${linkedinUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={26} />
                </a>
                <a
                  href={`https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  aria-label="GitHub"
                >
                  <FaGithub size={26} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expertise in modern web technologies for building enterprise-grade applications
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 text-center border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                style={{
                  animation: `fadeIn 0.5s ease-out ${index * 0.08}s both`
                }}
              >
                <div className="text-5xl mb-4 flex justify-center">
                  {skill.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1.5 text-base">{skill.name}</h3>
                <p className="text-sm text-gray-500">{skill.level}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
}

export default About;