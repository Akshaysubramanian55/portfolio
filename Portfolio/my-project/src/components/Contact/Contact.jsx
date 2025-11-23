import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import emailjs from 'emailjs-com';
import Swal from 'sweetalert2';
import Navbar from "../Navbar/Navbar";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  }

  function sendEmail(e) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      Swal.fire({
        icon: 'error',
        title: 'Oops!',
        text: 'All fields are required.'
      });
      return;
    }

    setIsSubmitting(true);

    emailjs.send('service_q388qxm', 'template_2zz523l', {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    }, 'gfAkgIhxc_2S7ZzB5')
      .then((result) => {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Message sent successfully.'
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
        setIsSubmitting(false);
      }, (error) => {
        Swal.fire({
          icon: 'error',
          title: 'Error!',
          text: 'Failed to send the message, please try again later.'
        });
        setIsSubmitting(false);
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Navbar/>
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-6 lg:px-16 py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Get In Touch</p>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Let's Work Together</h1>
            <p className="text-lg text-slate-600">Have a project in mind or just want to say hello? I'd love to hear from you.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-10 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      placeholder="Enter Name"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 bg-slate-50 transition-all"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="Enter email"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 bg-slate-50 transition-all"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Subject
                  </label>
                  <input
                    name="subject"
                    type="text"
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 bg-slate-50 transition-all"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 bg-slate-50 transition-all resize-none"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
                <button
                  onClick={sendEmail}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <FaEnvelope className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Email</h3>
                  <a 
                    href="mailto:akshaysubramanian55@gmail.com" 
                    className="text-slate-900 hover:text-blue-600 transition-colors font-medium break-all"
                  >
                    akshaysubramanian55@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 rounded-full p-3">
                  <FaPhone className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Phone</h3>
                  <a 
                    href="tel:+918606570103" 
                    className="text-slate-900 hover:text-green-600 transition-colors font-medium"
                  >
                    +91-8606570103
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Connect With Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/akshay-subramanian"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 transition-all hover:scale-110 shadow-md"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-6 h-6" />
                </a>
                <a
                  href="https://github.com/Akshaysubramanian55"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 hover:bg-slate-900 text-white rounded-lg p-3 transition-all hover:scale-110 shadow-md"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Let's Create Something Amazing</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;