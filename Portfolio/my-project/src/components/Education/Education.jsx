import React, { useState, useEffect } from "react";
import { BookOpen, Calendar, MapPin, Award, ChevronRight, Star, Code } from "lucide-react";
import Navbar from "../Navbar/Navbar";

const Education = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({...prev, [entry.target.id]: true}));
          }
        });
      },
      { threshold: 0.3 }
    );

    // Simulate IntersectionObserver for this demo (in real app use actual elements)
    setTimeout(() => {
      ["journey-1", "journey-2", "journey-3"].forEach(id => {
        setIsVisible(prev => ({...prev, [id]: true}));
      });
    }, 500);

    return () => observer.disconnect();
  }, []);

  const educationItems = [
    {
      id: "journey-1",
      title: "Bachelor Of Electronics & Communication",
      institution: "Adi Shankara Institute Of Engineering & Technology",
      period: "2019-2023",
      details: "Kerala Technological University",
      grade: "CGPA: 8.3",
      icon: <BookOpen size={24} />,
      color: "emerald",
      side: "right"
    },
    {
      id: "journey-2",
      title: "Higher Secondary Education",
      institution: "Government Higher Secondary School Cheranalloor",
      period: "2017-2019",
      details: "Kerala State Board",
      grade: "92%",
      icon: <BookOpen size={24} />,
      color: "cyan",
      side: "left"
    },
    {
      id: "journey-3",
      title: "Secondary Education",
      institution: "S.T Joseph's Public School Thottuva",
      period: "2017",
      details: "Central Board Of Secondary Education",
      grade: "CGPA: 10",
      icon: <BookOpen size={24} />,
      color: "amber",
      side: "right"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100">
      <Navbar/>
      {/* Header */}
      <div className="relative bg-gray-800 py-12 md:py-16 border-b border-gray-700">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900 to-cyan-900"></div>
          {/* Professional pattern overlay */}
          <div className="absolute inset-0 opacity-5" style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-100">
              Academic 
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400">
                Qualifications
              </span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto">
              A comprehensive overview of my educational background and academic achievements
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Roadmap - Mobile and Desktop views */}
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 relative">
        {/* Desktop Timeline (hidden on mobile) */}
        <div className="hidden md:block">
          {/* The road/timeline */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 to-cyan-500 transform -translate-x-1/2"></div>
          
          {/* Journey Items */}
          <div className="relative z-10">
            {educationItems.map((item) => (
              <div 
                key={item.id}
                id={item.id}
                className={`flex items-center mb-24 ${
                  item.side === "left" ? "flex-row-reverse" : ""
                }`}
              >
                {/* Content Box */}
                <div 
                  className={`w-5/12 ${item.side === "right" ? "pr-12 text-right" : "pl-12"} ${
                    isVisible[item.id] 
                      ? "opacity-100 transform translate-y-0" 
                      : "opacity-0 transform translate-y-8"
                  } transition-all duration-700 ease-out`}
                >
                  <div 
                    className={`bg-gray-800 rounded-xl p-6 border-l-4 ${
                      item.color === "emerald" ? "border-teal-500" :
                      item.color === "cyan" ? "border-cyan-500" :
                      "border-amber-500"
                    } shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className={`flex ${item.side === "right" ? "justify-end" : ""} mb-3`}>
                      <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded ${
                        item.color === "emerald" ? "bg-teal-900 text-teal-300" :
                        item.color === "cyan" ? "bg-cyan-900 text-cyan-300" :
                        "bg-amber-900 text-amber-300"
                      }`}>
                        {item.color === "emerald" ? "Bachelor's" : 
                         item.color === "cyan" ? "Higher Secondary" : "Secondary"}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 text-gray-100">{item.title}</h3>
                    
                    <div className={`flex items-center text-gray-300 mb-2 ${
                      item.side === "right" ? "justify-end" : ""
                    }`}>
                      <MapPin size={16} className={item.side === "right" ? "ml-2" : "mr-2"} />
                      <p>{item.institution}</p>
                    </div>
                    
                    <div className={`flex items-center text-gray-400 ${
                      item.side === "right" ? "justify-end" : ""
                    }`}>
                      <Calendar size={16} className={item.side === "right" ? "ml-2" : "mr-2"} />
                      <p>{item.period}</p>
                    </div>
                    
                    <div className={`mt-4 pt-4 border-t border-gray-700 flex ${
                      item.side === "right" ? "justify-end" : "justify-start"
                    }`}>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full ${
                        item.color === "emerald" ? "bg-teal-900 text-teal-300" :
                        item.color === "cyan" ? "bg-cyan-900 text-cyan-300" :
                        "bg-amber-900 text-amber-300"
                      }`}>
                        <Award size={14} className="mr-1" />
                        <span className="text-sm font-medium">{item.grade}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Center Icon */}
                <div className="w-2/12 flex justify-center relative">
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center z-10 text-white ${
                      isVisible[item.id] 
                        ? "opacity-100 scale-100" 
                        : "opacity-0 scale-50"
                    } transition-all duration-500 ease-out ${
                      item.color === "emerald" ? "bg-teal-500" :
                      item.color === "cyan" ? "bg-cyan-500" :
                      "bg-amber-500"
                    }`}
                  >
                    {item.icon}
                  </div>
                  
                  {/* Horizontal connector to the timeline */}
                  <div 
                    className={`absolute top-1/2 w-1/2 h-px ${
                      item.color === "emerald" ? "bg-teal-400" :
                      item.color === "cyan" ? "bg-cyan-400" :
                      "bg-amber-400"
                    } ${item.side === "left" ? "left-0" : "right-0"} ${
                      isVisible[item.id] ? "opacity-100" : "opacity-0"
                    } transition-opacity duration-700 delay-300`}
                  ></div>
                </div>
                
                {/* Year pill on opposite side */}
                <div 
                  className={`w-5/12 ${
                    isVisible[item.id] 
                      ? "opacity-100 transform translate-y-0" 
                      : "opacity-0 transform translate-y-8"
                  } transition-all duration-700 ease-out delay-200`}
                >
                  <div className={`flex ${item.side === "left" ? "justify-end pr-12" : "pl-12"}`}>
                    <div className="bg-gray-700 border border-gray-600 rounded-full px-4 py-1 text-sm shadow">
                      <span className={`${
                        item.color === "emerald" ? "text-teal-300" :
                        item.color === "cyan" ? "text-cyan-300" :
                        "text-amber-300"
                      } font-medium`}>
                        {item.period.split(" - ")[0]}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile Timeline (Vertical, shown only on mobile) */}
        <div className="md:hidden relative">
          {/* Vertical timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 to-cyan-500"></div>
          
          {/* Mobile journey items */}
          <div className="relative z-10">
            {educationItems.map((item) => (
              <div 
                key={item.id + "-mobile"}
                className={`pl-12 relative mb-12 ${
                  isVisible[item.id] 
                    ? "opacity-100 transform translate-y-0" 
                    : "opacity-0 transform translate-y-8"
                } transition-all duration-700 ease-out`}
              >
                {/* Timeline dot */}
                <div 
                  className={`absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center z-10 text-white ${
                    item.color === "emerald" ? "bg-teal-500" :
                    item.color === "cyan" ? "bg-cyan-500" :
                    "bg-amber-500"
                  }`}
                >
                  {React.cloneElement(item.icon, { size: 16 })}
                </div>
                
                {/* Horizontal connector */}
                <div className={`absolute top-4 left-8 w-4 h-px ${
                  item.color === "emerald" ? "bg-teal-400" :
                  item.color === "cyan" ? "bg-cyan-400" :
                  "bg-amber-400"
                }`}></div>
                
                {/* Content card */}
                <div 
                  className={`bg-gray-800 rounded-xl p-4 border-l-4 ${
                    item.color === "emerald" ? "border-teal-500" :
                    item.color === "cyan" ? "border-cyan-500" :
                    "border-amber-500"
                  } shadow-lg w-full`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded ${
                      item.color === "emerald" ? "bg-teal-900 text-teal-300" :
                      item.color === "cyan" ? "bg-cyan-900 text-cyan-300" :
                      "bg-amber-900 text-amber-300"
                    }`}>
                      {item.color === "emerald" ? "Bachelor's" : 
                       item.color === "cyan" ? "Higher Secondary" : "Secondary"}
                    </span>
                    
                    <div className="bg-gray-700 border border-gray-600 rounded-full px-3 py-0.5 text-xs">
                      <span className={`${
                        item.color === "emerald" ? "text-teal-300" :
                        item.color === "cyan" ? "text-cyan-300" :
                        "text-amber-300"
                      } font-medium`}>
                        {item.period}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 text-gray-100 break-words">{item.title}</h3>
                  
                  <div className="flex items-start text-gray-300 mb-2">
                    <MapPin size={16} className="mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{item.institution}</p>
                  </div>
                  
                  <div className="flex items-center text-gray-400">
                    <Calendar size={16} className="mr-2 flex-shrink-0" />
                    <p className="text-sm">{item.details}</p>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full ${
                      item.color === "emerald" ? "bg-teal-900 text-teal-300" :
                      item.color === "cyan" ? "bg-cyan-900 text-cyan-300" :
                      "bg-amber-900 text-amber-300"
                    }`}>
                      <Award size={14} className="mr-1" />
                      <span className="text-sm font-medium">{item.grade}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* End point - Visible on both mobile and desktop */}
        <div className="relative z-10 flex justify-center mt-8">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-800 border-4 border-teal-500 flex items-center justify-center shadow-lg">
            <Award size={24} className="text-teal-400 md:hidden" />
            <Award size={30} className="text-teal-400 hidden md:block" />
          </div>
        </div>
      </div>
      
      
      {/* Footer decorative element */}
      <div className="h-1 bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400"></div>
    </div>
  );
};

export default Education;