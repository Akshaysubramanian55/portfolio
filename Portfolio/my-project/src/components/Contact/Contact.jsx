import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import Navbar from "../Navbar/Navbar";

function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-6 lg:px-16 py-16">
          <div className="max-w-2xl text-center lg:text-left">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Get In Touch</p>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Let's Work Together</h1>
            <p className="text-lg text-slate-600">
              Have a project in mind or just want to say hello? I'd love to hear from you.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info Grid */}
      <div className="container mx-auto px-6 lg:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
            
            {/* Email */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <FaEnvelope className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email</h3>
                  <a
                    href="mailto:akshaysubramanian55@gmail.com"
                    className="text-slate-900 hover:text-blue-600 font-medium transition-colors break-words"
                  >
                    akshaysubramanian55@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <FaPhone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Phone</h3>
                  <a
                    href="tel:+918606570103"
                    className="text-slate-900 hover:text-green-600 font-medium transition-colors"
                  >
                    +91 86065 70103
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Connect With Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/akshay-subramanian"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow hover:shadow-md"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/Akshaysubramanian55"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-slate-800 hover:bg-slate-900 text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow hover:shadow-md"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* CTA Banner */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-sm p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Let's Create Something Amazing</h3>
              <p className="text-blue-100 text-sm opacity-90 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;