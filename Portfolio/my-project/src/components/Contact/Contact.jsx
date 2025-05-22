import React, { useState } from "react";
import { FaLinkedin, FaGithub } from 'react-icons/fa';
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
    <div>
      <Navbar />
      <section className="min-h-screen bg-gradient-to-b from-gray-900 to-black shadow-lg text-white py-16">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="contact-header text-center mb-12">
            <h3 className="text-lg font-semibold uppercase tracking-widest">Contact Me</h3>
            <h1 className="text-3xl lg:text-5xl font-extrabold text-white">Reach out for a new project or to say hello</h1>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-8">
            {/* Contact Form Section */}
            <div className="contact-form bg-white p-8 rounded-lg shadow-2xl w-full md:w-1/2">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send me a message</h3>
              <form onSubmit={sendEmail}>
                <div className="form-field mb-6">
                  <label htmlFor="name" className="block text-sm text-gray-600">Your Name</label>
                  <input
                    name="name"
                    type="text"
                    id="name"
                    placeholder="Your Name"
                    className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field mb-6">
                  <label htmlFor="email" className="block text-sm text-gray-600">Your Email</label>
                  <input
                    name="email"
                    type="email"
                    id="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field mb-6">
                  <label htmlFor="subject" className="block text-sm text-gray-600">Subject</label>
                  <input
                    name="subject"
                    type="text"
                    id="subject"
                    placeholder="Subject"
                    className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field mb-6">
                  <label htmlFor="message" className="block text-sm text-gray-600">Your Message</label>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Your Message"
                    className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  type="submit"
                  value={isSubmitting ? "Sending..." : "Send"}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md cursor-pointer transition-all disabled:bg-gray-400"
                  disabled={isSubmitting}
                />
              </form>
            </div>

            {/* Contact Information Section */}
            <div className="contact-info bg-white p-8 rounded-lg shadow-2xl w-full md:w-5/12">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-gray-800">Email Me At</h3>
                <a href="mailto:akshaysubramanian55@gmail.com" className="text-blue-500 text-lg">akshaysubramanian55@gmail.com</a>
              </div>
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-gray-800">Call Me At</h3>
                <p className="text-blue-500 text-lg">+91-8606570103</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800">Find Me On</h3>
                <div className="flex space-x-6 mt-4">
                  <a
                    href="https://www.linkedin.com/in/akshay-subramanian"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500"
                  >
                    <FaLinkedin className="w-8 h-8" />
                  </a>
                  <a
                    href="https://github.com/Akshaysubramanian55"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500"
                  >
                    <FaGithub className="w-8 h-8" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
