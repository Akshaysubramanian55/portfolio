import React from "react";
import Navbar from "../Navbar/Navbar";
import Akshay from "./Images/akshay.jpg";
import { FaLinkedin, FaGithub, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";
import { SiTailwindcss, SiExpress } from "react-icons/si";
import Resumepdf from "./Images/AkshaySubramanianresume.pdf";

function About() {
  const linkedinUsername = "akshay-subramanian";

  const downloadResume = () => {
    window.open(Resumepdf, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Profile Image */}
          <div className="relative mb-8 lg:mb-0 lg:w-1/3">
            <div className="w-64 h-64 lg:w-80 lg:h-80 mx-auto">
              <div className="absolute inset-0 bg-purple-500 rounded-full opacity-20 blur-lg transform -translate-x-2 translate-y-2"></div>
              <img 
                src={Akshay} 
                alt="Akshay Subramanian" 
                className="relative rounded-full shadow-2xl border-4 border-purple-500/30 w-full h-full object-cover transition-all duration-500 hover:border-purple-500"
              />
            </div>
          </div>

          {/* Intro Content */}
          <div className="lg:w-2/3">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-medium text-purple-400 mb-1">Full Stack Web Developer</h2>
                <h1 className="text-4xl lg:text-6xl font-bold mb-4">Hello, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">Akshay Subramanian</span></h1>
              </div>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate MERN stack developer dedicated to crafting engaging and user-centered web applications. 
                With a keen eye for detail and a problem-solving mindset, I develop innovative solutions that deliver 
                exceptional user experiences. Let's collaborate to bring your digital vision to life!
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button 
                  onClick={downloadResume} 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium py-3 px-8 rounded-lg shadow-lg hover:shadow-purple-500/30 transition-all duration-300 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Resume
                </button>
                <a 
                  href="/contact" 
                  className="border border-purple-500 text-purple-400 font-medium py-3 px-8 rounded-lg hover:bg-purple-500/10 transition-all duration-300"
                >
                  Contact Me
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-6 pt-4">
                <a 
                  href={`https://www.linkedin.com/in/${linkedinUsername}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-500 hover:text-blue-400 hover:scale-110 transition-all duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin size={32} />
                </a>
                <a 
                  href="https://github.com/Akshaysubramanian55" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-300 hover:text-white hover:scale-110 transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={32} />
                </a>
                <div className="h-8 w-px bg-gray-700"></div>
                <span className="text-gray-400 text-sm">Let's connect!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-gradient-to-b from-black/60 to-gray-900/60 backdrop-blur-sm py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h3 className="text-purple-400 font-medium mb-2">What I Do Best</h3>
            <h2 className="text-4xl font-bold">Technical Skills</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: <FaHtml5 size={40} className="text-orange-500" />, name: "HTML", level: "Advanced" },
              { icon: <FaCss3Alt size={40} className="text-blue-500" />, name: "CSS", level: "Advanced" },
              { icon: <SiTailwindcss size={40} className="text-cyan-400" />, name: "Tailwind", level: "Intermediate" },
              { icon: <FaJs size={40} className="text-yellow-400" />, name: "JavaScript", level: "Advanced" },
              { icon: <FaReact size={40} className="text-blue-400" />, name: "React", level: "Advanced" },
              { icon: <FaNodeJs size={40} className="text-green-500" />, name: "Node.js", level: "Intermediate" },
              { icon: <SiExpress size={40} className="text-gray-300" />, name: "Express", level: "Intermediate" },
              { icon: <FaDatabase size={40} className="text-green-400" />, name: "MongoDB", level: "Intermediate" },
            ].map((skill, index) => (
              <div 
                key={index} 
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center hover:bg-gray-700/50 transition-all duration-300 hover:shadow-md hover:shadow-purple-500/20 group"
              >
                <div className="mb-3 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <p className="text-sm text-gray-400">{skill.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      

    </div>
  );
}

export default About;